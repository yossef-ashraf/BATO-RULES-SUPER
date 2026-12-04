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
| TDD / writing tests | `domains/software/core-and-devops/skills/test-driven-development.md` + `domains/software/core-and-devops/skills/testing.md` |
| Bug / failing test | `domains/software/core-and-devops/skills/systematic-debugging.md` |
| Before saying done | `domains/software/core-and-devops/skills/verification-before-completion.md` |
| Plan, then execute | `domains/software/core-and-devops/skills/writing-plans.md` + `domains/software/core-and-devops/skills/executing-plans.md` |
| Git, commits, worktrees | `domains/software/core-and-devops/skills/git-version-control.md` + `domains/software/core-and-devops/skills/using-git-worktrees.md` |
| CI/CD pipelines | `domains/software/core-and-devops/skills/devops-cicd.md` |
| Integration / load / E2E tests | `domains/software/core-and-devops/skills/integration-api-testing.md` + `domains/software/core-and-devops/skills/performance-load-testing.md` + `domains/software/core-and-devops/skills/e2e-testing-playwright.md` |
| Production readiness | `domains/software/core-and-devops/skills/production-readiness-review.md` |
| Clean code | `domains/software/core-and-devops/skills/clean-code.md` |
| Quick dev utility (JSON, JWT, regex, encoding, DNS) | `domains/software/core-and-devops/references/developer-utility-tools.md` |
| Anything else | `domains/software/core-and-devops/skill.md` |
