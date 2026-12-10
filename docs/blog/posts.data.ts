import { createContentLoader } from 'vitepress'
import type { ContentData } from 'vitepress'

export interface Post {
  title: string
  url: string
  date: string
  description?: string
  category?: string
  tags?: string[]
}

function toPost(raw: ContentData): Post {
  const fm = raw.frontmatter as Record<string, any>
  return {
    title: fm.title || raw.title || '未命名文章',
    url: raw.url,
    date: fm.date ? new Date(fm.date).toISOString().slice(0, 10) : '',
    description: fm.description,
    category: fm.category,
    tags: Array.isArray(fm.tags) ? fm.tags : []
  }
}

// 汇总六大技术板块下的所有文章，按日期倒序
export default createContentLoader(
  [
    'frontend/**/*.md',
    'backend/**/*.md',
    'bigdata/**/*.md',
    'ai/**/*.md',
    'computer-science/**/*.md',
    'devops/**/*.md'
  ],
  {
    frontmatterOnly: true,
    transform(raw: ContentData[]): Post[] {
      return raw
        .map(toPost)
        // 排除板块目录页与写作规范
        .filter((p) => !/\/(frontend|backend|bigdata|ai|computer-science|devops)\/$/.test(p.url))
        .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    }
  }
)
