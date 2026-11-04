---
name: responsive-breakpoints
description: Reference/checklist/template: Responsive Breakpoints & Adaptive Layout Matrix. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: design/references
---

# Responsive Breakpoints & Adaptive Layout Matrix

| Breakpoint Tier | Viewport Width | Grid / Columns | Navigation Pattern | Layout Adaptation |
|---|---|---|---|---|
| Compact (Mobile) | `320px – 639px` | 4 cols, `16px` margin | Bottom bar / Sheet drawer | Single-column stack; tables convert to cards |
| Medium (Tablet) | `640px – 1023px` | 8 cols, `24px` margin | Collapsible rail | 2-column split view; persistent filters |
| Expanded (Desktop) | `1024px – 1439px` | 12 cols, `32px` margin | Full sidebar + top bar | Multi-pane workspace; sticky summary rail |
| Wide (Large Desktop) | `>= 1440px` | Max container `1280px` | Full sidebar + command bar | Constrained reading width (`65ch`); extra context pane |

## Mandatory Stress Tests
- Verify layout at `320px` narrow floor, `200%` browser zoom, long unbroken strings, RTL direction, and virtual keyboard open state.
