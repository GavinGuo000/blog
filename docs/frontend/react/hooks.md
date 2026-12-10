---
title: React Hooks 原理与实践
description: 深入理解 React Hooks 的设计思想和使用方式
date: 2026-11-20
category: Frontend
tags:
  - React
  - Hooks
  - JavaScript
author: Gavin
---

# React Hooks 原理与实践

## 文章背景与问题

Hooks 让函数组件拥有状态与副作用能力，替代了 class 组件中 `this` 绑定、生命周期分散等痛点。但闭包陷阱、依赖数组等问题也让新手频繁踩坑。

## 基本概念

- **useState**：组件状态，返回 `[state, setState]`。
- **useEffect**：副作用（请求、订阅、DOM 操作），在渲染后执行。
- **useMemo / useCallback**：缓存计算结果 / 函数引用。
- **useRef**：跨渲染保存可变值，不触发重渲染。

## 原理分析

Hooks 按**调用顺序**与组件实例上的链表节点一一对应，因此：

1. 不能在条件语句中调用 Hook（顺序会错乱）。
2. 每次渲染都是独立的闭包，effect 捕获的是当次渲染的变量值。

## 核心代码

自定义 Hook 封装请求逻辑：

```tsx
function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    fetch(url, { signal: controller.signal })
      .then((res) => res.json())
      .then(setData)
      .catch((e) => (e.name !== 'AbortError' ? setError(e) : undefined))
      .finally(() => setLoading(false))
    return () => controller.abort()
  }, [url])

  return { data, loading, error }
}
```

## 实际案例

**闭包陷阱**：定时器中读取到旧的 state。

```tsx
// 错误：interval 回调永远捕获初始 count
useEffect(() => {
  const id = setInterval(() => console.log(count), 1000)
  return () => clearInterval(id)
}, [])

// 正确：用函数式更新或 useRef 保存最新值
useEffect(() => {
  const id = setInterval(() => setCount((c) => c + 1), 1000)
  return () => clearInterval(id)
}, [])
```

## 常见问题

1. **依赖数组要不要写全？** 要。ESLint 规则 `react-hooks/exhaustive-deps` 应开启。
2. **useMemo 是否越多越好？** 不是。缓存本身有成本，仅用于昂贵计算或引用稳定性场景。

## 总结

Hooks 的心智模型：**每次渲染都是一次独立的函数调用，状态通过链表按顺序恢复**。理解这一点，闭包陷阱和依赖问题就不再神秘。
