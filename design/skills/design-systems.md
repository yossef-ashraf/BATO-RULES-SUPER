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

- Read `../references/design-system-mapping.md` and fill it. Do not skip the checklist.

- Flutter: `design-tokens.md`, `figma-mcp-mapping.md`


## Merged guidance (formerly `design-systems-tokens`)


### Layers
1. **Foundations/tokens**: color, typography, spacing, radius, shadow, motion, breakpoints.
2. **Components**: Button, Input, Select, Modal, Card, Table, Toast with states and variants.
3. **Patterns**: forms, empty states, navigation, data tables, onboarding.
4. **Guidelines**: usage dos/don'ts, accessibility, content/voice.

### Token structure
- **Primitive**: `blue-500: #3B82F6`, `space-4: 16px`.
- **Semantic**: `color-action-primary: {blue-500}`, `color-text-muted`, `color-surface`.
- **Component**: `button-primary-bg: {color-action-primary}`.
Components consume semantic/component tokens only, which makes theming and dark mode a token swap.

### Scales
- Spacing: 4/8-based (4, 8, 12, 16, 24, 32, 48, 64).
- Type scale: ratio 1.125-1.25; max 2 font families.
- Radius/shadow: 3-4 levels.

### Component spec checklist
States (default, hover, focus, active, disabled, loading, error), sizes, variants, keyboard behavior, ARIA, RTL behavior, responsive rules, do/don't examples.

### Implementation
Export tokens as JSON (Style Dictionary / Tokens Studio) -> CSS variables/Tailwind config. Document in Storybook, run visual regression (Chromatic) and axe tests. Version with semver and a changelog; deprecate before removing.

### Governance
Owner team, contribution process, review of new components (reuse before create).
