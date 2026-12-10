---
title: RAG 检索增强生成实践
description: 向量检索 + LLM 生成的知识库问答系统设计与优化
date: 2026-12-02
category: AI
tags:
  - RAG
  - Agent
  - LLM
author: Gavin
---

# RAG 检索增强生成实践

## 文章背景与问题

直接用 LLM 回答企业私有知识会产生幻觉且无法更新。RAG（Retrieval-Augmented Generation）通过"先检索、后生成"，让模型基于事实文档作答。

## 基本概念

```
文档 → 切分（Chunking）→ Embedding → 向量库
用户问题 → Embedding → 向量检索 Top-K → 重排 → Prompt 组装 → LLM 生成 → 答案（带引用）
```

## 原理分析

RAG 质量由两个模块决定：

1. **检索召回率**：切分策略、Embedding 模型、混合检索（向量 + BM25）。
2. **生成忠实度**：Prompt 约束"仅依据上下文回答"、引用标注。

## 核心代码

```python
def rag_answer(question: str, llm, retriever) -> str:
    docs = retriever.search(question, top_k=5)          # 向量检索
    docs = reranker.rerank(question, docs, top_n=3)     # 精排
    context = "\n\n".join(f"[{i+1}] {d.text}" for i, d in enumerate(docs))
    prompt = f"""仅依据以下资料回答问题，无法回答时明确说明。
资料：
{context}

问题：{question}
回答时标注引用编号。"""
    return llm.generate(prompt)
```

## 实际案例

智能工单排查平台接入 RAG 后：历史工单 + 运维手册入库，Agent 检索相似案例并生成排查步骤，一线工单平均处理时长下降约 35%。

**关键优化点**：

- 按标题层级切分而非固定长度，保留语义完整性。
- 查询改写（HyDE / 多查询）提升召回。
- 元数据过滤（时间、系统模块）缩小检索范围。

## 常见问题

1. **Chunk 大小怎么选？** 200-500 token 起步，配合 overlap，按检索指标调优。
2. **RAG 还是微调？** 知识频繁更新选 RAG；行为/格式定制选微调；两者可叠加。

## 总结

RAG 的工程本质是**搜索系统 + LLM 编排**。评估要分开看：检索指标（Recall@K）与生成指标（忠实度、相关性）。
