---
name: bato-programming-backend
description: Backend engineering category of BATO Rules Super Plus covering layered architecture, API design, database modeling, Laravel/PHP implementation standards, review workflows, and comment cleanup.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "3.2.0"
  category: domains/software/backend
---

# Programming — Backend

Standards for backend services, APIs, relational and distributed persistence, and the Laravel/PHP stack loop.

## The golden rule

**If you are not sure — ask. Do not invent.** Any business rule, condition, or edge case not written in the ticket or visible in the code is confirmed with the task owner before implementation.

## The PR / push gate (hard rule)

Never run `git push` or open a PR on your own initiative. Ask directly, get an explicit **yes**, ask a second time, and proceed only after a **second yes**.

## Layered Architecture (Laravel / Backend)

- **Controller:** Request entry point, routes to FormRequest, invokes Service, returns Resource/Response. No business logic.
- **FormRequest:** All input validation here. Use `$request->validated()`, never `$request->all()`.
- **Service:** All business and domain logic lives here. Never use models directly (`Model::where(...)`) inside a Service.
- **Repository / Queries:** Exclusively for DB access (CRUD). `DB::transaction` belongs here.
- **Model:** Schema definitions, relations, casts, and scopes.

## Specialties & Skills

Load every skill that directly covers the task; combine specialties when a change crosses their boundaries.

### Service Architecture & APIs

| Skill | Path | Focus |
|-------|------|-------|
| Backend Development | `skills/backend-development.md` | Global server engineering, boundaries, authz, logging |
| Coding Standards | `skills/coding-standards.md` | Layered architecture, enums, performance, recurring mistakes guardrail |
| API Development | `skills/api-development.md` | REST, versioning, rate limiting, idempotency keys, error schemas |
| API Validation & Errors | `skills/api-validation-error-handling.md` | Strict RFC-7807 error responses, schema validation pipelines |
| Reverse API Engineering | `skills/reverse-api-engineering.md` | HAR capture → typed API client, verify, iterate, credential hygiene |

### Identity & Access

| Skill | Path | Focus |
|-------|------|-------|
| Authentication & Authz | `skills/authentication-authorization.md` | JWT/OAuth2 flows, RBAC/ABAC policies, token rotation |

### Data & Persistence

| Skill | Path | Focus |
|-------|------|-------|
| Data Modeling & Enums | `skills/data-modeling.md` | Enterprise business schemas, domain terminology, status enums |
| Database Design | `skills/database-design.md` | Normalization, indexing, ACID transactions, migrations |
| Indexing Strategy | `skills/indexing-strategy.md` | B-tree, covering indexes, partial indexes, cardinality, EXPLAIN plans |
| Safe DB Migrations | `skills/safe-database-migrations.md` | Zero-downtime migrations, lock avoidance, rollback safety |
| SQL Query Optimization | `skills/sql-query-optimization.md` | Eliminating N+1, index hints, temp table reduction, join pruning |
| Transactions & Concurrency | `skills/transactions-and-concurrency.md` | Isolation levels, optimistic/pessimistic locking, deadlocks |

### Reliability & Runtime Performance

| Skill | Path | Focus |
|-------|------|-------|
| Background Jobs & Queues | `skills/background-jobs-queues.md` | Distributed queues, worker scaling, dead-letter queues, backoff |
| Caching Strategies | `skills/caching-strategies.md` | Cache-aside, write-through, TTL strategies, stampede protection |

### Analysis & Quality

| Skill | Path | Focus |
|-------|------|-------|
| Ticket & Bug Analysis | `skills/ticket-analysis.md` | Pre-flight check, file list bounding, scoping, reproducing bugs |
| Comment Cleanup | `skills/comment-cleanup.md` | Zero comments standard, docblock ordering |
| Code Review | `skills/code-review.md` | Self-review, PR review report, pre-push scorecard |

## References & Checklists

- `references/backend-development-checklist.md` — Verification checklist.
- `references/api-development-contract.md` — API payload and error specifications.
- `references/database-design-template.md` — Schema and migration checklist.
- `references/review-template-pr.md` — Enterprise PR review report markdown template.
- `references/review-security.md` — Backend security checks (SQLi, IDOR, Mass Assignment, CSRF).
- `references/review-performance.md` — Query optimization, N+1 prevention, caching.
- `references/review-clean-code.md` — PSR-12, cohesion, error handling.
- `references/review-scoring.md` — PASS/WARN/FAIL calculation rubric.
- `references/review-template-pre-push.md` — Pre-push review scorecard template.
