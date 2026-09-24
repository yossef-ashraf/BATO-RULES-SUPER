# Backend PR Code Review

## 1. Review Scope & Metadata
- **Target**: `[PR # | Branch | Diff Range]`
- **Detected Stack**: `[e.g. Laravel 11 + PHP 8.3 + PostgreSQL + Redis]`
- **Review Mode**: `[Quick | Standard | Deep]`
- **Merge Verdict**: `[READY TO MERGE | MERGE WITH MINOR FIXES | BLOCKED - CHANGES REQUIRED]`

---

## 2. Executive Summary
[Brief summary of the PR, key database changes, API modifications, and architectural health]

---

## 3. High Priority & Security Findings (SEV-1 / SEV-2)

### 🚨 [SEV-1] Title of Vulnerability or Severe Bug
- **Location**: `path/to/File.php:L85-L92`
- **Vector**: `[Authz / SQLi / Mass Assignment / Race Condition]`
- **Description**: [Detailed analysis]
- **Remediation**:
```php
// Recommended fix code
```

---

## 4. Database & Query Performance Audit
| Query / Path | Issue | Impact | Fix Recommendation |
| :--- | :--- | :--- | :--- |
| `GET /api/v1/orders` | N+1 queries on `order.items` | High | Add eager loading: `with('items.product')` |
| `users` table | Missing composite index on `(tenant_id, status)` | Medium | Add index migration |

---

## 5. API Design & Contract Stability
- **Breaking Changes Detected**: `[None / Yes - Details]`
- **Validation & Status Codes**: `[Pass / Warning]`

---

## 6. Clean Code & Architecture Notes
- [Service extraction recommendations, transaction boundaries, error handling]

---

## 7. Automated Check Results
- Static Analysis (`PHPStan / Mypy`): `[PASS / FAIL / SKIPPED]`
- Tests (`PHPUnit / Pest / Pytest`): `[PASS / FAIL / SKIPPED]`
- Code Style (`Pint / Black`): `[PASS / FAIL / SKIPPED]`

---

## 8. Final Merge Verdict
- **Decision**: `[APPROVE / REQUEST CHANGES]`
- **Sign-off**: AI Senior Backend Reviewer (Google Staff Standards)
