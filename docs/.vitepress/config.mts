import { defineConfig } from 'vitepress'
import fs from 'fs'
import path from 'path'

export default defineConfig({
  title: 'Agent Toolkit',
  description: 'AI Agent 安装工具包 —— 每个文档都是经过实际验证的安装手册',

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
  ],

  themeConfig: {
    logo: '/logo.svg',

    nav: [
      { text: '首页', link: '/' },
      { text: '工具文档', link: '/tools/firecrawl-mcp' },
    ],

    sidebar: {
      '/tools/': [
        {
          text: '工具文档',
          items: [
            { text: 'Firecrawl MCP', link: '/tools/firecrawl-mcp' },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/zeos3154/agent-toolkit' },
    ],

    footer: {
      message: '基于 MIT 协议发布',
      copyright: '© 2024-present zeos3154',
    },

    search: {
      provider: 'local',
    },
  },

  // 构建完成后，将原始 .md 文件复制到 dist 目录
  // Agent 可以直接访问 /tools/firecrawl-mcp.md 获取纯文本
  buildEnd(siteConfig) {
    const srcDir = siteConfig.srcDir
    const outDir = siteConfig.outDir

    // 递归复制 .md 文件（排除 index.md、.vitepress 目录和 dist 目录）
    function copyMdFiles(src: string, dest: string) {
      if (!fs.existsSync(src)) return

      const entries = fs.readdirSync(src, { withFileTypes: true })
      for (const entry of entries) {
        // 跳过隐藏目录（.vitepress 等）和 node_modules
        if (entry.name.startsWith('.') || entry.name === 'node_modules') {
          continue
        }

        const srcPath = path.join(src, entry.name)
        const destPath = path.join(dest, entry.name)

        if (entry.isDirectory()) {
          fs.mkdirSync(destPath, { recursive: true })
          copyMdFiles(srcPath, destPath)
        } else if (entry.name.endsWith('.md') && entry.name !== 'index.md') {
          fs.copyFileSync(srcPath, destPath)
          console.log(`[agent-toolkit] Copied raw markdown: ${path.relative(srcDir, srcPath)}`)
        }
      }
    }

    copyMdFiles(srcDir, outDir)
  },
})
