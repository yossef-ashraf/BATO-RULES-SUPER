---
name: ui-ux-design
description: Design usable product interfaces: jobs-to-be-done, flows, hierarchy, feedback, and empty/error/success states. Use when shaping UX, critiquing a screen, or turning a requirement into an interaction. Implementation still follows Flutter/web coding skills.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: Design
---

# UI/UX Design

## When to load

New screens, UX critique, flow design, or “this is confusing.”

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an assumption as a fact.

- Start from the user’s job, not from components.
- Every screen has empty, loading, error, success, and permission-denied states unless the owner says they share a pattern.
- Do not invent copy, legal text, or brand colors — use the design system / Figma / owner.
- Accessibility and RTL are part of UX, not polish.

## Workflow

1. User, job, frequency, constraints (mobile, RTL, roles).
2. Flow (entry → success) then edge states.
3. Hierarchy: one primary action per view.
4. Critique against heuristics (see provider).
5. Hand off tokens/components to implementation skills.

## Deliverable

Flow + state matrix + critique + open questions.

## References

- Read `../references/ui-ux-heuristics.md` and fill it. Do not skip the checklist.

- Flutter: `coding-standards`, `accessibility`, `rtl-arabic` in this bundle
