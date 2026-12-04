---
description: Load backend (Laravel/PHP, APIs, databases) skills for the task
argument-hint: [what you want to do]
---

# /bato-backend — Backend: APIs, Laravel, databases

**Task:** $ARGUMENTS

All paths are relative to the BATO root (the folder that contains `AGENTS.md`; in a project installed with `scripts/sync-to-ide.mjs` it is `.bato/`).

1. Read [`commands/bato-md.md`](bato-md.md) and keep the **All tasks** + **Backend** + **Database** traps in mind. Warn the user *before* you break one.
2. Pick only the rows below that match the task and read those files. Do not load the whole folder.
3. If the task above is empty, show this table to the user and ask what they want to do.
4. Before saying "done", run the checks named in the files you used.

| If the task is about... | Read |
|---|---|
| Laravel / PHP controllers, services, repositories | `domains/software/backend/skills/coding-standards.md` + `domains/software/backend/skills/backend-development.md` |
| API endpoints, REST design, status codes, pagination | `domains/software/backend/skills/api-development.md` + `domains/software/backend/skills/api-validation-error-handling.md` |
| Auth, permissions, tokens | `domains/software/backend/skills/authentication-authorization.md` |
| Database schema, normalization, data model | `domains/software/backend/skills/database-design.md` + `domains/software/backend/skills/data-modeling.md` |
| Migrations | `domains/software/backend/skills/safe-database-migrations.md` |
| Slow SQL, N+1, indexes | `domains/software/backend/skills/sql-query-optimization.md` + `domains/software/backend/skills/indexing-strategy.md` |
| Transactions, locks, race conditions | `domains/software/backend/skills/transactions-and-concurrency.md` |
| Queues, jobs, workers | `domains/software/backend/skills/background-jobs-queues.md` |
| Caching, Redis | `domains/software/backend/skills/caching-strategies.md` |
| Webhooks | `domains/software/backend/references/idempotent-webhooks-pipeline.md` |
| Multi-tenancy | `domains/software/backend/references/multi-tenancy-isolation.md` |
| Money, wallets, ledger | `domains/software/backend/references/financial-transactions-ledger.md` |
| Ticket / task analysis before coding | `domains/software/backend/skills/ticket-analysis.md` |
| Code review of backend code | `domains/software/backend/skills/code-review.md` + `domains/software/backend/references/review-template-pr.md` |
| Clean up comments | `domains/software/backend/skills/comment-cleanup.md` |
| Build an API client from a site with no public API (HAR) | `domains/software/backend/skills/reverse-api-engineering.md` |
| Anything else backend | `domains/software/backend/skill.md` |
