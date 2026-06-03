---
layout: home

hero:
  name: "Agent Toolkit"
  text: "AI Agent 安装工具包"
  tagline: 每个文档都是经过实际验证的安装手册，Agent 读取后可近乎一键完成安装配置。
  actions:
    - theme: brand
      text: 浏览工具文档
      link: /tools/firecrawl-mcp
    - theme: alt
      text: GitHub
      link: https://github.com/zeos3154/agent-toolkit

features:
  - icon: ✅
    title: 实际验证
    details: 所有内容基于实际操作验证，不含推测。包含完整的踩坑记录和解决方案。
  - icon: 🔌
    title: 多平台支持
    details: 覆盖主流 Agent 平台 — Hermes Agent、Claude Code、Cursor、VS Code、Codex 等。
  - icon: 📖
    title: Agent 可读
    details: 文档结构化程度高，AI Agent 可直接读取并按步骤执行安装配置。
---

## 可用工具

| 工具 | 说明 |
|------|------|
| [Firecrawl MCP](/tools/firecrawl-mcp) | 网页抓取/搜索/爬取 MCP 服务，支持 Cloud 和 stdio 两种模式 |

## 🤖 Agent 访问方式

本文档站同时提供 **HTML 版本**（人类阅读）和 **原始 Markdown 版本**（Agent 读取）。

### 原始 Markdown 文件

Agent 可以直接获取纯文本格式的文档，无需解析 HTML：

```
https://agent-toolkit-50p.pages.dev/tools/firecrawl-mcp.md
```

**使用示例：**

```bash
# 使用 curl 获取原始 Markdown
curl -sL 'https://agent-toolkit-50p.pages.dev/tools/firecrawl-mcp.md'

# 使用 web_extract 工具（Hermes Agent）
web_extract('https://agent-toolkit-50p.pages.dev/tools/firecrawl-mcp.md')
```

### 文件格式

| 访问方式 | URL | 格式 |
|----------|-----|------|
| HTML（人类） | `/tools/firecrawl-mcp.html` | 渲染后的网页 |
| Markdown（Agent） | `/tools/firecrawl-mcp.md` | 原始纯文本 |
