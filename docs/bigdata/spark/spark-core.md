---
title: Spark 核心原理
description: RDD、DAG、Shuffle 与 Spark SQL 优化要点
date: 2026-11-22
category: Big Data
tags:
  - Spark
  - 批处理
author: Gavin
---

# Spark 核心原理

## 文章背景与问题

离线数仓每日处理 TB 级日志，MapReduce 的多轮落盘模型难以满足时效。Spark 基于内存计算与 DAG 执行计划，成为批处理主流引擎。

## 基本概念

- **RDD**：弹性分布式数据集，不可变、可分区、可并行。
- **Transformation / Action**：算子分惰性转换与触发执行两类。
- **DAG**：Action 触发后按宽依赖切分 Stage，形成有向无环图。
- **Shuffle**：宽依赖边界，数据跨节点重分布，是性能瓶颈主要来源。

## 原理分析

```
SparkApplication → Job（每个 Action）→ Stage（按 Shuffle 切分）→ Task（每个分区）
```

**数据本地性优先级**：PROCESS_LOCAL → NODE_LOCAL → RACK_LOCAL → ANY。

## 核心代码

```scala
val clicks = spark.read.parquet("dwd/clicks/dt=2026-12-03")

clicks
  .groupBy("advertiser_id")
  .agg(count("*").as("click_cnt"), sum("cost").as("total_cost"))
  .write.mode(SaveMode.Overwrite)
  .parquet("dws/advertiser_cost_1d")
```

## 实际案例

**数据倾斜治理**：某广告主占点击量 40%，`groupBy(advertiser_id)` 单 Task 过长。方案：

1. 加盐两阶段聚合（热点 key 拆分）。
2. 开启 AQE：`spark.sql.adaptive.enabled=true` + 倾斜 join 自动拆分。

## 常见问题

1. **cache 和 persist 区别？** cache 是 persist(MEMORY_ONLY) 的简写。
2. **Spark 一定比 MapReduce 快吗？** 迭代计算、内存充足时优势明显；超大数据量且内存不足时差距缩小。

## 总结

Spark 性能优化主线：**减少 Shuffle（分区裁剪、广播小表）+ AQE 自适应 + 避免倾斜**。
