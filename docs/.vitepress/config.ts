import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'
import { defineTeekConfig } from 'vitepress-theme-teek/config'

// ===== 站点基础信息（按需修改） =====
const SITE_NAME = 'Gavin Tech Blog'
const SITE_DESC = 'Full-Stack Engineer | AI Researcher —— 现代 Web 工程架构、分布式系统、大数据与人工智能'
// 用户站点仓库（username.github.io），base 为 '/'
const GITHUB_URL = 'https://github.com/GavinGuo000/GavinGuo000.github.io'

// ===== 统一维护导航 =====
const nav = [
  { text: '首页', link: '/' },
  { text: '关于我', link: '/about/' },
  {
    text: '技术体系',
    items: [
      { text: 'Frontend 前端', link: '/frontend/' },
      { text: 'Backend 后端', link: '/backend/' },
      { text: 'Big Data 大数据', link: '/bigdata/' },
      { text: 'AI 人工智能', link: '/ai/' },
      { text: 'Computer Science 计算机基础', link: '/computer-science/' },
      { text: 'DevOps 云原生', link: '/devops/' }
    ]
  },
  { text: '项目实践', link: '/projects/' },
  { text: '科研成果', link: '/research/' },
  { text: '博客文章', link: '/blog/' }
]

// ===== 统一维护侧边栏 =====
const sidebar = {
  '/about/': [
    {
      text: '关于我',
      items: [
        { text: '个人简介', link: '/about/' },
        { text: '职业经历', link: '/about/experience' },
        { text: '技术能力', link: '/about/skills' },
        { text: '教育背景', link: '/about/education' }
      ]
    }
  ],
  '/frontend/': [
    { text: 'Frontend 总览', link: '/frontend/' },
    {
      text: 'JavaScript',
      items: [
        { text: 'Event Loop 机制', link: '/frontend/javascript/event-loop' },
        { text: '闭包与作用域', link: '/frontend/javascript/closure' }
      ]
    },
    {
      text: 'TypeScript',
      items: [{ text: '泛型入门与实践', link: '/frontend/typescript/generics' }]
    },
    {
      text: 'Vue',
      items: [{ text: 'Vue 3 响应式原理', link: '/frontend/vue/reactivity' }]
    },
    {
      text: 'React',
      items: [{ text: 'React Hooks 原理与实践', link: '/frontend/react/hooks' }]
    }
  ],
  '/backend/': [
    { text: 'Backend 总览', link: '/backend/' },
    {
      text: 'Java',
      items: [{ text: 'JUC 并发编程要点', link: '/backend/java/concurrency' }]
    },
    {
      text: 'Spring',
      items: [{ text: 'Spring Boot 自动装配原理', link: '/backend/spring/spring-boot' }]
    },
    {
      text: '数据库',
      items: [{ text: 'MySQL 索引与 SQL 优化', link: '/backend/database/mysql-index' }]
    },
    {
      text: '消息队列',
      items: [{ text: 'Kafka 核心架构', link: '/backend/middleware/kafka' }]
    }
  ],
  '/bigdata/': [
    { text: 'Big Data 总览', link: '/bigdata/' },
    {
      text: '数据仓库',
      items: [{ text: '数仓分层：ODS/DWD/DWS/ADS', link: '/bigdata/data-warehouse/layering' }]
    },
    {
      text: '数据计算',
      items: [
        { text: 'Spark 核心原理', link: '/bigdata/spark/spark-core' },
        { text: 'Flink Checkpoint 与状态一致性', link: '/bigdata/flink/checkpoint' }
      ]
    }
  ],
  '/ai/': [
    { text: 'AI 总览', link: '/ai/' },
    {
      text: '大语言模型',
      items: [{ text: 'Transformer 架构详解', link: '/ai/llm/transformer' }]
    },
    {
      text: 'Agent',
      items: [{ text: 'RAG 检索增强生成实践', link: '/ai/agent/rag' }]
    },
    {
      text: '知识图谱',
      items: [{ text: '知识图谱自动构建流程', link: '/ai/knowledge-graph/construction' }]
    },
    {
      text: '时间序列预测',
      items: [{ text: 'MS-MoE：多尺度混合专家模型', link: '/ai/time-series/ms-moe' }]
    }
  ],
  '/computer-science/': [
    { text: 'Computer Science 总览', link: '/computer-science/' },
    {
      text: '数据结构与算法',
      items: [{ text: '动态规划解题框架', link: '/computer-science/algorithm/dp' }]
    },
    {
      text: '计算机网络',
      items: [{ text: 'TCP 连接管理与四次挥手', link: '/computer-science/network/tcp' }]
    },
    {
      text: '密码学与信息安全',
      items: [{ text: '国密算法 SM2/SM3/SM4 概览', link: '/computer-science/cryptography/sm-crypto' }]
    }
  ],
  '/devops/': [
    { text: 'DevOps 总览', link: '/devops/' },
    {
      text: '容器化',
      items: [{ text: 'Docker 核心概念与最佳实践', link: '/devops/docker/basics' }]
    },
    {
      text: 'CI/CD',
      items: [{ text: 'GitHub Actions 自动化部署', link: '/devops/ci-cd/github-actions' }]
    }
  ],
  '/projects/': [
    { text: '项目总览', link: '/projects/' },
    {
      text: '企业级工程项目',
      items: [
        { text: '信息流广告平台', link: '/projects/advertising-platform' },
        { text: '智慧城市综合管理平台', link: '/projects/smart-city' },
        { text: '微前端架构改造', link: '/projects/micro-frontend' },
        { text: '智能工单排查平台', link: '/projects/intelligent-diagnosis' }
      ]
    },
    {
      text: 'AI 项目',
      items: [
        { text: 'AiderVer-KE 知识图谱构建系统', link: '/projects/aiderver-ke' },
        { text: 'MS-MoE 时间序列预测模型', link: '/projects/ms-moe' }
      ]
    }
  ],
  '/research/': [
    {
      text: '科研成果',
      items: [
        { text: '科研总览', link: '/research/' },
        { text: '研究方向', link: '/research/research-interests' },
        { text: '学术论文', link: '/research/publications' }
      ]
    }
  ],
  '/blog/': [
    {
      text: '博客文章',
      items: [
        { text: '全部文章', link: '/blog/' },
        { text: '文章写作规范', link: '/blog/writing-guide' }
      ]
    }
  ]
}

