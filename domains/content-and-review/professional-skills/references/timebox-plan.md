---
name: timebox-plan
description: Reference/checklist/template: Timeboxed Execution & Prioritization Matrix. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: domains/content-and-review/professional-skills/references
---

# Timeboxed Execution & Prioritization Matrix

| Task / Work Item | Priority (Must / Should / Later) | Dependency | Timebox Budget | Cut / Simplify If Slipping? |
|---|---|---|---|---|
| Core domain logic + tests | **Must** | None | 90m | Never cut correctness or tests |
| Error states & validation | **Must** | Core logic | 45m | Keep baseline safe error handling |
| UI polish / secondary filters | **Should** | Core flow | 45m | Simplify to standard system primitives |
| Optional analytics / extras | **Later** | All Musts green | 30m | Defer to follow-up ticket |

## Timebox Rules
- Ship **Must** items to 100% verification before starting **Should** or **Later** items.
- Trigger a scope check immediately if any **Must** item exceeds its timebox by >50%.
