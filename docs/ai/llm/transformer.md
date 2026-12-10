---
title: Transformer 架构详解
description: 自注意力机制、位置编码与 Encoder-Decoder 结构解析
date: 2026-12-07
category: AI
tags:
  - Transformer
  - 深度学习
  - LLM
author: Gavin
---

# Transformer 架构详解

## 文章背景与问题

2017 年 "Attention Is All You Need" 提出 Transformer，彻底取代 RNN 成为序列建模主流。BERT、GPT、Qwen 均以其为骨架。

## 基本概念

### 缩放点积注意力

$$
\mathrm{Attention}(Q, K, V) = \mathrm{softmax}\left(\frac{QK^{\top}}{\sqrt{d_k}}\right)V
$$

其中 $Q$（查询）、$K$（键）、$V$（值）由输入经线性变换得到，$\sqrt{d_k}$ 防止点积过大导致梯度消失。

### 多头注意力

将 $d_{model}$ 拆分为 $h$ 个头并行计算注意力，再拼接投影：

$$
\mathrm{MultiHead}(Q,K,V) = \mathrm{Concat}(\mathrm{head}_1, \dots, \mathrm{head}_h)W^O
$$

### 位置编码

$$
PE_{(pos, 2i)} = \sin\left(\frac{pos}{10000^{2i/d_{model}}}\right)
$$

## 原理分析

```mermaid
graph TB
    A[Input Embedding] --> B[Positional Encoding]
    B --> C1[Multi-Head Attention]
    C1 --> D1[Add & Norm]
    D1 --> C2[Feed Forward]
    C2 --> D2[Add & Norm]
    D2 --> E[Stack × N]
    E --> F[Output]
```

自注意力让任意两个位置直接交互，路径长度为 O(1)（RNN 为 O(n)），因此并行度高、长依赖建模能力强。

## 核心代码

```python
import torch
import torch.nn.functional as F

def attention(Q, K, V, mask=None):
    d_k = Q.size(-1)
    scores = Q @ K.transpose(-2, -1) / d_k ** 0.5
    if mask is not None:
        scores = scores.masked_fill(mask == 0, float('-inf'))
    attn = F.softmax(scores, dim=-1)
    return attn @ V
```

## 实际案例

在 MS-MoE 研究中，时间序列 patch 化后送入 Transformer 编码器，本质是把"时间步注意力"替换为"patch 级注意力"，降低序列长度带来的平方复杂度。

## 常见问题

1. **为什么除以 √dk？** 点积方差随维度增大而增大，缩放后稳定在 1 附近，避免 softmax 进入饱和区。
2. **Encoder 与 Decoder 注意力的区别？** Decoder 使用因果掩码（causal mask），只能看到历史 token。

## 总结

Transformer = **注意力 + 残差 + LayerNorm + FFN** 的堆叠。理解 QKV 三兄弟，就理解了大模型的一半。
