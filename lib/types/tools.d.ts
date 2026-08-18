/** Native DeepSeek Harness tools for passwordless Radeon Cloud onboarding. */
import type { Context } from '@deepseek-ai/cordis';
import { type ToolDefinition } from '@deepseek-ai/dsh-tools';
import type { ResolvedRadeonCloudConfig } from './config.js';
import { type SshEndpoint } from './ssh.js';
type UpdateEndpoint = (endpoint: SshEndpoint) => Promise<void>;
/** Build all Radeon Cloud onboarding tools. */
export declare function createRadeonCloudTools(ctx: Context, readConfig: () => ResolvedRadeonCloudConfig, updateEndpoint: UpdateEndpoint): ToolDefinition[];
export {};
//# sourceMappingURL=tools.d.ts.map