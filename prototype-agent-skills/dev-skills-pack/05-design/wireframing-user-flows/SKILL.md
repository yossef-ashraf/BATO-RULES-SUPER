---
name: wireframing-user-flows
description: Plan information architecture, user flows, and low/high-fidelity wireframes before visual design. Use when the user asks to design an app/site structure, sitemap, user journey, screens list, wireframes, or MVP screens in Figma/Balsamiq or as text/HTML.
---

# Wireframing & User Flows

## Sequence
1. **Goals & users**: personas or jobs-to-be-done; primary KPI.
2. **Information architecture**: sitemap, navigation labels in user language, max 5-7 top-level items.
3. **User flows**: start -> decisions -> success/failure paths. Include edge cases: empty state, error, offline, permission denied, first-time vs returning.
4. **Low-fi wireframes**: boxes and labels only; no color/imagery; focus on layout, hierarchy, content priority.
5. **Clickable prototype** -> test with 5 users -> iterate.
6. **High-fi** only after structure is validated.

## Layout principles
- Visual hierarchy: one primary action per screen; F/Z scanning patterns.
- Grid (12-col web, 4-col mobile), consistent spacing, alignment.
- Mobile: thumb-friendly bottom nav, 44px targets, progressive disclosure.
- Use real content, not lorem ipsum, to expose layout problems.

## Screen checklist
Purpose, entry points, primary/secondary actions, data shown, states (loading/empty/error/success), validations, permissions, responsive behavior.

## Deliverables
- Flow diagram (Mermaid text is fine):
```mermaid
flowchart LR
  A[Landing] --> B{Logged in?}
  B -- No --> C[Sign up] --> D[Onboarding]
  B -- Yes --> D --> E[Dashboard]
```
- Screen inventory table and annotated wireframe descriptions.
