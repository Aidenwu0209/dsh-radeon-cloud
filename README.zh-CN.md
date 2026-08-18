# DeepSeek Harness 的 Radeon Cloud Connect

`dsh-radeon-cloud` 把 Radeon Cloud SSH 接入的本地配置部分变成 DeepSeek Harness 内的三步引导。用户只需要完成账号登录、把公钥复制到云端，并把实例的 SSH access 文本粘贴回来；密钥准备、SSH 别名写入和连接验证由插件完成。

## 产品承诺

正常路径只需要在 **设置 → Radeon Cloud** 完成三步：

1. 打开 AMD 开发者计划并启动已开启 SSH Access 的云实例。
2. 生成并复制专用公钥。私钥始终留在本机。
3. 粘贴完整 `SSH access` 区域。插件自动提取地址，配置 `ssh radeon-cloud`，并测试连接。

连接成功后，页面会直接显示“可以开始使用”的完成卡，而不是让用户自己判断几个“已就绪”。插件会继续验证远端 GPU/ROCm 环境，显示最近验证时间与延迟，并提供可复制的 `ssh radeon-cloud` 命令和 Agent 使用指令。

插件同时提供一个引导技能和三个原生工具：

- `radeon_cloud_prepare`：创建或复用专用本地密钥。
- `radeon_cloud_configure`：解析复制的接入信息、写入别名并测试。
- `radeon_cloud_status`：检查本地状态，并可重新测试连接。

连接类工具还会返回经过限制的只读环境信息，例如 GPU 架构和 ROCm 可用性，让 Agent 能判断云端是否真正可以开始工作。

## 本地安装

在项目目录中运行：

```bash
pnpm install
pnpm run check
npx @deepseek-ai/dsh plugin --profile web add .
npx @deepseek-ai/dsh web
```

打开 **设置 → Radeon Cloud**。默认连接命令为：

```bash
ssh radeon-cloud
```

仓库发布并提交预构建 `lib/` 产物后，可以使用 GitHub 安装：

```bash
npx @deepseek-ai/dsh plugin --profile web add "github:Aidenwu0209/dsh-radeon-cloud#main"
```

## 支持的接入文本

插件可以解析常见命令：

```text
ssh rocm@203.0.113.10 -p 30407
```

也可以粘贴包含 `Host`、`Port` 和可选 `User` 的完整文本块。原始粘贴内容只在本地解析，不会原样保存。

## 安全设计

- 不覆盖已经存在的私钥。
- 只管理 `~/.ssh/config` 中带明确标记的插件配置块。
- 插件管理的精确别名会排在同名旧配置之前，避免 OpenSSH 采用先出现的旧地址；未归插件管理的配置仍原样保留。
- 每次替换前将上一版复制为 `config.dsh-radeon-cloud.bak`。
- 主机、端口和用户名经过验证；粘贴文本中的 SSH 参数或命令不会进入配置文件。
- 使用 OpenSSH `accept-new` 验证新主机，不会关闭主机指纹检查。
- 账号登录、验证码、额度领取、实例启停和计费仍由用户控制。

## 当前边界

首版负责云账号和实例已经存在之后的本地 SSH 自动化。若 Radeon Cloud 要求用户在已登录的 Notebook 中开启 SSH 或启动 SSH Server，插件会如实报告“远端不可达”，不会把页面出现或模板启动当作连接成功。

`dsh-radeon-cloud` 是独立社区插件，与 AMD 或 DeepSeek 不存在官方隶属或背书关系。

## 开发验证

```bash
pnpm run test
pnpm run build
pnpm run check
```

需要 Node.js `^22.19.0 || >=24.0.0`、pnpm 11 和 OpenSSH Client。采用 MIT 许可证。
