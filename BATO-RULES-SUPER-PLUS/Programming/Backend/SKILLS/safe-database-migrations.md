---
name: safe-database-migrations
description: Plan and write zero-downtime, reversible database migrations (schema changes, backfills, renames, type changes). Use whenever the user asks about migrations, ALTER TABLE on large tables, adding NOT NULL columns, renaming columns, Flyway/Alembic/Prisma/Knex/EF migrations, or deploying schema changes safely.
---

# Safe Database Migrations

## Golden rules
- Migrations are versioned, in source control, run automatically in CI/CD, and **never edited after being applied**.
- Every migration has a tested rollback (or an explicit "forward-only" note).
- Back up / snapshot before destructive changes.

## Expand -> Migrate -> Contract (zero downtime)
1. **Expand**: add new column/table as nullable / with default; app still works with old schema.
2. **Migrate**: deploy code that writes to both; backfill old rows in small batches (1k-10k rows, with sleeps).
3. **Switch**: read from new structure.
4. **Contract**: after a full release cycle, drop old column/table.

## Dangerous operations and safer ways
- `ADD COLUMN NOT NULL DEFAULT` on huge tables: add nullable, backfill, then add constraint (`NOT VALID` then `VALIDATE`) .
- Rename column: add new, dual-write, backfill, switch, drop old.
- Create index: `CONCURRENTLY` (PG) / `ONLINE` options.
- Change type: new column + backfill, not in-place `ALTER TYPE` on large tables.
- Long locks: set `lock_timeout` and `statement_timeout`; retry on failure.

## Checklist
- [ ] Tested on a production-size copy?
- [ ] Old app version still works during rollout?
- [ ] Backfill is batched and resumable?
- [ ] Monitoring/alerts during rollout?
