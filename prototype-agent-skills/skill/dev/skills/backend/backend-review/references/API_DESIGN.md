# API Design, Contracts & Microservice Protocol Reference

---

## 1. RESTful Standards & HTTP Semantics

- **Status Code Precision**:
  - `200 OK`: Successful retrieval or synchronous update.
  - `201 Created`: Resource created; include `Location` header or created object in body.
  - `204 No Content`: Successful deletion or action with no response payload.
  - `400 Bad Request`: Malformed syntax, JSON parse failure.
  - `401 Unauthorized`: Missing or invalid authentication token.
  - `403 Forbidden`: Authenticated, but lacks permission to access resource.
  - `404 Not Found`: Resource does not exist.
  - `422 Unprocessable Entity`: Validation failed on specific fields.
  - `429 Too Many Requests`: Rate limit exceeded; include `Retry-After` header.

---

## 2. API Contract Versioning & Non-Breaking Evolution

- **Breaking Changes** (Require major version bump):
  - Renaming or deleting an existing response field.
  - Changing a field type (e.g. number to string).
  - Adding a new required request field.
- **Additive Non-Breaking Changes**:
  - Adding an optional request parameter.
  - Adding a new field to a JSON response object.

---

## 3. Idempotency & Mutation Safety

- Mutation endpoints (`POST /charges`, `POST /transfers`) must accept an `Idempotency-Key` header.
- Cache the response of the first completed request by key in Redis with a 24-hour TTL; return the cached response for duplicate requests.
