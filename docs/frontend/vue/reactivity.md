---
title: Vue 3 响应式原理
description: 从 Proxy 到 effect：解析 Vue 3 响应式系统的核心机制
date: 2026-11-28
category: Frontend
tags:
  - Vue
  - 响应式
  - Composition API
author: Gavin
---

# Vue 3 响应式原理

## 文章背景与问题

Vue 2 使用 `Object.defineProperty` 实现响应式，存在无法检测属性新增/删除、数组索引变更等缺陷。Vue 3 改用 `Proxy`，从语言层面解决了这些问题。

## 基本概念

- **reactive / ref**：创建响应式数据的入口。
- **track（依赖收集）**：读取属性时记录"谁在用这个数据"。
- **trigger（派发更新）**：修改属性时通知所有使用者重新执行。
- **effect**：包裹副作用函数，自动建立依赖关系。

## 原理分析

```
reactive(obj)
    ↓ new Proxy(obj, handlers)
get  → track(target, key)      收集当前 activeEffect
set  → trigger(target, key)    重新执行关联的 effect
```

核心数据结构：`target → key → effects（Set）`，即 WeakMap 嵌套 Map 再嵌套 Set。

## 核心代码

极简响应式实现：

```ts
let activeEffect: (() => void) | null = null
const bucket = new WeakMap<object, Map<string | symbol, Set<() => void>>>()

function track(target: object, key: string | symbol) {
  if (!activeEffect) return
  let depsMap = bucket.get(target)
  if (!depsMap) bucket.set(target, (depsMap = new Map()))
  let deps = depsMap.get(key)
  if (!deps) depsMap.set(key, (deps = new Set()))
  deps.add(activeEffect)
}

function trigger(target: object, key: string | symbol) {
  const deps = bucket.get(target)?.get(key)
  deps?.forEach((fn) => fn())
}

function reactive<T extends object>(obj: T): T {
  return new Proxy(obj, {
    get(target, key, receiver) {
      track(target, key)
      return Reflect.get(target, key, receiver)
    },
    set(target, key, value, receiver) {
      const result = Reflect.set(target, key, value, receiver)
      trigger(target, key)
      return result
    }
  })
}

function effect(fn: () => void) {
  activeEffect = fn
  fn() // 首次执行触发 get，完成依赖收集
  activeEffect = null
}
```

## 实际案例

```ts
const state = reactive({ count: 0 })
effect(() => console.log('count:', state.count)) // 立即输出 count: 0
state.count++ // 自动输出 count: 1
```

## 常见问题

1. **ref 为什么需要 `.value`？** ref 内部用对象包装基本类型，通过 getter/setter 触发 track/trigger。
2. **解构会丢失响应式吗？** 直接解构 reactive 对象会丢失，需用 `toRefs`。

## 总结

Vue 3 响应式 = **Proxy 拦截 + 依赖收集（track）+ 派发更新（trigger）**。理解 bucket 数据结构，就理解了整个系统。
