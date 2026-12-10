---
title: 国密算法 SM2/SM3/SM4 概览
description: 国产密码算法体系：定位、与国际算法的对应关系及工程接入
date: 2026-09-30
category: Computer Science
tags:
  - 密码学
  - 国密
  - 信息安全
author: Gavin
---

# 国密算法 SM2/SM3/SM4 概览

## 文章背景与问题

金融、政务、智慧城市等项目普遍要求密码算法国产化（密评合规）。国密三件套 SM2/SM3/SM4 是最基础的落地内容。

## 基本概念

| 国密 | 类型 | 国际对应 | 典型用途 |
| --- | --- | --- | --- |
| SM2 | 非对称（椭圆曲线） | ECC / ECDSA | 数字签名、密钥交换、加解密 |
| SM3 | 哈希（256 位） | SHA-256 | 完整性校验、签名摘要 |
| SM4 | 对称（分组 128 位） | AES | 大量数据加密（存储/传输） |

## 原理分析

混合加密体系（与 RSA+AES 同构）：

```
发送方: 随机生成 SM4 会话密钥 → SM4 加密数据
        SM2 公钥加密会话密钥 → SM3/SM2 签名
接收方: SM2 私钥验签 → 解密会话密钥 → SM4 解密数据
```

## 核心代码

Java（Bouncy Castle）SM4 加密：

```java
Security.addProvider(new BouncyCastleProvider());
SecretKey key = new SecretKeySpec(keyBytes, "SM4");
Cipher cipher = Cipher.getInstance("SM4/CBC/PKCS5Padding", "BC");
cipher.init(Cipher.ENCRYPT_MODE, key, new IvParameterSpec(iv));
byte[] encrypted = cipher.doFinal(plain);
```

## 实际案例

智慧城市平台对接政务系统：HTTPS 替换为国密双证书体系（SM2 签名证书 + SM2 加密证书），数据库敏感字段（身份证、手机号）使用 SM4 加密存储，日志摘要使用 SM3。

## 常见问题

1. **SM2 加密为什么用接收方公钥？** 非对称加密保证只有私钥持有者能解出会话密钥。
2. **密评关注什么？** 算法合规、密钥管理（生成/存储/轮换）、证书体系、密码产品资质。

## 总结

国密不是新范式，而是**同一套密码学工程的国产化实现**。理解 RSA→SM2、SHA→SM3、AES→SM4 的映射关系即可快速上手。
