---
name: bato-programming-backend
description: Backend engineering category of BATO Rules Super Plus covering layered architecture, API design, database modeling, Laravel/PHP implementation standards, review workflows, and comment cleanup.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "3.2.0"
  category: Programming/Backend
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
| Backend Development | `SKILLS/backend-development.md` | Global server engineering, boundaries, authz, logging |
| API Development | `SKILLS/api-development.md` | REST, versioning, rate limiting, idempotency keys, error schemas |
| Database Design | `SKILLS/database-design.md` | Normalization, indexing, ACID transactions, migrations |
| Ticket & Bug Analysis | `SKILLS/SKILLS-analysis.md` | Pre-flight check, file list bounding, scoping, reproducing bugs |
| Coding Standards | `SKILLS/SKILLS-coding.md` | Layered architecture, enums, performance, recurring mistakes guardrail |
| Comment Cleanup | `SKILLS/SKILLS-comment-cleanup.md` | Zero comments standard, docblock ordering |
| Data Modeling & Enums | `SKILLS/SKILLS-data-modeling.md` | Enterprise business schemas, domain terminology, status enums |
| Code Review | `SKILLS/SKILLS-review.md` | Self-review, PR review report, pre-push scorecard |

## Providers & Checklists

- `PROVIDERS/BACKEND-DEVELOPMENT-CHECKLIST.md` — Verification checklist.
- `PROVIDERS/API-DEVELOPMENT-CONTRACT.md` — API payload and error specifications.
- `PROVIDERS/DATABASE-DESIGN-TEMPLATE.md` — Schema and migration checklist.
- `PROVIDERS/REVIEW-SECURITY.md` — Backend security checks (SQLi, IDOR, Mass Assignment, CSRF).
- `PROVIDERS/REVIEW-PERFORMANCE.md` — Query optimization, N+1 prevention, caching.
- `PROVIDERS/REVIEW-CLEAN-CODE.md` — PSR-12, cohesion, error handling.
- `PROVIDERS/REVIEW-SCORING.md` — PASS/WARN/FAIL calculation rubric.
- `PROVIDERS/REVIEW-TEMPLATE-PR.md` — PR review markdown report template.
- `PROVIDERS/REVIEW-TEMPLATE-PRE-PUSH.md` — Pre-push review scorecard template.
