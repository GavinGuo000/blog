---
title: 项目实践
description: 代表性工程项目与 AI 项目作品集
---

# 项目实践

::: tip 说明
以下项目内容为基于个人技术背景整理的框架性描述，具体数据与细节请按实际情况补充修改。
:::

## 企业级工程项目

<div class="card-grid">
  <ProjectCard
    name="信息流广告平台"
    role="全栈开发 / 架构"
    description="广告检索、投放、计费一体化平台，支撑高并发实时广告请求。"
    :tags="['Java', 'Spring Cloud', 'Kafka', 'MySQL', 'Redis']"
    link="/projects/advertising-platform"
  />
  <ProjectCard
    name="智慧城市综合管理平台"
    role="技术架构 / 项目管理"
    description="城市数据接入、态势可视化与事件处置的综合管理平台。"
    :tags="['大数据', '微服务', '可视化', '国密']"
    link="/projects/smart-city"
  />
  <ProjectCard
    name="微前端架构改造"
    role="前端架构"
    description="单体前端向微前端演进，支撑多团队独立开发与部署。"
    :tags="['Vue 3', 'qiankun', 'Monorepo']"
    link="/projects/micro-frontend"
  />
  <ProjectCard
    name="智能工单排查平台"
    role="全栈开发"
    description="基于大模型的工单智能分类、根因定位与自动化排查。"
    :tags="['LLM', 'RAG', 'NestJS', 'Java']"
    link="/projects/intelligent-diagnosis"
  />
</div>

## AI 项目

<div class="card-grid">
  <ProjectCard
    name="AiderVer-KE 知识图谱构建系统"
    role="AI 研究 / 开发"
    description="多智能体协作的自动化知识图谱构建框架。"
    :tags="['Multi-Agent', '知识图谱', 'LangChain', 'Python']"
    link="/projects/aiderver-ke"
  />
  <ProjectCard
    name="MS-MoE 时间序列预测模型"
    role="AI 研究 / 开发"
    description="多尺度混合专家架构的长期时间序列预测模型。"
    :tags="['PyTorch', 'MoE', 'Time Series']"
    link="/projects/ms-moe"
  />
</div>

## 项目模板

每个项目详情页遵循统一结构：**项目背景 → 项目目标 → 系统架构 → 核心技术 → 核心功能 → 个人职责 → 关键技术难点 → 技术解决方案 → 项目成果 → 项目总结**。
