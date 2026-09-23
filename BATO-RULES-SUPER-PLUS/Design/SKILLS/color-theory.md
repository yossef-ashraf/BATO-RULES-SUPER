---
name: color-theory
description: Use color with meaning: brand tokens, contrast, semantic status colors, and dark mode if the product has it. Use when choosing or checking color, never to invent a palette.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: Design
---

# Color Theory

## When to load

Contrast issues, semantic colors (error/success), palettes, or dark mode.

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an assumption as a fact.

- No raw hex in UI code if tokens exist.
- Status color is never the only signal (icon + text).
- Contrast: readable against the actual background token, including disabled states.

## Workflow

1. Load the token palette.
2. Map meaning (primary, danger, warning, success, info, surfaces).
3. Check contrast for body and buttons.
4. Ask before adding a new color.

## Deliverable

Token usage table + contrast notes + gaps.

## References

- Read `../PROVIDERS/COLOR-TOKENS.md` and fill it. Do not skip the checklist.
