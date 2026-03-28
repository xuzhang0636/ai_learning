---
title: Getting Started with LLMs
description: An introductory guide to Large Language Models — what they are, how they work, and how to call them from your code.
outline: deep
---

# Getting Started with LLMs

Large Language Models (LLMs) are the foundation of modern AI applications. This note covers the basics of what they are and how to start using them.

## What is an LLM?

An LLM is a type of neural network trained on massive amounts of text data. It learns to predict the next token (word/subword) in a sequence, which gives it the ability to generate coherent text, answer questions, write code, and more.

Key characteristics:
- **Scale**: Billions of parameters (GPT-4 has ~1.8T parameters in estimates)
- **Emergent abilities**: Capabilities that arise from scale, not explicit programming
- **Prompt sensitivity**: Output quality depends heavily on how you frame the input

## How LLMs Work (Simplified)

```
Input (prompt) → Tokenization → Transformer layers → Next token prediction → Output
```

The core mechanism is the **Transformer architecture** with **self-attention**, which allows the model to weigh the importance of different parts of the input when generating each output token.

## Calling an LLM API

Most LLMs are accessed via an HTTP API. Here's a minimal example using the OpenAI-compatible API format:

```python
from openai import OpenAI

client = OpenAI(api_key="your-api-key")

response = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "Explain what a transformer is in 2 sentences."}
    ]
)

print(response.choices[0].message.content)
```

## Key Concepts

### Tokens
Text is split into **tokens** before being processed. 1 token ≈ 0.75 words in English.
- "Hello world" = 2 tokens
- Context window = max tokens the model can process at once (e.g., 128K for GPT-4o)

### Temperature
Controls randomness of output:
- `temperature=0` → deterministic, always same answer
- `temperature=1` → more creative/varied
- For factual Q&A: use `0.0–0.3`
- For creative writing: use `0.7–1.0`

### System Prompt
The system message sets the model's behavior and persona. It's the most powerful lever for shaping output.

```python
# Bad: no system prompt
{"role": "user", "content": "Write a function to sort a list"}

# Good: clear system prompt
{"role": "system", "content": "You are a Python expert. Write clean, type-annotated code with docstrings."}
{"role": "user", "content": "Write a function to sort a list"}
```

## Next Steps

- Learn about [RAG (Retrieval-Augmented Generation)](/ai-app-dev/understanding-rag) to give your LLM access to your own data
- Explore prompt engineering patterns (few-shot, chain-of-thought)
- Try building a simple chatbot with conversation history
