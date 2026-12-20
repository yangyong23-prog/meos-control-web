# 基于 Vite3 + Vue3 + TypeScript 项目模版

## 环境要求

- Node.js >= 20.0.0
- pnpm **11.15.1**（锁文件生成版本，与 CI 一致，详见下方「依赖安装（pnpm 版本约定）」）

> **注意**: 项目需要 Node.js 20 或更高版本才能正常运行。如果使用 nvm，可以运行 `nvm use` 自动切换到正确的版本。

## 依赖安装（pnpm 版本约定）

CI（`.gitea/workflows/build_deploy.yml` → 中央脚本的 install 阶段）固定使用 **pnpm 11.15.1 + `--frozen-lockfile`**，会校验 `pnpm-workspace.yaml` 的 `overrides` 与 `pnpm-lock.yaml` 中记录的 overrides 段是否一致。

本地 pnpm 低于 11（例如 10.x）时执行 `pnpm install` 会重写锁文件并丢掉 overrides 段，CI 随即在「安装依赖」阶段失败：

```
ERR_PNPM_LOCKFILE_CONFIG_MISMATCH
Cannot proceed with the frozen installation. The current "overrides" configuration doesn't match the value found in the lockfile
```

约定：

- 安装依赖、增删依赖、更新锁文件，统一使用 **pnpm 11.15.1**：`npx pnpm@11.15.1 install`、`npx pnpm@11.15.1 add <pkg>`、`npx pnpm@11.15.1 remove <pkg>`
- 不要用其它版本的 pnpm 生成或提交 `pnpm-lock.yaml`（低版本会在重写时抹掉 overrides 段）
- 提交前自检（只校验，不安装、不改文件）：`npx pnpm@11.15.1 install --frozen-lockfile --lockfile-only`，输出 `Lockfile passes supply-chain policies` 且退出码为 0 即通过
- 涉及 `pnpm-lock.yaml` / `pnpm-workspace.yaml` 的提交，请在提交信息中注明使用的 pnpm 版本

## 运行

- 初始化 git: git init (否则 husky 会报错, 后期修复)
- 安装依赖：`npx pnpm@11.15.1 install`（见上方「依赖安装（pnpm 版本约定）」，不要用本地低版本 pnpm）
- 本地运行：`pnpm run dev` 或 `pnpm run dev:check`（自动切换到 Node 20）
- 打包： pnpm run build
- 修复: pnpm run lint:fix
- 打包分析: pnpm run report

### 自动切换 Node 版本

运行 `pnpm run dev:check` 可以自动切换到 Node.js 20 版本并启动开发服务器。该命令会：
1. 自动检测并切换到 `.nvmrc` 中指定的 Node 版本（需要安装 nvm）
2. 验证 Node 版本是否符合要求（>= 20）
3. 启动开发服务器

如果未安装 nvm 或切换失败，会显示相应的错误提示。
