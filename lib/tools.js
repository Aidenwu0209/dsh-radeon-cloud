/** Native DeepSeek Harness tools for passwordless Radeon Cloud onboarding. */
import { defineTool } from '@deepseek-ai/dsh-tools';
import { inspectLocalStatus, installSshConfig, parseSshAccess, prepareSshKey, probeConnection, } from './ssh.js';
function prepareTool(ctx, readConfig) {
    return defineTool({
        name: 'radeon_cloud_prepare',
        description: 'Prepare a dedicated passwordless SSH key for Radeon Cloud without replacing existing keys. Return the public key for the user to copy into their authenticated Radeon Cloud profile.',
        parameters: {},
        output: {
            schema: {
                type: 'object',
                additionalProperties: false,
                properties: {
                    publicKey: { type: 'string', required: true },
                    privateKeyPath: { type: 'string', required: true },
                    nextStep: { type: 'string', required: true },
                },
            },
            render: (_args, value) => [{
                    type: 'text',
                    text: `SSH key ready. Copy this public key into Radeon Cloud → Profile → SSH Public Key:\n\n${value.publicKey}\n\n${value.nextStep}`,
                }],
        },
        async execute(_args, exec) {
            const config = readConfig();
            const publicKey = await prepareSshKey(ctx, config, exec.signal);
            return {
                publicKey,
                privateKeyPath: config.keyPath,
                nextStep: 'After the key is saved and an SSH-enabled instance is running, copy its complete SSH access block back here.',
            };
        },
    });
}
function configureTool(ctx, readConfig, updateEndpoint) {
    return defineTool({
        name: 'radeon_cloud_configure',
        description: 'Parse copied Radeon Cloud SSH access text, preserve the user SSH config, install a managed radeon-cloud alias, save the endpoint, and test passwordless connectivity. Use only after the user asks to connect this machine.',
        parameters: {
            accessText: {
                type: 'string',
                required: true,
                description: 'Complete text copied from the Radeon Cloud SSH access panel, such as an ssh user@host -p port command or Host/Port/User block.',
            },
        },
        output: {
            schema: {
                type: 'object',
                additionalProperties: false,
                properties: {
                    alias: { type: 'string', required: true },
                    host: { type: 'string', required: true },
                    port: { type: 'integer', required: true },
                    user: { type: 'string', required: true },
                    configPath: { type: 'string', required: true },
                    backupPath: { type: 'string' },
                    connectionState: { type: 'string', required: true },
                    message: { type: 'string', required: true },
                    gpuArch: { type: 'string' },
                    rocminfoAvailable: { type: 'boolean' },
                    rocmSmiAvailable: { type: 'boolean' },
                    latencyMs: { type: 'integer', required: true },
                    checkedAt: { type: 'string', required: true },
                },
            },
            render: (_args, value) => [{
                    type: 'text',
                    text: [
                        `Radeon Cloud alias ${value.alias} configured for ${value.user}@${value.host}:${String(value.port)}.`,
                        `Connection: ${value.connectionState} — ${value.message}`,
                        ...(value.gpuArch === undefined ? [] : [`GPU: ${value.gpuArch}`]),
                        ...(value.rocminfoAvailable === undefined ? [] : [`ROCm: ${value.rocminfoAvailable ? 'ready' : 'not detected'}`]),
                        `Verified in ${String(value.latencyMs)} ms at ${value.checkedAt}.`,
                    ].join('\n'),
                }],
        },
        async execute(args, exec) {
            const endpoint = parseSshAccess(args.accessText);
            const config = readConfig();
            await prepareSshKey(ctx, config, exec.signal);
            const installed = await installSshConfig(config, endpoint);
            await updateEndpoint(endpoint);
            const current = { ...config, ...endpoint };
            const probe = await probeConnection(ctx, current, exec.signal);
            return {
                alias: current.alias,
                ...endpoint,
                configPath: installed.configPath,
                ...(installed.backupPath === undefined ? {} : { backupPath: installed.backupPath }),
                connectionState: probe.state,
                message: probe.message,
                ...(probe.environment?.gpuArch === undefined ? {} : { gpuArch: probe.environment.gpuArch }),
                ...(probe.environment === undefined ? {} : {
                    rocminfoAvailable: probe.environment.rocminfoAvailable,
                    rocmSmiAvailable: probe.environment.rocmSmiAvailable,
                }),
                latencyMs: probe.latencyMs,
                checkedAt: probe.checkedAt,
            };
        },
    });
}
function statusTool(ctx, readConfig) {
    return defineTool({
        name: 'radeon_cloud_status',
        description: 'Inspect local OpenSSH, the dedicated Radeon Cloud key, managed alias, saved endpoint, and optionally test connectivity. This never changes SSH configuration.',
        parameters: {
            testConnection: { type: 'boolean', description: 'When true, make a bounded passwordless SSH readiness probe.' },
        },
        output: {
            schema: {
                type: 'object',
                additionalProperties: false,
                properties: {
                    alias: { type: 'string', required: true },
                    endpointConfigured: { type: 'boolean', required: true },
                    endpoint: { type: 'string' },
                    sshAvailable: { type: 'boolean', required: true },
                    sshKeygenAvailable: { type: 'boolean', required: true },
                    keyPrepared: { type: 'boolean', required: true },
                    configInstalled: { type: 'boolean', required: true },
                    connectionState: { type: 'string' },
                    message: { type: 'string' },
                    gpuArch: { type: 'string' },
                    rocminfoAvailable: { type: 'boolean' },
                    rocmSmiAvailable: { type: 'boolean' },
                    latencyMs: { type: 'integer' },
                    checkedAt: { type: 'string' },
                },
            },
            render: (_args, value) => [{
                    type: 'text',
                    text: [
                        `Alias: ${value.alias}`,
                        `Endpoint: ${value.endpoint ?? 'not configured'}`,
                        `OpenSSH: ${value.sshAvailable ? 'ready' : 'missing'}`,
                        `Key: ${value.keyPrepared ? 'ready' : 'missing'}`,
                        `SSH config: ${value.configInstalled ? 'ready' : 'missing'}`,
                        ...(value.connectionState === undefined ? [] : [`Connection: ${value.connectionState} — ${value.message ?? ''}`]),
                        ...(value.gpuArch === undefined ? [] : [`GPU: ${value.gpuArch}`]),
                        ...(value.rocminfoAvailable === undefined ? [] : [`ROCm: ${value.rocminfoAvailable ? 'ready' : 'not detected'}`]),
                        ...(value.latencyMs === undefined ? [] : [`Verified in ${String(value.latencyMs)} ms at ${value.checkedAt ?? 'unknown time'}.`]),
                    ].join('\n'),
                }],
        },
        async execute(args, exec) {
            const config = readConfig();
            const local = await inspectLocalStatus(ctx, config);
            const endpointConfigured = config.host.length > 0 && config.port > 0;
            const probe = args.testConnection === true ? await probeConnection(ctx, config, exec.signal) : undefined;
            return {
                alias: config.alias,
                endpointConfigured,
                ...(endpointConfigured ? { endpoint: `${config.user}@${config.host}:${String(config.port)}` } : {}),
                sshAvailable: local.sshAvailable,
                sshKeygenAvailable: local.sshKeygenAvailable,
                keyPrepared: local.keyPrepared,
                configInstalled: local.configInstalled,
                ...(probe === undefined ? {} : {
                    connectionState: probe.state,
                    message: probe.message,
                    ...(probe.environment?.gpuArch === undefined ? {} : { gpuArch: probe.environment.gpuArch }),
                    ...(probe.environment === undefined ? {} : {
                        rocminfoAvailable: probe.environment.rocminfoAvailable,
                        rocmSmiAvailable: probe.environment.rocmSmiAvailable,
                    }),
                    latencyMs: probe.latencyMs,
                    checkedAt: probe.checkedAt,
                }),
            };
        },
    });
}
/** Build all Radeon Cloud onboarding tools. */
export function createRadeonCloudTools(ctx, readConfig, updateEndpoint) {
    return [prepareTool(ctx, readConfig), configureTool(ctx, readConfig, updateEndpoint), statusTool(ctx, readConfig)];
}
//# sourceMappingURL=tools.js.map