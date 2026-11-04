---
name: ai-assisted-development
description: Use coding agents as a disciplined teammate: tight prompts, repo-grounded context, verify every diff, never skip review or the PR gate. Use when working with Cursor, Codex, Claude Code, or similar on implementation tasks.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: Programming
---

# AI-Assisted Development

## When to load

The work is being done with an AI coding tool, or the user asks how to prompt/verify agent output.

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an assumption as a fact.

- The agent does not get to invent business rules. Ticket + code + owner answers only.
- Never apply a patch you have not read. Run tests/linters the repo already has.
- Secrets do not go into prompts.
- Multi-file refactors need a plan first (analysis skill).
- Push/PR still requires two explicit yeses.

## Workflow

1. Restate the task and constraints in the prompt (stack, files, “do not create new files without asking”).
2. Point at existing patterns (file paths), not generic tutorials.
3. Review the diff as if a junior authored it — `SKILLS-review` / `clean-code`.
4. Run the relevant test/lint commands.
5. Discard or isolate unrelated agent churn.

## Deliverable

A verified change. Note what the agent assumed vs what was confirmed.

## References

- Read `../references/ai-assisted-development-checklist.md` and fill it. Do not skip the checklist.

- Related: `../../../ai-and-modern-tools/skills/prompt-engineering.md`, `../../../ai-and-modern-tools/skills/ai-coding-tools.md`
