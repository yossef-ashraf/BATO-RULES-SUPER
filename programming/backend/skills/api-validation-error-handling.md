---
name: api-validation-error-handling
description: Validate input and handle errors consistently in backend services (schemas, error formats, logging, retries, global handlers). Use when the user asks about validation, error responses, exception handling, RFC 7807 problem details, logging errors, or making an API robust against bad input.
---

# Validation & Error Handling

## Validate at the boundary
- Validate every external input (body, query, headers, files) with a schema library: Zod/Joi (Node), Pydantic (Python), Bean Validation (Java), FluentValidation (.NET).
- Whitelist fields (reject/ignore unknown) to prevent mass assignment.
- Check type, range, length, format, and business rules; normalize (trim, lowercase email).
- Limit body size and upload types.

## One error format (RFC 7807)
```json
{
  "type": "https://api.example.com/errors/validation",
  "title": "Validation failed",
  "status": 422,
  "detail": "Email is invalid",
  "errors": [{ "field": "email", "message": "must be a valid email" }],
  "trace_id": "9f2c..."
}
```

## Handling
- Use a **global error handler**; map domain exceptions -> HTTP codes (NotFound -> 404, Conflict -> 409).
- Never leak stack traces, SQL, or internal paths to clients; log them with a `trace_id`.
- Distinguish expected errors (4xx, log at info/warn) from unexpected (5xx, log at error + alert).
- Don't swallow exceptions (`catch {}`); either handle meaningfully or rethrow.
- External calls: timeouts, retries with exponential backoff + jitter (only for idempotent ops), circuit breaker.
- Structured JSON logs; never log passwords/tokens/PII.

## Tests
Cover invalid input, boundary values, missing fields, wrong types, oversized payloads, and that error shape is stable.
