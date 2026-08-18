/** Safe parsing, key preparation, managed SSH configuration, and connection probing. */

import { chmod, copyFile, lstat, mkdir, readFile, realpath, stat } from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import type { Context } from '@deepseek-ai/cordis'
import { withFileLock, writeFileAtomic } from '@deepseek-ai/dsh-atomic-write'
import type { ResolvedRadeonCloudConfig } from './config.js'
import { DEFAULT_REMOTE_USER, validateHost, validatePort, validateUser } from './config.js'

const MAX_ACCESS_TEXT = 16 * 1024
const MAX_PROCESS_OUTPUT = 32 * 1024

/** Validated endpoint parsed from the Radeon Cloud SSH access panel. */
export interface SshEndpoint {
  host: string
  port: number
  user: string
}

export type ConnectionState = 'ready' | 'not-configured' | 'unreachable' | 'authentication-failed' | 'host-key-failed' | 'error'

/** Result of a bounded SSH readiness probe. */
export interface ConnectionProbe {
  state: ConnectionState
  message: string
}

/** Local runtime and onboarding state safe to show in the browser. */
export interface RadeonCloudStatus {
  sshAvailable: boolean
  sshKeygenAvailable: boolean
  keyPrepared: boolean
  publicKey?: string
  configInstalled: boolean
}

function shellWords(line: string): string[] {
  const words: string[] = []
  let word = ''
  let quote: '"' | "'" | undefined
  let escaped = false
  for (const char of line) {
    if (escaped) {
      word += char
      escaped = false
      continue
    }
    if (char === '\\' && quote !== "'") {
      escaped = true
      continue
    }
    if (quote !== undefined) {
      if (char === quote) quote = undefined
      else word += char
      continue
    }
    if (char === '"' || char === "'") {
      quote = char
      continue
    }
    if (/\s/u.test(char)) {
      if (word.length > 0) {
        words.push(word)
        word = ''
      }
      continue
    }
    word += char
  }
  if (escaped || quote !== undefined) throw new TypeError('SSH access text contains an unfinished quote or escape')
  if (word.length > 0) words.push(word)
  return words
}

function endpointFromCommand(line: string): Partial<SshEndpoint> | undefined {
  const words = shellWords(line)
  const sshIndex = words.findIndex(word => /(?:^|[\\/])ssh(?:\.exe)?$/iu.test(word))
  if (sshIndex === -1) return undefined
  if (words.length === 2 && words[sshIndex + 1]?.toLowerCase() === 'access') return undefined
  let port: number | undefined
  let user: string | undefined
  let host: string | undefined
  const optionsWithValue = new Set(['-b', '-c', '-D', '-E', '-F', '-i', '-J', '-L', '-l', '-m', '-O', '-o', '-p', '-Q', '-R', '-S', '-W', '-w'])
  for (let index = sshIndex + 1; index < words.length; index += 1) {
    const word = words[index]
    if (word === undefined) continue
    if (word === '--') continue
    if (word === '-p' || word === '-l') {
      const next = words[index + 1]
      if (next === undefined) throw new TypeError(`${word} requires a value`)
      if (word === '-p') port = validatePort(Number(next))
      else user = validateUser(next)
      index += 1
      continue
    }
    if (/^-p\d+$/u.test(word)) {
      port = validatePort(Number(word.slice(2)))
      continue
    }
    if (word.startsWith('-')) {
      if (optionsWithValue.has(word)) index += 1
      continue
    }
    const at = word.lastIndexOf('@')
    if (at > 0) {
      user = validateUser(word.slice(0, at))
      host = validateHost(word.slice(at + 1))
    } else if (host === undefined) {
      host = validateHost(word)
    }
  }
  return { ...(host === undefined ? {} : { host }), ...(port === undefined ? {} : { port }), ...(user === undefined ? {} : { user }) }
}

function labelled(text: string, labels: string): string | undefined {
  const match = text.match(new RegExp(`(?:^|\\n)\\s*(?:${labels})\\s*[:：=]\\s*([^\\s]+)`, 'iu'))
  return match?.[1]
}

