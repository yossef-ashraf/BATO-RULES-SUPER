---
name: bato-programming-backend
description: Backend engineering category of BATO Rules Super Plus covering layered architecture, API design, database modeling, Laravel/PHP implementation standards, review workflows, and comment cleanup.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "3.2.0"
  category: programming/backend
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

## Skills

| Skill | Path | Focus |
|-------|------|-------|
| Backend Development | `skills/backend-development.md` | Global server engineering, boundaries, authz, logging |
| API Development | `skills/api-development.md` | REST, versioning, rate limiting, idempotency keys, error schemas |
| Database Design | `skills/database-design.md` | Normalization, indexing, ACID transactions, migrations |
| Ticket & Bug Analysis | `skills/skills-analysis.md` | Pre-flight check, file list bounding, scoping, reproducing bugs |
| Coding Standards | `skills/skills-coding.md` | Layered architecture, enums, performance, recurring mistakes guardrail |
| Comment Cleanup | `skills/skills-comment-cleanup.md` | Zero comments standard, docblock ordering |
| Data Modeling & Enums | `skills/skills-data-modeling.md` | Enterprise business schemas, domain terminology, status enums |
| Code Review | `skills/skills-review.md` | Self-review, PR review report, pre-push scorecard |
| Enterprise Data Architect | `skills/enterprise-data-architect.md` | Enterprise schema topology, high-throughput modeling, retention |
| Indexing Strategy | `skills/indexing-strategy.md` | B-tree, covering indexes, partial indexes, cardinality, EXPLAIN plans |
| Safe DB Migrations | `skills/safe-database-migrations.md` | Zero-downtime migrations, lock avoidance, rollback safety |
| Schema Design & Normalization | `skills/schema-design-normalization.md` | 3NF, denormalization tradeoffs, surrogate vs natural keys |
| SQL Query Optimization | `skills/sql-query-optimization.md` | Eliminating N+1, index hints, temp table reduction, join pruning |
| Transactions & Concurrency | `skills/transactions-and-concurrency.md` | Isolation levels, optimistic/pessimistic locking, deadlocks |
| API Validation & Errors | `skills/api-validation-error-handling.md` | Strict RFC-7807 error responses, schema validation pipelines |
| Authentication & Authz | `skills/authentication-authorization.md` | JWT/OAuth2 flows, RBAC/ABAC policies, token rotation |
| Background Jobs & Queues | `skills/background-jobs-queues.md` | Distributed queues, worker scaling, dead-letter queues, backoff |
| Caching Strategies | `skills/caching-strategies.md` | Cache-aside, write-through, TTL strategies, stampede protection |
| REST API Design | `skills/rest-api-design.md` | Resource naming, HTTP verbs, status codes, pagination standards |

## Providers & Checklists

- `providers/backend-development-checklist.md` — Verification checklist.
- `providers/api-development-contract.md` — API payload and error specifications.
- `providers/database-design-template.md` — Schema and migration checklist.
- `providers/pr-review-report-template.md` — Enterprise PR review report markdown template.
- `providers/review-security.md` — Backend security checks (SQLi, IDOR, Mass Assignment, CSRF).
- `providers/review-performance.md` — Query optimization, N+1 prevention, caching.
- `providers/review-clean-code.md` — PSR-12, cohesion, error handling.
- `providers/review-scoring.md` — PASS/WARN/FAIL calculation rubric.
- `providers/review-template-pr.md` — PR review markdown report template.
- `providers/review-template-pre-push.md` — Pre-push review scorecard template.
