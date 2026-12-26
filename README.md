[![supermeipork · AI applications, Agents, RAG。70 个回归用例里，橙色两格标出第 64、65 项。](assets/trace.svg)](https://github.com/supermeipork/ascend-operator-rag/tree/main/docs/evaluation)

我做 **AI 应用和智能体工具**。改昇腾算子时，先查接口原文，再用评测结果决定补丁去留。　[English](README.en.md)

## 两次漏检，都在循环里

上图展示了 [**Ascend Operator RAG**](https://github.com/supermeipork/ascend-operator-rag) 的 70 个回归用例。橙色两格标出了离线检查漏掉的全流水线屏障和运行时除法。

我保留同一份索引，只加上 Tree-sitter C++ 解析器。静态检查从 **8/10** 变为 **10/10**，其余 60 项的命中数不变。差别在于代码分析器能判断一条语句是否在循环内。

[复现实验](https://github.com/supermeipork/ascend-operator-rag/tree/main/docs/evaluation) · [循环检查源码](https://github.com/supermeipork/ascend-operator-rag/blob/main/src/ascend_rag/ast_auditor.py#L298-L334) · [原始结果](https://github.com/supermeipork/ascend-operator-rag/blob/main/docs/evaluation/tree-sitter.json)

<details>
<summary><strong>都命中了，为什么还要读第三条结果？</strong></summary>

有一道题问两条数据流同时访问片上缓存时，怎样错开起始地址。

[第一条结果](https://github.com/supermeipork/ascend-operator-rag/blob/main/vendor/ascend-operator-rag-codex/corpus/C-enhanced/06-padv3grad.md?plain=1#L58-L65)里出现了关键词，讲的是某个算子为什么慢。[第三条结果](https://github.com/supermeipork/ascend-operator-rag/blob/main/vendor/ascend-operator-rag-codex/corpus/A-local/fundamentals/bank-conflict-and-span-professional-guide.md?plain=1#L155-L168)才给出偏移公式和额外内存开销。

这套回归测试检查预设词是否出现。判断模型有没有答对，还得看引用的段落能否支撑结论。

</details>

## 当智能体开始改代码

**[PiUltra](https://github.com/supermeipork/piultra) · 谁决定保留哪一版？** 在[两轮模拟实验](https://github.com/supermeipork/piultra/blob/main/engine/tests/test_apex.py#L214-L250)中，控制器保留第一版，回滚退步的第二版，记录失败假设。轮次耗尽时返回 `INCOMPLETE`。

**[CANNSubmit MCP](https://github.com/supermeipork/cannsubmit-mcp) · 等待判题超时了怎么办？** 把上传和查询拆成两个工具。已有回执时按编号续查。[72 项本地检查](https://github.com/supermeipork/cannsubmit-mcp/blob/main/tests/test_mock.py)覆盖重复提交、限流、编译失败和状态恢复等场景。

## 另外两个实验

- [图像问答](https://github.com/supermeipork/image-description)　用一张设备面板测试 Qwen2-VL 能读出哪些字段，哪些信息应该回答“图中未提供”。
- [双智能体辩论](https://github.com/supermeipork/ai-fight-ai)　让同一模型扮演两个角色，用两份独立的对话历史观察它们怎样反驳对方。
