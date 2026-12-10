---
title: 泛型入门与实践
description: TypeScript 泛型的核心语法、约束、推断与实战技巧
date: 2026-12-01
category: Frontend
tags:
  - TypeScript
  - 泛型
author: Gavin
---

# 泛型入门与实践

## 文章背景与问题

泛型让类型可以"参数化"，是编写可复用、类型安全代码的核心工具。组件库、请求封装、状态管理源码中大量使用泛型。

## 基本概念

```ts
function identity<T>(value: T): T {
  return value
}

identity<string>('hello') // 显式指定
identity(42)              // 类型推导：number
```

## 原理分析

泛型在**调用时**确定具体类型，编译期完成类型检查，运行期被完全擦除，不产生任何开销。

## 核心代码

**泛型约束**：

```ts
interface HasId {
  id: number
}

function pickId<T extends HasId>(obj: T): number {
  return obj.id
}
```

**键值联动**：

```ts
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}
```

**实战：类型安全的请求封装**：

```ts
async function request<T>(url: string): Promise<T> {
  const res = await fetch(url)
  return res.json() as Promise<T>
}

interface User {
  name: string
  age: number
}

const user = await request<User>('/api/user') // user 被正确推断为 User
```

## 常见问题

1. **`unknown` 与 `T` 的区别？** `unknown` 是固定类型，`T` 在使用处才确定，可保留调用方传入的具体类型。
2. **泛型默认值？** `function f<T = string>()` 提供缺省类型。

## 总结

泛型三要素：**参数化（`<T>`）、约束（`extends`）、推断（`infer`）**。从封装 API 请求开始练习，是最快的上手路径。
