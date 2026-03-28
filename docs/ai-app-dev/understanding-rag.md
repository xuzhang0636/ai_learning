---
title: Understanding RAG (Retrieval-Augmented Generation)
description: Learn how RAG works, why it's important for production AI apps, and how to implement a basic RAG pipeline.
outline: deep
---

# Understanding RAG

RAG (Retrieval-Augmented Generation) is a technique that gives LLMs access to external knowledge at inference time — without retraining the model.

## The Problem RAG Solves

LLMs have two key limitations:
1. **Knowledge cutoff** — they don't know about events after training
2. **No access to private data** — they can't read your company docs or personal notes

RAG solves both by retrieving relevant documents at query time and including them in the prompt.

## How RAG Works

```
User Query
    ↓
[Embed query into vector]
    ↓
[Search vector store for similar documents]
    ↓
[Inject retrieved docs into LLM prompt]
    ↓
LLM generates answer grounded in retrieved context
```

## Building a Basic RAG Pipeline

### Step 1: Prepare Your Documents

```python
# Split documents into chunks
from langchain.text_splitter import RecursiveCharacterTextSplitter

splitter = RecursiveCharacterTextSplitter(
    chunk_size=500,
    chunk_overlap=50
)
chunks = splitter.split_text(your_document)
```

### Step 2: Embed and Store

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

# Store embeddings (simplified — use a real vector DB in production)
vector_store = [(chunk, embed(chunk)) for chunk in chunks]
```

### Step 3: Retrieve and Generate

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
            {"role": "system", "content": f"Answer based on the following context:\n\n{context}"},
            {"role": "user", "content": question}
        ]
    )
    return response.choices[0].message.content
```

## Key Concepts

### Embeddings
Dense vector representations of text. Similar texts have similar vectors (measured by cosine similarity).

### Vector Databases
Purpose-built stores for fast similarity search:
- **Local**: FAISS, Chroma
- **Cloud**: Pinecone, Weaviate, Qdrant

### Chunking Strategy
How you split documents dramatically affects retrieval quality:
- Too small: loses context
- Too large: includes irrelevant content
- Rule of thumb: 300–600 tokens per chunk with 10% overlap

## Production Considerations

| Concern | Solution |
|---------|----------|
| Slow retrieval | Use ANN (Approximate Nearest Neighbor) indexes |
| Poor relevance | Hybrid search (vector + keyword BM25) |
| Hallucination | Add citation in prompt, ask model to quote sources |
| Stale data | Incremental index updates on document changes |

## Next Steps

- Try [LangChain](https://python.langchain.com/) or [LlamaIndex](https://docs.llamaindex.ai/) for production RAG
- Learn about re-ranking (cross-encoders) to improve retrieval quality
- Explore HyDE (Hypothetical Document Embeddings) for better query expansion
