---
name: radeon-cloud-connect
description: Connect DeepSeek Harness to Radeon Cloud from copied SSH access text.
license: MIT
compatibility: DeepSeek Harness Web or headless profile with OpenSSH Client.
---

# Radeon Cloud Connect

Use this skill when the user wants to set up, reconnect, inspect, or
troubleshoot a Radeon Cloud SSH development environment.

The user owns authenticated account actions. Never request their password,
verification code, redemption link, cloud token, or private SSH key. They must
register or sign in, redeem credit, save a public key, and launch or stop a
billable instance themselves. You can explain those actions, but do not claim
they happened without evidence from the user or the authenticated console.

For first-time setup:

1. Call `radeon_cloud_prepare`. Give the returned public key to the user and
   ask them to save it under Radeon Cloud **Profile → SSH Public Key**. The
   private key path may be named, but private key content must never be read,
   printed, copied, or uploaded.
2. Ask the user to launch an instance with **SSH Access** enabled and ensure
   its SSH server is running. Radeon Cloud controls this remote lifecycle; do
   not infer readiness from a template or notebook page alone.
3. Ask the user to copy the complete **SSH access** block. Pass it unchanged to
   `radeon_cloud_configure`. The tool parses only user, host, and port, creates
   the managed `radeon-cloud` alias, preserves the rest of `~/.ssh/config`, and
   performs a bounded readiness probe.
4. Read the returned connection state. `ready` is the only successful outcome.
   For `authentication-failed`, have the user verify that the exact public key
   is saved in the active Radeon Cloud profile. For `unreachable`, verify that
   the instance and its SSH server are running and that the copied endpoint has
   not expired or changed. Do not weaken host-key checking.

For an existing setup, call `radeon_cloud_status` with
`testConnection: true`. Reconfigure only when the endpoint changed or the
managed alias is missing.

After the connection is ready, use the normal approved shell workflow with
`ssh radeon-cloud` for remote development. Check each command's exit status.
Do not stop instances, delete cloud data, change billing, or expose services
unless the user explicitly requests that separate action.
