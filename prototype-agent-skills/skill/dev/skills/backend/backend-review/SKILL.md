---
name: backend-review
description: Comprehensive, language-agnostic code review for modern backend systems and APIs (Laravel/PHP, Node/Nest/Express, Python/FastAPI/Django, Go, Ruby on Rails, Java/Spring). Evaluates authorization/authentication, SQL injection, mass assignment, database query performance (N+1 queries, indexes, lock contention), API contract stability, error handling, and clean layering. Generates an evidence-backed PR_REVIEW.md report.
license: MIT
metadata:
  author: Youssef Ashraf & Google DeepMind / Codex Standards
  version: "2.0.0"
---

# Universal Backend PR & Code Review

Perform a deep, evidence-based review of backend pull requests and server-side code diffs across any stack, writing all findings to `PR_REVIEW.md`.

## Phase 0: Input & Mode Resolution

Determine these parameters before starting the review:
1. **Target**: Pull request number/URL, branch comparison (`main...HEAD`), commit range, or working tree.
2. **Report Output**: Default `PR_REVIEW.md` at the repository root.
3. **Review Depth**:
   - **Quick**: Low-risk fixes (<150 lines). Critical security + runtime crash bugs only.
   - **Standard**: Default. Security, DB performance, API contracts, transaction safety, and clean architecture.
   - **Deep**: Sensitive/Pre-release diffs. Full dataflow tracing, race condition analysis, lock contention audit, and index verification.

---

## Phase 1: Stack Auto-Discovery

Identify the runtime, framework, database, and queue drivers:
- **PHP / Laravel**: `composer.json` (Laravel 9–12, Eloquent, Sanctum, Horizon, Pest/PHPUnit, PHPStan).
- **Node.js / TypeScript**: `package.json` (NestJS, Express, Fastify, Prisma, TypeORM, Drizzle, BullMQ).
- **Python**: `pyproject.toml`, `requirements.txt` (FastAPI, Django, SQLAlchemy, Celery, Alembic).
- **Go**: `go.mod` (Gin, Fiber, Echo, GORM, sqlx, pgx).
- **Ruby**: `Gemfile` (Rails, Sidekiq, ActiveRecord).

---

## Phase 2: Trust Boundary & Request Flow Tracing

1. **Entry Points**: Trace incoming requests from routes to controllers/handlers:
   - Route definitions, middleware pipelines, authentication filters, validation guards.
2. **Business Domain & Services**: Inspect service actions, domain logic, and transactional boundaries (`DB::transaction`, `session.commit()`).
3. **Data Access & Storage**: Inspect ORM/SQL queries, migrations, indexes, foreign keys, and caching keys.
4. **Asynchronous Jobs & Integrations**: Inspect queues, workers, external HTTP clients, and webhook dispatchers.

---

## Phase 3: Non-Destructive Validation

Run available non-destructive checks:
1. Type & Static analysis: `vendor/bin/phpstan`, `npx tsc --noEmit`, `mypy .`, `golangci-lint run`.
2. Unit & Feature tests: `php artisan test`, `npm test`, `pytest`, `go test ./...`.
3. Code style verification: `pint --test`, `prettier --check`, `black --check`.
4. Dependency security audit: `composer audit`, `npm audit`, `pip-audit`.

---

## Phase 4: Backend Security Audit (See references/SECURITY.md)

- **Authorization (Authz)**: Verify tenant isolation and object-level permission checks (e.g. Policies, Gates, Guards) on every endpoint. Prevent IDOR.
- **SQL Injection**: Inspect raw queries, interpolated SQL strings, dynamic table/column names, and unescaped LIKE clauses.
- **Mass Assignment**: Ensure request payloads are strictly whitelisted (DTOs, Form Requests, Pydantic schemas, strong parameters).
- **SSRF & Open Redirects**: Validate user-supplied URLs used in server-side HTTP clients; block access to `127.0.0.1`, `169.254.169.254`, and internal VPC ranges.
- **Secret & Token Security**: Check for hardcoded API keys, JWT secret safety, timing-safe string comparisons (`hash_equals`), and credential hashing.

---

## Phase 5: Database Performance & Concurrency (See references/PERFORMANCE.md)

- **N+1 Query Prevention**: Verify eager loading (`with`, `include`, `joinedload`, `Preload`) for related entities accessed in loops or serializers.
- **Index Optimization**: Check that all columns used in `WHERE`, `JOIN`, `ORDER BY`, and foreign keys have corresponding database indexes.
- **Memory & Streaming**: Ensure large exports/batches use chunking, cursors, or streams instead of loading entire tables into memory.
- **Race Conditions & ACID**: Verify atomic updates or pessimistic/optimistic locking (`lockForUpdate`, `SELECT FOR UPDATE`) on critical financial or inventory balances.

---

## Phase 6: API Design & Contract Stability (See references/API_DESIGN.md)

- **Backward Compatibility**: Ensure field removals or type changes do not break existing mobile or web clients.
- **Standardized Response Shapes**: Verify consistent envelope formatting (`data`, `error`, `meta`, `pagination`).
- **Idempotency & Rate Limiting**: Ensure payment/mutation endpoints support `Idempotency-Key` headers; verify rate limiters on public endpoints.

---

## Phase 7: Clean Architecture (See references/CLEAN_CODE.md)

- **Layering & Cohesion**: Controllers must remain thin, delegating to domain services or actions.
- **Error Handling**: Catch specific exceptions; never swallow errors with empty catch blocks. Always rollback transactions on failures.

---

## Phase 8: Report Synthesis

Write all findings into `PR_REVIEW.md` strictly following [assets/PR_REVIEW_REPORT_TEMPLATE.md](assets/PR_REVIEW_REPORT_TEMPLATE.md).
