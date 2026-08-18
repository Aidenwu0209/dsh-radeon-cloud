window.__ModuleLoader__.load({ id: "dsh-radeon-cloud", factory: (require) => {
var module = { exports: {} }; var exports = module.exports;
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.tsx
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);
var import_react = require("react");
var import_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
var import_jsx_runtime = require("react/jsx-runtime");
var NS = "radeon-cloud";
var SETTINGS_ROUTE = "/_dsh/radeon-cloud/settings";
var AMD_PROGRAM_URL = "https://developer.amd.com/ai-developer-program/";
var AMD_CLOUD_GUIDE = "https://www.amd.com/en/developer/resources/cloud-access.html";
var en = {
  nav: "Radeon Cloud",
  title: "Radeon Cloud Connect",
  intro: "From account to a working SSH alias in three guided steps.",
  localOnly: "Private keys stay on this computer. Only the public key is shown for copying; copied access text is parsed locally and is never stored verbatim.",
  statusKey: "SSH key",
  statusAlias: "Local alias",
  statusConnection: "Connection",
  statusGpu: "GPU / ROCm",
  ready: "Ready",
  missing: "Not ready",
  unknown: "Not tested",
  completeEyebrow: "READY TO USE",
  completeTitle: "Radeon Cloud is ready for GPU work",
  completeBody: "SSH, ROCm, and the remote GPU were verified. DeepSeek Harness can now send work through the managed alias.",
  partialEyebrow: "SSH READY",
  partialTitle: "Connected, but GPU readiness needs attention",
  partialBody: "The SSH path works, but ROCm or the GPU was not detected. Run the health check again after the runtime is ready.",
  factEndpoint: "Endpoint",
  factGpu: "GPU architecture",
  factRocm: "ROCm tools",
  factLatency: "SSH latency",
  factChecked: "Last verified",
  factReady: "Available",
  copyAgentPrompt: "Copy Agent prompt",
  agentPromptCopied: "Agent prompt copied.",
  copySshCommand: "Copy SSH command",
  sshCommandCopied: "SSH command copied.",
  runHealthCheck: "Run GPU health check",
  agentPrompt: "Connect through ssh {alias}, verify rocminfo and rocm-smi, then run my GPU task on Radeon Cloud.",
  step1: "01",
  accountTitle: "Register and start an instance",
  accountBody: "Join the AMD developer program, redeem available cloud credit, then launch an SSH-enabled Radeon Cloud instance.",
  openProgram: "Open AMD developer program",
  cloudGuide: "Cloud access overview",
  step2: "02",
  keyTitle: "Prepare your SSH key",
  keyBody: "Generate a dedicated key, copy the public half, and save it under Radeon Cloud \u2192 Profile \u2192 SSH Public Key.",
  prepareKey: "Prepare SSH key",
  preparing: "Preparing\u2026",
  copyKey: "Copy public key",
  copied: "Public key copied.",
  copyFailed: "Copy was blocked. Select the key text and copy it manually.",
  step3: "03",
  connectTitle: "Paste SSH access and connect",
  connectBody: "Copy the complete SSH access panel from the running instance. The plugin extracts user, host, and port, writes the alias, and tests it.",
  accessLabel: "SSH access text",
  accessPlaceholder: "ssh rocm@203.0.113.10 -p 30407\n\nor paste the full Host / Port / User block",
  connect: "Configure and test",
  connecting: "Connecting\u2026",
  testAgain: "Test again",
  testing: "Testing\u2026",
  configuredAs: "Configured alias",
  endpoint: "Endpoint",
  testingHint: "Testing the real SSH and GPU runtime. This can take up to {seconds} seconds.",
  probeReady: "Connection ready. DeepSeek Harness can now use ssh radeon-cloud.",
  probeNotConfigured: "Paste the Radeon Cloud SSH access block first.",
  probeUnreachable: "The endpoint is not reachable yet. Confirm that the instance and its SSH server are running.",
  probeAuth: "The endpoint is reachable, but Radeon Cloud rejected this SSH key. Confirm that the displayed public key is saved in the active profile.",
  probeHostKey: "SSH host-key verification failed. Inspect the saved known_hosts entry before retrying.",
  advanced: "Advanced local settings",
  alias: "SSH alias",
  keyPath: "Key path inside your home directory",
  sshPath: "ssh executable",
  keygenPath: "ssh-keygen executable",
  timeout: "Connection timeout (seconds)",
  save: "Save settings",
  saving: "Saving\u2026",
  saved: "Settings saved.",
  loading: "Loading Radeon Cloud status\u2026",
  refresh: "Refresh",
  readOnly: "The active DSH Settings provider is read-only."
};
var zh = {
  nav: "Radeon Cloud",
  title: "Radeon Cloud Connect",
  intro: "\u4ECE\u6CE8\u518C\u5230\u53EF\u7528 SSH \u522B\u540D\uFF0C\u53EA\u4FDD\u7559\u4E09\u4E2A\u5F15\u5BFC\u6B65\u9AA4\u3002",
  localOnly: "\u79C1\u94A5\u59CB\u7EC8\u7559\u5728\u8FD9\u53F0\u7535\u8111\u3002\u9875\u9762\u53EA\u5C55\u793A\u53EF\u590D\u5236\u7684\u516C\u94A5\uFF1B\u7C98\u8D34\u7684\u63A5\u5165\u6587\u672C\u53EA\u5728\u672C\u5730\u89E3\u6790\uFF0C\u4E0D\u4F1A\u539F\u6837\u4FDD\u5B58\u3002",
  statusKey: "SSH \u5BC6\u94A5",
  statusAlias: "\u672C\u5730\u522B\u540D",
  statusConnection: "\u8FDE\u63A5",
  statusGpu: "GPU / ROCm",
  ready: "\u5DF2\u5C31\u7EEA",
  missing: "\u672A\u5C31\u7EEA",
  unknown: "\u672A\u6D4B\u8BD5",
  completeEyebrow: "\u53EF\u4EE5\u5F00\u59CB\u4F7F\u7528",
  completeTitle: "Radeon Cloud \u5DF2\u5B8C\u5168\u8FDE\u63A5",
  completeBody: "\u5DF2\u5B9E\u9645\u9A8C\u8BC1 SSH\u3001ROCm \u548C\u8FDC\u7A0B GPU\u3002DeepSeek Harness \u73B0\u5728\u53EF\u4EE5\u901A\u8FC7\u53D7\u7BA1\u522B\u540D\u76F4\u63A5\u4E0B\u53D1\u4EFB\u52A1\u3002",
  partialEyebrow: "SSH \u5DF2\u8FDE\u63A5",
  partialTitle: "\u8FDE\u63A5\u6210\u529F\uFF0C\u4F46 GPU \u73AF\u5883\u4ECD\u9700\u68C0\u67E5",
  partialBody: "SSH \u94FE\u8DEF\u5DF2\u53EF\u7528\uFF0C\u4F46\u5C1A\u672A\u8BC6\u522B ROCm \u6216 GPU\u3002\u8BF7\u5728\u4E91\u7AEF\u8FD0\u884C\u73AF\u5883\u5C31\u7EEA\u540E\u91CD\u65B0\u81EA\u68C0\u3002",
  factEndpoint: "\u8FDC\u7A0B\u5B9E\u4F8B",
  factGpu: "GPU \u67B6\u6784",
  factRocm: "ROCm \u5DE5\u5177",
  factLatency: "SSH \u5EF6\u8FDF",
  factChecked: "\u6700\u8FD1\u9A8C\u8BC1",
  factReady: "\u53EF\u7528",
  copyAgentPrompt: "\u590D\u5236 Agent \u4F7F\u7528\u63D0\u793A",
  agentPromptCopied: "Agent \u4F7F\u7528\u63D0\u793A\u5DF2\u590D\u5236\u3002",
  copySshCommand: "\u590D\u5236 SSH \u547D\u4EE4",
  sshCommandCopied: "SSH \u547D\u4EE4\u5DF2\u590D\u5236\u3002",
  runHealthCheck: "\u8FD0\u884C GPU \u81EA\u68C0",
  agentPrompt: "\u8BF7\u901A\u8FC7 ssh {alias} \u8FDE\u63A5 Radeon Cloud\uFF0C\u5148\u68C0\u67E5 rocminfo \u548C rocm-smi\uFF0C\u7136\u540E\u5728\u4E91\u7AEF\u6267\u884C\u6211\u7684 GPU \u4EFB\u52A1\u3002",
  step1: "01",
  accountTitle: "\u6CE8\u518C\u5E76\u542F\u52A8\u5B9E\u4F8B",
  accountBody: "\u52A0\u5165 AMD \u5F00\u53D1\u8005\u8BA1\u5212\uFF0C\u9886\u53D6\u53EF\u7528\u4E91\u989D\u5EA6\uFF0C\u7136\u540E\u542F\u52A8\u5DF2\u5F00\u542F SSH Access \u7684 Radeon Cloud \u5B9E\u4F8B\u3002",
  openProgram: "\u6253\u5F00 AMD \u5F00\u53D1\u8005\u8BA1\u5212",
  cloudGuide: "\u67E5\u770B\u4E91\u670D\u52A1\u8BF4\u660E",
  step2: "02",
  keyTitle: "\u51C6\u5907 SSH \u5BC6\u94A5",
  keyBody: "\u751F\u6210\u4E13\u7528\u5BC6\u94A5\uFF0C\u590D\u5236\u516C\u94A5\uFF0C\u5E76\u4FDD\u5B58\u5230 Radeon Cloud \u2192 Profile \u2192 SSH Public Key\u3002",
  prepareKey: "\u51C6\u5907 SSH \u5BC6\u94A5",
  preparing: "\u6B63\u5728\u51C6\u5907\u2026",
  copyKey: "\u590D\u5236\u516C\u94A5",
  copied: "\u516C\u94A5\u5DF2\u590D\u5236\u3002",
  copyFailed: "\u6D4F\u89C8\u5668\u963B\u6B62\u4E86\u590D\u5236\uFF0C\u8BF7\u9009\u4E2D\u516C\u94A5\u6587\u672C\u624B\u52A8\u590D\u5236\u3002",
  step3: "03",
  connectTitle: "\u7C98\u8D34 SSH access \u5E76\u8FDE\u63A5",
  connectBody: "\u4ECE\u8FD0\u884C\u4E2D\u7684\u5B9E\u4F8B\u590D\u5236\u5B8C\u6574 SSH access \u533A\u57DF\u3002\u63D2\u4EF6\u4F1A\u63D0\u53D6\u7528\u6237\u3001\u4E3B\u673A\u548C\u7AEF\u53E3\uFF0C\u5199\u5165\u522B\u540D\u5E76\u81EA\u52A8\u6D4B\u8BD5\u3002",
  accessLabel: "SSH access \u6587\u672C",
  accessPlaceholder: "ssh rocm@203.0.113.10 -p 30407\n\n\u4E5F\u53EF\u4EE5\u7C98\u8D34\u5B8C\u6574\u7684 Host / Port / User \u4FE1\u606F",
  connect: "\u81EA\u52A8\u914D\u7F6E\u5E76\u6D4B\u8BD5",
  connecting: "\u6B63\u5728\u8FDE\u63A5\u2026",
  testAgain: "\u91CD\u65B0\u6D4B\u8BD5",
  testing: "\u6B63\u5728\u6D4B\u8BD5\u2026",
  configuredAs: "\u5DF2\u914D\u7F6E\u522B\u540D",
  endpoint: "\u8FDC\u7AEF\u5730\u5740",
  testingHint: "\u6B63\u5728\u5B9E\u9645\u68C0\u67E5 SSH \u548C GPU \u73AF\u5883\uFF0C\u6700\u957F\u7B49\u5F85 {seconds} \u79D2\u3002",
  probeReady: "\u8FDE\u63A5\u5DF2\u5C31\u7EEA\uFF0CDeepSeek Harness \u73B0\u5728\u53EF\u4EE5\u4F7F\u7528 ssh radeon-cloud\u3002",
  probeNotConfigured: "\u8BF7\u5148\u7C98\u8D34 Radeon Cloud \u7684 SSH access \u4FE1\u606F\u3002",
  probeUnreachable: "\u8FDC\u7AEF\u6682\u65F6\u4E0D\u53EF\u8FBE\uFF0C\u8BF7\u786E\u8BA4\u5B9E\u4F8B\u548C SSH Server \u5747\u5DF2\u8FD0\u884C\u3002",
  probeAuth: "\u8FDC\u7AEF\u53EF\u4EE5\u8BBF\u95EE\uFF0C\u4F46 Radeon Cloud \u62D2\u7EDD\u4E86\u5F53\u524D\u5BC6\u94A5\u3002\u8BF7\u786E\u8BA4\u9875\u9762\u663E\u793A\u7684\u516C\u94A5\u5DF2\u4FDD\u5B58\u5230\u5F53\u524D Profile\u3002",
  probeHostKey: "SSH \u4E3B\u673A\u6307\u7EB9\u9A8C\u8BC1\u5931\u8D25\uFF0C\u8BF7\u5148\u68C0\u67E5 known_hosts \u4E2D\u5DF2\u4FDD\u5B58\u7684\u8BB0\u5F55\u3002",
  advanced: "\u9AD8\u7EA7\u672C\u5730\u8BBE\u7F6E",
  alias: "SSH \u522B\u540D",
  keyPath: "\u7528\u6237\u76EE\u5F55\u5185\u7684\u5BC6\u94A5\u8DEF\u5F84",
  sshPath: "ssh \u53EF\u6267\u884C\u7A0B\u5E8F",
  keygenPath: "ssh-keygen \u53EF\u6267\u884C\u7A0B\u5E8F",
  timeout: "\u8FDE\u63A5\u8D85\u65F6\uFF08\u79D2\uFF09",
  save: "\u4FDD\u5B58\u8BBE\u7F6E",
  saving: "\u6B63\u5728\u4FDD\u5B58\u2026",
  saved: "\u8BBE\u7F6E\u5DF2\u4FDD\u5B58\u3002",
  loading: "\u6B63\u5728\u8BFB\u53D6 Radeon Cloud \u72B6\u6001\u2026",
  refresh: "\u5237\u65B0",
  readOnly: "\u5F53\u524D DSH Settings \u63D0\u4F9B\u65B9\u4E3A\u53EA\u8BFB\u3002"
};
async function api(body) {
  const response = await fetch(SETTINGS_ROUTE, body === void 0 ? { credentials: "same-origin" } : {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  const parsed = await response.json();
  if (!response.ok || !parsed.ok) throw new Error(parsed.error?.message ?? `HTTP ${response.status}`);
  return parsed.value;
}
function draftOf(snapshot, accessText = "") {
  const value = snapshot.settings.value;
  return {
    alias: value.alias ?? "radeon-cloud",
    keyPath: value.keyPath ?? ".ssh/dsh_radeon_cloud_ed25519",
    sshPath: value.sshPath ?? "ssh",
    sshKeygenPath: value.sshKeygenPath ?? "ssh-keygen",
    connectTimeoutSeconds: String(value.connectTimeoutSeconds ?? 12),
    accessText
  };
}
function integer(raw) {
  const value = Number(raw);
  if (!Number.isSafeInteger(value) || value < 3 || value > 120) throw new Error("Connection timeout: 3-120");
  return value;
}
function probeMessage(probe, t) {
  if (probe.state === "ready") return t("probeReady");
  if (probe.state === "not-configured") return t("probeNotConfigured");
  if (probe.state === "unreachable") return t("probeUnreachable");
  if (probe.state === "authentication-failed") return t("probeAuth");
  if (probe.state === "host-key-failed") return t("probeHostKey");
  return probe.message;
}
function fill(template, values) {
  return Object.entries(values).reduce((result, [key, value]) => result.replaceAll(`{${key}}`, value), template);
}
function checkedTime(value) {
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? value : date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}
function Step({ number, title, body, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "drc-step", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "drc-step-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: number }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: body })
      ] })
    ] }),
    children
  ] });
}
function Status({ label, ready, fallback, readyLabel, missingLabel }) {
  const state = ready === void 0 ? "idle" : ready ? "ok" : "missing";
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `drc-status ${state}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: ready === void 0 ? fallback : ready ? readyLabel : missingLabel })
  ] });
}
function SettingsSection({ t = (key) => en[key] }) {
  const [snapshot, setSnapshot] = (0, import_react.useState)();
  const [draft, setDraft] = (0, import_react.useState)();
  const [busy, setBusy] = (0, import_react.useState)();
  const [message, setMessage] = (0, import_react.useState)();
  const [error, setError] = (0, import_react.useState)();
  const accept = (next, accessText) => {
    setSnapshot(next);
    setDraft(draftOf(next, accessText ?? draft?.accessText ?? ""));
  };
  const load = async () => {
    setError(void 0);
    try {
      accept(await api());
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : String(reason));
    }
  };
  (0, import_react.useEffect)(() => {
    void load();
  }, []);
  if (snapshot === void 0 || draft === void 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "drc-settings", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: error ?? t("loading") }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Button, { variant: "outline", onClick: () => {
      void load();
    }, children: t("refresh") })
  ] });
  const update = (key, value) => setDraft((current) => current === void 0 ? current : { ...current, [key]: value });
  const action = async (kind, body, success) => {
    setBusy(kind);
    setError(void 0);
    setMessage(void 0);
    try {
      const next = await api(body);
      accept(next, kind === "connect" ? "" : void 0);
      if (success !== void 0) setMessage(success);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : String(reason));
    } finally {
      setBusy(void 0);
    }
  };
  const copyPublicKey = async () => {
    const key = snapshot.runtime.publicKey;
    if (key === void 0) return;
    const copied = await (0, import_dsh_client_ui_primitives.writeClipboard)(key);
    setMessage(copied ? t("copied") : t("copyFailed"));
  };
  const copyText = async (value, successKey) => {
    const copied = await (0, import_dsh_client_ui_primitives.writeClipboard)(value);
    setMessage(copied ? t(successKey) : t("copyFailed"));
  };
  const save = async () => {
    const value = {
      ...snapshot.settings.value,
      alias: draft.alias.trim(),
      keyPath: draft.keyPath.trim(),
      sshPath: draft.sshPath.trim(),
      sshKeygenPath: draft.sshKeygenPath.trim(),
      connectTimeoutSeconds: integer(draft.connectTimeoutSeconds)
    };
    await action("save", { action: "save", expectedRevision: snapshot.settings.revision, value }, t("saved"));
  };
  const connectionReady = snapshot.probe?.state === "ready";
  const environment = snapshot.probe?.environment;
  const gpuReady = connectionReady && environment?.rocminfoAvailable === true && environment.gpuArch !== void 0;
  const sshCommand = `ssh ${snapshot.endpoint.alias}`;
  const agentPrompt = fill(t("agentPrompt"), { alias: snapshot.endpoint.alias });
  const maxProbeSeconds = String((snapshot.settings.value.connectTimeoutSeconds ?? 12) + 5);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "drc-settings", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "drc-kicker", children: "DSH native plugin" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t("title") }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t("intro") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("code", { children: [
        "v",
        snapshot.release.pluginVersion
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "drc-privacy", children: t("localOnly") }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "drc-status-grid", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { label: t("statusKey"), ready: snapshot.runtime.keyPrepared && snapshot.runtime.publicKey !== void 0, fallback: t("unknown"), readyLabel: t("ready"), missingLabel: t("missing") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { label: t("statusAlias"), ready: snapshot.runtime.configInstalled && snapshot.endpoint.configured, fallback: t("unknown"), readyLabel: t("ready"), missingLabel: t("missing") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { label: t("statusConnection"), ready: snapshot.probe === void 0 ? void 0 : connectionReady, fallback: t("unknown"), readyLabel: t("ready"), missingLabel: t("missing") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { label: t("statusGpu"), ready: snapshot.probe === void 0 ? void 0 : gpuReady, fallback: t("unknown"), readyLabel: t("ready"), missingLabel: t("missing") })
    ] }),
    !snapshot.writable ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "drc-warning", children: t("readOnly") }) : null,
    message === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "drc-success", children: message }),
    error === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "drc-error", children: error }),
    connectionReady ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: `drc-completion ${gpuReady ? "ready" : "partial"}`, role: "status", "aria-live": "polite", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "drc-completion-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "drc-completion-eyebrow", children: t(gpuReady ? "completeEyebrow" : "partialEyebrow") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: t(gpuReady ? "completeTitle" : "partialTitle") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t(gpuReady ? "completeBody" : "partialBody") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: sshCommand })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "drc-facts", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: t("factEndpoint") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
            snapshot.endpoint.user,
            "@",
            snapshot.endpoint.host,
            ":",
            snapshot.endpoint.port
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: t("factGpu") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: environment?.gpuArch ?? t("unknown") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: t("factRocm") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: environment?.rocminfoAvailable === true ? t("factReady") : t("missing") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: t("factLatency") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
            snapshot.probe?.latencyMs ?? 0,
            " ms"
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: t("factChecked") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: checkedTime(snapshot.probe?.checkedAt ?? "") })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "drc-agent-prompt", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("copyAgentPrompt") }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: agentPrompt })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "drc-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Button, { variant: "primary", disabled: busy !== void 0, onClick: () => {
          void copyText(agentPrompt, "agentPromptCopied");
        }, children: t("copyAgentPrompt") }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Button, { variant: "outline", disabled: busy !== void 0, onClick: () => {
          void copyText(sshCommand, "sshCommandCopied");
        }, children: t("copySshCommand") }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Button, { variant: "outline", disabled: busy !== void 0, onClick: () => {
          void action("probe", { action: "probe" });
        }, children: busy === "probe" ? t("testing") : t("runHealthCheck") })
      ] })
    ] }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Step, { number: t("step1"), title: t("accountTitle"), body: t("accountBody"), children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "drc-actions", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "drc-link primary", href: AMD_PROGRAM_URL, target: "_blank", rel: "noopener noreferrer", children: t("openProgram") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "drc-link", href: AMD_CLOUD_GUIDE, target: "_blank", rel: "noopener noreferrer", children: t("cloudGuide") })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Step, { number: t("step2"), title: t("keyTitle"), body: t("keyBody"), children: [
      snapshot.runtime.publicKey === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", { className: "drc-textarea key", readOnly: true, value: snapshot.runtime.publicKey, "aria-label": t("copyKey") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "drc-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Button, { variant: "primary", disabled: busy !== void 0, onClick: () => {
          void action("key", { action: "prepareKey" });
        }, children: busy === "key" ? t("preparing") : t("prepareKey") }),
        snapshot.runtime.publicKey === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Button, { variant: "outline", disabled: busy !== void 0, onClick: () => {
          void copyPublicKey();
        }, children: t("copyKey") })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Step, { number: t("step3"), title: t("connectTitle"), body: t("connectBody"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "drc-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("accessLabel") }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", { className: "drc-textarea", value: draft.accessText, placeholder: t("accessPlaceholder"), onChange: (event) => {
          update("accessText", event.target.value);
        } })
      ] }),
      snapshot.endpoint.configured ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "drc-endpoint", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          t("configuredAs"),
          ": ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: snapshot.endpoint.alias })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          t("endpoint"),
          ": ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("code", { children: [
            snapshot.endpoint.user,
            "@",
            snapshot.endpoint.host,
            ":",
            snapshot.endpoint.port
          ] })
        ] })
      ] }) : null,
      snapshot.probe === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: connectionReady ? "drc-success" : "drc-warning", children: probeMessage(snapshot.probe, t) }),
      busy === "connect" || busy === "probe" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "drc-testing-note", role: "status", children: fill(t("testingHint"), { seconds: maxProbeSeconds }) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "drc-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Button, { variant: "primary", disabled: busy !== void 0 || draft.accessText.trim().length === 0 || !snapshot.writable, onClick: () => {
          void action("connect", { action: "configure", expectedRevision: snapshot.settings.revision, accessText: draft.accessText });
        }, children: busy === "connect" ? t("connecting") : t("connect") }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Button, { variant: "outline", disabled: busy !== void 0 || !snapshot.endpoint.configured, onClick: () => {
          void action("probe", { action: "probe" });
        }, children: busy === "probe" ? t("testing") : t("testAgain") })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { className: "drc-advanced", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", { children: t("advanced") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "drc-grid", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "drc-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("alias") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Input, { value: draft.alias, onChange: (event) => {
            update("alias", event.target.value);
          } })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "drc-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("keyPath") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Input, { value: draft.keyPath, onChange: (event) => {
            update("keyPath", event.target.value);
          } })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "drc-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("sshPath") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Input, { value: draft.sshPath, onChange: (event) => {
            update("sshPath", event.target.value);
          } })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "drc-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("keygenPath") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Input, { value: draft.sshKeygenPath, onChange: (event) => {
            update("sshKeygenPath", event.target.value);
          } })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "drc-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("timeout") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Input, { inputMode: "numeric", value: draft.connectTimeoutSeconds, onChange: (event) => {
            update("connectTimeoutSeconds", event.target.value);
          } })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Button, { variant: "outline", disabled: busy !== void 0 || !snapshot.writable, onClick: () => {
        void save();
      }, children: busy === "save" ? t("saving") : t("save") })
    ] })
  ] });
}
var CSS = `.drc-settings{display:grid;gap:14px;max-width:900px;padding:8px 2px 32px;color:var(--dsw-alias-fg-primary,#26231f)}.drc-settings header{display:flex;align-items:flex-start;justify-content:space-between;gap:20px}.drc-settings h2{font-size:25px;margin:3px 0 6px}.drc-settings header p{margin:0;color:var(--dsw-alias-fg-muted,#77736d);font-size:13px}.drc-kicker{font-size:10px;text-transform:uppercase;letter-spacing:.1em;color:#c6262d;font-weight:700}.drc-privacy,.drc-warning,.drc-success,.drc-error{padding:10px 12px;border-radius:10px;font-size:12px;line-height:1.5}.drc-privacy{background:rgba(74,89,112,.08);color:var(--dsw-alias-fg-muted,#625e58)}.drc-warning{background:rgba(224,162,55,.12);color:#986818}.drc-success{background:rgba(48,154,100,.1);color:#267d52}.drc-error{background:rgba(205,72,72,.1);color:#aa3939}.drc-status-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.drc-status{display:flex;align-items:center;justify-content:space-between;gap:6px;min-width:0;padding:10px 12px;border:1px solid var(--dsw-alias-border-subtle,#dedbd5);border-radius:10px;background:var(--dsw-alias-bg-layer-1,#fff);font-size:11px}.drc-status span,.drc-status strong{white-space:nowrap}.drc-status strong{font-weight:650}.drc-status.ok strong{color:#267d52}.drc-status.missing strong{color:#aa3939}.drc-status.idle strong{color:var(--dsw-alias-fg-muted,#77736d)}.drc-completion{display:grid;gap:15px;padding:18px;border:1px solid rgba(48,154,100,.28);border-radius:16px;background:linear-gradient(135deg,rgba(48,154,100,.13),rgba(48,154,100,.04) 66%,transparent)}.drc-completion.partial{border-color:rgba(224,162,55,.35);background:linear-gradient(135deg,rgba(224,162,55,.14),rgba(224,162,55,.04) 66%,transparent)}.drc-completion-head{display:flex;align-items:flex-start;justify-content:space-between;gap:18px}.drc-completion-head h3{margin:4px 0 5px;font-size:18px}.drc-completion-head p{max-width:650px;margin:0;color:var(--dsw-alias-fg-muted,#625e58);font-size:12px;line-height:1.55}.drc-completion-head>code{flex:none;padding:7px 10px;border:1px solid rgba(48,154,100,.25);border-radius:8px;background:var(--dsw-alias-bg-layer-1,#fff);font-size:11px}.drc-completion-eyebrow{color:#267d52;font-size:10px;font-weight:800;letter-spacing:.1em}.drc-completion.partial .drc-completion-eyebrow{color:#986818}.drc-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}.drc-facts>span{display:grid;gap:3px;min-width:0;padding:9px 10px;border:1px solid rgba(48,154,100,.16);border-radius:9px;background:rgba(255,255,255,.58)}.drc-facts>span:first-child{grid-column:span 2}.drc-facts small{color:var(--dsw-alias-fg-muted,#77736d);font-size:9px}.drc-facts strong{overflow-wrap:anywhere;font-size:10px;font-weight:650}.drc-agent-prompt{display:grid;gap:6px}.drc-agent-prompt>span{font-size:10px;font-weight:650}.drc-agent-prompt code{display:block;padding:10px 12px;border:1px solid rgba(48,154,100,.18);border-radius:9px;background:var(--dsw-alias-bg-layer-1,#fff);font:11px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace;overflow-wrap:anywhere}.drc-testing-note{color:var(--dsw-alias-fg-muted,#77736d);font-size:10px}.drc-step{display:grid;gap:13px;padding:16px;border:1px solid var(--dsw-alias-border-subtle,#dedbd5);border-radius:14px;background:var(--dsw-alias-bg-layer-1,#fff)}.drc-step-head{display:grid;grid-template-columns:34px minmax(0,1fr);gap:12px}.drc-step-head>span{display:flex;align-items:center;justify-content:center;width:32px;height:24px;border-radius:7px;background:rgba(198,38,45,.1);color:#b42128;font-size:10px;font-weight:750;letter-spacing:.06em}.drc-step h3{font-size:14px;margin:0 0 4px}.drc-step p{margin:0;color:var(--dsw-alias-fg-muted,#77736d);font-size:11px;line-height:1.55}.drc-actions{display:flex;gap:8px;flex-wrap:wrap}.drc-link{display:inline-flex;align-items:center;justify-content:center;min-height:34px;padding:0 13px;border:1px solid rgba(198,38,45,.25);border-radius:999px;background:var(--dsw-alias-bg-layer-1,#fff);color:#a51f25;font-size:11px;font-weight:650;text-decoration:none}.drc-link:hover{text-decoration:underline}.drc-link.primary{border-color:#c6262d;background:#c6262d;color:#fff}.drc-field{display:grid;gap:6px}.drc-field>span{font-size:11px;font-weight:600}.drc-textarea{box-sizing:border-box;width:100%;min-height:112px;resize:vertical;padding:10px 12px;border:1px solid var(--dsw-alias-border-subtle,#d7d3cd);border-radius:10px;background:var(--dsw-alias-bg-layer-0,#fbfaf8);color:inherit;font:12px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace;outline:none}.drc-textarea:focus{border-color:rgba(198,38,45,.6);box-shadow:0 0 0 3px rgba(198,38,45,.08)}.drc-textarea.key{min-height:76px}.drc-endpoint{display:flex;gap:8px 18px;flex-wrap:wrap;padding:9px 11px;border-radius:9px;background:var(--dsw-alias-bg-layer-0,#fbfaf8);font-size:11px}.drc-endpoint code{overflow-wrap:anywhere}.drc-advanced{padding:14px;border:1px solid var(--dsw-alias-border-subtle,#dedbd5);border-radius:12px;background:var(--dsw-alias-bg-layer-1,#fff)}.drc-advanced summary{cursor:pointer;font-size:12px;font-weight:650}.drc-advanced[open] summary{margin-bottom:14px}.drc-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-bottom:12px}@media(max-width:860px){.drc-facts{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:720px){.drc-status-grid,.drc-grid,.drc-facts{grid-template-columns:1fr}.drc-facts>span:first-child{grid-column:auto}.drc-settings header,.drc-completion-head{display:grid}.drc-step-head{grid-template-columns:1fr}.drc-step-head>span{margin-bottom:2px}}`;
function installStyles() {
  const id = "dsh-radeon-cloud";
  if (document.querySelector(`style[data-plugin-css="${id}"]`) !== null) return () => {
  };
  const style = document.createElement("style");
  style.dataset.pluginCss = id;
  style.textContent = CSS;
  document.head.appendChild(style);
  return () => {
    style.remove();
  };
}
var inject = ["slots", "locale"];
function apply(ctx) {
  ctx.effect(installStyles, "dsh-radeon-cloud: styles");
  ctx.effect(() => ctx.locale.register(NS, { en, zh }), "dsh-radeon-cloud: locale");
  const t = ctx.locale.bind(NS);
  ctx.slots.inject("settings.section", () => ctx.slots.register({
    name: "settings.section",
    id: "radeon-cloud",
    order: 34,
    label: () => t("nav"),
    inject: () => ({ t })
  }, SettingsSection));
}
//# sourceMappingURL=index.js.map

return module.exports; } });
//# sourceMappingURL=client.js.map