/** Parse a copied SSH command, access block, or `user@host:port` value without executing it. */
export function parseSshAccess(raw: string): SshEndpoint {
  const text = raw.trim()
  if (text.length === 0 || text.length > MAX_ACCESS_TEXT) throw new TypeError(`SSH access text must contain 1-${String(MAX_ACCESS_TEXT)} characters`)
  let partial: Partial<SshEndpoint> = {}
  for (const line of text.split(/\r?\n/u)) {
    const command = endpointFromCommand(line)
    if (command !== undefined) partial = { ...partial, ...command }
  }
  const compact = text.match(/\b([a-zA-Z_][a-zA-Z0-9._-]{0,63})@((?:\[[0-9a-fA-F:]+\])|(?:[a-zA-Z0-9.-]+)):(\d{1,5})\b/u)
  const rawHost = partial.host ?? labelled(text, 'Host(?:name)?|IP|主机|地址') ?? compact?.[2]
  const rawPort = partial.port ?? labelled(text, 'Port|端口') ?? compact?.[3]
  const rawUser = partial.user ?? labelled(text, 'User(?:name)?|用户(?:名)?') ?? compact?.[1] ?? DEFAULT_REMOTE_USER
  if (rawHost === undefined || rawPort === undefined) {
    throw new TypeError('could not find both host and port; paste the complete Radeon Cloud SSH access block')
  }
  return {
    host: validateHost(String(rawHost)),
    port: validatePort(Number(rawPort)),
    user: validateUser(String(rawUser)),
  }
}

function errorCode(error: unknown): string | undefined {
  return (error as NodeJS.ErrnoException | null)?.code
}

async function regularFile(path: string): Promise<boolean> {
  try {
    return (await stat(path)).isFile()
  } catch (error) {
    if (errorCode(error) === 'ENOENT') return false
    throw error
  }
}

async function executablePath(ctx: Context, raw: string): Promise<string | undefined> {
  try {
    return await ctx.subprocess.resolveExecutable(raw)
  } catch {
    return undefined
  }
}

interface ProcessResult {
  exitCode: number | null
  stdout: string
  stderr: string
}

async function run(
  ctx: Context,
  argv: string[],
  timeoutSeconds: number,
  outerSignal?: AbortSignal,
): Promise<ProcessResult> {
  const deadline = AbortSignal.timeout(timeoutSeconds * 1000)
  const signal = outerSignal === undefined ? deadline : AbortSignal.any([outerSignal, deadline])
  const handle = ctx.subprocess.spawn({
    argv,
    cwd: homedir(),
    stdio: {
      stdin: 'ignore',
      stdout: { maxBytes: MAX_PROCESS_OUTPUT },
      stderr: { maxBytes: MAX_PROCESS_OUTPUT },
    },
    graceMs: 2_000,
    signal,
  })
  const outcome = await handle.done
  return {
    exitCode: outcome.exitCode,
    stdout: handle.collected.stdout?.readFrom(0).text ?? '',
    stderr: handle.collected.stderr?.readFrom(0).text ?? '',
  }
}

async function bestEffortOwnerOnly(path: string, mode: number): Promise<void> {
  try {
    await chmod(path, mode)
  } catch (error) {
    if (process.platform !== 'win32') throw error
  }
}

function normalizePublicKey(raw: string): string {
  const value = raw.trim()
  if (!/^ssh-(?:ed25519|rsa|ecdsa-[^\s]+)\s+[A-Za-z0-9+/=]+(?:\s+.*)?$/u.test(value)) {
    throw new Error('the generated SSH public key has an unexpected format')
  }
  return value
}

