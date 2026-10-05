---
name: indexing-strategy
description: Choose, design, and audit database indexes (B-tree, composite, covering, partial, GIN, hash). Use when the user asks which columns to index, why an index is not used, about composite index order, index bloat, or write slowdowns caused by too many indexes.
---

# Indexing Strategy

## Principles
- Index for **queries**, not for columns. Start from the real WHERE / JOIN / ORDER BY patterns.
- Every index speeds reads but slows writes and uses storage; keep only what is used.

## Composite index order
1. Equality columns first, then range column, then sort columns (ESR rule).
2. Leftmost-prefix rule: index (a,b,c) serves a; a,b; a,b,c, not b alone.
3. Put higher-selectivity columns earlier when all are equality.

## Index types
| Need | Use |
|---|---|
| Equality/range/sort | B-tree (default) |
| Skip table lookup | Covering index (`INCLUDE` in PG/SQL Server) |
| Subset of rows | Partial index (`WHERE active = true`) |
| JSONB / arrays / full text | GIN |
| Text pattern search | `pg_trgm` GIN/GiST |
| Time-ordered huge tables | BRIN |

## Why an index is ignored
Function on column, implicit type cast, leading wildcard, low selectivity, stale stats, or the planner correctly prefers a scan on small tables.

## Audit routine
- Find unused indexes (`pg_stat_user_indexes.idx_scan = 0`) and duplicates/redundant prefixes.
- Check FK columns are indexed.
- Create large indexes online: `CREATE INDEX CONCURRENTLY` (PG).
- Verify with EXPLAIN before and after.
