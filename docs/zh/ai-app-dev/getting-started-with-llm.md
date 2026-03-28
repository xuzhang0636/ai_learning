---
title: 大语言模型入门
description: 大语言模型（LLM）简介——它们是什么、如何工作，以及如何在代码中调用它们。
outline: deep
---

# 大语言模型入门

大语言模型（LLM）是现代 AI 应用的基础。这篇笔记记录了 LLM 的基本概念和上手方法。

## 什么是大语言模型？

LLM 是一种在海量文本数据上训练的神经网络。它通过学习预测序列中的下一个词（token），从而具备了生成连贯文本、回答问题、编写代码等能力。

核心特点：
- **规模**：数十亿甚至数千亿参数
- **涌现能力**：随规模增长而出现的、非显式编程的能力
- **提示敏感性**：输出质量高度依赖于输入的组织方式

## LLM 的工作原理（简化版）

```
输入（提示词）→ 分词 → Transformer 层 → 下一个 token 预测 → 输出
```

核心机制是基于**自注意力**的 **Transformer 架构**，让模型在生成每个输出 token 时，能够权衡输入各部分的重要性。

## 调用 LLM API

大多数 LLM 通过 HTTP API 访问。以下是使用 OpenAI 兼容格式的最简示例：

```python
from openai import OpenAI

client = OpenAI(api_key="你的 API 密钥")

response = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[
        {"role": "system", "content": "你是一个有帮助的助手。"},
        {"role": "user", "content": "用两句话解释什么是 Transformer。"}
    ]
)

print(response.choices[0].message.content)
```

## 关键概念

### Token（词元）
文本在处理前会被拆分为 **token**。中文 1 个字 ≈ 1–2 个 token。
- 上下文窗口 = 模型一次能处理的最大 token 数（如 GPT-4o 支持 128K）

### Temperature（温度）
控制输出的随机性：
- `temperature=0` → 确定性输出，每次结果相同
- `temperature=1` → 更有创意、更多样
- 事实问答：使用 `0.0–0.3`
- 创意写作：使用 `0.7–1.0`

### System Prompt（系统提示）
系统消息设定了模型的行为和角色，是调节输出最有效的手段之一。

```python
# 不好的做法：没有系统提示
{"role": "user", "content": "写一个排序函数"}

# 好的做法：清晰的系统提示
{"role": "system", "content": "你是 Python 专家，请编写带类型注解和文档字符串的简洁代码。"}
{"role": "user", "content": "写一个排序函数"}
```

## 下一步

- 学习 [RAG（检索增强生成）](/zh/ai-app-dev/understanding-rag)，让 LLM 能访问你自己的数据
- 探索提示词工程技巧（少样本、思维链等）
- 尝试构建一个带有对话历史的简单聊天机器人
