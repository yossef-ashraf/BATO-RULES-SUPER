---
name: component-design-guidelines
description: Reference/checklist/template: Component Design Guidelines. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: domains/software/frontend/references
---

# Component Design Guidelines

## Component Sizing & Composition
1. **Line Count Cap:** Strive for under 150 lines per component file.
2. **Prop Count Cap:** If a component accepts >7 props, group them into a domain object or split the component.
3. **Compound Components:** For complex widgets (e.g., Dropdown, Accordion, Modal), use compound patterns (`Modal.Header`, `Modal.Body`, `Modal.Footer`).

## State & Side Effects
1. **Never mutate state directly:** Always create new references for objects and arrays.
2. **Effects are for synchronization:** Do not use effects to orchestrate business logic that belongs in user event handlers.
3. **Controlled vs Uncontrolled:** Standardize form inputs to either controlled with onChange/value or uncontrolled with ref/FormData.

## Styling & Tokens
1. Never use magic inline hex colors or hardcoded pixel values.
2. All spacing, colors, and typography must reference the centralized design system tokens.
