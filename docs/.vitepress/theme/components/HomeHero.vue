<script setup lang="ts">
import { withBase } from 'vitepress'

const githubUrl = 'https://github.com/GavinGuo000'
</script>

<template>
  <div class="hero">
    <div class="hero-content">
      <p class="greeting">Hello, I'm</p>
      <h1 class="name">Gavin</h1>
      <h2 class="title">Full-Stack Engineer · AI Researcher</h2>
      <p class="subtitle">
        专注于现代 Web 工程架构、分布式系统、大数据技术与人工智能。<br />
        持续探索软件工程与人工智能的结合，关注技术创新与工程实践。
      </p>
      <div class="actions">
        <a class="btn primary" :href="withBase('/blog/')">探索技术文章</a>
        <a class="btn" :href="githubUrl" target="_blank" rel="noreferrer">GitHub</a>
        <a class="btn" :href="withBase('/about/')">关于我</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
}

.hero-content {
  position: relative;
  max-width: 1152px;
  margin: 0 auto;
  padding: 96px 24px 48px;
  text-align: center;
}

.greeting {
  font-size: 18px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  margin-bottom: 8px;
  letter-spacing: 0.02em;
}

.name {
  font-size: 60px;
  line-height: 1.1;
  letter-spacing: -0.04em;
  font-weight: 800;
  margin-bottom: 14px;
  background: var(--vp-c-brand-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.title {
  font-size: 24px;
  font-weight: 700;
  color: var(--vp-c-text-1);
  margin-bottom: 18px;
  letter-spacing: -0.01em;
}

.subtitle {
  font-size: 15.5px;
  line-height: 1.85;
  color: var(--vp-c-text-2);
  max-width: 600px;
  margin: 0 auto 36px;
}

.actions {
  display: flex;
  justify-content: center;
  gap: 14px;
  flex-wrap: wrap;
}

.btn {
  display: inline-flex;
  align-items: center;
  padding: 11px 26px;
  border-radius: 10px;
  font-size: 14.5px;
  font-weight: 600;
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg-soft);
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.btn:hover {
  border-color: var(--vp-c-brand-2);
  color: var(--vp-c-brand-1);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.1);
}

.btn.primary {
  background: var(--vp-c-brand-gradient);
  border-color: transparent;
  color: #fff;
  box-shadow: 0 2px 8px rgba(99, 102, 241, 0.25);
}

.btn.primary:hover {
  color: #fff;
  opacity: 0.92;
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(99, 102, 241, 0.35);
}

@media (max-width: 768px) {
  .hero-content {
    padding: 64px 16px 32px;
  }
  .name {
    font-size: 42px;
  }
  .title {
    font-size: 19px;
  }
}
</style>
