---
title: Spring Boot 自动装配原理
description: 解析 @SpringBootApplication、starter 机制与自动配置加载流程
date: 2026-11-30
category: Backend
tags:
  - Spring Boot
  - Java
  - 自动装配
author: Gavin
---

# Spring Boot 自动装配原理

## 文章背景与问题

Spring Boot "约定优于配置"的核心是自动装配（Auto-Configuration）：引入 starter 依赖即可获得开箱即用的功能。理解其原理才能自定义 starter、排查配置失效问题。

## 基本概念

`@SpringBootApplication` 是三个注解的组合：

- `@SpringBootConfiguration`：标识配置类。
- `@ComponentScan`：扫描当前包及子包。
- `@EnableAutoConfiguration`：**自动装配入口**。

## 原理分析

```
@EnableAutoConfiguration
    ↓ @Import(AutoConfigurationImportSelector.class)
加载 META-INF/spring/...AutoConfiguration.imports（Boot 3.x）
或 spring.factories（Boot 2.x）
    ↓ 过滤
条件注解生效判断：@ConditionalOnClass / @ConditionalOnProperty / @ConditionalOnMissingBean
    ↓
满足条件的配置类注册为 Bean
```

## 核心代码

自定义 starter 关键结构：

```java
public class NotifyProperties {
    private String webhook;
    // getter / setter
}

@Configuration
@EnableConfigurationProperties(NotifyProperties.class)
@ConditionalOnClass(NotifyClient.class)
public class NotifyAutoConfiguration {

    @Bean
    @ConditionalOnMissingBean  // 允许用户覆盖默认实现
    public NotifyClient notifyClient(NotifyProperties props) {
        return new NotifyClient(props.getWebhook());
    }
}
```

在 `META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports` 中登记该类即可。

## 实际案例

团队内部封装统一告警 starter：各服务只需引入依赖并配置 `notify.webhook`，无需重复编写 HTTP 通知代码。

## 常见问题

1. **自动装配顺序如何控制？** `@AutoConfigureBefore/After`。
2. **为什么 @ConditionalOnMissingBean 很重要？** 保证用户自定义 Bean 优先，starter 只提供默认实现。

## 总结

自动装配 = **SPI 式配置清单 + 条件注解过滤 + 用户优先原则**。它是 Spring Boot 生态繁荣的基石。
