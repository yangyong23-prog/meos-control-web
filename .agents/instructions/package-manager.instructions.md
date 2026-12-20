---
description: "安装依赖、增删依赖或改动 pnpm-lock.yaml / pnpm-workspace.yaml 时使用。统一用 pnpm 11.15.1 生成锁文件，避免 CI frozen 安装报 ERR_PNPM_LOCKFILE_CONFIG_MISMATCH。"
name: "Package Manager & Lockfile"
applyTo: "**/package.json, **/pnpm-lock.yaml, **/pnpm-workspace.yaml, **/.npmrc"
---

# 依赖管理与锁文件

CI 的 install 阶段（`.gitea/workflows/build_deploy.yml` → 中央脚本）固定使用 **pnpm 11.15.1 + `--frozen-lockfile`**，并会校验 `pnpm-workspace.yaml` 声明的 `overrides` 与 `pnpm-lock.yaml` 中记录的 overrides 段是否一致。

本地 pnpm 低于 11 时执行 `pnpm install` 会重写锁文件并抹掉 `overrides` 段，CI 随后报：

```
ERR_PNPM_LOCKFILE_CONFIG_MISMATCH
Cannot proceed with the frozen installation. The current "overrides" configuration doesn't match the value found in the lockfile
```

## 必须执行

- 安装、增删依赖或更新锁文件，统一使用 pnpm 11.15.1：`npx pnpm@11.15.1 install`、`npx pnpm@11.15.1 add <pkg>`、`npx pnpm@11.15.1 remove <pkg>`
- 改动锁文件后用同版本自检（只校验，不安装、不改文件）：`npx pnpm@11.15.1 install --frozen-lockfile --lockfile-only`，输出 `Lockfile passes supply-chain policies` 且退出码为 0 才算通过
- 提交含 `pnpm-lock.yaml` / `pnpm-workspace.yaml` 的改动时，在提交信息里注明使用的 pnpm 版本

## 禁止操作

- 禁止用本机默认版本的 pnpm（如 10.x）生成或提交 `pnpm-lock.yaml`
- 禁止为了让 CI 通过而改用 `--no-frozen-lockfile`、删除 `overrides` 或移除锁文件
- 禁止在锁文件报错时只改 `pnpm-workspace.yaml` 而不重建锁文件（两者必须由同一版本 pnpm 生成）
