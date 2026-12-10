---
title: TCP 连接管理与四次挥手
description: 状态机视角理解 TIME_WAIT、CLOSE_WAIT 与连接泄漏排查
date: 2026-10-20
category: Computer Science
tags:
  - 网络
  - TCP
  - 排查
author: Gavin
---

# TCP 连接管理与四次挥手

## 文章背景与问题

线上服务偶发端口耗尽、连接堆积，根因往往藏在 TCP 状态机里。理解四次挥手才能看懂 `netstat` 输出。

## 基本概念

```
主动关闭方: ESTABLISHED → FIN_WAIT_1 → FIN_WAIT_2 → TIME_WAIT → CLOSED
被动关闭方: ESTABLISHED → CLOSE_WAIT → LAST_ACK → CLOSED
```

- **TIME_WAIT 持续 2MSL**：确保最后 ACK 可达 + 让旧连接报文在网络中消亡。
- **CLOSE_WAIT 由被动方持有**：大量 CLOSE_WAIT = 应用没有调用 close()，即代码问题。

## 原理分析

四次挥手而非三次：TCP 全双工，每个方向单独关闭；被动方的 ACK 与 FIN 通常不合并（要等剩余数据发完）。

## 核心案例

```bash
# 统计各状态连接数
ss -ant | awk 'NR>1 {print $1}' | sort | uniq -c

# 大量 TIME_WAIT：高并发短连接场景
# → 开启连接复用（keep-alive / 连接池）
# → 调大 net.ipv4.ip_local_port_range、tcp_tw_reuse=1

# 大量 CLOSE_WAIT：定位未关闭 socket 的代码
lsof -p <pid> | grep TCP
```

## 实际案例

广告平台网关压测时端口耗尽：每次请求新建 TCP 连接，改为 HTTP keep-alive + 连接池后 TIME_WAIT 从 28000 降到 2000 以内。

## 常见问题

1. **TIME_WAIT 多有害吗？** 是正常现象，只有逼近端口上限才需要处理；盲目 tcp_tw_recycle 会导致丢包（内核已移除）。
2. **半连接队列 / 全连接队列？** SYN Flood 防护看 syncookies；accept 不及时导致全连接队列溢出表现为握手成功但无响应。

## 总结

**TIME_WAIT 多 = 你主动关得多；CLOSE_WAIT 多 = 你没关**。记住这两句话，连接类问题排查方向就对了。
