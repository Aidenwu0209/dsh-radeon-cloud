/** Guided Radeon Cloud Connect section for DeepSeek Harness Web Settings. */

import { useEffect, useState, type ReactNode } from 'react'
import { Button, Input, writeClipboard } from '@deepseek-ai/dsh-client-ui-primitives'
import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client'
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import type { PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots'

const NS = 'radeon-cloud'
const SETTINGS_ROUTE = '/_dsh/radeon-cloud/settings'
const AMD_PROGRAM_URL = 'https://developer.amd.com/ai-developer-program/'
const AMD_CLOUD_GUIDE = 'https://www.amd.com/en/developer/resources/cloud-access.html'

const en = {
  nav: 'Radeon Cloud', title: 'Radeon Cloud Connect', intro: 'From account to a working SSH alias in three guided steps.',
  localOnly: 'Private keys stay on this computer. Only the public key is shown for copying; copied access text is parsed locally and is never stored verbatim.',
  statusKey: 'SSH key', statusAlias: 'Local alias', statusConnection: 'Connection', statusGpu: 'GPU / ROCm', ready: 'Ready', missing: 'Not ready', unknown: 'Not tested',
  completeEyebrow: 'READY TO USE', completeTitle: 'Radeon Cloud is ready for GPU work', completeBody: 'SSH, ROCm, and the remote GPU were verified. DeepSeek Harness can now send work through the managed alias.',
  partialEyebrow: 'SSH READY', partialTitle: 'Connected, but GPU readiness needs attention', partialBody: 'The SSH path works, but ROCm or the GPU was not detected. Run the health check again after the runtime is ready.',
  factEndpoint: 'Endpoint', factGpu: 'GPU architecture', factRocm: 'ROCm tools', factLatency: 'SSH latency', factChecked: 'Last verified', factReady: 'Available',
  copyAgentPrompt: 'Copy Agent prompt', agentPromptCopied: 'Agent prompt copied.', copySshCommand: 'Copy SSH command', sshCommandCopied: 'SSH command copied.', runHealthCheck: 'Run GPU health check',
  agentPrompt: 'Connect through ssh {alias}, verify rocminfo and rocm-smi, then run my GPU task on Radeon Cloud.',
  step1: '01', accountTitle: 'Register and start an instance', accountBody: 'Join the AMD developer program, redeem available cloud credit, then launch an SSH-enabled Radeon Cloud instance.',
  openProgram: 'Open AMD developer program', cloudGuide: 'Cloud access overview',
  step2: '02', keyTitle: 'Prepare your SSH key', keyBody: 'Generate a dedicated key, copy the public half, and save it under Radeon Cloud → Profile → SSH Public Key.',
  prepareKey: 'Prepare SSH key', preparing: 'Preparing…', copyKey: 'Copy public key', copied: 'Public key copied.', copyFailed: 'Copy was blocked. Select the key text and copy it manually.',
  step3: '03', connectTitle: 'Paste SSH access and connect', connectBody: 'Copy the complete SSH access panel from the running instance. The plugin extracts user, host, and port, writes the alias, and tests it.',
  accessLabel: 'SSH access text', accessPlaceholder: 'ssh rocm@203.0.113.10 -p 30407\n\nor paste the full Host / Port / User block', connect: 'Configure and test', connecting: 'Connecting…', testAgain: 'Test again', testing: 'Testing…',
  configuredAs: 'Configured alias', endpoint: 'Endpoint', testingHint: 'Testing the real SSH and GPU runtime. This can take up to {seconds} seconds.',
  probeReady: 'Connection ready. DeepSeek Harness can now use ssh radeon-cloud.', probeNotConfigured: 'Paste the Radeon Cloud SSH access block first.', probeUnreachable: 'The endpoint is not reachable yet. Confirm that the instance and its SSH server are running.', probeAuth: 'The endpoint is reachable, but Radeon Cloud rejected this SSH key. Confirm that the displayed public key is saved in the active profile.', probeHostKey: 'SSH host-key verification failed. Inspect the saved known_hosts entry before retrying.',
  advanced: 'Advanced local settings', alias: 'SSH alias', keyPath: 'Key path inside your home directory', sshPath: 'ssh executable', keygenPath: 'ssh-keygen executable', timeout: 'Connection timeout (seconds)', save: 'Save settings', saving: 'Saving…', saved: 'Settings saved.',
  loading: 'Loading Radeon Cloud status…', refresh: 'Refresh', readOnly: 'The active DSH Settings provider is read-only.',
} as const
type LocaleKey = keyof typeof en
const zh: Record<LocaleKey, string> = {
  nav: 'Radeon Cloud', title: 'Radeon Cloud Connect', intro: '从注册到可用 SSH 别名，只保留三个引导步骤。',
  localOnly: '私钥始终留在这台电脑。页面只展示可复制的公钥；粘贴的接入文本只在本地解析，不会原样保存。',
  statusKey: 'SSH 密钥', statusAlias: '本地别名', statusConnection: '连接', statusGpu: 'GPU / ROCm', ready: '已就绪', missing: '未就绪', unknown: '未测试',
  completeEyebrow: '可以开始使用', completeTitle: 'Radeon Cloud 已完全连接', completeBody: '已实际验证 SSH、ROCm 和远程 GPU。DeepSeek Harness 现在可以通过受管别名直接下发任务。',
  partialEyebrow: 'SSH 已连接', partialTitle: '连接成功，但 GPU 环境仍需检查', partialBody: 'SSH 链路已可用，但尚未识别 ROCm 或 GPU。请在云端运行环境就绪后重新自检。',
  factEndpoint: '远程实例', factGpu: 'GPU 架构', factRocm: 'ROCm 工具', factLatency: 'SSH 延迟', factChecked: '最近验证', factReady: '可用',
  copyAgentPrompt: '复制 Agent 使用提示', agentPromptCopied: 'Agent 使用提示已复制。', copySshCommand: '复制 SSH 命令', sshCommandCopied: 'SSH 命令已复制。', runHealthCheck: '运行 GPU 自检',
  agentPrompt: '请通过 ssh {alias} 连接 Radeon Cloud，先检查 rocminfo 和 rocm-smi，然后在云端执行我的 GPU 任务。',
  step1: '01', accountTitle: '注册并启动实例', accountBody: '加入 AMD 开发者计划，领取可用云额度，然后启动已开启 SSH Access 的 Radeon Cloud 实例。',
  openProgram: '打开 AMD 开发者计划', cloudGuide: '查看云服务说明',
  step2: '02', keyTitle: '准备 SSH 密钥', keyBody: '生成专用密钥，复制公钥，并保存到 Radeon Cloud → Profile → SSH Public Key。',
  prepareKey: '准备 SSH 密钥', preparing: '正在准备…', copyKey: '复制公钥', copied: '公钥已复制。', copyFailed: '浏览器阻止了复制，请选中公钥文本手动复制。',
  step3: '03', connectTitle: '粘贴 SSH access 并连接', connectBody: '从运行中的实例复制完整 SSH access 区域。插件会提取用户、主机和端口，写入别名并自动测试。',
  accessLabel: 'SSH access 文本', accessPlaceholder: 'ssh rocm@203.0.113.10 -p 30407\n\n也可以粘贴完整的 Host / Port / User 信息', connect: '自动配置并测试', connecting: '正在连接…', testAgain: '重新测试', testing: '正在测试…',
  configuredAs: '已配置别名', endpoint: '远端地址', testingHint: '正在实际检查 SSH 和 GPU 环境，最长等待 {seconds} 秒。',
  probeReady: '连接已就绪，DeepSeek Harness 现在可以使用 ssh radeon-cloud。', probeNotConfigured: '请先粘贴 Radeon Cloud 的 SSH access 信息。', probeUnreachable: '远端暂时不可达，请确认实例和 SSH Server 均已运行。', probeAuth: '远端可以访问，但 Radeon Cloud 拒绝了当前密钥。请确认页面显示的公钥已保存到当前 Profile。', probeHostKey: 'SSH 主机指纹验证失败，请先检查 known_hosts 中已保存的记录。',
  advanced: '高级本地设置', alias: 'SSH 别名', keyPath: '用户目录内的密钥路径', sshPath: 'ssh 可执行程序', keygenPath: 'ssh-keygen 可执行程序', timeout: '连接超时（秒）', save: '保存设置', saving: '正在保存…', saved: '设置已保存。',
  loading: '正在读取 Radeon Cloud 状态…', refresh: '刷新', readOnly: '当前 DSH Settings 提供方为只读。',
}

declare module '@deepseek-ai/dsh-client-ui-slots' {
  interface LocaleNamespaceMap { 'radeon-cloud': LocaleKey }
}

interface SettingsValue {
  alias?: string
  keyPath?: string
  sshPath?: string
  sshKeygenPath?: string
  connectTimeoutSeconds?: number
  host?: string
  port?: number
  user?: string
}
interface Snapshot {
  schemaVersion: 1
  writable: boolean
  settings: { value: SettingsValue; revision: number; applies: 'live' }
  runtime: { sshAvailable: boolean; sshKeygenAvailable: boolean; keyPrepared: boolean; publicKey?: string; configInstalled: boolean }
  endpoint: { configured: boolean; alias: string; host?: string; port?: number; user?: string }
  probe?: {
    state: 'ready' | 'not-configured' | 'unreachable' | 'authentication-failed' | 'host-key-failed' | 'error'
    message: string
    checkedAt: string
    latencyMs: number
    environment?: { user?: string; hostname?: string; pythonVersion?: string; rocminfoAvailable: boolean; rocmSmiAvailable: boolean; gpuArch?: string }
  }
  release: { pluginVersion: string; productName: string }
}
interface ApiSuccess<T> { ok: true; value: T }
interface ApiFailure { ok: false; error: { code: string; message: string } }

async function api<T>(body?: unknown): Promise<T> {
  const response = await fetch(SETTINGS_ROUTE, body === undefined ? { credentials: 'same-origin' } : {
    method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  })
  const parsed = await response.json() as ApiSuccess<T> | ApiFailure
  if (!response.ok || !parsed.ok) throw new Error((parsed as ApiFailure).error?.message ?? `HTTP ${response.status}`)
  return parsed.value
}

interface Draft {
  alias: string
  keyPath: string
  sshPath: string
  sshKeygenPath: string
  connectTimeoutSeconds: string
  accessText: string
}

function draftOf(snapshot: Snapshot, accessText = ''): Draft {
  const value = snapshot.settings.value
  return {
    alias: value.alias ?? 'radeon-cloud',
    keyPath: value.keyPath ?? '.ssh/dsh_radeon_cloud_ed25519',
    sshPath: value.sshPath ?? 'ssh',
    sshKeygenPath: value.sshKeygenPath ?? 'ssh-keygen',
    connectTimeoutSeconds: String(value.connectTimeoutSeconds ?? 12),
    accessText,
  }
}

function integer(raw: string): number {
  const value = Number(raw)
  if (!Number.isSafeInteger(value) || value < 3 || value > 120) throw new Error('Connection timeout: 3-120')
  return value
}

function probeMessage(probe: NonNullable<Snapshot['probe']>, t: Translate): string {
  if (probe.state === 'ready') return t('probeReady')
  if (probe.state === 'not-configured') return t('probeNotConfigured')
  if (probe.state === 'unreachable') return t('probeUnreachable')
  if (probe.state === 'authentication-failed') return t('probeAuth')
  if (probe.state === 'host-key-failed') return t('probeHostKey')
  return probe.message
}

function fill(template: string, values: Record<string, string>): string {
  return Object.entries(values).reduce((result, [key, value]) => result.replaceAll(`{${key}}`, value), template)
}

function checkedTime(value: string): string {
  const date = new Date(value)
  return Number.isNaN(date.valueOf()) ? value : date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
}

type Translate = (key: LocaleKey) => string
type SettingsProps = PropsRuntime<'settings.section'> & { t?: Translate }

function Step({ number, title, body, children }: { number: string; title: string; body: string; children: ReactNode }) {
  return <section className="drc-step"><div className="drc-step-head"><span>{number}</span><div><h3>{title}</h3><p>{body}</p></div></div>{children}</section>
}

function Status({ label, ready, fallback, readyLabel, missingLabel }: { label: string; ready: boolean | undefined; fallback: string; readyLabel: string; missingLabel: string }) {
  const state = ready === undefined ? 'idle' : ready ? 'ok' : 'missing'
  return <div className={`drc-status ${state}`}><span>{label}</span><strong>{ready === undefined ? fallback : ready ? readyLabel : missingLabel}</strong></div>
}

function SettingsSection({ t = key => en[key] }: SettingsProps) {
  const [snapshot, setSnapshot] = useState<Snapshot>()
  const [draft, setDraft] = useState<Draft>()
  const [busy, setBusy] = useState<'key' | 'connect' | 'probe' | 'save'>()
  const [message, setMessage] = useState<string>()
  const [error, setError] = useState<string>()

  const accept = (next: Snapshot, accessText?: string): void => {
    setSnapshot(next)
    setDraft(draftOf(next, accessText ?? draft?.accessText ?? ''))
  }
  const load = async (): Promise<void> => {
    setError(undefined)
    try { accept(await api<Snapshot>()) } catch (reason) { setError(reason instanceof Error ? reason.message : String(reason)) }
  }
  useEffect(() => { void load() }, [])
  if (snapshot === undefined || draft === undefined) return <div className="drc-settings"><p>{error ?? t('loading')}</p><Button variant="outline" onClick={() => { void load() }}>{t('refresh')}</Button></div>

  const update = <K extends keyof Draft>(key: K, value: Draft[K]): void => setDraft(current => current === undefined ? current : { ...current, [key]: value })
  const action = async (kind: NonNullable<typeof busy>, body: unknown, success?: string): Promise<void> => {
    setBusy(kind); setError(undefined); setMessage(undefined)
    try {
      const next = await api<Snapshot>(body)
      accept(next, kind === 'connect' ? '' : undefined)
      if (success !== undefined) setMessage(success)
    } catch (reason) { setError(reason instanceof Error ? reason.message : String(reason)) } finally { setBusy(undefined) }
  }
  const copyPublicKey = async (): Promise<void> => {
    const key = snapshot.runtime.publicKey
    if (key === undefined) return
    const copied = await writeClipboard(key)
    setMessage(copied ? t('copied') : t('copyFailed'))
  }
  const copyText = async (value: string, successKey: LocaleKey): Promise<void> => {
    const copied = await writeClipboard(value)
    setMessage(copied ? t(successKey) : t('copyFailed'))
  }
  const save = async (): Promise<void> => {
    const value: SettingsValue = {
      ...snapshot.settings.value,
      alias: draft.alias.trim(),
      keyPath: draft.keyPath.trim(),
      sshPath: draft.sshPath.trim(),
      sshKeygenPath: draft.sshKeygenPath.trim(),
      connectTimeoutSeconds: integer(draft.connectTimeoutSeconds),
    }
    await action('save', { action: 'save', expectedRevision: snapshot.settings.revision, value }, t('saved'))
  }
  const connectionReady = snapshot.probe?.state === 'ready'
  const environment = snapshot.probe?.environment
  const gpuReady = connectionReady && environment?.rocminfoAvailable === true && environment.gpuArch !== undefined
  const sshCommand = `ssh ${snapshot.endpoint.alias}`
  const agentPrompt = fill(t('agentPrompt'), { alias: snapshot.endpoint.alias })
  const maxProbeSeconds = String((snapshot.settings.value.connectTimeoutSeconds ?? 12) + 5)

  return <div className="drc-settings">
    <header><div><span className="drc-kicker">DSH native plugin</span><h2>{t('title')}</h2><p>{t('intro')}</p></div><code>v{snapshot.release.pluginVersion}</code></header>
    <div className="drc-privacy">{t('localOnly')}</div>
    <div className="drc-status-grid">
      <Status label={t('statusKey')} ready={snapshot.runtime.keyPrepared && snapshot.runtime.publicKey !== undefined} fallback={t('unknown')} readyLabel={t('ready')} missingLabel={t('missing')} />
      <Status label={t('statusAlias')} ready={snapshot.runtime.configInstalled && snapshot.endpoint.configured} fallback={t('unknown')} readyLabel={t('ready')} missingLabel={t('missing')} />
      <Status label={t('statusConnection')} ready={snapshot.probe === undefined ? undefined : connectionReady} fallback={t('unknown')} readyLabel={t('ready')} missingLabel={t('missing')} />
      <Status label={t('statusGpu')} ready={snapshot.probe === undefined ? undefined : gpuReady} fallback={t('unknown')} readyLabel={t('ready')} missingLabel={t('missing')} />
    </div>
    {!snapshot.writable ? <div className="drc-warning">{t('readOnly')}</div> : null}
    {message === undefined ? null : <div className="drc-success">{message}</div>}
    {error === undefined ? null : <div className="drc-error">{error}</div>}

    {connectionReady ? <section className={`drc-completion ${gpuReady ? 'ready' : 'partial'}`} role="status" aria-live="polite">
      <div className="drc-completion-head"><div><span className="drc-completion-eyebrow">{t(gpuReady ? 'completeEyebrow' : 'partialEyebrow')}</span><h3>{t(gpuReady ? 'completeTitle' : 'partialTitle')}</h3><p>{t(gpuReady ? 'completeBody' : 'partialBody')}</p></div><code>{sshCommand}</code></div>
      <div className="drc-facts">
        <span><small>{t('factEndpoint')}</small><strong>{snapshot.endpoint.user}@{snapshot.endpoint.host}:{snapshot.endpoint.port}</strong></span>
        <span><small>{t('factGpu')}</small><strong>{environment?.gpuArch ?? t('unknown')}</strong></span>
        <span><small>{t('factRocm')}</small><strong>{environment?.rocminfoAvailable === true ? t('factReady') : t('missing')}</strong></span>
        <span><small>{t('factLatency')}</small><strong>{snapshot.probe?.latencyMs ?? 0} ms</strong></span>
        <span><small>{t('factChecked')}</small><strong>{checkedTime(snapshot.probe?.checkedAt ?? '')}</strong></span>
      </div>
      <div className="drc-agent-prompt"><span>{t('copyAgentPrompt')}</span><code>{agentPrompt}</code></div>
      <div className="drc-actions"><Button variant="primary" disabled={busy !== undefined} onClick={() => { void copyText(agentPrompt, 'agentPromptCopied') }}>{t('copyAgentPrompt')}</Button><Button variant="outline" disabled={busy !== undefined} onClick={() => { void copyText(sshCommand, 'sshCommandCopied') }}>{t('copySshCommand')}</Button><Button variant="outline" disabled={busy !== undefined} onClick={() => { void action('probe', { action: 'probe' }) }}>{busy === 'probe' ? t('testing') : t('runHealthCheck')}</Button></div>
    </section> : null}

    <Step number={t('step1')} title={t('accountTitle')} body={t('accountBody')}>
      <div className="drc-actions"><a className="drc-link primary" href={AMD_PROGRAM_URL} target="_blank" rel="noopener noreferrer">{t('openProgram')}</a><a className="drc-link" href={AMD_CLOUD_GUIDE} target="_blank" rel="noopener noreferrer">{t('cloudGuide')}</a></div>
    </Step>

    <Step number={t('step2')} title={t('keyTitle')} body={t('keyBody')}>
      {snapshot.runtime.publicKey === undefined ? null : <textarea className="drc-textarea key" readOnly value={snapshot.runtime.publicKey} aria-label={t('copyKey')} />}
      <div className="drc-actions"><Button variant="primary" disabled={busy !== undefined} onClick={() => { void action('key', { action: 'prepareKey' }) }}>{busy === 'key' ? t('preparing') : t('prepareKey')}</Button>{snapshot.runtime.publicKey === undefined ? null : <Button variant="outline" disabled={busy !== undefined} onClick={() => { void copyPublicKey() }}>{t('copyKey')}</Button>}</div>
    </Step>

    <Step number={t('step3')} title={t('connectTitle')} body={t('connectBody')}>
      <label className="drc-field"><span>{t('accessLabel')}</span><textarea className="drc-textarea" value={draft.accessText} placeholder={t('accessPlaceholder')} onChange={event => { update('accessText', event.target.value) }} /></label>
      {snapshot.endpoint.configured ? <div className="drc-endpoint"><span>{t('configuredAs')}: <code>{snapshot.endpoint.alias}</code></span><span>{t('endpoint')}: <code>{snapshot.endpoint.user}@{snapshot.endpoint.host}:{snapshot.endpoint.port}</code></span></div> : null}
      {snapshot.probe === undefined ? null : <div className={connectionReady ? 'drc-success' : 'drc-warning'}>{probeMessage(snapshot.probe, t)}</div>}
      {busy === 'connect' || busy === 'probe' ? <div className="drc-testing-note" role="status">{fill(t('testingHint'), { seconds: maxProbeSeconds })}</div> : null}
      <div className="drc-actions"><Button variant="primary" disabled={busy !== undefined || draft.accessText.trim().length === 0 || !snapshot.writable} onClick={() => { void action('connect', { action: 'configure', expectedRevision: snapshot.settings.revision, accessText: draft.accessText }) }}>{busy === 'connect' ? t('connecting') : t('connect')}</Button><Button variant="outline" disabled={busy !== undefined || !snapshot.endpoint.configured} onClick={() => { void action('probe', { action: 'probe' }) }}>{busy === 'probe' ? t('testing') : t('testAgain')}</Button></div>
    </Step>

    <details className="drc-advanced"><summary>{t('advanced')}</summary><div className="drc-grid">
      <label className="drc-field"><span>{t('alias')}</span><Input value={draft.alias} onChange={event => { update('alias', event.target.value) }} /></label>
      <label className="drc-field"><span>{t('keyPath')}</span><Input value={draft.keyPath} onChange={event => { update('keyPath', event.target.value) }} /></label>
      <label className="drc-field"><span>{t('sshPath')}</span><Input value={draft.sshPath} onChange={event => { update('sshPath', event.target.value) }} /></label>
      <label className="drc-field"><span>{t('keygenPath')}</span><Input value={draft.sshKeygenPath} onChange={event => { update('sshKeygenPath', event.target.value) }} /></label>
      <label className="drc-field"><span>{t('timeout')}</span><Input inputMode="numeric" value={draft.connectTimeoutSeconds} onChange={event => { update('connectTimeoutSeconds', event.target.value) }} /></label>
    </div><Button variant="outline" disabled={busy !== undefined || !snapshot.writable} onClick={() => { void save() }}>{busy === 'save' ? t('saving') : t('save')}</Button></details>
  </div>
}

const CSS = `.drc-settings{display:grid;gap:14px;max-width:900px;padding:8px 2px 32px;color:var(--dsw-alias-fg-primary,#26231f)}.drc-settings header{display:flex;align-items:flex-start;justify-content:space-between;gap:20px}.drc-settings h2{font-size:25px;margin:3px 0 6px}.drc-settings header p{margin:0;color:var(--dsw-alias-fg-muted,#77736d);font-size:13px}.drc-kicker{font-size:10px;text-transform:uppercase;letter-spacing:.1em;color:#c6262d;font-weight:700}.drc-privacy,.drc-warning,.drc-success,.drc-error{padding:10px 12px;border-radius:10px;font-size:12px;line-height:1.5}.drc-privacy{background:rgba(74,89,112,.08);color:var(--dsw-alias-fg-muted,#625e58)}.drc-warning{background:rgba(224,162,55,.12);color:#986818}.drc-success{background:rgba(48,154,100,.1);color:#267d52}.drc-error{background:rgba(205,72,72,.1);color:#aa3939}.drc-status-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.drc-status{display:flex;align-items:center;justify-content:space-between;gap:6px;min-width:0;padding:10px 12px;border:1px solid var(--dsw-alias-border-subtle,#dedbd5);border-radius:10px;background:var(--dsw-alias-bg-layer-1,#fff);font-size:11px}.drc-status span,.drc-status strong{white-space:nowrap}.drc-status strong{font-weight:650}.drc-status.ok strong{color:#267d52}.drc-status.missing strong{color:#aa3939}.drc-status.idle strong{color:var(--dsw-alias-fg-muted,#77736d)}.drc-completion{display:grid;gap:15px;padding:18px;border:1px solid rgba(48,154,100,.28);border-radius:16px;background:linear-gradient(135deg,rgba(48,154,100,.13),rgba(48,154,100,.04) 66%,transparent)}.drc-completion.partial{border-color:rgba(224,162,55,.35);background:linear-gradient(135deg,rgba(224,162,55,.14),rgba(224,162,55,.04) 66%,transparent)}.drc-completion-head{display:flex;align-items:flex-start;justify-content:space-between;gap:18px}.drc-completion-head h3{margin:4px 0 5px;font-size:18px}.drc-completion-head p{max-width:650px;margin:0;color:var(--dsw-alias-fg-muted,#625e58);font-size:12px;line-height:1.55}.drc-completion-head>code{flex:none;padding:7px 10px;border:1px solid rgba(48,154,100,.25);border-radius:8px;background:var(--dsw-alias-bg-layer-1,#fff);font-size:11px}.drc-completion-eyebrow{color:#267d52;font-size:10px;font-weight:800;letter-spacing:.1em}.drc-completion.partial .drc-completion-eyebrow{color:#986818}.drc-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}.drc-facts>span{display:grid;gap:3px;min-width:0;padding:9px 10px;border:1px solid rgba(48,154,100,.16);border-radius:9px;background:rgba(255,255,255,.58)}.drc-facts>span:first-child{grid-column:span 2}.drc-facts small{color:var(--dsw-alias-fg-muted,#77736d);font-size:9px}.drc-facts strong{overflow-wrap:anywhere;font-size:10px;font-weight:650}.drc-agent-prompt{display:grid;gap:6px}.drc-agent-prompt>span{font-size:10px;font-weight:650}.drc-agent-prompt code{display:block;padding:10px 12px;border:1px solid rgba(48,154,100,.18);border-radius:9px;background:var(--dsw-alias-bg-layer-1,#fff);font:11px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace;overflow-wrap:anywhere}.drc-testing-note{color:var(--dsw-alias-fg-muted,#77736d);font-size:10px}.drc-step{display:grid;gap:13px;padding:16px;border:1px solid var(--dsw-alias-border-subtle,#dedbd5);border-radius:14px;background:var(--dsw-alias-bg-layer-1,#fff)}.drc-step-head{display:grid;grid-template-columns:34px minmax(0,1fr);gap:12px}.drc-step-head>span{display:flex;align-items:center;justify-content:center;width:32px;height:24px;border-radius:7px;background:rgba(198,38,45,.1);color:#b42128;font-size:10px;font-weight:750;letter-spacing:.06em}.drc-step h3{font-size:14px;margin:0 0 4px}.drc-step p{margin:0;color:var(--dsw-alias-fg-muted,#77736d);font-size:11px;line-height:1.55}.drc-actions{display:flex;gap:8px;flex-wrap:wrap}.drc-link{display:inline-flex;align-items:center;justify-content:center;min-height:34px;padding:0 13px;border:1px solid rgba(198,38,45,.25);border-radius:999px;background:var(--dsw-alias-bg-layer-1,#fff);color:#a51f25;font-size:11px;font-weight:650;text-decoration:none}.drc-link:hover{text-decoration:underline}.drc-link.primary{border-color:#c6262d;background:#c6262d;color:#fff}.drc-field{display:grid;gap:6px}.drc-field>span{font-size:11px;font-weight:600}.drc-textarea{box-sizing:border-box;width:100%;min-height:112px;resize:vertical;padding:10px 12px;border:1px solid var(--dsw-alias-border-subtle,#d7d3cd);border-radius:10px;background:var(--dsw-alias-bg-layer-0,#fbfaf8);color:inherit;font:12px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace;outline:none}.drc-textarea:focus{border-color:rgba(198,38,45,.6);box-shadow:0 0 0 3px rgba(198,38,45,.08)}.drc-textarea.key{min-height:76px}.drc-endpoint{display:flex;gap:8px 18px;flex-wrap:wrap;padding:9px 11px;border-radius:9px;background:var(--dsw-alias-bg-layer-0,#fbfaf8);font-size:11px}.drc-endpoint code{overflow-wrap:anywhere}.drc-advanced{padding:14px;border:1px solid var(--dsw-alias-border-subtle,#dedbd5);border-radius:12px;background:var(--dsw-alias-bg-layer-1,#fff)}.drc-advanced summary{cursor:pointer;font-size:12px;font-weight:650}.drc-advanced[open] summary{margin-bottom:14px}.drc-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-bottom:12px}@media(max-width:860px){.drc-facts{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:720px){.drc-status-grid,.drc-grid,.drc-facts{grid-template-columns:1fr}.drc-facts>span:first-child{grid-column:auto}.drc-settings header,.drc-completion-head{display:grid}.drc-step-head{grid-template-columns:1fr}.drc-step-head>span{margin-bottom:2px}}`

function installStyles(): () => void {
  const id = 'dsh-radeon-cloud'
  if (document.querySelector(`style[data-plugin-css="${id}"]`) !== null) return () => {}
  const style = document.createElement('style')
  style.dataset.pluginCss = id
  style.textContent = CSS
  document.head.appendChild(style)
  return () => { style.remove() }
}

export const inject = ['slots', 'locale']
export function apply(ctx: ClientContext): void {
  ctx.effect(installStyles, 'dsh-radeon-cloud: styles')
  ctx.effect(() => ctx.locale.register(NS, { en, zh }), 'dsh-radeon-cloud: locale')
  const t = ctx.locale.bind(NS)
  ctx.slots.inject('settings.section', () => ctx.slots.register({
    name: 'settings.section', id: 'radeon-cloud', order: 34, label: () => t('nav'), inject: () => ({ t }),
  }, SettingsSection))
}
