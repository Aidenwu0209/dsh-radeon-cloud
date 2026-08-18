/** Radeon Cloud Connect profile bundle for DeepSeek Harness. */
import type { Context } from '@deepseek-ai/cordis';
import { Config, type RadeonCloudConfig } from './config.js';
export declare const name = "dsh-radeon-cloud";
export declare const inject: string[];
export { Config };
/** Register live Settings, onboarding skill, native tools, and the optional Web experience. */
export declare function apply(ctx: Context, config?: RadeonCloudConfig): Promise<() => void>;
//# sourceMappingURL=index.d.ts.map