---
title: Event Loop 机制
description: 深入理解 JavaScript 事件循环：宏任务、微任务与执行时序
date: 2026-12-08
category: Frontend
tags:
  - JavaScript
  - Event Loop
  - 异步编程
author: Gavin
---

# Event Loop 机制

## 文章背景与问题

JavaScript 是单线程语言，却能处理大量异步操作（网络请求、定时器、事件监听）。理解 Event Loop 是掌握异步编程、排查执行顺序问题的基础。

## 基本概念

- **调用栈（Call Stack）**：同步代码的执行场所。
- **任务队列**：分为宏任务（Macrotask）与微任务（Microtask）。
  - 宏任务：`setTimeout`、`setInterval`、I/O、UI 渲染。
  - 微任务：`Promise.then`、`queueMicrotask`、`MutationObserver`。

## 原理分析

每一轮事件循环的执行顺序：

```
执行同步代码（调用栈）
    ↓
清空全部微任务队列
    ↓
（必要时渲染）
    ↓
取一个宏任务执行
    ↓
再次清空微任务 → 循环
```

## 核心代码

```js
console.log('1')

setTimeout(() => console.log('2'), 0)

Promise.resolve()
  .then(() => console.log('3'))
  .then(() => console.log('4'))

console.log('5')

// 输出：1 5 3 4 2
```

## 实际案例

在广告平台前端埋点场景中，将上报逻辑放入微任务可以确保在当前交互状态稳定后再采集数据，避免读取到未更新的响应式状态。

## 常见问题

1. **async/await 的执行时机？** `await` 之后的代码相当于放入 `.then()` 微任务。
2. **Node.js 与浏览器的 Event Loop 差异？** Node 分为多个阶段（timers、poll 等），`setImmediate` 与 `process.nextTick` 有独立优先级。

## 总结

记忆口诀：**同步 → 微任务全部清空 → 一个宏任务 → 循环**。掌握它即可解决绝大多数执行顺序问题。