/** Create the dedicated passwordless key if absent, preserving any existing key. */
export async function prepareSshKey(
  ctx: Context,
  config: ResolvedRadeonCloudConfig,
  signal?: AbortSignal,
): Promise<string> {
  const keygen = await executablePath(ctx, config.sshKeygenPath)
  if (keygen === undefined) throw new Error('ssh-keygen is not available; install OpenSSH Client and retry')
  await mkdir(dirname(config.keyPath), { recursive: true, mode: 0o700 })
  const publicPath = `${config.keyPath}.pub`
  const privateExists = await regularFile(config.keyPath)
  const publicExists = await regularFile(publicPath)
  if (!privateExists && publicExists) throw new Error(`public key exists without its private key: ${publicPath}`)
  if (!privateExists) {
    const generated = await run(ctx, [keygen, '-q', '-t', 'ed25519', '-N', '', '-C', 'dsh-radeon-cloud', '-f', config.keyPath], 30, signal)
    if (generated.exitCode !== 0) throw new Error(`ssh-keygen failed: ${generated.stderr.trim() || `exit ${String(generated.exitCode)}`}`)
  } else if (!publicExists) {
    const derived = await run(ctx, [keygen, '-y', '-f', config.keyPath], 30, signal)
    if (derived.exitCode !== 0) throw new Error(`could not derive the public key: ${derived.stderr.trim() || `exit ${String(derived.exitCode)}`}`)
    await writeFileAtomic(publicPath, `${normalizePublicKey(derived.stdout)} dsh-radeon-cloud\n`, { mode: 0o644, dirMode: 0o700 })
  }
  await bestEffortOwnerOnly(config.keyPath, 0o600)
  await bestEffortOwnerOnly(publicPath, 0o644)
  return normalizePublicKey(await readFile(publicPath, 'utf8'))
}

function marker(alias: string, side: 'start' | 'end'): string {
  return side === 'start' ? `# >>> dsh-radeon-cloud:${alias} >>>` : `# <<< dsh-radeon-cloud:${alias} <<<`
}

function escapePattern(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&')
}

/** Remove one plugin-owned Host block while preserving all user-authored SSH configuration. */
export function removeManagedBlock(source: string, alias: string): string {
  const start = escapePattern(marker(alias, 'start'))
  const end = escapePattern(marker(alias, 'end'))
  const pattern = new RegExp(`(?:^|\\n)${start}\\n[\\s\\S]*?${end}(?:\\n|$)`, 'gu')
  return source.replace(pattern, '\n').replace(/^\n+/u, '').replace(/\n{3,}/gu, '\n\n').trimEnd()
}

