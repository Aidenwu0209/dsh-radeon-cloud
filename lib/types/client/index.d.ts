/** Guided Radeon Cloud Connect section for DeepSeek Harness Web Settings. */
import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client';
declare const en: {
    readonly nav: "Radeon Cloud";
    readonly title: "Radeon Cloud Connect";
    readonly intro: "From account to a working SSH alias in three guided steps.";
    readonly localOnly: "Private keys stay on this computer. Only the public key is shown for copying; copied access text is parsed locally and is never stored verbatim.";
    readonly statusKey: "SSH key";
    readonly statusAlias: "Local alias";
    readonly statusConnection: "Connection";
    readonly ready: "Ready";
    readonly missing: "Not ready";
    readonly unknown: "Not tested";
    readonly step1: "01";
    readonly accountTitle: "Register and start an instance";
    readonly accountBody: "Join the AMD developer program, redeem available cloud credit, then launch an SSH-enabled Radeon Cloud instance.";
    readonly openProgram: "Open AMD developer program";
    readonly cloudGuide: "Cloud access overview";
    readonly step2: "02";
    readonly keyTitle: "Prepare your SSH key";
    readonly keyBody: "Generate a dedicated key, copy the public half, and save it under Radeon Cloud → Profile → SSH Public Key.";
    readonly prepareKey: "Prepare SSH key";
    readonly preparing: "Preparing…";
    readonly copyKey: "Copy public key";
    readonly copied: "Public key copied.";
    readonly copyFailed: "Copy was blocked. Select the key text and copy it manually.";
    readonly step3: "03";
    readonly connectTitle: "Paste SSH access and connect";
    readonly connectBody: "Copy the complete SSH access panel from the running instance. The plugin extracts user, host, and port, writes the alias, and tests it.";
    readonly accessLabel: "SSH access text";
    readonly accessPlaceholder: "ssh rocm@203.0.113.10 -p 30407\n\nor paste the full Host / Port / User block";
    readonly connect: "Configure and test";
    readonly connecting: "Connecting…";
    readonly testAgain: "Test again";
    readonly testing: "Testing…";
    readonly configuredAs: "Configured alias";
    readonly endpoint: "Endpoint";
    readonly probeReady: "Connection ready. DeepSeek Harness can now use ssh radeon-cloud.";
    readonly probeNotConfigured: "Paste the Radeon Cloud SSH access block first.";
    readonly probeUnreachable: "The endpoint is not reachable yet. Confirm that the instance and its SSH server are running.";
    readonly probeAuth: "The endpoint is reachable, but Radeon Cloud rejected this SSH key. Confirm that the displayed public key is saved in the active profile.";
    readonly probeHostKey: "SSH host-key verification failed. Inspect the saved known_hosts entry before retrying.";
    readonly advanced: "Advanced local settings";
    readonly alias: "SSH alias";
    readonly keyPath: "Key path inside your home directory";
    readonly sshPath: "ssh executable";
    readonly keygenPath: "ssh-keygen executable";
    readonly timeout: "Connection timeout (seconds)";
    readonly save: "Save settings";
    readonly saving: "Saving…";
    readonly saved: "Settings saved.";
    readonly loading: "Loading Radeon Cloud status…";
    readonly refresh: "Refresh";
    readonly readOnly: "The active DSH Settings provider is read-only.";
};
type LocaleKey = keyof typeof en;
declare module '@deepseek-ai/dsh-client-ui-slots' {
    interface LocaleNamespaceMap {
        'radeon-cloud': LocaleKey;
    }
}
export declare const inject: string[];
export declare function apply(ctx: ClientContext): void;
export {};
//# sourceMappingURL=index.d.ts.map