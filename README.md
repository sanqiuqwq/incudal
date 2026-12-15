# Incudal

基于 [Incus](https://linuxcontainers.org/incus/) 的 LXC / KVM NAT VPS 销售与运维面板：套餐售卖、实例交付、流量计费、运维管理一体化。

> **维护状态**：上游仓库 `qwer-xyz/incudal` 已于 2026-06-26 归档停更。本仓库（`sanqiuqwq/incudal`）是继续维护的分支，依赖升级、漏洞修复与构建相关改动仅在此进行。上游不会再发布补丁，传递依赖的临时补丁集中在根 `package.json` 的 `pnpm.overrides`，每条 override 的原因见 [AGENTS.md](AGENTS.md) 的「维护状态与依赖策略」。

## 功能概览

- 套餐与实例：套餐上架、下单、开通、续费、销毁，支持 LXC / KVM 实例与 NAT 端口映射
- 计费与支付：余额、账单、流量计费、充值回调、优惠码 / 兑换码、邀请返利
- 宿主机管理：多宿主机接入、资源池分配、实例迁移、快照与备份
- 运维能力：Web 终端（xterm.js）、批量配置、自定义初始化命令、定时任务与告警
- 用户体系：注册登录、双因素认证（2FA）、OAuth（GitHub / Google）、工单、公告、站内信、签到
- 多语言与主题：简体中文 / 繁体中文 / English，明暗主题

## 技术栈与目录

| 目录 | 说明 |
| --- | --- |
| `client/` | 前端：Vue 3 + Vite + TypeScript + Tailwind CSS |
| `server/` | 后端：Fastify 5 + Prisma 7（PostgreSQL） |
| `agent/` | 宿主机 Agent：Go，负责上报宿主机状态与执行宿主机侧操作 |
| `server/prisma/` | 数据库 schema 与迁移 |
| `server/templates/` | 实例初始化脚本、邮件模板、Agent 安装脚本 |
| `.github/workflows/` | CI、Docker 镜像、产物包发布、Agent 发布 |

## 环境要求

| 场景 | 要求 |
| --- | --- |
| Docker 部署（推荐） | Docker 24+ 与 Docker Compose v2 |
| 源码 / 产物件部署 | Node.js 20+（推荐 22 / 24 / 26 LTS），pnpm 9.14.2，PostgreSQL 16+，Redis 可选 |
| 构建 Agent | Go 1.27+ |
| 宿主机 | Linux（Incus 已安装并可被面板访问） |

## 部署方式

### 方式一：Docker Compose（推荐）

```bash
git clone https://github.com/sanqiuqwq/incudal.git
cd incudal

# 生成 .env（只补齐缺失/空值，不覆盖已有配置）
bash scripts/init-env.sh

# 检查并修改这三个必需变量
#   POSTGRES_PASSWORD / JWT_SECRET / ENCRYPTION_KEY
#   生产环境还建议设置 ADMIN_PASSWORD（不能是 admin123），否则服务启动会直接退出
vi .env

docker compose up -d --build
docker compose logs -f app
```

启动后：

- 应用监听 `127.0.0.1:${APP_PORT:-3000}`（默认仅绑定回环地址，请通过反向代理暴露）
- 容器入口会自动执行 `prisma migrate deploy`，无需手动迁移
- 健康检查：`curl -s http://127.0.0.1:3000/api/health`
- 后台入口：`https://<你的域名>/admin`（自动跳转到默认后台页），初始账号 `admin`，密码为 `.env` 中的 `ADMIN_PASSWORD`

Compose 包含三个服务：

| 服务 | 镜像 | 说明 |
| --- | --- | --- |
| `app` | 本地构建（`Dockerfile`） | 面板本体，生产模式下同时托管前端静态资源 |
| `db` | `postgres:18-alpine` | 数据持久化在 `postgres_data` 卷 |
| `redis` | `redis:8-alpine` | 预留服务；当前版本服务端代码未使用 Redis，可保留或移除 |

`./server/certs` 会以只读方式挂载到容器 `/app/server/certs`，用于放置自定义证书。

### 方式二：预构建产物包（systemd）

在 GitHub Releases 下载 `incudal-<版本>-linux-{amd64,arm64}.tar.gz`，解压后目录内含管理脚本：

```bash
tar -xzf incudal-v1.0.0-linux-amd64.tar.gz -C /opt/incudal
cd /opt/incudal
./incudal.sh start     # 执行数据库迁移并启动
./incudal.sh migrate   # 仅执行迁移
./incudal.sh version   # 查看版本
```

> 产物包内含 `client/dist`、`server/dist`、Prisma schema 与生产依赖，运行机上只需安装 Node.js。

仓库里的 `scripts/install-panel.sh` 是一键安装脚本（会安装 Node / PostgreSQL / Redis 并注册 systemd 服务），但**当前硬编码为 `0xdabiaoge/incudal` 且安装 Node 22 / PostgreSQL 16 / Redis 7**，在本分支使用前需要先改脚本里的 `GITHUB_REPO` 与版本常量。

### 方式三：源码 / 开发模式

```bash
corepack enable
corepack prepare pnpm@9.14.2 --activate
pnpm install

# 本地开发（后端 8888，前端 43173，热更新）
pnpm dev
```

需要本机有 PostgreSQL，并把 `DATABASE_URL` 写进 `server/.env` 或环境变量：

```bash
pnpm --filter server exec prisma migrate deploy   # 或 migrate dev
pnpm dev
```

也可以直接用开发用 Compose：

```bash
docker compose -f docker-compose.dev.yml up
```

构建与检查：

```bash
pnpm --filter client type-check
pnpm --filter server type-check
pnpm build          # 前端 vue-tsc + vite，后端 tsc
pnpm lint
```

## 环境变量

最小必需配置：

| 变量 | 说明 |
| --- | --- |
| `POSTGRES_PASSWORD` | 数据库密码 |
| `JWT_SECRET` | JWT 签名密钥，≥32 字符且至少包含 3 类字符 |
| `ENCRYPTION_KEY` | 敏感字段加密密钥（2FA 等），≥32 字符，**上线后不可更换** |
| `ADMIN_PASSWORD` | 首次初始化管理员密码，生产环境不可为 `admin123` |
| `FRONTEND_URL` | 前端域名，用于 CORS 白名单与跳转，逗号分隔可配置多个 |
| `APP_PORT` | 宿主机映射端口，默认 `3000` |
| `REDIS_PASSWORD` | Redis 密码（可选） |

完整变量清单与说明见 [.env.example](.env.example)，含支付回调、连接池、并发、告警等可选配置。

## 宿主机 Agent

面板支持通过 Go Agent 纳管宿主机，Agent 在面板的宿主机详情页获取 `agent_id` / `agent_secret` 后安装：

```bash
INCUDAL_PANEL_URL=https://panel.example.com \
INCUDAL_AGENT_ID=agt_xxx \
INCUDAL_AGENT_SECRET=ias_xxx \
bash agent-install.sh
```

安装脚本会写入 `/etc/incudal-agent/config.yaml` 并注册 `incudal-agent` systemd 服务（脚本来源：`server/templates/agent-install.sh`，二进制来自 Releases 的 `agent-v*`）。手动运行可用：

```bash
cd agent
go test ./...
go run ./cmd/incudal-agent -config ./config.example.yaml -once
```

## 反向代理示例（Nginx）

```nginx
server {
    listen 443 ssl http2;
    server_name panel.example.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        # Web 终端使用 WebSocket
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_read_timeout 600s;
    }
}
```

生产环境建议在反向代理层终止 TLS，并按需设置 `ENABLE_HSTS=true`。

## 升级与备份

```bash
# 升级（会重新构建镜像，数据库迁移由容器入口自动执行）
git pull
docker compose up -d --build

# 备份数据库
docker compose exec -T db pg_dump -U incudal incudal > backup-$(date +%F).sql

# 恢复
cat backup-2026-01-01.sql | docker compose exec -T db psql -U incudal -d incudal
```

> PostgreSQL 大版本升级（例如 16 → 18）必须 dump/restore，不能直接复用旧数据目录。

## 安全须知

- `JWT_SECRET`、`ENCRYPTION_KEY`、`POSTGRES_PASSWORD` 必须使用随机值，且不要提交进仓库；`ENCRYPTION_KEY` 更换会导致已加密数据无法解密。
- 默认只监听 `127.0.0.1`，请勿把 3000 端口直接暴露到公网，务必走 HTTPS 反向代理。
- 生产环境缺失关键配置时服务会拒绝启动（`JWT_SECRET` / `COOKIE_SECRET` / `ENCRYPTION_KEY` / `ADMIN_PASSWORD`）。
- 支付回调请配置 `PAYMENT_CALLBACK_BASE_URL`，并按支付平台要求设置 IP 白名单，不要开启 `PAYMENT_CALLBACK_SKIP_IP_WHITELIST`。
- 已知未修复项：`vue-i18n` 的 locale 原型污染（上游对所有版本均未修复），调用 `mergeLocaleMessage` / `mergeDateTimeFormat` / `mergeNumberFormat` 时不要传入用户可控的 `locale`。

## 常见问题

- **启动报 `JWT_SECRET must be at least 32 characters`**：密钥太短或包含 `dev-secret` 等弱模式，生产环境会被拒绝。
- **启动报 `ADMIN_PASSWORD must be configured`**：`.env` 未设置 `ADMIN_PASSWORD` 或仍是 `admin123`。
- **登录后接口 401**：检查 `FRONTEND_URL` 是否与实际访问域名一致（影响 CORS 与 Cookie）。
- **Web 终端连不上**：反向代理需允许 WebSocket 升级，并放大读超时。

## 许可与归档声明

# Incudal 是基于 BSD 3-Clause 协议的开源项目。在遵守该协议各项条款的前提下，任何人均可自由使用、修改和分发本项目代码。
# 特此声明：
# 免责与无支持：本项目依“现状（As-is）”提供。除官方文档外，Incudal 不为任何用户提供额外的技术指导与帮助，不对使用产生的任何后果承担责任。
# 禁止背书与推广：Incudal 不对任何基于本项目的网站，衍生程序或开源仓库提供背书。请勿使用 Incudal 的名称来认可或推广任何衍生产品。
# 上游仓库已永久归档（2026-06-26），本分支仅做维护性更新。