function sshPath(path: string): string {
  return path.replace(/\\/gu, '/').replace(/"/gu, '\\"')
}

/** Render the only section this plugin owns in `~/.ssh/config`. */
export function renderManagedBlock(config: ResolvedRadeonCloudConfig, endpoint: SshEndpoint): string {
  return [
    marker(config.alias, 'start'),
    `Host ${config.alias}`,
    `  HostName ${endpoint.host}`,
    `  User ${endpoint.user}`,
    `  Port ${String(endpoint.port)}`,
    `  IdentityFile "${sshPath(config.keyPath)}"`,
    '  IdentitiesOnly yes',
    '  StrictHostKeyChecking accept-new',
    `  ConnectTimeout ${String(config.connectTimeoutSeconds)}`,
    '  ServerAliveInterval 30',
    '  ServerAliveCountMax 3',
    marker(config.alias, 'end'),
  ].join('\n')
}

async function configTarget(): Promise<string> {
  const path = join(homedir(), '.ssh', 'config')
  try {
    const info = await lstat(path)
    if (info.isSymbolicLink()) return await realpath(path)
    if (!info.isFile()) throw new Error(`SSH config path is not a regular file: ${path}`)
    return path
  } catch (error) {
    if (errorCode(error) === 'ENOENT') return path
    throw error
  }
}

async function readOptional(path: string): Promise<string> {
  try {
    return await readFile(path, 'utf8')
  } catch (error) {
    if (errorCode(error) === 'ENOENT') return ''
    throw error
  }
}

/** Install or replace the plugin-owned alias and retain a last-version backup. */
export async function installSshConfig(config: ResolvedRadeonCloudConfig, endpoint: SshEndpoint): Promise<{ configPath: string; backupPath?: string }> {
  const target = await configTarget()
  await mkdir(dirname(target), { recursive: true, mode: 0o700 })
  return withFileLock(target, async () => {
    const previous = await readOptional(target)
    let backupPath: string | undefined
    if (previous.length > 0) {
      backupPath = `${target}.dsh-radeon-cloud.bak`
      await copyFile(target, backupPath)
      await bestEffortOwnerOnly(backupPath, 0o600)
    }
    const retained = removeManagedBlock(previous, config.alias)
    const next = `${retained.length === 0 ? '' : `${retained}\n\n`}${renderManagedBlock(config, endpoint)}\n`
    await writeFileAtomic(target, next, { mode: 0o600, dirMode: 0o700 })
    return { configPath: target, ...(backupPath === undefined ? {} : { backupPath }) }
  })
}

/** Inspect whether the key and this alias's managed block already exist. */
export async function inspectLocalStatus(ctx: Context, config: ResolvedRadeonCloudConfig): Promise<RadeonCloudStatus> {
  const [ssh, keygen, keyPrepared, publicPrepared, target] = await Promise.all([
    executablePath(ctx, config.sshPath),
    executablePath(ctx, config.sshKeygenPath),
    regularFile(config.keyPath),
    regularFile(`${config.keyPath}.pub`),
    configTarget(),
  ])
  const source = await readOptional(target)
  const configInstalled = source.includes(marker(config.alias, 'start')) && source.includes(marker(config.alias, 'end'))
  let publicKey: string | undefined
  if (publicPrepared) {
    try {
      publicKey = normalizePublicKey(await readFile(`${config.keyPath}.pub`, 'utf8'))
    } catch {
      publicKey = undefined
    }
  }
  return {
    sshAvailable: ssh !== undefined,
    sshKeygenAvailable: keygen !== undefined,
    keyPrepared,
    ...(publicKey === undefined ? {} : { publicKey }),
    configInstalled,
  }
}

/** Test passwordless connectivity through the managed alias without running user content remotely. */
export async function probeConnection(
  ctx: Context,
  config: ResolvedRadeonCloudConfig,
  signal?: AbortSignal,
): Promise<ConnectionProbe> {
  if (config.host.length === 0 || config.port === 0) return { state: 'not-configured', message: 'Paste the Radeon Cloud SSH access block first.' }
  const ssh = await executablePath(ctx, config.sshPath)
  if (ssh === undefined) return { state: 'error', message: 'OpenSSH Client is not available.' }
  const result = await run(ctx, [
    ssh,
    '-o', 'BatchMode=yes',
    '-o', `ConnectTimeout=${String(config.connectTimeoutSeconds)}`,
    config.alias,
    '--',
    'printf',
    'DSH_RADEON_CLOUD_READY',
  ], config.connectTimeoutSeconds + 5, signal)
  if (result.exitCode === 0 && result.stdout.includes('DSH_RADEON_CLOUD_READY')) {
    return { state: 'ready', message: `Connected as ${config.user}@${config.host}:${String(config.port)}.` }
  }
  const detail = result.stderr.trim()
  if (/permission denied|publickey/iu.test(detail)) return { state: 'authentication-failed', message: 'The endpoint is reachable, but Radeon Cloud rejected this SSH key.' }
  if (/host key verification failed|remote host identification has changed/iu.test(detail)) return { state: 'host-key-failed', message: 'SSH host-key verification failed; inspect the saved known_hosts entry before retrying.' }
  if (/connection refused|timed out|no route to host|network is unreachable|could not resolve hostname/iu.test(detail)) return { state: 'unreachable', message: 'The Radeon Cloud SSH endpoint is not reachable yet; confirm the instance and SSH server are running.' }
  return { state: 'error', message: detail.length === 0 ? `SSH exited with ${String(result.exitCode)}.` : detail.slice(-1_000) }
}
