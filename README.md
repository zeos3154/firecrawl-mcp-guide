# Agent Toolkit

> AI Agent 安装工具包。每个文档都是一份经过实际验证的安装手册，Agent 读取后可近乎一键完成安装配置。

## 🌐 文档站

基于 VitePress 构建，部署在 Cloudflare Pages。

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run docs:dev

# 构建生产版本
npm run docs:build
```

## 使用方式

```
git clone https://github.com/zeos3154/agent-toolkit.git
```

找到你需要的工具文档，按步骤执行即可。

## 工具列表

| 工具 | 文档 | 说明 |
|------|------|------|
| Firecrawl MCP | [docs/firecrawl-mcp-install-guide.md](docs/tools/firecrawl-mcp.md) | 网页抓取/搜索/爬取 MCP 服务，支持 Cloud 和 stdio 两种模式 |

## 文档规范

- 所有内容基于实际操作验证，不含推测
- 包含踩坑记录和解决方案
- 覆盖主流 Agent 平台（Hermes Agent、Claude Code、Cursor、VS Code、Codex 等）

## Cloudflare Pages 部署配置

| 配置项 | 值 |
|--------|-----|
| 构建命令 | `npm run docs:build` |
| 输出目录 | `docs/.vitepress/dist` |
| Node.js 版本 | 18+ |

## License

MIT
