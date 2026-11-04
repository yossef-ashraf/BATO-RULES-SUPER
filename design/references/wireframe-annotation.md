---
name: wireframe-annotation
description: Reference/checklist/template: Wireframe & User Flow Annotation Table. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: design/references
---

# Wireframe & User Flow Annotation Table

| Step # | Screen / Frame Name | User Intent & Primary Action | System Response / Next State | Edge Cases & Microcopy Notes |
|---|---|---|---|---|
| 1 | Entry / Overview | Scan status and initiate primary task | Opens task modal or navigates to step 2 | Empty state shows onboarding CTA |
| 2 | Input / Configuration | Complete required fields and submit | Validates inline; disables CTA while submitting | Show specific field error + recovery hint |
| 3 | Confirmation / Result | Verify completion or undo action | Updates list state; shows toast/receipt | Network failure preserves user input |

## Annotation Checklist
- Document empty state, loading skeleton, validation error state, and permission-denied state for every flow.
