import { describe, expect, it } from 'vitest'
import { resolveConfig } from '../src/config.js'
import { parseSshAccess, removeManagedBlock, renderManagedBlock } from '../src/ssh.js'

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
})
