---
name: rest-api-design
description: Design clean, consistent, versioned REST APIs (resources, HTTP verbs, status codes, pagination, filtering, OpenAPI). Use when the user asks to design or review an API, define endpoints, choose status codes, handle pagination, versioning, or write an OpenAPI/Swagger spec.
---

# REST API Design

## Resources & verbs
- Nouns, plural, lowercase: `/users`, `/users/{id}/orders`. No verbs in paths.
- `GET` read (safe, idempotent), `POST` create, `PUT` replace (idempotent), `PATCH` partial update, `DELETE` remove (idempotent).
- Limit nesting to 2 levels; use query params for filters: `/orders?status=paid&from=2025-01-01`.

## Status codes
200 OK, 201 Created (+`Location`), 204 No Content, 400 bad input, 401 unauthenticated, 403 forbidden, 404 not found, 409 conflict, 422 validation error, 429 rate limited, 500 server error.

## Pagination, sorting, filtering
- Prefer cursor pagination for large/changing data: `?limit=50&cursor=abc`. Offset is OK for small admin lists.
- Sorting: `?sort=-created_at,name`.
- Return `{ "data": [...], "next_cursor": "..." }`.

## Versioning & evolution
- Version in path (`/v1`) or header; never break existing clients, only add fields.
- Deprecate with `Deprecation`/`Sunset` headers.

## Reliability
- Idempotency-Key header for POSTs that create money/orders.
- Rate limiting with `Retry-After`.
- ETags / `If-Match` for concurrency control.

## Deliverable
OpenAPI 3.1 spec snippet + example request/response + error format (see error-handling skill).
