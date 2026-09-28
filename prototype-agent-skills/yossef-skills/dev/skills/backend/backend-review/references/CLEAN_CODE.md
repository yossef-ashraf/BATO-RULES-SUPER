# Backend Clean Code, Layering & Reliability Standards

---

## 1. Clean Layering & Separation of Concerns

```
[ HTTP / Controller Layer ]  -->  Handles request validation, HTTP status codes, calling Services
         |
[ Domain / Service Layer ]   -->  Core business rules, transactions, orchestration, notifications
         |
[ Data Access / Models ]     -->  Database queries, relationships, scopes, schema constraints
```

- **Fat Controller Anti-pattern**: Controllers with > 100 lines of complex calculations, direct email dispatching, or raw query assembly must be refactored into dedicated Service or Action classes.

---

## 2. Exception Handling & Transaction Boundaries

- **Atomic Transactions**:
  - Multi-step writes (e.g. creating an invoice, deducting stock, recording an audit log) MUST be wrapped in a database transaction block.
  - Never execute external network calls (e.g. Stripe API charge, Mailgun email) INSIDE an active database transaction lock. Execute external calls, then commit DB state.
- **No Swallowed Exceptions**:
  - Never write empty catch blocks (`catch (Exception $e) {}`). Log the error with stack trace and context.
