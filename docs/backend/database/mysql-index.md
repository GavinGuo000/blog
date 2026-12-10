---
title: MySQL 索引与 SQL 优化
description: B+ 树索引原理、失效场景与慢 SQL 优化方法论
date: 2026-11-25
category: Backend
tags:
  - MySQL
  - 索引
  - SQL 优化
author: Gavin
---

# MySQL 索引与 SQL 优化

## 文章背景与问题

广告报表查询动辄扫描千万行数据，索引设计不当会导致查询从毫秒级劣化到分钟级。索引是数据库性能的第一道防线。

## 基本概念

- **B+ 树**：InnoDB 索引结构。非叶子节点只存键值，叶子节点存数据并双向链接，适合范围查询。
- **聚簇索引**：叶子节点存整行数据（主键）。
- **二级索引**：叶子节点存主键值，回表查询完整行。
- **覆盖索引**：查询列全部在索引中，避免回表。

## 原理分析

**最左前缀原则**：联合索引 `(a, b, c)` 可命中 `a`、`a,b`、`a,b,c`，跳过 `a` 则无法使用。

**索引失效常见场景**：

1. 对索引列使用函数或运算：`WHERE DATE(create_time) = '2026-12-10'`
2. 隐式类型转换：字符串列用数字比较
3. 前导模糊：`LIKE '%keyword'`
4. `OR` 连接非索引列
5. 不满足最左前缀

## 核心代码

```sql
-- 反例：函数导致索引失效
SELECT * FROM ad_report WHERE DATE(create_time) = '2026-12-10';

-- 正例：改为范围查询
SELECT id, campaign_id, cost
FROM ad_report
WHERE create_time >= '2026-12-10 00:00:00'
  AND create_time <  '2026-12-11 00:00:00';

-- 执行计划确认
EXPLAIN SELECT ...;  -- type=range, key=idx_create_time, Extra=Using index
```

## 实际案例

报表接口优化：将 `SELECT *` 改为指定列并建立联合索引 `(campaign_id, create_time, cost)`，利用覆盖索引消除回表，P99 延迟从 4.2s 降至 180ms。

## 常见问题

1. **索引是不是越多越好？** 不是。写放大问题：每次 INSERT/UPDATE 需维护所有索引。
2. **`count(*)` 与 `count(1)` 与 `count(id)` 性能差异？** InnoDB 下三者接近，优化器会选择最小索引扫描。

## 总结

优化路径：**EXPLAIN 定位 → 最左前缀设计联合索引 → 覆盖索引减少回表 → 必要时改写 SQL**。
