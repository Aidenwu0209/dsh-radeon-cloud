/** Radeon Cloud Connect profile bundle for DeepSeek Harness. */

import type { Context } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-settings'
import type {} from '@deepseek-ai/dsh-skill'
import type {} from '@deepseek-ai/dsh-subprocess'
import type {} from '@deepseek-ai/dsh-tools'
import {
  Config,
  RADEON_CLOUD_SETTINGS_NAMESPACE,
  resolveConfig,
  type RadeonCloudConfig,
} from './config.js'
import { loadRadeonCloudSkill } from './skills.js'
import { createRadeonCloudTools } from './tools.js'
import { installRadeonCloudWeb, RadeonCloudWebBackend } from './web.js'

export const name = 'dsh-radeon-cloud'
export const inject = ['tools', 'skills', 'subprocess', 'settings']
export { Config }

/** Register live Settings, onboarding skill, native tools, and the optional Web experience. */
export async function apply(ctx: Context, config: RadeonCloudConfig = {}): Promise<() => void> {
  const settings = ctx.settings.register(RADEON_CLOUD_SETTINGS_NAMESPACE, Config, {
    base: config,
    applies: 'live',
    validate: value => { resolveConfig(value) },
  })
  const disposers: Array<() => void> = []
  try {
    disposers.push(ctx.skills.register(await loadRadeonCloudSkill()))
    const updateEndpoint = async (endpoint: { host: string; port: number; user: string }): Promise<void> => {
      await settings.update(endpoint)
    }
    for (const tool of createRadeonCloudTools(ctx, () => resolveConfig(settings.get()), updateEndpoint)) {
      disposers.push(ctx.tools.register(tool))
    }
    installRadeonCloudWeb(ctx, new RadeonCloudWebBackend(ctx, settings))
    ctx.logger.info('dsh-radeon-cloud ready: guided Web onboarding, 1 skill, and 3 native tools')
  } catch (error) {
    for (const dispose of disposers.reverse()) dispose()
    throw error
  }
  return () => { for (const dispose of disposers.reverse()) dispose() }
}
