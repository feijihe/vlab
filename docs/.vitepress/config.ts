import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'vlab',
  description: 'Vue 3 组件库与组合式函数',
  themeConfig: {
    nav: [
      { text: '指南', link: '/guide' },
      { text: '组件', link: '/components/' },
    ],
    sidebar: {
      '/components/': [
        {
          text: '组件',
          items: [
            { text: 'TheButton', link: '/components/the-button' },
            { text: 'Counter', link: '/components/counter' },
          ],
        },
      ],
      '/composables/': [
        {
          text: '组合式函数',
          items: [
            { text: 'useCounter', link: '/composables/use-counter' },
          ],
        },
      ],
      '/': [
        { text: '开始', link: '/guide' },
      ],
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com' },
    ],
  },
})
