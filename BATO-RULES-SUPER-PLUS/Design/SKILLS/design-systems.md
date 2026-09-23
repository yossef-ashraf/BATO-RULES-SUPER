---
name: design-systems
description: Work inside a design system: tokens, components, variants, and contribution rules. Use when mapping Figma to code, adding a component, or stopping one-off styles. Flutter token mapping stays in design-tokens / figma-mcp-mapping.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: Design
---

# Design Systems

## When to load

Token/component decisions, one-off colors, or “should this be a new component?”

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an assumption as a fact.

- If a token or component exists, use it. Do not add a hex “close enough.”
- New components need a name, variants, states, and owner yes.
- Document the API of a component the way code will call it.

## Workflow

1. Inventory tokens/components already in the repo and in Figma.
2. Map the design 1:1 to those names.
3. Gaps → ask to extend the system, do not local-hack.
4. Record variants and forbidden combinations.

## Deliverable

Mapping table + gaps that need a system change.

## References

- Read `../PROVIDERS/DESIGN-SYSTEM-MAPPING.md` and fill it. Do not skip the checklist.

- Flutter: `design-tokens.md`, `figma-mcp-mapping.md`
