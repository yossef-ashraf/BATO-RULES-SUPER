---
name: api-development
description: Design and implement HTTP/JSON (and related) APIs: resources, status codes, versioning, pagination, errors, idempotency, and contracts. Use when adding or changing endpoints, webhooks, or public API shapes. Flutter Postman-from-Figma work still uses api-design / api-pipeline.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: Programming
---

# API Development

## When to load

New or changed endpoints, API contracts, webhooks, public clients, or breaking-change questions.

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an assumption as a fact.

- One resource, one canonical URL. Do not add a parallel endpoint that does the same job.
- Breaking changes require an explicit yes from the task owner.
- Error bodies are stable and machine-readable. No stack traces to clients.
- Pagination, filtering, and sorting are explicit; never unbounded lists in production APIs.
- GET is safe. Writes that may retry need idempotency keys or natural idempotency.

## Workflow

1. Find the existing API style (REST resource names, error envelope, auth).
2. Write the contract first: method, path, auth, request, response, error codes, pagination.
3. Confirm breaking vs additive with the owner.
4. Implement behind that contract. Update the collection/docs the repo already uses.
5. Do not invent fields “for later.”

## Deliverable

Contract table + implementation + error cases. Link the existing collection/doc if any.

## References

- Read `../PROVIDERS/API-DEVELOPMENT-CONTRACT.md` and fill it. Do not skip the checklist.

- Flutter collection-from-Figma: `api-design.md`
- Flutter layering: `api-pipeline.md`
