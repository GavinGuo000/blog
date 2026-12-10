---
title: 文章写作规范
description: Markdown Frontmatter 与正文结构规范
---

# 文章写作规范

## 存放位置

文章放入对应技术板块的子目录，例如：

```
docs/frontend/javascript/promise.md
docs/ai/llm/bert.md
docs/backend/java/jvm.md
```

## Frontmatter 模板

```yaml
---
title: React Hooks 原理与实践
description: 深入理解 React Hooks 的设计思想和使用方式
date: 2026-12-10
category: Frontend        # Frontend / Backend / Big Data / AI / Computer Science / DevOps
tags:
  - React
  - Hooks
  - JavaScript
author: Gavin
---
```

::: warning 注意
- `category` 必须与板块 index 页面 `<PostList category="..." />` 中的值一致，否则不会出现在分类列表中。
- `date` 决定文章排序，格式 `YYYY-MM-DD`。
:::

## 正文结构

1. 文章背景与问题
2. 基本概念
3. 原理分析
4. 核心代码
5. 实际案例
6. 常见问题
7. 总结

## Markdown 扩展能力

- 代码高亮：` ```ts / java / python ` 等语言标注。
- 数学公式：`$E = mc^2$`（行内）、`$$...$$`（块级）。
- 流程图：````mermaid 代码块。
- 提示块：`::: tip / warning / danger`。