// ===== Teek 主题配置 =====
// 全部配置项参考：https://vp.teek.top/reference/config.html
const teekConfig = defineTeekConfig({
  // 保留本项目自定义的 VitePress 首页（HomeHero + 卡片区块），不启用 Teek 博客风首页
  teekHome: false,
  vpHome: true,
  // 文章页使用 Teek 单卡片风格
  pageStyle: 'card',
  // 侧边栏分组支持折叠
  sidebarTrigger: true,
  // 页面加载动画
  loading: '正在加载...',
  // 回到顶部按钮（带阅读进度）
  backTop: { enabled: true, content: 'progress' },
  // 代码块增强：超长自动折叠
  codeBlock: { enabled: true, collapseHeight: 700 },
  // 主题增强：聚光灯 + 主题色切换
  themeEnhance: {
    enabled: true,
    spotlight: {
      defaultStyle: 'aside',
      defaultValue: true
    },
    themeColor: {
      defaultColorName: 'vp-primary',
      defaultSpread: true
    }
  },
  // 视图过渡动画
  windowTransition: true,
  // 深色/浅色切换过渡
  viewTransition: { enabled: true }
})

export default withMermaid(
  defineConfig({
    extends: teekConfig,
    base: '/',
    lang: 'zh-CN',
    title: SITE_NAME,
    description: SITE_DESC,
    lastUpdated: true,
    cleanUrls: true,
    ignoreDeadLinks: [/^https?:\/\/localhost/],

    head: [
      ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
      ['meta', { property: 'og:type', content: 'website' }],
      ['meta', { property: 'og:title', content: SITE_NAME }],
      ['meta', { property: 'og:description', content: SITE_DESC }],
      ['meta', { name: 'author', content: 'Gavin' }]
    ],

    // 部署后改为正式域名以生成 sitemap，例如 https://gavinguo.github.io/blog/
    sitemap: {
      hostname: 'https://gavinguo000.github.io'
    },

    markdown: {
      lineNumbers: true,
      math: true,
      theme: {
        light: 'github-light',
        dark: 'github-dark'
      }
    },

    mermaid: {},

    themeConfig: {
      logo: '/logo.svg',
      siteTitle: 'Gavin Tech',
      nav,
      sidebar,
      outline: { level: [2, 3], label: '本页目录' },
      search: {
        provider: 'local',
        options: {
          translations: {
            button: { buttonText: '搜索文章', buttonAriaLabel: '搜索文章' },
            modal: {
              displayDetails: '显示详细列表',
              resetButtonTitle: '重置',
              backButtonTitle: '关闭',
              noResultsText: '没有找到相关结果',
              footer: {
                selectText: '选择',
                navigateText: '切换',
                closeText: '关闭'
              }
            }
          }
        }
      },
      socialLinks: [{ icon: 'github', link: GITHUB_URL }],
      editLink: {
        pattern: `${GITHUB_URL}/edit/main/docs/:path`,
        text: '在 GitHub 上编辑此页'
      },
      footer: {
        message: '基于 VitePress 构建',
        copyright: 'Copyright © 2026 Gavin'
      },
      docFooter: { prev: '上一篇', next: '下一篇' },
      lastUpdatedText: '最后更新',
      darkModeSwitchLabel: '主题',
      returnToTopLabel: '回到顶部',
      sidebarMenuLabel: '目录'
    }
  })
)
