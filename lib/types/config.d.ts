/** User-editable SSH defaults and the last configured Radeon Cloud endpoint. */
import type Schema from '@deepseek-ai/schemastery';
/** Settings namespace owned by this plugin. */
export declare const RADEON_CLOUD_SETTINGS_NAMESPACE: import("@deepseek-ai/dsh-settings").SettingsNamespace;
export declare const DEFAULT_ALIAS = "radeon-cloud";
export declare const DEFAULT_KEY_PATH = ".ssh/dsh_radeon_cloud_ed25519";
export declare const DEFAULT_SSH_PATH = "ssh";
export declare const DEFAULT_SSH_KEYGEN_PATH = "ssh-keygen";
export declare const DEFAULT_CONNECT_TIMEOUT_SECONDS = 12;
export declare const DEFAULT_REMOTE_USER = "rocm";
/** Persisted plugin configuration. Endpoint fields stay blank until onboarding completes. */
export interface RadeonCloudConfig {
    alias?: string;
    keyPath?: string;
    sshPath?: string;
    sshKeygenPath?: string;
    connectTimeoutSeconds?: number;
    host?: string;
    port?: number;
    user?: string;
}
/** Validated runtime configuration with all defaults materialized. */
export interface ResolvedRadeonCloudConfig {
    alias: string;
    keyPath: string;
    sshPath: string;
    sshKeygenPath: string;
    connectTimeoutSeconds: number;
    host: string;
    port: number;
    user: string;
}
/** Schemastery configuration surfaced through DSH Settings. */
export declare const Config: Schema<RadeonCloudConfig>;
/** Validate a safe OpenSSH host alias. */
export declare function validateAlias(raw: string): string;
/** Validate a remote login username. */
export declare function validateUser(raw: string): string;
/** Validate a hostname or IP without accepting SSH-config syntax. */
export declare function validateHost(raw: string): string;
/** Validate a TCP port, with zero reserved for an unconfigured endpoint. */
export declare function validatePort(raw: number, allowUnconfigured?: boolean): number;
/** Resolve a user-controlled key path while keeping generated keys inside the user's home directory. */
export declare function resolveKeyPath(raw: string): string;
/** Validate and materialize one configuration generation. */
export declare function resolveConfig(config?: RadeonCloudConfig): ResolvedRadeonCloudConfig;
//# sourceMappingURL=config.d.ts.map