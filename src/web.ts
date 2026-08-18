/** Same-origin Web backend for the Radeon Cloud Connect onboarding page. */

import type { IncomingMessage, ServerResponse } from 'node:http'
import type { Context } from '@deepseek-ai/cordis'
import { SettingsConflictError, type SettingsDescriptor, type SettingsScope } from '@deepseek-ai/dsh-settings'
import type {} from '@deepseek-ai/dsh-host-webserver'
import {
  RADEON_CLOUD_SETTINGS_NAMESPACE,
  resolveConfig,
  type RadeonCloudConfig,
} from './config.js'
import {
  inspectLocalStatus,
  installSshConfig,
  parseSshAccess,
  prepareSshKey,
  probeConnection,
  type ConnectionProbe,
} from './ssh.js'
import { PLUGIN_VERSION, PRODUCT_NAME } from './version.js'

export const SETTINGS_ROUTE = '/_dsh/radeon-cloud/settings'

export interface RadeonCloudSettingsSnapshot {
  schemaVersion: 1
  writable: boolean
  settings: { value: RadeonCloudConfig; revision: number; applies: 'live' }
  runtime: {
    sshAvailable: boolean
    sshKeygenAvailable: boolean
    keyPrepared: boolean
    publicKey?: string
    configInstalled: boolean
  }
  endpoint: { configured: boolean; alias: string; host?: string; port?: number; user?: string }
  probe?: ConnectionProbe
  release: { pluginVersion: string; productName: string }
}

type RequestBody =
  | { action: 'save'; expectedRevision: number; value: RadeonCloudConfig }
  | { action: 'prepareKey' }
  | { action: 'configure'; expectedRevision: number; accessText: string }
  | { action: 'probe' }

interface JsonFailure { ok: false; error: { code: string; message: string } }
interface JsonSuccess<T> { ok: true; value: T }

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function descriptorOf(ctx: Context): SettingsDescriptor {
  const descriptor = ctx.settings.describe({ redactSecrets: true }).find(row => row.ns === RADEON_CLOUD_SETTINGS_NAMESPACE)
  if (descriptor === undefined) throw new Error('Radeon Cloud Settings namespace is not registered')
  return descriptor
}

function responseJson<T>(res: ServerResponse, status: number, body: JsonSuccess<T> | JsonFailure): void {
  const bytes = Buffer.from(JSON.stringify(body))
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Content-Length', String(bytes.length))
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Content-Security-Policy', "default-src 'none'; frame-ancestors 'none'")
  res.writeHead(status)
  res.end(bytes)
}

function fail(res: ServerResponse, status: number, code: string, message: string): void {
  responseJson(res, status, { ok: false, error: { code, message } })
}

function localSocket(req: IncomingMessage): boolean {
  const address = req.socket.remoteAddress
  return address === '127.0.0.1' || address === '::1' || address === '::ffff:127.0.0.1'
}

function sameOriginPost(req: IncomingMessage): boolean {
  if (req.headers['sec-fetch-site'] === 'cross-site') return false
  const origin = req.headers.origin
  if (origin === undefined) return req.headers['sec-fetch-site'] === 'same-origin' || req.headers['sec-fetch-site'] === 'same-site' || req.headers['sec-fetch-site'] === 'none'
  const host = req.headers.host
  if (host === undefined) return false
  try {
    const parsed = new URL(origin)
    return (parsed.protocol === 'http:' || parsed.protocol === 'https:') && parsed.host === host
  } catch {
    return false
  }
}

async function readJson(req: IncomingMessage, maxBytes = 64 * 1024): Promise<unknown> {
  const contentType = req.headers['content-type']?.split(';', 1)[0]?.trim().toLowerCase()
  if (contentType !== 'application/json') throw new TypeError('Content-Type must be application/json')
  const chunks: Buffer[] = []
  let size = 0
  for await (const chunk of req) {
    const bytes = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)
    size += bytes.length
    if (size > maxBytes) throw new RangeError(`request body exceeds ${String(maxBytes)} bytes`)
    chunks.push(bytes)
  }
  if (chunks.length === 0) throw new TypeError('request body is empty')
  return JSON.parse(Buffer.concat(chunks).toString('utf8')) as unknown
}

function revision(value: unknown): number {
  if (!Number.isSafeInteger(value) || (value as number) < 0) throw new TypeError('expectedRevision must be a non-negative integer')
  return value as number
}

