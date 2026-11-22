---
description: Run a security audit or security review
argument-hint: [what you want to do]
---

# /bato-security — Security audit

**Task:** $ARGUMENTS

All paths are relative to the BATO root (the folder that contains `AGENTS.md`; in a project installed with `scripts/sync-to-ide.mjs` it is `.bato/`).

1. Read [`commands/bato-md.md`](bato-md.md) and keep the **All tasks** + **Security** traps in mind. Warn the user *before* you break one.
2. Pick only the rows below that match the task and read those files. Do not load the whole folder.
3. If the task above is empty, show this table to the user and ask what they want to do.
4. Before saying "done", run the checks named in the files you used.

| If the task is about... | Read |
|---|---|
| Full codebase security audit | `domains/software/review-and-security/skills/security-audit/SKILL.md` |
| SQLi / XSS / injection quick check | `domains/software/core-and-devops/references/bug-injection-sql-xss.md` |
| Backend security review | `domains/software/backend/references/review-security.md` |
| Auth & permissions | `domains/software/backend/skills/authentication-authorization.md` |
| Next.js security | `domains/software/web/references/review-nextjs-security.md` |
| WordPress / WooCommerce security | `domains/software/review-and-security/skills/wp-guard/SKILL.md` + `domains/software/review-and-security/skills/woo-guard/SKILL.md` |
