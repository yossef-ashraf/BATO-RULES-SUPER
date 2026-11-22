---
name: wireframing
description: Produce low-fidelity wireframes that lock structure and flow before visuals. Use in discovery, workshops, or when Figma high-fi is missing and structure must be agreed.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: Design
---

# Wireframing

## When to load

Early feature shaping, IA, or missing high-fi.

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an assumption as a fact.

- Greyscale. No fake branding. Labels are real or clearly `[copy]`.
- Number frames in user order.
- Annotate interactions (tap → which frame), not decorations.

## Workflow

1. List frames from the requirements brief.
2. Block out regions (app bar, body, primary CTA).
3. Link the flow.
4. Review with the owner before visual design or code.

## Deliverable

Numbered wireframe set (text/ASCII/figma) + annotations.

## References

- Read `../references/wireframe-annotation.md` and fill it. Do not skip the checklist.


## Merged guidance (formerly `wireframing-user-flows`)


### Sequence
1. **Goals & users**: personas or jobs-to-be-done; primary KPI.
2. **Information architecture**: sitemap, navigation labels in user language, max 5-7 top-level items.
3. **User flows**: start -> decisions -> success/failure paths. Include edge cases: empty state, error, offline, permission denied, first-time vs returning.
4. **Low-fi wireframes**: boxes and labels only; no color/imagery; focus on layout, hierarchy, content priority.
5. **Clickable prototype** -> test with 5 users -> iterate.
6. **High-fi** only after structure is validated.

### Layout principles
- Visual hierarchy: one primary action per screen; F/Z scanning patterns.
- Grid (12-col web, 4-col mobile), consistent spacing, alignment.
- Mobile: thumb-friendly bottom nav, 44px targets, progressive disclosure.
- Use real content, not lorem ipsum, to expose layout problems.

### Screen checklist
Purpose, entry points, primary/secondary actions, data shown, states (loading/empty/error/success), validations, permissions, responsive behavior.

### Deliverables
- Flow diagram (Mermaid text is fine):
```mermaid
flowchart LR
  A[Landing] --> B{Logged in?}
  B -- No --> C[Sign up] --> D[Onboarding]
  B -- Yes --> D --> E[Dashboard]
```
- Screen inventory table and annotated wireframe descriptions.
