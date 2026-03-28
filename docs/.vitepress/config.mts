import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/ai_learning/',
  title: 'AI Learning',
  description: 'A personal AI learning journal',
  appearance: true,
  lastUpdated: true,

  locales: {
    root: {
      label: 'English',
      lang: 'en',
      title: 'AI Learning',
      description: 'A personal AI learning journal',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/' },
          { text: 'AI App Dev', link: '/ai-app-dev/' }
        ],
        sidebar: {
          '/ai-app-dev/': [
            {
              text: 'AI Application Development',
              items: [
                { text: 'Overview', link: '/ai-app-dev/' },
                { text: 'Getting Started with LLMs', link: '/ai-app-dev/getting-started-with-llm' },
                { text: 'Understanding RAG', link: '/ai-app-dev/understanding-rag' }
              ]
            }
          ]
        }
      }
    },
    zh: {
      label: '简体中文',
      lang: 'zh-CN',
      link: '/zh/',
      title: 'AI 学习笔记',
      description: '个人 AI 学习记录',
      themeConfig: {
        nav: [
          { text: '首页', link: '/zh/' },
          { text: 'AI 应用开发', link: '/zh/ai-app-dev/' }
        ],
        sidebar: {
          '/zh/ai-app-dev/': [
            {
              text: 'AI 应用开发',
              items: [
                { text: '概述', link: '/zh/ai-app-dev/' },
                { text: '大语言模型入门', link: '/zh/ai-app-dev/getting-started-with-llm' },
                { text: '理解 RAG', link: '/zh/ai-app-dev/understanding-rag' }
              ]
            }
          ]
        }
      }
    }
  },

  themeConfig: {
    search: {
      provider: 'local',
      options: {
        locales: {
          zh: {
            translations: {
              button: {
                buttonText: '搜索文档',
                buttonAriaLabel: '搜索文档'
              },
              modal: {
                noResultsText: '无法找到相关结果',
                resetButtonTitle: '清除查询条件',
                footer: {
                  selectText: '选择',
                  navigateText: '切换',
                  closeText: '关闭'
                }
              }
            }
          }
        }
      }
    }
  }
})
