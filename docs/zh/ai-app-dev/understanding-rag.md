---
title: 理解 RAG（检索增强生成）
description: 了解 RAG 的工作原理、为何对生产 AI 应用至关重要，以及如何实现一个基础 RAG 流水线。
outline: deep
---

# 理解 RAG（检索增强生成）

RAG（Retrieval-Augmented Generation，检索增强生成）是一种在推理时为 LLM 提供外部知识的技术——无需重新训练模型。

## RAG 要解决什么问题？

LLM 有两个关键局限：
1. **知识截止日期** — 不了解训练完成后的事件
2. **无法访问私有数据** — 无法读取你的公司文档或个人笔记

RAG 通过在查询时检索相关文档并注入提示词，同时解决了这两个问题。

## RAG 的工作流程

```
用户查询
    ↓
[将查询嵌入为向量]
    ↓
[在向量数据库中检索相似文档]
    ↓
[将检索到的文档注入 LLM 提示词]
    ↓
LLM 基于检索到的上下文生成答案
```

## 构建基础 RAG 流水线

### 第一步：准备文档

```python
# 将文档分割为文本块
from langchain.text_splitter import RecursiveCharacterTextSplitter

splitter = RecursiveCharacterTextSplitter(
    chunk_size=500,
    chunk_overlap=50
)
chunks = splitter.split_text(你的文档内容)
```

### 第二步：嵌入与存储

```python
from openai import OpenAI
import numpy as np

client = OpenAI()

def embed(text: str) -> list[float]:
    response = client.embeddings.create(
        model="text-embedding-3-small",
        input=text
    )
    return response.data[0].embedding

# 存储嵌入向量（简化版，生产环境请用真正的向量数据库）
vector_store = [(chunk, embed(chunk)) for chunk in chunks]
```

### 第三步：检索与生成

```python
def cosine_similarity(a, b):
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))

def retrieve(query: str, top_k: int = 3) -> list[str]:
    query_vec = embed(query)
    scored = [(chunk, cosine_similarity(query_vec, vec)) for chunk, vec in vector_store]
    scored.sort(key=lambda x: x[1], reverse=True)
    return [chunk for chunk, _ in scored[:top_k]]

def rag_query(question: str) -> str:
    context_chunks = retrieve(question)
    context = "\n\n".join(context_chunks)
    
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "system", "content": f"请根据以下上下文回答问题：\n\n{context}"},
            {"role": "user", "content": question}
        ]
    )
    return response.choices[0].message.content
```

## 关键概念

### 嵌入向量（Embeddings）
文本的密集向量表示。语义相似的文本具有相似的向量（通过余弦相似度衡量）。

### 向量数据库
专门用于快速相似度搜索的数据库：
- **本地部署**：FAISS、Chroma
- **云服务**：Pinecone、Weaviate、Qdrant

### 分块策略
文档的分割方式直接影响检索质量：
- 太小：丢失上下文
- 太大：引入无关内容
- 经验值：每块 300–600 个 token，重叠约 10%

## 生产环境注意事项

| 问题 | 解决方案 |
|------|---------|
| 检索速度慢 | 使用近似最近邻（ANN）索引 |
| 相关性不佳 | 混合检索（向量 + BM25 关键词） |
| 模型幻觉 | 在提示词中要求模型引用原文 |
| 数据过期 | 文档更新时进行增量索引 |

## 下一步

- 尝试 [LangChain](https://python.langchain.com/) 或 [LlamaIndex](https://docs.llamaindex.ai/) 构建生产级 RAG
- 学习重排序（Cross-encoder）技术提升检索质量
- 探索 HyDE（假设文档嵌入）来改善查询扩展
