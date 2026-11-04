---
description: Prompts, LLM integration, MCP servers, AI automation and learning
argument-hint: [what you want to do]
---

# /bato-ai — AI tooling: prompts, LLMs, MCP

**Task:** $ARGUMENTS

All paths are relative to the BATO root (the folder that contains `AGENTS.md`; in a project installed with `scripts/sync-to-ide.mjs` it is `.bato/`).

1. Read [`commands/bato-md.md`](bato-md.md) and keep the **All tasks** traps in mind. Warn the user *before* you break one.
2. Pick only the rows below that match the task and read those files. Do not load the whole folder.
3. If the task above is empty, show this table to the user and ask what they want to do.
4. Before saying "done", run the checks named in the files you used.

| If the task is about... | Read |
|---|---|
| Prompt engineering | `ai-and-modern-tools/skills/prompt-engineering.md` |
| Integrate an LLM in an app | `ai-and-modern-tools/skills/llm-integration.md` |
| Build an MCP server | `ai-and-modern-tools/skills/mcp-builder.md` |
| Create a new skill | `ai-and-modern-tools/skills/skill-creator.md` |
| Automation / workflows | `ai-and-modern-tools/skills/ai-automation.md` + `ai-and-modern-tools/skills/workflow-automation.md` |
| Learn / mentor me / quiz me | `ai-and-modern-tools/skills/mentor.md` |
| Explain a diff | `ai-and-modern-tools/skills/explain-the-diff.md` |
| Anything else | `ai-and-modern-tools/skill.md` |
