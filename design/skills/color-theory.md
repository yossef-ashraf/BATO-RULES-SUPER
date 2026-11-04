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

- Read `../references/color-tokens.md` and fill it. Do not skip the checklist.


## Merged guidance (formerly `color-and-typography`)


### Color
- Build from **one brand color** -> generate a 9-11 step scale (50-950) in OKLCH/HSL.
- Palette roles: primary, neutral (grays, 60-70% of UI), success, warning, danger, info.
- 60-30-10 rule: neutrals 60, secondary 30, accent 10.
- **Contrast**: body text >= 4.5:1, large text/UI >= 3:1. Verify with a contrast checker.
- Never convey meaning by color alone (add icon/text).
- Dark mode: don't invert; use dark grays (not pure black), reduce saturation, re-check contrast, and lift surfaces with lighter tones instead of shadows.
- Respect cultural meaning of colors for the target audience.

### Typography
- Max 2 families: one for headings, one for body (or a single versatile family).
- Body size 16-18px, line-height 1.5-1.7, line length 45-75 characters.
- Type scale (e.g. 12, 14, 16, 20, 24, 32, 48) with clear hierarchy by size + weight, not only color.
- Limit weights to 3-4; use system or variable fonts for performance; `font-display: swap`.

### Arabic typography
- Fonts: Cairo, Tajawal, IBM Plex Sans Arabic, Noto Sans/Naskh Arabic, Almarai.
- Increase line-height (1.7-2) and size ~1-2px vs Latin; no letter-spacing; avoid italics and faux-bold.
- Pair Arabic + Latin fonts with matched x-height; test mixed text and numbers (Arabic-Indic vs Western digits, be consistent).

### Deliverable
Palette table (hex + role + contrast pair), font pairing, type scale, and CSS variable snippet.
