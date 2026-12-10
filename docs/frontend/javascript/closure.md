---
title: 闭包与作用域
description: 理解 JavaScript 闭包的形成条件、典型应用与内存注意事项
date: 2026-12-05
category: Frontend
tags:
  - JavaScript
  - 闭包
  - 作用域
author: Gavin
---

# 闭包与作用域

## 文章背景与问题

闭包是 JavaScript 中最常用也最容易被误解的概念之一。模块化、防抖节流、函数缓存等经典模式都建立在闭包之上。

## 基本概念

**闭包**：函数与其词法作用域的组合。当内部函数引用了外部函数的变量，且内部函数在外部函数执行完毕后仍可被访问时，闭包形成。

## 原理分析

JavaScript 采用词法作用域（静态作用域），函数在**定义时**确定作用域链，而非调用时。闭包让被引用的变量生命周期延长到函数执行之外。

## 核心代码

```js
function createCounter() {
  let count = 0 // 被闭包捕获
  return {
    inc: () => ++count,
    get: () => count
  }
}

const counter = createCounter()
counter.inc()
counter.inc()
console.log(counter.get()) // 2，count 无法从外部直接访问
```

## 实际案例

防抖函数是闭包的典型应用：

```js
function debounce(fn, wait) {
  let timer = null // 闭包保存定时器状态
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), wait)
  }
}
```

## 常见问题

1. **闭包会导致内存泄漏吗？** 闭包本身不会，但不当持有大对象引用（如 DOM 节点）会阻止 GC 回收。
2. **循环中的闭包问题？** 经典 `var` 循环输出问题，用 `let` 或 IIFE 创建独立作用域解决。

## 总结

闭包的本质是**数据的私有化与状态的持久化**。合理使用可以写出更简洁、安全的代码。
