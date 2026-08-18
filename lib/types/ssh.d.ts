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
/** Read-only facts collected from the connected Radeon Cloud runtime. */
export interface RemoteEnvironment {
    user?: string;
    hostname?: string;
    pythonVersion?: string;
    rocminfoAvailable: boolean;
    rocmSmiAvailable: boolean;
    gpuArch?: string;
}
/** Result of a bounded SSH readiness probe. */
export interface ConnectionProbe {
    state: ConnectionState;
    message: string;
    checkedAt: string;
    latencyMs: number;
    environment?: RemoteEnvironment;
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
/** Put the managed exact alias first so stale user-authored duplicates cannot win OpenSSH's first-value resolution. */
export declare function mergeManagedBlock(source: string, config: ResolvedRadeonCloudConfig, endpoint: SshEndpoint): string;
/** Install or replace the plugin-owned alias and retain a last-version backup. */
export declare function installSshConfig(config: ResolvedRadeonCloudConfig, endpoint: SshEndpoint): Promise<{
    configPath: string;
    backupPath?: string;
}>;
/** Inspect whether the key and this alias's managed block already exist. */
export declare function inspectLocalStatus(ctx: Context, config: ResolvedRadeonCloudConfig): Promise<RadeonCloudStatus>;
export declare const REMOTE_READINESS_COMMAND: string;
/** Parse the fixed, non-secret markers emitted by the read-only remote readiness command. */
export declare function parseRemoteEnvironment(output: string): RemoteEnvironment | undefined;
/** Test passwordless connectivity and collect bounded, read-only GPU runtime facts. */
export declare function probeConnection(ctx: Context, config: ResolvedRadeonCloudConfig, signal?: AbortSignal): Promise<ConnectionProbe>;
//# sourceMappingURL=ssh.d.ts.map