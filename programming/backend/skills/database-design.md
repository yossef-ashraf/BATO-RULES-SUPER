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

- Read `../providers/DATABASE-DESIGN-TEMPLATE.md` and fill it. Do not skip the checklist.

- Domain/ER voice: `skills-data-modeling.md`
