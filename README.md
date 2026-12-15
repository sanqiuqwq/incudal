# Incudal 是基于 BSD 3-Clause 协议的开源项目。在遵守该协议各项条款的前提下，任何人均可自由使用、修改和分发本项目代码。
# 特此声明：
# 免责与无支持：本项目依“现状（As-is）”提供。除官方文档外，Incudal 不为任何用户提供额外的技术指导与帮助，不对使用产生的任何后果承担责任。
# 禁止背书与推广：Incudal 不对任何基于本项目的网站，衍生程序或开源仓库提供背书。请勿使用 Incudal 的名称来认可或推广任何衍生产品。
# 本仓库已永久归档。

---

## 本分支维护说明

- 上游 `qwer-xyz/incudal` 已于 2026-06-26 归档停更，本仓库是继续维护的分支；依赖升级、漏洞修复与构建相关的改动仅在此进行。
- 上游不会再发布补丁，依赖漏洞由本仓库自行处理。传递依赖的临时补丁集中在根 `package.json` 的 `pnpm.overrides`，每条 override 的原因见 `AGENTS.md` 的「维护状态与依赖策略」一节。
- 修改依赖后的最小验证：`pnpm install` → `pnpm --filter server type-check` → `pnpm --filter client type-check` → `pnpm build`。
