---
name: mocking-test-data
description: Use test doubles (mocks, stubs, spies, fakes) and manage test data (factories, fixtures, builders, seeding, anonymized data) correctly. Use when the user struggles with mocking dependencies, brittle tests, test data setup, time/random/network control, or Jest/pytest-mock/Mockito usage.
---

# Mocking & Test Data

## Test doubles
- **Stub**: returns canned answers. **Mock**: verifies interactions. **Spy**: records real calls. **Fake**: lightweight working implementation (in-memory repo). **Dummy**: placeholder.
- Prefer **fakes and real objects** over strict mocks; verify outcomes (state) more than calls (interaction).

## Mock only at boundaries
Mock what you don't own or can't control: HTTP APIs, payment, email, clock, randomness, filesystem. Don't mock the class under test or simple value objects. Wrap third-party SDKs in your own adapter and mock the adapter.

## Control non-determinism
- Time: inject a clock / `jest.useFakeTimers()` / `freezegun`.
- Random/UUID: inject generator or seed.
- Network: MSW/nock/WireMock; fail on unmocked requests.
- Concurrency: deterministic schedulers, avoid sleeps.

## Test data
- **Factories/builders** with sensible defaults and overrides:
```ts
const user = buildUser({ role: 'admin' });
```
- Create only the data the test needs; make relevant fields explicit in the test for readability.
- Use libraries: Faker, factory_boy, Fishery, Bogus.
- Keep fixtures small; avoid giant shared JSON that everyone depends on.
- Never copy production PII; anonymize/synthesize.
- Reset state per test (transaction rollback, truncate, fresh container).

## Smells
Mock setup longer than the test, asserting call counts everywhere, tests that break on refactor, mocks diverging from real API (use contract tests/recorded fixtures).
