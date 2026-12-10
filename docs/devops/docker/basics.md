---
title: Docker 核心概念与最佳实践
description: 镜像分层、多阶段构建与容器化部署实践
date: 2026-11-01
category: DevOps
tags:
  - Docker
  - 容器化
  - CI/CD
author: Gavin
---

# Docker 核心概念与最佳实践

## 文章背景与问题

"在我机器上能跑"的问题源于环境差异。Docker 用镜像把应用与依赖打包为不可变交付物，实现一次构建、处处运行。

## 基本概念

- **镜像（Image）**：分层只读模板，UnionFS 叠加。
- **容器（Container）**：镜像 + 可写层，隔离的进程。
- **仓库（Registry）**：镜像分发中心。

## 原理分析

分层缓存：构建时逐层比对，命中缓存则跳过。因此 **Dockerfile 指令顺序影响构建速度**——变动少的放前面（依赖安装），变动多的放后面（源码拷贝）。

## 核心代码

多阶段构建（Java 服务）：

```dockerfile
# ---- 构建阶段 ----
FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /app
COPY pom.xml .
RUN mvn dependency:go-offline      # 依赖层缓存
COPY src ./src
RUN mvn package -DskipTests

# ---- 运行阶段 ----
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
USER 1000                          # 非 root 运行
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

## 实际案例

微服务镜像从 800MB 优化到 120MB：多阶段构建 + alpine 基础镜像 + 清理构建缓存 + 依赖层前置。

## 常见问题

1. **容器和虚拟机的区别？** 容器共享内核，是进程级隔离（namespace + cgroup），秒级启动、MB 级开销。
2. **容器内 1 号进程的意义？** 负责信号处理与僵尸进程回收，需确保应用能正确接收 SIGTERM 实现优雅停机。

## 总结

Dockerfile 最佳实践：**小基础镜像、多阶段构建、合理利用缓存、非 root 运行、显式声明健康检查**。
