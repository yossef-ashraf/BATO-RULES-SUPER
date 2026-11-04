---
name: figma
description: Work Figma like a product designer/engineer: structure, auto-layout, variants, inspect, and MCP/dev-mode handoff. Use when reading or organizing Figma files. Flutter conversion still uses figma-to-flutter and related skills.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: Design
---

# Figma

## When to load

Opening a Figma file, inspecting tokens, variants, or preparing handoff.

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an assumption as a fact.

- Do not guess measurements. Read from the file (inspect / MCP).
- Auto-layout and constraints beat absolute position in handoff.
- Variants and component properties are the source of UI states.
- If MCP is available, use it; do not hallucinate node trees.

## Workflow

1. Identify page, frames, and the source of truth component.
2. List variants/states.
3. Extract tokens (color, type, radius, space).
4. Route implementation to `figma-to-flutter` / web skills.

## Deliverable

Frame list, variant matrix, token extract, gaps.

## References

- Read `../references/figma-handoff.md` and fill it. Do not skip the checklist.

- `figma-to-flutter.md`, `figma-mcp-mapping.md`, `figma-widget-mapping.md`, `figma-task-extractor.md`
