---
name: design-md-spec
description: Write or use a DESIGN.md — a plain-markdown design system file at the project root that agents read to generate consistent UI (tokens, components, do's and don'ts). Use when documenting a site's visual system, extracting tokens from an existing site, or when asked to build UI "that looks like" a reference.
source: VoltAgent/awesome-design-md (MIT) — Stitch DESIGN.md format, extended
---

# DESIGN.md Spec

`AGENTS.md` tells agents **how to build** the project; `DESIGN.md` tells them **how it should look and feel**. Plain markdown — no Figma export, JSON schema or tooling required.

## Usage
1. Put `DESIGN.md` in the project root.
2. Before any UI work, read it and use its named tokens as the single source of truth.
3. Anything outside it (font, color, radius, size) is a deviation that needs a reason — or an update to DESIGN.md.
4. Reference sites: extract only publicly visible CSS values; never copy a brand's identity, logos or copy into a product that isn't theirs.

## Template

```markdown
---
name: <Product> Design System
description: <one sentence>
---

## Tokens
| colors | hex | role |            (primary, canvas, surface-card, surface-strong, hairline, ink, ink-muted…)
| typography | family | size | weight | line-height | letter-spacing |   (display, heading-xl, body, caption, label-mono, code)
| rounded | value |                  (none, xs 4px, md 10px … full 9999px)
| spacing | value |                  (xxs … gutter, section)
| components | bg | text | typography | rounded | padding | height |  — reference tokens as {colors.x}, {typography.x}, {rounded.x}

## 1. Visual Theme & Atmosphere   — mood, density, design philosophy; "Key characteristics" bullets
## 2. Color Palette & Roles       — groups Brand & Accent / Surface / Text; each: **Name** (`{colors.x}` — #hex): role
## 3. Typography Rules            — families, hierarchy table (Token | Size | Weight | Line height | Tracking | Use), principles, font substitutes
## 4. Component Stylings          — Buttons, Cards & Containers, Inputs & Forms, Navigation, Signature components — each with token refs, padding, height, radius and states
## 5. Layout Principles           — spacing system, grid & container, whitespace philosophy
## 6. Depth & Elevation           — level table (Level | Treatment | Use), decorative depth
## 7. Do's and Don'ts             — token-referencing guardrails ("Keep the page on {colors.canvas}; never shadows on cards")
## 8. Responsive Behavior         — breakpoints table (Name | Width | Behavior), touch targets, collapsing strategy, image behavior
## 9. Agent Prompt Guide          — quick color reference + ready-to-use prompts
```

## Rules for writing one
- Every color has a **semantic name and a role**, not just a hex.
- Components reference tokens, never raw values.
- Do's and Don'ts are concrete and testable ("Primary button only once per view"), not adjectives.
- Keep it current: when a token changes in code, change DESIGN.md in the same commit.
- Optional companion files: `preview.html` / `preview-dark.html` swatch catalogs for humans; agents read only DESIGN.md.
