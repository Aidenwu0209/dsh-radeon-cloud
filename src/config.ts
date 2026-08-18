/** User-editable SSH defaults and the last configured Radeon Cloud endpoint. */

import { homedir } from 'node:os'
import { isAbsolute, relative, resolve, sep } from 'node:path'
import { settingsNamespace } from '@deepseek-ai/dsh-settings'
import z from '@deepseek-ai/schemastery'
import type Schema from '@deepseek-ai/schemastery'

/** Settings namespace owned by this plugin. */
export const RADEON_CLOUD_SETTINGS_NAMESPACE = settingsNamespace('radeon-cloud')

export const DEFAULT_ALIAS = 'radeon-cloud'
export const DEFAULT_KEY_PATH = '.ssh/dsh_radeon_cloud_ed25519'
export const DEFAULT_SSH_PATH = 'ssh'
export const DEFAULT_SSH_KEYGEN_PATH = 'ssh-keygen'
export const DEFAULT_CONNECT_TIMEOUT_SECONDS = 12
export const DEFAULT_REMOTE_USER = 'rocm'

/** Persisted plugin configuration. Endpoint fields stay blank until onboarding completes. */
export interface RadeonCloudConfig {
  alias?: string
  keyPath?: string
  sshPath?: string
  sshKeygenPath?: string
  connectTimeoutSeconds?: number
  host?: string
  port?: number
  user?: string
}

/** Validated runtime configuration with all defaults materialized. */
export interface ResolvedRadeonCloudConfig {
  alias: string
  keyPath: string
  sshPath: string
  sshKeygenPath: string
  connectTimeoutSeconds: number
  host: string
  port: number
  user: string
}

/** Schemastery configuration surfaced through DSH Settings. */
export const Config: Schema<RadeonCloudConfig> = z.object({
  alias: z.string().default(DEFAULT_ALIAS),
  keyPath: z.string().default(DEFAULT_KEY_PATH),
  sshPath: z.string().default(DEFAULT_SSH_PATH),
  sshKeygenPath: z.string().default(DEFAULT_SSH_KEYGEN_PATH),
  connectTimeoutSeconds: z.number().default(DEFAULT_CONNECT_TIMEOUT_SECONDS),
  host: z.string().default(''),
  port: z.number().default(0),
  user: z.string().default(DEFAULT_REMOTE_USER),
})

const ALIAS = /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,63}$/u
const USER = /^[a-zA-Z_][a-zA-Z0-9._-]{0,63}$/u
const DNS_OR_IPV4 = /^[a-zA-Z0-9](?:[a-zA-Z0-9.-]{0,251}[a-zA-Z0-9])?$/u
const IPV6 = /^[0-9a-fA-F:]+$/u

/** Validate a safe OpenSSH host alias. */
export function validateAlias(raw: string): string {
  const value = raw.trim()
  if (!ALIAS.test(value)) throw new TypeError('alias must use 1-64 letters, numbers, dots, underscores, or hyphens')
  return value
}

/** Validate a remote login username. */
export function validateUser(raw: string): string {
  const value = raw.trim()
  if (!USER.test(value)) throw new TypeError('user must be a valid SSH username')
  return value
}

/** Validate a hostname or IP without accepting SSH-config syntax. */
export function validateHost(raw: string): string {
  const value = raw.trim().replace(/^\[|\]$/gu, '')
  if (value.length === 0 || value.length > 253 || value.startsWith('-')) throw new TypeError('host must be a hostname or IP address')
  if (!DNS_OR_IPV4.test(value) && !IPV6.test(value)) throw new TypeError('host must be a hostname or IP address')
  return value
}

/** Validate a TCP port, with zero reserved for an unconfigured endpoint. */
export function validatePort(raw: number, allowUnconfigured = false): number {
  if (!Number.isSafeInteger(raw) || raw < (allowUnconfigured ? 0 : 1) || raw > 65_535) {
    throw new TypeError(`port must be an integer between ${allowUnconfigured ? '0' : '1'} and 65535`)
  }
  return raw
}

/** Resolve a user-controlled key path while keeping generated keys inside the user's home directory. */
export function resolveKeyPath(raw: string): string {
  const value = raw.trim() || DEFAULT_KEY_PATH
  if (value.includes('\0')) throw new TypeError('keyPath must not contain a NUL byte')
  const home = resolve(homedir())
  const candidate = resolve(home, value.replace(/^~[\\/]/u, ''))
  const fromHome = relative(home, candidate)
  if (fromHome === '..' || fromHome.startsWith(`..${sep}`) || isAbsolute(fromHome)) {
    throw new TypeError('keyPath must stay inside the user home directory')
  }
  return candidate
}

function executable(raw: string | undefined, fallback: string, field: string): string {
  const value = raw?.trim() || fallback
  if (value.includes('\0') || /[\r\n]/u.test(value)) throw new TypeError(`${field} must be an executable name or absolute path`)
  return value
}

/** Validate and materialize one configuration generation. */
export function resolveConfig(config: RadeonCloudConfig = {}): ResolvedRadeonCloudConfig {
  const host = config.host?.trim() ?? ''
  const port = validatePort(config.port ?? 0, true)
  if ((host.length === 0) !== (port === 0)) throw new TypeError('host and port must either both be configured or both be blank')
  return {
    alias: validateAlias(config.alias ?? DEFAULT_ALIAS),
    keyPath: resolveKeyPath(config.keyPath ?? DEFAULT_KEY_PATH),
    sshPath: executable(config.sshPath, DEFAULT_SSH_PATH, 'sshPath'),
    sshKeygenPath: executable(config.sshKeygenPath, DEFAULT_SSH_KEYGEN_PATH, 'sshKeygenPath'),
    connectTimeoutSeconds: (() => {
      const value = config.connectTimeoutSeconds ?? DEFAULT_CONNECT_TIMEOUT_SECONDS
      if (!Number.isSafeInteger(value) || value < 3 || value > 120) throw new TypeError('connectTimeoutSeconds must be an integer between 3 and 120')
      return value
    })(),
    host: host.length === 0 ? '' : validateHost(host),
    port,
    user: validateUser(config.user ?? DEFAULT_REMOTE_USER),
  }
}
