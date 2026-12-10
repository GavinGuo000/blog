import type { Theme } from 'vitepress'
import Teek from 'vitepress-theme-teek'
import 'vitepress-theme-teek/index.css'
import './custom.css'

import HomeHero from './components/HomeHero.vue'
import TechCard from './components/TechCard.vue'
import ProjectCard from './components/ProjectCard.vue'
import Timeline from './components/Timeline.vue'
import PostList from './components/PostList.vue'
import PublicationList from './components/PublicationList.vue'

export default {
  // 继承 Teek 主题（Teek 自身基于 VitePress DefaultTheme 扩展）
  extends: Teek,
  enhanceApp(ctx) {
    // 必须调用：注册 Teek 内置组件与功能
    Teek.enhanceApp(ctx)
    // 注册本项目自定义组件
    ctx.app.component('HomeHero', HomeHero)
    ctx.app.component('TechCard', TechCard)
    ctx.app.component('ProjectCard', ProjectCard)
    ctx.app.component('Timeline', Timeline)
    ctx.app.component('PostList', PostList)
    ctx.app.component('PublicationList', PublicationList)
  }
} satisfies Theme
