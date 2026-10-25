---
name: design-systems-tokens
description: Create and maintain design systems with design tokens, component libraries, variants, and documentation (Figma, Storybook, Tailwind, CSS variables). Use when the user wants consistent UI, a style guide, theming, dark mode, component library, or to organize colors/spacing/typography as reusable tokens.
---

# Design Systems & Tokens

## Layers
1. **Foundations/tokens**: color, typography, spacing, radius, shadow, motion, breakpoints.
2. **Components**: Button, Input, Select, Modal, Card, Table, Toast with states and variants.
3. **Patterns**: forms, empty states, navigation, data tables, onboarding.
4. **Guidelines**: usage dos/don'ts, accessibility, content/voice.

## Token structure
- **Primitive**: `blue-500: #3B82F6`, `space-4: 16px`.
- **Semantic**: `color-action-primary: {blue-500}`, `color-text-muted`, `color-surface`.
- **Component**: `button-primary-bg: {color-action-primary}`.
Components consume semantic/component tokens only, which makes theming and dark mode a token swap.

## Scales
- Spacing: 4/8-based (4, 8, 12, 16, 24, 32, 48, 64).
- Type scale: ratio 1.125-1.25; max 2 font families.
- Radius/shadow: 3-4 levels.

## Component spec checklist
States (default, hover, focus, active, disabled, loading, error), sizes, variants, keyboard behavior, ARIA, RTL behavior, responsive rules, do/don't examples.

## Implementation
Export tokens as JSON (Style Dictionary / Tokens Studio) -> CSS variables/Tailwind config. Document in Storybook, run visual regression (Chromatic) and axe tests. Version with semver and a changelog; deprecate before removing.

## Governance
Owner team, contribution process, review of new components (reuse before create).
