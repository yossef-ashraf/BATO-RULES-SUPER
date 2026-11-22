---
name: testing-cases-template
description: Reference/checklist/template: Test Case Matrix & Verification Template. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: domains/software/core-and-devops/references
---

# Test Case Matrix & Verification Template

| # | Scenario Category | Input / Precondition | Expected Outcome | Test Layer (Unit / Integration / E2E) |
|---|---|---|---|---|
| 1 | Happy Path | Valid payload & authorized user | Returns 200/201 + expected state mutation | Unit + Integration |
| 2 | Boundary / Empty | Empty list, zero, max length string | Handled gracefully without crash or N+1 | Unit |
| 3 | Invalid Input | Missing required field / wrong type | Rejects with 422 validation error; zero writes | Integration |
| 4 | Authorization | Unauthenticated or cross-tenant user | Rejects with 401/403; zero data leakage | Integration |
| 5 | Failure / Retry | Downstream timeout or duplicate key | Idempotent retry or clean rollback | Unit / Integration |

## Execution Record
- **Command Run:** `[exact test command]`
- **Result Summary:** `[X passed, 0 failed]`
- **Out of Scope / Unverified:** `[Any environment-dependent checks not run locally]`
