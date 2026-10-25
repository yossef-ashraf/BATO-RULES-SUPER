---
name: transactions-and-concurrency
description: Use ACID transactions, isolation levels, locking, deadlock handling, and idempotency correctly. Use when the user hits race conditions in the database, deadlocks, lost updates, double spending/overselling, inconsistent reads, or asks about isolation levels, SELECT FOR UPDATE, or optimistic locking.
---

# Transactions & Concurrency

## ACID refresher
Atomicity, Consistency, Isolation, Durability. Wrap multi-step writes that must succeed together in one transaction; keep transactions **short** and never include network calls or user waits.

## Isolation levels
| Level | Prevents | Notes |
|---|---|---|
| Read Committed | dirty reads | default in PG/Oracle |
| Repeatable Read | + non-repeatable reads | default in MySQL InnoDB |
| Serializable | + phantoms/write skew | retry on serialization failure |

## Preventing lost updates
- **Atomic update**: `UPDATE stock SET qty = qty - 1 WHERE id = ? AND qty > 0`.
- **Pessimistic**: `SELECT ... FOR UPDATE` (use `SKIP LOCKED` for queues).
- **Optimistic**: `version` column; `UPDATE ... WHERE id=? AND version=?`; retry if 0 rows affected.
- **Unique constraints** as the last line of defense against duplicates.

## Deadlocks
Always lock rows/tables in a consistent order, keep transactions small, index the columns used in locking queries, and retry on deadlock errors with backoff.

## Idempotency
For retried requests (payments, webhooks) store an idempotency key with a unique constraint.

## Test it
Write a concurrency test: run N parallel workers against the same row and assert the invariant (e.g. stock never negative, balance matches).
