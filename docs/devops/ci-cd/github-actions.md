---
title: GitHub Actions 自动化部署
description: 以本博客为例：静态站点自动构建并发布到 GitHub Pages
date: 2026-10-10
category: DevOps
tags:
  - GitHub Actions
  - CI/CD
  - GitHub Pages
author: Gavin
---

# GitHub Actions 自动化部署

## 文章背景与问题

手动构建上传静态站点繁琐且易错。GitHub Actions 可以在 push 后自动完成"安装依赖 → 构建 → 发布 Pages"全流程。

## 基本概念

- **Workflow**：`.github/workflows/*.yml` 定义的自动化流程。
- **Event**：触发条件（push、PR、定时、手动）。
- **Job / Step**：一次 runner 上的任务与其中的执行步骤。

## 原理分析

```
git push (main)
    ↓ on.push 触发
Actions Runner
    ├── checkout 代码
    ├── setup-node 安装 Node 环境
    ├── npm ci 安装依赖
    ├── npm run docs:build 构建静态产物
    └── upload-pages-artifact → deploy-pages → GitHub Pages
```

## 核心代码

本仓库 [.github/workflows/deploy.yml](https://github.com/gavinguo/blog/blob/main/.github/workflows/deploy.yml) 的关键配置：

```yaml
permissions:
  contents: read
  pages: write      # 发布 Pages 必需
  id-token: write

jobs:
  build:
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run docs:build
      - uses: actions/upload-pages-artifact@v3
        with: { path: docs/.vitepress/dist }
  deploy:
    needs: build
    uses: 标准 deploy-pages 流程
```

## 实际案例

**启用步骤**：

1. 仓库 Settings → Pages → Source 选择 **GitHub Actions**。
2. 推送 main 分支，Actions 页签观察工作流运行。
3. 部署完成后访问 `https://<用户名>.github.io/<仓库名>/`。

## 常见问题

1. **404 但部署成功？** 检查 VitePress `base` 是否与仓库名一致。
2. **npm ci 失败？** 必须提交 `package-lock.json`，`npm ci` 依赖 lockfile。

## 总结

GitHub Actions + Pages 是静态站点零成本 CI/CD 的标准答案：无需服务器、HTTPS 自动配置、push 即发布。
