---
description: Review code or a PR (guards, debate review, babysit PR)
argument-hint: [what you want to do]
---

# /bato-review — Code review & guards

**Task:** $ARGUMENTS

All paths are relative to the BATO root (the folder that contains `AGENTS.md`; in a project installed with `scripts/sync-to-ide.mjs` it is `.bato/`).

1. Read [`commands/bato-md.md`](bato-md.md) and keep the **All tasks** + **Git & PR** traps in mind. Warn the user *before* you break one.
2. Pick only the rows below that match the task and read those files. Do not load the whole folder.
3. If the task above is empty, show this table to the user and ask what they want to do.
4. Before saying "done", run the checks named in the files you used.

| If the task is about... | Read |
|---|---|
| Pre-PR self-review, 10-class bug hunt, simplicity & manager-ready PR | `domains/software/review-and-security/skills/manager-ready-pr-and-code-review.md` |
| Just wrote/changed code: clean-code pass | `domains/software/review-and-security/skills/clean-code-guard/SKILL.md` |
| Tests written/changed | `domains/software/review-and-security/skills/test-guard/SKILL.md` |
| Docs written/changed | `domains/software/review-and-security/skills/docs-guard/SKILL.md` |
| Deep PR review (two models debate) | `domains/software/review-and-security/skills/debate-review/SKILL.md` |
| Keep a PR moving until merge | `domains/software/review-and-security/skills/babysit-pr/SKILL.md` |
| Laravel PR scorecard | `domains/software/backend/skills/code-review.md` |
| Next.js PR | `domains/software/web/skills/nextjs-pr-review.md` |
| UI review | `domains/software/ui-21st-dev/skills/21st-ui-review/SKILL.md` + `domains/software/frontend/skills/ui-review-loop/SKILL.md` |
| Receiving review comments | `domains/software/core-and-devops/skills/receiving-code-review.md` |
| Everything in this area | `domains/software/review-and-security/skill.md` |
