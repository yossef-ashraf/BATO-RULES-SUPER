---
name: typography
description: Apply type scales, hierarchy, line length, and Arabic/Latin pairing using the product’s tokens. Use when text is hard to scan, headings fight body, or Figma type must map to code.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: Design
---

# Typography

## When to load

Type hierarchy, readability, mixed-script layouts, or token mapping for fonts.

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an assumption as a fact.

- Use the product type scale. Do not introduce a new font without owner + design-system yes.
- Hierarchy = size + weight + color token, not random sizes.
- Arabic: avoid fake-bold, respect line-height; pair with `rtl-arabic`.

## Workflow

1. Read existing text styles / tokens.
2. Map each Figma style to a token.
3. Check truncation, max lines, and long translations.
4. Flag off-scale sizes as gaps.

## Deliverable

Style → token table + overflow notes.

## References

- Read `../references/typography-scale.md` and fill it. Do not skip the checklist.
