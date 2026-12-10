---
title: JUC 并发编程要点
description: Java 并发核心：线程池、锁、volatile、AQS 与常见并发容器
date: 2026-12-06
category: Backend
tags:
  - Java
  - 并发编程
  - JUC
author: Gavin
---

# JUC 并发编程要点

## 文章背景与问题

广告平台的实时计费、日志聚合等场景都是高并发写入。JUC（java.util.concurrent）是 Java 并发编程的核心工具包，用错线程池或锁会直接引发线上事故。

## 基本概念

| 工具 | 用途 |
| --- | --- |
| ThreadPoolExecutor | 线程池，控制并发度与队列缓冲 |
| synchronized / ReentrantLock | 互斥锁 |
| volatile | 可见性 + 禁止指令重排 |
| AtomicInteger / LongAdder | 无锁原子计数 |
| ConcurrentHashMap | 高并发 Map |
| CountDownLatch / CyclicBarrier | 线程协调 |

## 原理分析

**线程池执行流程**：核心线程 → 队列 → 非核心线程 → 拒绝策略。

**AQS 思想**：`state` 变量 + CLH 队列。ReentrantLock、CountDownLatch、Semaphore 都基于 AQS 实现，获取失败则入队挂起，释放时唤醒。

## 核心代码

```java
// 生产级线程池：显式参数，避免 Executors 快捷方法的 OOM 风险
ThreadPoolExecutor pool = new ThreadPoolExecutor(
    8,                              // 核心线程
    16,                             // 最大线程
    60L, TimeUnit.SECONDS,          // 空闲回收
    new LinkedBlockingQueue<>(1000),// 有界队列
    new ThreadFactoryBuilder().setNameFormat("billing-%d").build(),
    new ThreadPoolExecutor.CallerRunsPolicy() // 拒绝策略：调用方执行
);
```

## 实际案例

计费去重场景使用 `ConcurrentHashMap.computeIfAbsent` + 定时清理替代全局锁，锁粒度从整个 Map 降低到单个桶，吞吐显著提升。

## 常见问题

1. **volatile 能保证原子性吗？** 不能，`i++` 仍需 synchronized 或 Atomic 类。
2. **synchronized 与 ReentrantLock 怎么选？** 优先 synchronized（简单、JVM 优化好）；需要公平锁、超时、可中断时选 ReentrantLock。
3. **线程池大小如何设置？** CPU 密集型约 N+1，IO 密集型约 2N，最终以压测为准。

## 总结

并发编程三板斧：**可见性（volatile）、原子性（锁 / CAS）、有序性（happens-before）**。线程池务必手动创建、参数显式声明。
