---
title: Big Data 大数据技术体系
description: 大数据知识体系总览：Hadoop 生态、数据仓库、Spark/Flink 计算、存储与数据治理
---

# Big Data 大数据技术体系

## 学习路线

1. **基础生态**：HDFS → YARN → MapReduce
2. **数据仓库**：分层建模（ODS/DWD/DWS/ADS）→ 维度建模
3. **计算引擎**：Hive → Spark（批）→ Flink（流）
4. **存储选型**：Doris / ClickHouse（OLAP）、HBase（KV）、ES（检索）
5. **数据链路**：Flume / Canal / DataX 采集 → Kafka 传输
6. **数据治理**：质量、元数据、血缘、标准、资产

## 知识分类

```
BigData
|
+-- 01. 大数据基础        （概念 / Hadoop 生态 / HDFS / YARN / MapReduce）
+-- 02. 数据仓库          （数仓基础 / 分层 / ODS / DWD / DWS / ADS / 维度建模）
+-- 03. 数据计算          （Hive / Spark / Flink / SQL / 批处理 / 流处理）
+-- 04. 数据存储          （Doris / ClickHouse / HBase / Elasticsearch）
+-- 05. 数据采集与传输    （Kafka / Flume / DataX / Canal）
+-- 06. 数据治理          （数据质量 / 元数据 / 血缘 / 标准 / 资产）
```

## 精选文章

<PostList category="Big Data" />
