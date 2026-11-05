---
description: Testing, debugging, git, CI/CD and engineering process skills
argument-hint: [what you want to do]
---

# /bato-devops — Core engineering: tests, debugging, git, CI/CD

**Task:** $ARGUMENTS

All paths are relative to the BATO root (the folder that contains `AGENTS.md`; in a project installed with `scripts/sync-to-ide.mjs` it is `.bato/`).

1. Read [`commands/bato-md.md`](bato-md.md) and keep the **All tasks** + **Git & PR** traps in mind. Warn the user *before* you break one.
2. Pick only the rows below that match the task and read those files. Do not load the whole folder.
3. If the task above is empty, show this table to the user and ask what they want to do.
4. Before saying "done", run the checks named in the files you used.

| If the task is about... | Read |
|---|---|
| TDD / writing tests | `programming/core-and-devops/skills/test-driven-development.md` + `programming/core-and-devops/skills/testing.md` |
| Bug / failing test | `programming/core-and-devops/skills/systematic-debugging.md` |
| Before saying done | `programming/core-and-devops/skills/verification-before-completion.md` |
| Plan, then execute | `programming/core-and-devops/skills/writing-plans.md` + `programming/core-and-devops/skills/executing-plans.md` |
| Git, commits, worktrees | `programming/core-and-devops/skills/git-version-control.md` + `programming/core-and-devops/skills/using-git-worktrees.md` |
| CI/CD pipelines | `programming/core-and-devops/skills/devops-cicd.md` |
| Integration / load / E2E tests | `programming/core-and-devops/skills/integration-api-testing.md` + `programming/core-and-devops/skills/performance-load-testing.md` + `programming/core-and-devops/skills/e2e-testing-playwright.md` |
| Production readiness | `programming/core-and-devops/skills/production-readiness-review.md` |
| Clean code | `programming/core-and-devops/skills/clean-code.md` |
| Anything else | `programming/core-and-devops/skill.md` |
