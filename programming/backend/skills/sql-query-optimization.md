---
name: sql-query-optimization
description: Diagnose and speed up slow SQL queries (PostgreSQL, MySQL, SQL Server). Use whenever the user mentions slow queries, EXPLAIN, execution plans, timeouts, N+1 queries, full table scans, or asks to "optimize" or "tune" any SQL, even if they don't say "optimization".
---

# SQL Query Optimization

## Workflow
1. **Measure first**: get the real plan. `EXPLAIN (ANALYZE, BUFFERS)` in PostgreSQL, `EXPLAIN ANALYZE` in MySQL 8, actual execution plan in SQL Server. Never guess.
2. **Read the plan** for: Seq/Table Scan on big tables, large gap between estimated and actual rows (stale stats), Sort/Hash spilling to disk, nested loops over large sets.
3. **Fix in this order** (cheapest first): rewrite query -> add/adjust index -> update statistics -> change schema -> cache.
4. **Re-measure** and report before/after timings.

## Rewrite rules
- Select only needed columns; avoid `SELECT *`.
- Keep predicates sargable: `WHERE created_at >= '2025-01-01'` not `WHERE YEAR(created_at) = 2025`.
- Avoid leading wildcards `LIKE '%x'` (use trigram/full-text index instead).
- Replace `IN (subquery)` / correlated subqueries with `JOIN` or `EXISTS` when the plan shows repeated execution.
- Use keyset pagination (`WHERE id > :last ORDER BY id LIMIT 50`) instead of large `OFFSET`.
- Batch writes; avoid row-by-row loops in application code (N+1): use `JOIN`, `IN (...)`, or eager loading.
- Use `UNION ALL` instead of `UNION` when duplicates are impossible or acceptable.

## Checklist before answering
- [ ] Table sizes and row counts known?
- [ ] Existing indexes listed?
- [ ] Plan inspected, not assumed?
- [ ] Change tested on realistic data volume?

## Output format
Provide: problem diagnosis, optimized query, any index DDL, expected plan change, and a rollback note.
