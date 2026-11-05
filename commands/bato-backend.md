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
| Laravel / PHP controllers, services, repositories | `programming/backend/skills/coding-standards.md` + `programming/backend/skills/backend-development.md` |
| API endpoints, REST design, status codes, pagination | `programming/backend/skills/api-development.md` + `programming/backend/skills/api-validation-error-handling.md` |
| Auth, permissions, tokens | `programming/backend/skills/authentication-authorization.md` |
| Database schema, normalization, data model | `programming/backend/skills/database-design.md` + `programming/backend/skills/data-modeling.md` |
| Migrations | `programming/backend/skills/safe-database-migrations.md` |
| Slow SQL, N+1, indexes | `programming/backend/skills/sql-query-optimization.md` + `programming/backend/skills/indexing-strategy.md` |
| Transactions, locks, race conditions | `programming/backend/skills/transactions-and-concurrency.md` |
| Queues, jobs, workers | `programming/backend/skills/background-jobs-queues.md` |
| Caching, Redis | `programming/backend/skills/caching-strategies.md` |
| Webhooks | `programming/backend/references/idempotent-webhooks-pipeline.md` |
| Multi-tenancy | `programming/backend/references/multi-tenancy-isolation.md` |
| Money, wallets, ledger | `programming/backend/references/financial-transactions-ledger.md` |
| Ticket / task analysis before coding | `programming/backend/skills/ticket-analysis.md` |
| Code review of backend code | `programming/backend/skills/code-review.md` + `programming/backend/references/review-template-pr.md` |
| Clean up comments | `programming/backend/skills/comment-cleanup.md` |
| Anything else backend | `programming/backend/skill.md` |
