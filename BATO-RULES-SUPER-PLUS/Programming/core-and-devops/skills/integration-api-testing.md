---
name: integration-api-testing
description: Write integration, API, and contract tests with real databases and services (Supertest, pytest + TestContainers, Postman/Newman, Pact, REST Assured). Use when the user wants to test endpoints, database queries, auth flows, third-party integrations, or ensure services still agree on contracts.
---

# Integration & API Testing

## Scope
Verify that components work **together**: HTTP layer + validation + auth + business logic + real DB + queue.

## Practices
- Use **real dependencies in containers** (Testcontainers/docker-compose) for DB/Redis/broker rather than mocking the DB; mock only external third parties (WireMock/MSW/nock).
- Each test starts from a known state: migrate a fresh schema, truncate/transaction-rollback between tests, seed with factories.
- Tests are independent and parallel-safe (unique data, separate schemas/DBs).

## What to assert for each endpoint
- Success: status code, response body shape (schema), headers, DB side effects.
- Validation: 400/422 with field errors.
- Auth: 401 without token, 403 wrong role, **cannot access another user's resource**.
- Not found 404, conflict 409, idempotency of repeated requests, pagination/sorting/filter.
- Rate limit and error format consistency.

## Example (Node + Supertest)
```ts
it('POST /orders creates an order for the authenticated user', async () => {
  const res = await request(app).post('/orders').set('Authorization', `Bearer ${token}`)
    .send({ items: [{ sku: 'A1', qty: 2 }] });
  expect(res.status).toBe(201);
  expect(res.body).toMatchObject({ status: 'pending' });
  expect(await db.order.count({ where: { userId } })).toBe(1);
});
```

## Contract testing
Consumer-driven contracts (Pact) or OpenAPI schema validation (Schemathesis/Dredd) in CI to catch breaking API changes between services.

## CI
Run on every PR, fail fast, keep suite under ~10 minutes, publish reports.
