---
name: bug-race-conditions
description: Prevent, detect, and test race conditions, deadlocks, and shared-state bugs in multithreaded, async, and distributed code. Use when the user sees intermittent/flaky bugs, duplicate records, lost updates, double clicks/payments, inconsistent counters, or asks about locks, mutexes, and async/await ordering.
---

# Common Bug #2: Race Conditions

## Symptoms
"Works on my machine", fails under load, duplicates, negative stock, stale overwrites, UI showing old response after a newer request.

## Typical causes
- Check-then-act (`if not exists -> insert`) without atomicity.
- Read-modify-write on shared variables/rows.
- Unawaited promises, parallel async tasks sharing state.
- Out-of-order responses in UI (typeahead search).
- Retries/webhooks processed twice.

## Prevention
- **Prefer immutability and no shared state**; use message passing/queues.
- **Atomic operations**: DB `UPDATE ... SET qty = qty - 1 WHERE qty > 0`; atomics/`Interlocked`; Redis `INCR`/Lua.
- **Unique constraints** to enforce "only one".
- **Optimistic locking** (version column) or **pessimistic** (`SELECT ... FOR UPDATE`).
- Locks: smallest scope, consistent acquisition order (avoid deadlocks), timeouts; distributed locks (with fencing tokens) only when necessary.
- **Idempotency keys** for retries and webhooks.
- UI: cancel stale requests (`AbortController`), ignore out-of-order responses, disable submit while pending, debounce.

## Detection
Go `-race`, ThreadSanitizer, Java `jcstress`, stress/loop tests, load tests, logging with correlation IDs, code review for shared mutable state.

## Test pattern
Run many concurrent operations and assert the invariant:
```ts
await Promise.all(Array.from({ length: 50 }, () => buyLastItem()));
expect(await stock()).toBeGreaterThanOrEqual(0);
expect(await ordersCount()).toBe(1);
```
Repeat 100+ times in CI nightly; inject delays to widen race windows.
