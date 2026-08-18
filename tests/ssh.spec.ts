import { describe, expect, it } from 'vitest'
import { resolveConfig } from '../src/config.js'
import {
  mergeManagedBlock,
  parseRemoteEnvironment,
  parseSshAccess,
  removeManagedBlock,
  renderManagedBlock,
} from '../src/ssh.js'

describe('Radeon Cloud SSH access parser', () => {
  it('parses the copied command shown by the cloud console', () => {
    expect(parseSshAccess('Connect  ssh rocm@36.150.116.220 -p 30407')).toEqual({
      host: '36.150.116.220',
      port: 30407,
      user: 'rocm',
    })
  })

  it('parses labelled fields in any supported order', () => {
    expect(parseSshAccess('SSH access\nPort: 2222\nUser: developer\nHost: gpu.example.com')).toEqual({
      host: 'gpu.example.com',
      port: 2222,
      user: 'developer',
    })
  })

  it('parses a compact endpoint and defaults the common Radeon user', () => {
    expect(parseSshAccess('gpu.example.com:30407\nHost: gpu.example.com\nPort: 30407')).toEqual({
      host: 'gpu.example.com',
      port: 30407,
      user: 'rocm',
    })
  })

  it('rejects incomplete and injected host values', () => {
    expect(() => parseSshAccess('Host: gpu.example.com')).toThrow(/both host and port/)
    expect(() => parseSshAccess('Host: gpu.example.com/evil\nPort: 22')).toThrow(/hostname or IP/)
  })
})

describe('managed SSH block', () => {
  it('renders only validated endpoint fields', () => {
    const block = renderManagedBlock(resolveConfig(), { host: 'gpu.example.com', port: 30407, user: 'rocm' })
    expect(block).toContain('Host radeon-cloud')
    expect(block).toContain('StrictHostKeyChecking accept-new')
    expect(block).toContain('IdentitiesOnly yes')
    expect(block).not.toContain('ProxyCommand')
  })

  it('replaces only its own marked section', () => {
    const source = [
      'Host personal',
      '  HostName personal.example.com',
      '',
      '# >>> dsh-radeon-cloud:radeon-cloud >>>',
      'Host radeon-cloud',
      '  HostName old.example.com',
      '# <<< dsh-radeon-cloud:radeon-cloud <<<',
      '',
      'Host work',
      '  HostName work.example.com',
      '',
    ].join('\n')
    expect(removeManagedBlock(source, 'radeon-cloud')).toBe([
      'Host personal',
      '  HostName personal.example.com',
      '',
      'Host work',
      '  HostName work.example.com',
    ].join('\n'))
  })

  it('places the managed alias before an unmanaged duplicate so the current endpoint wins', () => {
    const config = resolveConfig()
    const source = ['Host radeon-cloud', '  HostName stale.example.com', '  Port 2222'].join('\n')
    const merged = mergeManagedBlock(source, config, { host: 'gpu.example.com', port: 30407, user: 'rocm' })
    expect(merged.indexOf('HostName gpu.example.com')).toBeLessThan(merged.indexOf('HostName stale.example.com'))
    expect(merged).toContain(source)
  })
})

describe('remote GPU readiness output', () => {
  it('parses the bounded runtime facts shown in the completion state', () => {
    expect(parseRemoteEnvironment([
      'DSH_RC_READY=1',
      'DSH_RC_USER=root',
      'DSH_RC_HOST=u-example',
      'DSH_RC_PYTHON=Python 3.12.3',
      'DSH_RC_ROCMINFO=1',
      'DSH_RC_GPU_ARCH=gfx1100',
      'DSH_RC_ROCM_SMI=1',
    ].join('\n'))).toEqual({
      user: 'root',
      hostname: 'u-example',
      pythonVersion: 'Python 3.12.3',
      rocminfoAvailable: true,
      rocmSmiAvailable: true,
      gpuArch: 'gfx1100',
    })
  })

  it('requires the fixed readiness marker and ignores unsafe display values', () => {
    expect(parseRemoteEnvironment('DSH_RC_ROCMINFO=1')).toBeUndefined()
    expect(parseRemoteEnvironment('DSH_RC_READY=1\nDSH_RC_HOST=<script>\nDSH_RC_ROCMINFO=0\nDSH_RC_ROCM_SMI=0')).toEqual({
      rocminfoAvailable: false,
      rocmSmiAvailable: false,
    })
  })
})