function parseRequest(value: unknown): RequestBody {
  if (!isRecord(value) || typeof value.action !== 'string') throw new TypeError('request action is required')
  if (value.action === 'save') {
    if (!isRecord(value.value)) throw new TypeError('save.value must be an object')
    return { action: 'save', expectedRevision: revision(value.expectedRevision), value: value.value as RadeonCloudConfig }
  }
  if (value.action === 'prepareKey' || value.action === 'probe') return { action: value.action }
  if (value.action === 'configure') {
    if (typeof value.accessText !== 'string') throw new TypeError('configure.accessText must be a string')
    return { action: 'configure', expectedRevision: revision(value.expectedRevision), accessText: value.accessText }
  }
  throw new TypeError(`unsupported action: ${value.action}`)
}

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

export class RadeonCloudWebBackend {
  private lastProbe?: { endpointKey: string; value: ConnectionProbe }

  constructor(
    private readonly ctx: Context,
    private readonly settings: SettingsScope<RadeonCloudConfig>,
  ) {}

  async snapshot(probe?: ConnectionProbe): Promise<RadeonCloudSettingsSnapshot> {
    const descriptor = descriptorOf(this.ctx)
    const value = descriptor.value as RadeonCloudConfig
    const config = resolveConfig(value)
    const runtime = await inspectLocalStatus(this.ctx, config)
    const configured = config.host.length > 0 && config.port > 0
    const endpointKey = `${config.alias}|${config.user}@${config.host}:${String(config.port)}`
    if (probe !== undefined) this.lastProbe = { endpointKey, value: probe }
    const visibleProbe = probe ?? (this.lastProbe?.endpointKey === endpointKey ? this.lastProbe.value : undefined)
    return {
      schemaVersion: 1,
      writable: this.ctx.settings.writable,
      settings: { value, revision: descriptor.revision, applies: 'live' },
      runtime,
      endpoint: {
        configured,
        alias: config.alias,
        ...(configured ? { host: config.host, port: config.port, user: config.user } : {}),
      },
      ...(visibleProbe === undefined ? {} : { probe: visibleProbe }),
      release: { pluginVersion: PLUGIN_VERSION, productName: PRODUCT_NAME },
    }
  }

  async handle(req: IncomingMessage, res: ServerResponse): Promise<void> {
    if (!localSocket(req)) {
      fail(res, 403, 'local-only', 'Radeon Cloud Settings are writable from the local DSH Web application only')
      return
    }
    if (req.method === 'GET') {
      try {
        responseJson(res, 200, { ok: true, value: await this.snapshot() })
      } catch (error) {
        this.ctx.logger.warn('dsh-radeon-cloud Settings snapshot failed: %s', messageOf(error))
        fail(res, 503, 'settings-unavailable', 'Radeon Cloud Settings are unavailable')
      }
      return
    }
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'GET, POST')
      fail(res, 405, 'method-not-allowed', 'Use GET or POST')
      return
    }
    if (!sameOriginPost(req)) {
      fail(res, 403, 'origin-rejected', 'The request must originate from this DSH Web application')
      return
    }
    let request: RequestBody
    try {
      request = parseRequest(await readJson(req))
    } catch (error) {
      fail(res, error instanceof RangeError ? 413 : 400, 'invalid-request', messageOf(error))
      return
    }
    try {
      let probe: ConnectionProbe | undefined
      if (request.action === 'save') {
        resolveConfig(request.value)
        await this.ctx.settings.replace(RADEON_CLOUD_SETTINGS_NAMESPACE, request.value as object, request.expectedRevision)
      } else if (request.action === 'prepareKey') {
        await prepareSshKey(this.ctx, resolveConfig(this.settings.get()))
      } else if (request.action === 'configure') {
        const endpoint = parseSshAccess(request.accessText)
        await this.ctx.settings.update(RADEON_CLOUD_SETTINGS_NAMESPACE, endpoint, request.expectedRevision)
        const config = resolveConfig(this.settings.get())
        await prepareSshKey(this.ctx, config)
        await installSshConfig(config, endpoint)
        probe = await probeConnection(this.ctx, config)
      } else {
        probe = await probeConnection(this.ctx, resolveConfig(this.settings.get()))
      }
      responseJson(res, 200, { ok: true, value: await this.snapshot(probe) })
    } catch (error) {
      const conflict = error instanceof SettingsConflictError
      this.ctx.logger.warn('dsh-radeon-cloud Web action=%s failed: %s', request.action, messageOf(error))
      fail(res, conflict ? 409 : 400, conflict ? 'settings-conflict' : 'request-rejected', messageOf(error))
    }
  }
}

/** Mount the Web-only route without making webServer mandatory in headless profiles. */
export function installRadeonCloudWeb(ctx: Context, backend: RadeonCloudWebBackend): void {
  ctx.inject(['webServer'], webCtx => {
    webCtx.effect(() => webCtx.webServer.register({
      kind: 'exact',
      path: SETTINGS_ROUTE,
      handler: (req, res) => backend.handle(req, res),
    }), 'dsh-radeon-cloud: Web Settings route')
  })
}
