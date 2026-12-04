---
name: figma-variables-designer
description: Design inside Figma through the Figma MCP with real variables, two-layer color tokens, text styles, auto layout and full component state sets. Use for any create/edit/review of a Figma file — screens, components, design systems, tokens — or when the user shares a figma.com link.
source: elayadesign/ai-design-skills — figma-designer (MIT)
---

# Figma Variables Designer

Sits on top of the official Figma skills: load `figma-use` before any `use_figma` call; `figma-generate-design` for full screens, `figma-generate-library` for libraries.

## Workflow
1. **Inspect first.** List variable collections and text styles; `search_design_system` for existing variables/components. Reuse before creating.
2. **Foundations before screens.** Collections `spacing`, `radius`, `Core Colors`, `Color System` (Light + Dark modes); text styles. Build a bound `Foundations` frame (swatches, spacing bars, radius squares, one sample per text style, each labelled with its token + alias, e.g. `Surface/Primary → Grayscale/870`).
3. **Section by section.** Hero first; screenshot after each section; fix before moving on.
4. **Auto layout on every frame with children;** padding and gap bound to spacing variables.
5. **Bind, don't type.** Every fill, stroke, radius, padding, gap bound; every text layer on a style; designs use Color System tokens only, never Core Colors.
6. **Self-check** against the checklist; report what was built and what was skipped.

## Tokens
| Group | Values / rules |
|---|---|
| `spacing/*` | 0, 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96 — scope GAP; bind with `setBoundVariable` |
| `radius/*` | 0, 2, 4, 6, 8, 12, 16, 24, full (9999) — scope CORNER_RADIUS; nested inner = outer − gap |
| Type sizes | 12, 14, 16, 18, 20, 24, 30, 36, 48, 60, 72, 96, 128; folders Heading / Title / Body / Button / Caption. No italics, no weight above bold. Check fonts with `figma.listAvailableFontsAsync()` first. |
| Core Colors (1 mode) | Primary, Secondary, Accent, Grayscale, Red, Green, Yellow; ≥ 10 shades each (00 → 1000, 500 = base). Alpha neutrals stored in the variable. |
| Color System (Light/Dark) | Groups `Border/ Surface/ Action/ Text/ Icon/ Overlay/`; variants `-Hover -Click -Selected -Disabled -Subtle -Inverted`; every value is an alias. Name by role, never by raw color. Scope precisely, never ALL_SCOPES. |

## Rules
- Flat surfaces, no gradients (hero heading text is the only exception, both stops bound to variables).
- Borders all around or none; row dividers are 1px rectangles filled with a Border token.
- Contrast: body 4.5:1; large text and UI parts 3:1; never color alone; touch targets ≥ 44×44. If a brand color fails with white text, darken the Action shade, not the text.
- Hero heading/subhead max 680 wide, no periods in the H1 (split ideas with a line break). No eyebrow tags unless asked.
- Desktop 1440 frames, container 1200–1280; add 768 and 390 when needed. Avoid three equal cards by default; align shared elements to the same Y.
- Icons: one set, one stroke weight, imported as SVG (`createNodeFromSvg`), recolored via `Icon/*` tokens.

## Components & states
- Anything used twice is a component; text exposed as component properties.
- Interactive: Default, Hover, Pressed, Focus, Disabled (+ Error, Filled for inputs).
- Buttons: one set, Type (Primary | Secondary | Tertiary | Error | Warning) × State (5) = 25 variants per size. Focus = 2px outside ring ≥ 3:1.
- Data views: Loading (layout-shaped skeleton), Empty, Error.
- Prototype motion: Smart Animate, bezier (0.22, 1, 0.36, 1), 500ms layout / 300ms color.

## Hygiene
Meaningful layer names (`Pricing / Card / Pro`), never `Frame 427`. Pages: Foundations, Components, Screens. New frames in clear canvas space; never move or delete the user's layers unless asked.

## Checklist (12)
Text on named styles · padding/gaps bound · radii bound + nested rule · fills/strokes on Color System, both modes work · Core palettes ≥ 10 shades, all System tokens aliased · Foundations frame in sync · contrast passes · no gradients/single-side borders/italics · hero ≤ 680, no periods · full state variants · one icon set/weight · no placeholder copy or default layer names.
