---
title: 数仓分层：ODS/DWD/DWS/ADS
description: 数据仓库分层模型的设计理念与各层职责
date: 2026-12-03
category: Big Data
tags:
  - 数据仓库
  - 数仓分层
  - Hive
author: Gavin
---

# 数仓分层：ODS/DWD/DWS/ADS

## 文章背景与问题

广告数据从埋点日志到报表指标，中间经历清洗、建模与聚合。不分层的数仓会退化成"SQL 面条"，指标口径混乱、无法追溯。

## 基本概念

```
数据源 → ODS → DWD → DWS → ADS → 应用
```

| 层级 | 名称 | 职责 |
| --- | --- | --- |
| ODS | 贴源层 | 原始数据落地，结构与源系统一致，仅做增量/全量同步 |
| DWD | 明细层 | 清洗、脱敏、维度退化，事实粒度最细 |
| DWS | 汇总层 | 按主题轻度聚合（如：广告主日粒度指标） |
| ADS | 应用层 | 面向报表/接口的最终结果表 |

## 原理分析

分层的本质是**空间换时间 + 关注点分离**：

1. 复用中间结果，避免重复计算。
2. 口径统一在 DWS 收敛，ADS 只做展示逻辑。
3. 问题可逐层回溯定位。

## 核心代码

```sql
-- DWD：点击明细（清洗后）
CREATE TABLE dwd_ad_click_detail (
    click_id     STRING,
    advertiser_id BIGINT,
    campaign_id  BIGINT,
    cost         DECIMAL(18,4),
    event_time   TIMESTAMP
) PARTITIONED BY (dt STRING);

-- DWS：广告主日汇总
INSERT OVERWRITE TABLE dws_advertiser_cost_1d PARTITION (dt='2026-12-03')
SELECT advertiser_id,
       COUNT(*)        AS click_cnt,
       SUM(cost)       AS total_cost
FROM dwd_ad_click_detail
WHERE dt = '2026-12-03'
GROUP BY advertiser_id;
```

## 实际案例

某报表指标"消耗金额"在 ADS 层各自计算导致口径不一致，重构后将 `SUM(cost)` 统一下沉到 DWS，所有 ADS 表引用同一张汇总表，口径问题彻底消除。

## 常见问题

1. **DIM 维表放哪里？** 独立 DIM 层，供 DWD/DWS 关联使用。
2. **分层越多越好吗？** 不是，小团队可合并 DWS/ADS，原则是"每层有明确复用价值"。

## 总结

分层口诀：**ODS 原样存、DWD 洗干净、DWS 聚起来、ADS 拿去用**。
