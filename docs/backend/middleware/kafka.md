---
title: Kafka 核心架构
description: 分区、副本、ISR 机制与消息可靠性、顺序性保障
date: 2026-11-15
category: Backend
tags:
  - Kafka
  - 消息队列
  - 分布式
author: Gavin
---

# Kafka 核心架构

## 文章背景与问题

行为日志、广告点击、计费流水都需要削峰填谷与异步解耦。Kafka 以高吞吐著称，是大数据与微服务体系的核心枢纽。

## 基本概念

```
Producer → Topic（逻辑）
              └── Partition 0 ── Leader ── ISR 副本同步 ──> Follower
              └── Partition 1 ...
Consumer Group（组内分区独占，组间广播）
```

- **Partition**：并行度单位，消息有序性仅保证分区内有序。
- **ISR**：与 Leader 保持同步的副本集合。
- **Consumer Group**：同一 Group 内一个分区只被一个消费者消费。

## 原理分析

**高吞吐原因**：顺序写磁盘、零拷贝（sendfile）、页缓存、批量压缩发送、分区并行。

## 核心代码

**可靠性三要素**：

```properties
# Producer：确认所有 ISR 副本落盘
acks=all
enable.idempotence=true
retries=3

# Broker：最小同步副本数
min.insync.replicas=2

# Consumer：手动提交位移，处理完再提交
enable.auto.commit=false
```

## 实际案例

计费链路使用 Kafka 时按 `advertiser_id` 作为分区键，保证同一广告主的扣费消息严格有序，避免重复计费与乱序扣款。

## 常见问题

1. **如何保证消息不丢失？** Producer acks=all + 重试、Broker 多副本 min.insync.replicas≥2、Consumer 手动提交。
2. **如何保证顺序？** 相同业务键路由到同一分区，消费端单线程处理该分区或使用内存队列串行化。
3. **重复消费怎么办？** 消费端幂等设计（唯一键 + 去重表 / Redis SETNX）。

## 总结

Kafka 设计围绕**分区**展开：吞吐靠分区并行，顺序靠分区键，可靠性靠副本 ISR。三个维度想清楚，架构问题就解决了大半。
