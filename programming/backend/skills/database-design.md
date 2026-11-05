---
name: database-design
description: Design production schemas: tables, keys, indexes, constraints, tenancy, audit columns, and migrations without hallucinated business rules. Use when modeling data, adding columns, or choosing SQL vs document storage. Pair with SKILLS-data-modeling for domain/ER work.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: Programming
---

# Database Design

## When to load

New tables/columns, indexes, tenancy, status fields, or “how should we store this?”

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an assumption as a fact.

- Do not invent entities or statuses the ticket does not name.
- One table’s shape stays in one migration while the table is still in development (repo rule wins).
- Indexes follow real query paths, not guesses. Ask for the read/write pattern if missing.
- Enums/statuses live beside the code that owns them.
- Soft deletes, audit columns, and multi-tenancy only if the product already uses them or the owner asked.

## Workflow

1. List facts from the ticket and existing schema — nothing else.
2. Draw entities, cardinality, and the queries that must be fast.
3. Normalize to remove update anomalies; denormalize only with a named query cost.
4. Specify keys, unique constraints, nullability, and cascade rules.
5. Confirm destructive changes (drop/rename/type change) before generating SQL.

## Deliverable

ER notes + table definitions + index list + migration plan + open questions.

## References

- Read `../references/database-design-template.md` and fill it. Do not skip the checklist.

- Domain/ER voice: `data-modeling.md`


## Merged guidance (formerly `schema-design-normalization`)


### Process
1. List entities, attributes, and business rules in plain language.
2. Define relationships: 1:1, 1:N, N:M (N:M always needs a junction table).
3. Normalize to **3NF** by default:
   - 1NF: atomic values, no repeating groups.
   - 2NF: no partial dependency on part of a composite key.
   - 3NF: no transitive dependency (non-key depends only on the key).
4. Denormalize **only** with a measured read bottleneck, and document why.

### Rules
- Every table has a primary key. Prefer surrogate keys (`bigint` identity or UUIDv7) plus unique constraints on natural keys.
- Enforce integrity in the DB: `NOT NULL`, `UNIQUE`, `CHECK`, `FOREIGN KEY` with explicit `ON DELETE` behavior.
- Use correct types: `numeric(12,2)` for money (never float), `timestamptz` for time, `boolean` not `char(1)`.
- Consistent naming: `snake_case`, plural table names, `<table>_id` for FKs.
- Add `created_at`, `updated_at`; consider soft delete (`deleted_at`) only if truly needed.
- Avoid EAV and "god tables"; use JSONB only for genuinely schemaless attributes.
- Plan multi-tenancy early (tenant_id on every tenant-owned table, composite indexes).

### Deliverables
ER description, `CREATE TABLE` DDL with constraints, index suggestions, and a short note on trade-offs.
