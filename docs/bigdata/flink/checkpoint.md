---
title: Flink Checkpoint 与状态一致性
description: 分布式快照、Barrier 机制与端到端 Exactly-Once
date: 2026-11-10
category: Big Data
tags:
  - Flink
  - 流处理
  - 状态一致性
author: Gavin
---

# Flink Checkpoint 与状态一致性

## 文章背景与问题

实时计费要求"一条消息不多不少处理一次"。Flink 通过 Chandy-Lamport 分布式快照算法（Checkpoint Barrier）实现状态一致性。

## 基本概念

- **State**：算子的中间状态（窗口聚合、去重集合）。
- **Checkpoint**：全局一致性快照，定期写入持久化存储。
- **Barrier**：随数据流注入的特殊标记，Barrier 对齐处即快照点。

## 原理分析

```
Source ──[data... n ... Barrier(n) ...]──> Map ──> KeyBy/Shuffle ──> Sink
JobManager 周期性向 Source 注入 Barrier(n)
各算子收到 Barrier(n) → 异步快照自身状态到存储
所有算子完成 → Checkpoint n 全局成功
```

- **对齐模式**：多输入算子等待所有通道的同编号 Barrier 到齐才快照，保证精确一次。
- **非对齐模式**：Barrier 随通道快照，降低反压场景下的 checkpoint 延迟。

## 核心代码

```java
env.enableCheckpointing(60_000, CheckpointingMode.EXACTLY_ONCE);
env.getCheckpointConfig().setMinPauseBetweenCheckpoints(30_000);
env.getCheckpointConfig().setCheckpointStorage("hdfs:///flink/ckpt");

// 端到端 Exactly-Once：Kafka 事务 Sink
KafkaSink<String> sink = KafkaSink.<String>builder()
    .setDeliveryGuarantee(DeliveryGuarantee.EXACTLY_ONCE)
    .setTransactionalIdPrefix("billing-")
    .setProperty("transaction.timeout.ms", "600000")
    .build();
```

## 实际案例

反压导致 Barrier 流动缓慢、checkpoint 超时失败。处理：开启非对齐快照 + 增大 timeout + 拆分热点算子并行度，checkpoint 时长从超时恢复到 8s 内完成。

## 常见问题

1. **Checkpoint 与 Savepoint？** Savepoint 手动触发、用于版本升级/迁移；Checkpoint 自动、用于故障恢复。
2. **两阶段提交（2PC）的作用？** Sink 端预提交事务，checkpoint 完成时再提交，实现端到端精确一次。

## 总结

Flink 一致性 = **Barrier 快照状态 + 2PC 协调外部系统**。监控 checkpoint 时长与对齐时间，是实时任务运维的核心指标。
