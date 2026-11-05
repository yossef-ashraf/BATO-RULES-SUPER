---
name: responsive-design
description: Plan layouts that work across breakpoints and densities without duplicating whole UIs. Use when a screen must work on mobile, tablet, and desktop, or when a Flutter layout must survive small phones and RTL.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: Design
---

# Responsive Design

## When to load

Multiple viewport sizes, overflow bugs, or “make it responsive.”

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an assumption as a fact.

- Design from the smallest real device the product supports, then expand.
- Prefer fluid layout + constraints over three unrelated mockups unless Figma already has them.
- Do not hide essential actions only on “mobile.”
- Test RTL and long copy (German/Arabic) as overflow tests.

## Workflow

1. Breakpoints the product already uses.
2. What stacks, what stays in a row, what becomes a sheet/drawer.
3. Touch vs pointer differences.
4. Verify overflow, truncation, and images.

## Deliverable

Breakpoint table + behavior per region of the screen.

## References

- Read `../references/responsive-breakpoints.md` and fill it. Do not skip the checklist.
