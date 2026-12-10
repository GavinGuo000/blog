---
layout: home
title: Gavin | Full-Stack Engineer & AI Researcher
description: 个人技术品牌博客：全栈开发、大数据、人工智能技术知识库与项目作品集
---

<HomeHero />

<div class="home-section">
  <h2>技术领域</h2>
  <p class="section-desc">六大技术板块，系统化的个人技术知识体系。</p>
  <div class="card-grid">
    <TechCard
      icon="🎨"
      title="Frontend Development"
      description="现代 Web 工程架构：Vue / React 生态、TypeScript、微前端、性能优化与浏览器原理。"
      :tags="['Vue', 'React', 'TypeScript', 'Vite', '微前端']"
      link="/frontend/"
    />
    <TechCard
      icon="⚙️"
      title="Backend Development"
      description="Java 后端与分布式系统：Spring 生态、微服务、数据库、消息队列与高并发架构。"
      :tags="['Java', 'Spring', 'MySQL', 'Kafka', 'Golang']"
      link="/backend/"
    />
    <TechCard
      icon="📊"
      title="Big Data Engineering"
      description="大数据平台建设：Hadoop 生态、Spark / Flink 计算、数据仓库分层与数据治理。"
      :tags="['Hadoop', 'Spark', 'Flink', 'Hive', 'Doris']"
      link="/bigdata/"
    />
    <TechCard
      icon="🤖"
      title="Artificial Intelligence"
      description="AI 模型与应用开发：大语言模型、Agent、知识图谱、扩散模型与时间序列预测。"
      :tags="['LLM', 'Agent', 'RAG', 'PyTorch', '知识图谱']"
      link="/ai/"
    />
  </div>
</div>

<div class="home-section">
  <h2>核心项目</h2>
  <p class="section-desc">代表性工程项目与 AI 研究成果。</p>
  <div class="card-grid">
    <ProjectCard
      name="信息流广告平台"
      role="全栈开发 / 架构"
      description="广告检索、投放与计费一体化平台，支撑高并发实时广告请求。"
      :tags="['Java', 'Spring Cloud', 'Kafka', 'Redis']"
      link="/projects/advertising-platform"
    />
    <ProjectCard
      name="微前端架构改造"
      role="前端架构"
      description="单体前端向微前端架构演进，实现多团队独立开发与部署。"
      :tags="['Vue 3', 'qiankun', 'Monorepo']"
      link="/projects/micro-frontend"
    />
    <ProjectCard
      name="智能工单排查平台"
      role="全栈开发"
      description="基于大模型的工单智能分类、根因定位与自动化排查平台。"
      :tags="['LLM', 'RAG', 'NestJS']"
      link="/projects/intelligent-diagnosis"
    />
    <ProjectCard
      name="AiderVer-KE 知识图谱构建框架"
      role="AI 研究"
      description="多智能体协作的自动化知识图谱构建系统。"
      :tags="['Multi-Agent', '知识图谱', 'LangChain']"
      link="/projects/aiderver-ke"
    />
    <ProjectCard
      name="MS-MoE 时间序列预测模型"
      role="AI 研究"
      description="多尺度混合专家架构的长期时间序列预测模型。"
      :tags="['PyTorch', 'MoE', 'Time Series']"
      link="/projects/ms-moe"
    />
    <ProjectCard
      name="智慧城市综合管理平台"
      role="技术架构"
      description="城市数据接入、可视化与事件处置的综合管理平台。"
      :tags="['大数据', '微服务', '可视化']"
      link="/projects/smart-city"
    />
  </div>
</div>

<div class="home-section">
  <h2>科研与学术</h2>
  <p class="section-desc">研究方向：大语言模型、多智能体系统、知识图谱自动构建、时间序列预测。</p>
  <div class="card-grid">
    <TechCard
      icon="🔬"
      title="研究方向"
      description="LLM、Multi-Agent、知识图谱、多尺度混合专家模型、AI 工程应用。"
      link="/research/research-interests"
    />
    <TechCard
      icon="📄"
      title="学术论文"
      description="论文列表、发表与投稿记录、DOI 与代码链接。"
      link="/research/publications"
    />
    <TechCard
      icon="🧪"
      title="研究项目"
      description="AiderVer-KE、MS-MoE 等 AI 研究项目。"
      link="/research/"
    />
  </div>
</div>

<div class="home-section">
  <h2>最新技术文章</h2>
  <p class="section-desc">最近发布的 6 篇技术文章。</p>
  <PostList :limit="6" grid />
</div>
