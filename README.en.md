[![supermeipork · AI applications, agents and RAG. The amber tiles mark checks 64 and 65.](assets/trace.svg)](https://github.com/supermeipork/ascend-operator-rag/tree/main/docs/evaluation)

I build retrieval and evaluation tools for agents that write Ascend kernels. I want to know which source an agent relied on and which version I can roll back to.　[中文](README.md)

## Four characters moved a passage to the top

I asked [**Ascend Operator RAG**](https://github.com/supermeipork/ascend-operator-rag) how to stagger the starting addresses of two memory streams. The passage with the formula and its memory cost ranked **third**. Adding 起始偏移 (“starting offset”) at the end moved it to **second**. Moving those same characters to the front put it **first**.

The last two queries gave that passage the same vector score of **0.335**. The difference came from [keeping only the first 18 distinct terms](https://github.com/supermeipork/ascend-operator-rag/blob/main/src/ascend_rag/retrieval.py#L176-L181) in full-text search. [Inspect all eight queries and reproduce the rankings](https://github.com/supermeipork/ascend-operator-rag/blob/main/docs/evaluation/retrieval.md).

<details>
<summary><strong>The first result matched the keyword. Why keep reading?</strong></summary>

For the original query, the [first hit](https://github.com/supermeipork/ascend-operator-rag/blob/main/vendor/ascend-operator-rag-codex/corpus/C-enhanced/06-padv3grad.md?plain=1#L58-L65) contained the expected term but discussed a different bottleneck. The [third](https://github.com/supermeipork/ascend-operator-rag/blob/main/vendor/ascend-operator-rag-codex/corpus/A-local/fundamentals/bank-conflict-and-span-professional-guide.md?plain=1#L155-L168) gave the offset formula and its memory cost.

The suite checks for expected terms. Answer quality still depends on whether the cited passage supports the claim.

</details>

## The two amber tiles

Each tile above represents one regression check. The first run missed a full pipeline barrier and a runtime division, both inside loops. I kept the index fixed and added the Tree-sitter C++ parser so the analyzer could identify loop bodies. Static checks went from **8/10 to 10/10**. The other 60 checks passed in both runs.

[Reproduce the comparison](https://github.com/supermeipork/ascend-operator-rag/tree/main/docs/evaluation) · [Read the loop analysis](https://github.com/supermeipork/ascend-operator-rag/blob/main/src/ascend_rag/ast_auditor.py#L298-L334) · [Inspect the JSON](https://github.com/supermeipork/ascend-operator-rag/blob/main/docs/evaluation/tree-sitter.json)

## When an agent starts editing code

**[PiUltra](https://github.com/supermeipork/piultra) · Which patch survives?** In a [two-round simulation](https://github.com/supermeipork/piultra/blob/main/engine/tests/test_apex.py#L214-L250), the controller keeps the first patch, rolls back the second, records the failed hypothesis and returns `INCOMPLETE` when its budget runs out.

**[CANNSubmit MCP](https://github.com/supermeipork/cannsubmit-mcp) · What happens after a timeout?** Submission and polling are separate tools. Once an agent has a receipt, it can resume by ID. [72 local checks](https://github.com/supermeipork/cannsubmit-mcp/blob/main/tests/test_mock.py) exercise duplicate submissions, rate limits, compiler errors and persistence.

## Two smaller experiments

- [Visual question answering](https://github.com/supermeipork/image-description) tests what Qwen2-VL can read from an instrument panel and when it should say the information is missing.
- [Agent debate](https://github.com/supermeipork/ai-fight-ai) gives two roles separate conversation histories and passes each reply to the other side.
