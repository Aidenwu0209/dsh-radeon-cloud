# Radeon Cloud Connect for DeepSeek Harness

`dsh-radeon-cloud` turns the local half of Radeon Cloud SSH onboarding into a guided DeepSeek Harness workflow. The user signs in, copies a public key into the cloud profile, and pastes the instance's SSH access text. The plugin handles key preparation, safe SSH alias management, and connection verification.

## Product promise

The normal path has three steps in **Settings → Radeon Cloud**:

1. Open the AMD developer program and launch an SSH-enabled cloud instance.
2. Generate and copy a dedicated public key. The private key never leaves the local computer.
3. Paste the complete `SSH access` block. The plugin extracts the endpoint, writes `ssh radeon-cloud`, and tests the connection.

After a successful probe, the page presents one explicit completion card instead of leaving the user to interpret setup states. It verifies the remote GPU/ROCm runtime, shows the last verification time and latency, and provides copyable `ssh radeon-cloud` and Agent instructions for immediate use.

The plugin also contributes one guided skill and three native tools:

- `radeon_cloud_prepare` creates or reuses the dedicated local key.
- `radeon_cloud_configure` parses copied access text, installs the alias, and probes it.
- `radeon_cloud_status` reports local readiness and can retest the connection.

Both connection tools return bounded, read-only runtime facts such as GPU architecture and ROCm availability so an Agent can decide whether the cloud environment is actually ready for work.

## Local installation

From this checkout:

```bash
pnpm install
pnpm run check
npx @deepseek-ai/dsh plugin --profile web add .
npx @deepseek-ai/dsh web
```

Open **Settings → Radeon Cloud**. The default alias is:

```bash
ssh radeon-cloud
```

GitHub installation becomes available after this repository is published with committed `lib/` artifacts:

```bash
npx @deepseek-ai/dsh plugin --profile web add "github:Aidenwu0209/dsh-radeon-cloud#main"
```

## Accepted access text

The parser accepts the common command:

```text
ssh rocm@203.0.113.10 -p 30407
```

It also accepts a copied block containing `Host`, `Port`, and optional `User` labels. The pasted text is parsed locally and is not stored verbatim.

## Safety

- Existing private keys are never overwritten.
- The plugin owns only a clearly marked section of `~/.ssh/config`.
- Its managed exact alias is placed before stale duplicate aliases, because OpenSSH keeps the first value it encounters. Unowned blocks remain intact.
- The previous config is copied to `config.dsh-radeon-cloud.bak` before replacement.
- Endpoint fields are validated before rendering; pasted SSH options or commands are never copied into the config.
- Host checking uses OpenSSH `accept-new`; it is never disabled.
- Account login, verification, credit redemption, instance lifecycle, and billing remain user-controlled actions.

## Scope

This first release automates the local SSH setup after the cloud account and instance exist. Radeon Cloud may require a user to enable SSH or start the SSH server inside its authenticated notebook environment; the plugin reports that state as unreachable instead of pretending the setup succeeded.

`dsh-radeon-cloud` is an independent community plugin and is not affiliated with or endorsed by AMD or DeepSeek.

## Development

```bash
pnpm run test
pnpm run build
pnpm run check
```

Requires Node.js `^22.19.0 || >=24.0.0`, pnpm 11, and OpenSSH Client. Licensed under MIT.
