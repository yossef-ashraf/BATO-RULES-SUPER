---
description: Delegate implementation to another CLI agent and review its diff
argument-hint: [what you want to do]
---

# /bato-delegate — Delegate to another AI CLI

**Task:** $ARGUMENTS

All paths are relative to the BATO root (the folder that contains `AGENTS.md`; in a project installed with `scripts/sync-to-ide.mjs` it is `.bato/`).

1. Read [`commands/bato-md.md`](bato-md.md) and keep the **All tasks** + **Git & PR** traps in mind. Warn the user *before* you break one.
2. Pick only the rows below that match the task and read those files. Do not load the whole folder.
3. If the task above is empty, show this table to the user and ask what they want to do.
4. Before saying "done", run the checks named in the files you used.

| If the task is about... | Read |
|---|---|
| First time: choose which CLI handles which work | `domains/ai-and-automation/skills/delegate/delegate-setup/SKILL.md` |
| Codex / Claude Code / Cursor / Aider / OpenCode / Antigravity / Copilot / ... | `domains/ai-and-automation/skills/delegate/<cli>-delegate/SKILL.md` (list in `domains/ai-and-automation/skills/delegate/README.md`)` |
| Split work across parallel subagents | `domains/software/core-and-devops/skills/subagent-driven-development.md` |
