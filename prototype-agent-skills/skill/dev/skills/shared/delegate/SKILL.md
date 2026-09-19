---
name: delegate
description: Cross-agent delegation router. Seamlessly packages tasks, environmental context, file scopes, and constraints to delegate work to alternative AI CLIs and engines (Claude Code, OpenAI Codex, Cursor, Google Gemini CLI, Aider).
license: MIT
metadata:
  author: Youssef Ashraf & Google DeepMind / Codex Standards
  version: "2.0.0"
---

# Cross-CLI Multi-Agent Task Delegation

Delegate sub-tasks or cross-model evaluations to external CLI agents while preserving pristine context and explicit boundary constraints.

## Delegation Protocol:
1. **Target Selection**: Identify target engine (Claude Code, Codex, Gemini, Cursor, Aider).
2. **Context Packaging**: Extract minimal relevant diffs, type definitions, and acceptance criteria.
3. **Execution & Result Synthesis**: Capture output and verify against acceptance criteria.
