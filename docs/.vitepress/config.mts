import { defineConfig } from 'vitepress'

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
})
