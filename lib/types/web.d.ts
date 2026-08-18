/** Same-origin Web backend for the Radeon Cloud Connect onboarding page. */
import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Context } from '@deepseek-ai/cordis';
import { type SettingsScope } from '@deepseek-ai/dsh-settings';
import { type RadeonCloudConfig } from './config.js';
import { type ConnectionProbe } from './ssh.js';
export declare const SETTINGS_ROUTE = "/_dsh/radeon-cloud/settings";
export interface RadeonCloudSettingsSnapshot {
    schemaVersion: 1;
    writable: boolean;
    settings: {
        value: RadeonCloudConfig;
        revision: number;
        applies: 'live';
    };
    runtime: {
        sshAvailable: boolean;
        sshKeygenAvailable: boolean;
        keyPrepared: boolean;
        publicKey?: string;
        configInstalled: boolean;
    };
    endpoint: {
        configured: boolean;
        alias: string;
        host?: string;
        port?: number;
        user?: string;
    };
    probe?: ConnectionProbe;
    release: {
        pluginVersion: string;
        productName: string;
    };
}
export declare class RadeonCloudWebBackend {
    private readonly ctx;
    private readonly settings;
    private lastProbe?;
    constructor(ctx: Context, settings: SettingsScope<RadeonCloudConfig>);
    snapshot(probe?: ConnectionProbe): Promise<RadeonCloudSettingsSnapshot>;
    handle(req: IncomingMessage, res: ServerResponse): Promise<void>;
}
/** Mount the Web-only route without making webServer mandatory in headless profiles. */
export declare function installRadeonCloudWeb(ctx: Context, backend: RadeonCloudWebBackend): void;
//# sourceMappingURL=web.d.ts.map