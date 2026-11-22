---
name: design-system-mapping
description: Reference/checklist/template: Design System Component & Token Mapping. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: design/references
---

# Design System Component & Token Mapping

| Figma / Spec Element | Existing System Component / Token | Variant & State Coverage | Gap / Action Required |
|---|---|---|---|
| Primary Button | `Button (variant="primary")` | default, hover, focus, disabled, loading | None — reuse directly |
| Form Input | `TextField` | default, focus, error, disabled, readOnly | Add RTL icon slot support |
| Status Badge | `Badge` | neutral, success, warning, danger | None — reuse directly |

## New Component Proposal Gate (Only When Approved)
- **Component Name & Purpose:** Why existing primitives cannot compose this view.
- **Required 8 States:** default, hover, focus-visible, active, disabled, loading, empty, error.
- **Accessibility & RTL:** Keyboard navigation pattern, ARIA role, and bidirectional layout behavior.
