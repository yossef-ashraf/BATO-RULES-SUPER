---
name: backend-development
description: World-class backend implementation standards spanning HTTP APIs, domain services, persistence, jobs, auth, and observability — stack-agnostic, then specialized by the repo. Use when writing or changing server-side code outside a Flutter UI task.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: Programming
---

# Backend Development

## When to load

Implementing or changing server code (Laravel/PHP, Node, or any backend). For Laravel-specific layered rules also load `SKILLS-coding`.

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an assumption as a fact.

- Business logic does not live in controllers, route handlers, or serializers.
- Validate at the boundary. Persist through the data layer. Never `$request->all()` / raw body into the DB.
- Idempotency for writes that can be retried (payments, webhooks, jobs).
- Authz on every privileged entry point — not only the UI.
- Log with request/correlation ids; never log secrets or PII dumps.

## Workflow

1. Load `SKILLS-analysis` (or this category’s analysis skill) — restate, file list, existing code, assumptions.
2. Match the repo’s backend layout. Laravel: Controller → FormRequest → Service → Repository → Model. Other stacks: find the equivalent and stay in it.
3. Enumerate failure cases (validation, not found, conflict, downstream timeout) before coding.
4. Implement the ticket only. Flag unrelated bugs; do not fix them.
5. Self-review with `SKILLS-review` / `testing` / `debugging` as needed.

## Deliverable

Working change inside existing layers, with validation, error handling, and a short note of what was not done (out of scope).

## References

- Read `../references/backend-development-checklist.md` and fill it. Do not skip the checklist.

- Laravel detail: `coding-standards.md`
- Review: `code-review.md`
