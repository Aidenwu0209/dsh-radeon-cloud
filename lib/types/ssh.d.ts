/** Safe parsing, key preparation, managed SSH configuration, and connection probing. */
import type { Context } from '@deepseek-ai/cordis';
import type { ResolvedRadeonCloudConfig } from './config.js';
/** Validated endpoint parsed from the Radeon Cloud SSH access panel. */
export interface SshEndpoint {
    host: string;
    port: number;
    user: string;
}
export type ConnectionState = 'ready' | 'not-configured' | 'unreachable' | 'authentication-failed' | 'host-key-failed' | 'error';
/** Result of a bounded SSH readiness probe. */
export interface ConnectionProbe {
    state: ConnectionState;
    message: string;
}
/** Local runtime and onboarding state safe to show in the browser. */
export interface RadeonCloudStatus {
    sshAvailable: boolean;
    sshKeygenAvailable: boolean;
    keyPrepared: boolean;
    publicKey?: string;
    configInstalled: boolean;
}
/** Parse a copied SSH command, access block, or `user@host:port` value without executing it. */
export declare function parseSshAccess(raw: string): SshEndpoint;
/** Create the dedicated passwordless key if absent, preserving any existing key. */
export declare function prepareSshKey(ctx: Context, config: ResolvedRadeonCloudConfig, signal?: AbortSignal): Promise<string>;
/** Remove one plugin-owned Host block while preserving all user-authored SSH configuration. */
export declare function removeManagedBlock(source: string, alias: string): string;
/** Render the only section this plugin owns in `~/.ssh/config`. */
export declare function renderManagedBlock(config: ResolvedRadeonCloudConfig, endpoint: SshEndpoint): string;
/** Install or replace the plugin-owned alias and retain a last-version backup. */
export declare function installSshConfig(config: ResolvedRadeonCloudConfig, endpoint: SshEndpoint): Promise<{
    configPath: string;
    backupPath?: string;
}>;
/** Inspect whether the key and this alias's managed block already exist. */
export declare function inspectLocalStatus(ctx: Context, config: ResolvedRadeonCloudConfig): Promise<RadeonCloudStatus>;
/** Test passwordless connectivity through the managed alias without running user content remotely. */
export declare function probeConnection(ctx: Context, config: ResolvedRadeonCloudConfig, signal?: AbortSignal): Promise<ConnectionProbe>;
//# sourceMappingURL=ssh.d.ts.map