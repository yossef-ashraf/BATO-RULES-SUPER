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

- Read `../references/api-development-contract.md` and fill it. Do not skip the checklist.

- Flutter collection-from-Figma: `api-design.md`
- Flutter layering: `api-pipeline.md`


## Merged guidance (formerly `rest-api-design`)


### Resources & verbs
- Nouns, plural, lowercase: `/users`, `/users/{id}/orders`. No verbs in paths.
- `GET` read (safe, idempotent), `POST` create, `PUT` replace (idempotent), `PATCH` partial update, `DELETE` remove (idempotent).
- Limit nesting to 2 levels; use query params for filters: `/orders?status=paid&from=2025-01-01`.

### Status codes
200 OK, 201 Created (+`Location`), 204 No Content, 400 bad input, 401 unauthenticated, 403 forbidden, 404 not found, 409 conflict, 422 validation error, 429 rate limited, 500 server error.

### Pagination, sorting, filtering
- Prefer cursor pagination for large/changing data: `?limit=50&cursor=abc`. Offset is OK for small admin lists.
- Sorting: `?sort=-created_at,name`.
- Return `{ "data": [...], "next_cursor": "..." }`.

### Versioning & evolution
- Version in path (`/v1`) or header; never break existing clients, only add fields.
- Deprecate with `Deprecation`/`Sunset` headers.

### Reliability
- Idempotency-Key header for POSTs that create money/orders.
- Rate limiting with `Retry-After`.
- ETags / `If-Match` for concurrency control.

### Deliverable
OpenAPI 3.1 spec snippet + example request/response + error format (see error-handling skill).
