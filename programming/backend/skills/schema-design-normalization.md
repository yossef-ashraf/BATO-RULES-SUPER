---
name: schema-design-normalization
description: Design relational database schemas, ER models, tables, keys and constraints with proper normalization. Use when the user asks to design a database, model entities and relationships, choose primary/foreign keys, decide between normalization and denormalization, or review an existing schema.
---

# Schema Design & Normalization

## Process
1. List entities, attributes, and business rules in plain language.
2. Define relationships: 1:1, 1:N, N:M (N:M always needs a junction table).
3. Normalize to **3NF** by default:
   - 1NF: atomic values, no repeating groups.
   - 2NF: no partial dependency on part of a composite key.
   - 3NF: no transitive dependency (non-key depends only on the key).
4. Denormalize **only** with a measured read bottleneck, and document why.

## Rules
- Every table has a primary key. Prefer surrogate keys (`bigint` identity or UUIDv7) plus unique constraints on natural keys.
- Enforce integrity in the DB: `NOT NULL`, `UNIQUE`, `CHECK`, `FOREIGN KEY` with explicit `ON DELETE` behavior.
- Use correct types: `numeric(12,2)` for money (never float), `timestamptz` for time, `boolean` not `char(1)`.
- Consistent naming: `snake_case`, plural table names, `<table>_id` for FKs.
- Add `created_at`, `updated_at`; consider soft delete (`deleted_at`) only if truly needed.
- Avoid EAV and "god tables"; use JSONB only for genuinely schemaless attributes.
- Plan multi-tenancy early (tenant_id on every tenant-owned table, composite indexes).

## Deliverables
ER description, `CREATE TABLE` DDL with constraints, index suggestions, and a short note on trade-offs.
