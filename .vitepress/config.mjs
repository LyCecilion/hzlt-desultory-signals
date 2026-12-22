import { defineConfig } from 'vitepress'
import { readdirSync, readFileSync } from 'node:fs'

function course(text, dir) {
  const items = readdirSync(dir, { recursive: true })
    .filter(file => file.endsWith('.md'))
    .sort()
    .map(file => {
      const path = `${dir}/${file}`
      const title = readFileSync(path, 'utf8').match(/^# (.+)$/m)[1]
      return { text: title.replace(/^数据结构 Chapter (\d+) · /, '第 $1 章 '), link: '/' + path.slice(0, -3) }
    })
  return { text, collapsed: false, items }
}

export default defineConfig({
  lang: 'zh-CN',
  title: '课程笔记',
  markdown: { math: true },
  themeConfig: {
    sidebar: [
      course('数据结构', 'data-structure'),
      course('人工智能数学基础', 'AI-math'),
      course('人工智能导论', 'AI-intro')
    ]
  }
})
