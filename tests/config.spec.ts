import { homedir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  DEFAULT_ALIAS,
  DEFAULT_CONNECT_TIMEOUT_SECONDS,
  DEFAULT_REMOTE_USER,
  resolveConfig,
  resolveKeyPath,
} from '../src/config.js'

describe('Radeon Cloud configuration', () => {
  it('materializes safe onboarding defaults', () => {
    expect(resolveConfig()).toMatchObject({
      alias: DEFAULT_ALIAS,
      connectTimeoutSeconds: DEFAULT_CONNECT_TIMEOUT_SECONDS,
      host: '',
      port: 0,
      user: DEFAULT_REMOTE_USER,
    })
  })

  it('resolves the generated key under the user home', () => {
    expect(resolveKeyPath('.ssh/custom-radeon-key')).toBe(join(homedir(), '.ssh', 'custom-radeon-key'))
  })

  it('rejects paths outside the user home', () => {
    expect(() => resolveKeyPath('../outside')).toThrow(/inside the user home/)
  })

  it('rejects SSH-config syntax in an alias', () => {
    expect(() => resolveConfig({ alias: 'radeon-cloud\nProxyCommand bad' })).toThrow(/alias/)
  })

  it('requires host and port to be configured together', () => {
    expect(() => resolveConfig({ host: 'gpu.example.com' })).toThrow(/both be configured/)
    expect(() => resolveConfig({ port: 30407 })).toThrow(/both be configured/)
  })
})
