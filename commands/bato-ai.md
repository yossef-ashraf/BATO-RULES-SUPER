---
description: Prompts, LLM integration, MCP servers, BATO skill authoring and routing, automation and learning
argument-hint: [what you want to do]
---

# /bato-ai — AI tooling: prompts, LLMs, MCP, skill authoring

**Task:** $ARGUMENTS

All paths are relative to the BATO root (the folder that contains `AGENTS.md`; in a project installed with `scripts/sync-to-ide.mjs` it is `.bato/`).

1. Read [`commands/bato-md.md`](bato-md.md) and keep the **All tasks** traps in mind. Warn the user *before* you break one.
2. Pick only the rows below that match the task and read those files. Do not load the whole folder.
3. If the task above is empty, show this table to the user and ask what they want to do.
4. Before saying "done", run the checks named in the files you used.

| If the task is about... | Read |
|---|---|
| Prompt engineering | `domains/ai-and-automation/skills/prompt-engineering.md` |
| Integrate an LLM in an app | `domains/ai-and-automation/skills/llm-integration.md` |
| Build an MCP server | `domains/ai-and-automation/skills/mcp-builder.md` |
| Connect apps or automate actions through Composio | `domains/ai-and-automation/skills/composio-automation.md` |
| Debug LangChain/LangGraph runs or inspect LangSmith traces | `domains/ai-and-automation/skills/langsmith-fetch.md` |
| Create, audit, or improve a skill and its routing | `domains/ai-and-automation/skills/skill-creator.md` |
| Automation / workflows | `domains/ai-and-automation/skills/ai-automation.md` + `domains/ai-and-automation/skills/workflow-automation.md` |
| Learn / mentor me / quiz me | `domains/ai-and-automation/skills/mentor.md` |
| Explain a diff | `domains/ai-and-automation/skills/explain-the-diff.md` |
| Knowledge brain / cited memory | `domains/ai-and-automation/skills/cited-memory-brain.md` |
| One rules source for many agents | `domains/ai-and-automation/skills/agent-config-compiler.md` |
| Lead generation from maps | `domains/ai-and-automation/skills/maps-lead-scraping.md` |
| Which open-source agent tool fits | `domains/ai-and-automation/references/open-source-agent-tools-radar.md` |
| Anything else | `domains/ai-and-automation/skill.md` |
