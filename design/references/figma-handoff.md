---
name: figma-handoff
description: Reference/checklist/template: Design-to-Engineering Figma Handoff Specification. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: design/references
---

# Design-to-Engineering Figma Handoff Specification

## 1. Source Reference
- **Figma File / Page / Frame:** [Link + Frame ID]
- **Target Viewport & Platform:** [Web Responsive / iOS / Android / Flutter]

## 2. Extracted Tokens & Primitives
- **Spacing & Grid:** Container width, column count, gap tokens (`--space-*`).
- **Typography & Color:** Mapped semantic text styles and surface/action color tokens.
- **Components & Variants:** Reused design-system components vs. net-new elements.

## 3. Interaction & State Matrix
- **States Covered:** Default, hover, focus-visible, active, loading, empty, error, overflow.
- **Motion & Transitions:** Trigger, duration (`150ms–250ms`), easing token, and `prefers-reduced-motion` fallback.
- **RTL & Edge Cases:** Long text truncation rules, zero-data state, and Arabic/RTL mirroring notes.
