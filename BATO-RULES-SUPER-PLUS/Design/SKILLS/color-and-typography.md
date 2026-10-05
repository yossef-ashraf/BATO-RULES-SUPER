---
name: color-and-typography
description: Choose color palettes, contrast, and typefaces/type scales for interfaces and brands, including Arabic typography. Use when the user asks for a color scheme, brand colors, dark mode palette, fonts pairing, readability, or accessible contrast.
---

# Color & Typography

## Color
- Build from **one brand color** -> generate a 9-11 step scale (50-950) in OKLCH/HSL.
- Palette roles: primary, neutral (grays, 60-70% of UI), success, warning, danger, info.
- 60-30-10 rule: neutrals 60, secondary 30, accent 10.
- **Contrast**: body text >= 4.5:1, large text/UI >= 3:1. Verify with a contrast checker.
- Never convey meaning by color alone (add icon/text).
- Dark mode: don't invert; use dark grays (not pure black), reduce saturation, re-check contrast, and lift surfaces with lighter tones instead of shadows.
- Respect cultural meaning of colors for the target audience.

## Typography
- Max 2 families: one for headings, one for body (or a single versatile family).
- Body size 16-18px, line-height 1.5-1.7, line length 45-75 characters.
- Type scale (e.g. 12, 14, 16, 20, 24, 32, 48) with clear hierarchy by size + weight, not only color.
- Limit weights to 3-4; use system or variable fonts for performance; `font-display: swap`.

## Arabic typography
- Fonts: Cairo, Tajawal, IBM Plex Sans Arabic, Noto Sans/Naskh Arabic, Almarai.
- Increase line-height (1.7-2) and size ~1-2px vs Latin; no letter-spacing; avoid italics and faux-bold.
- Pair Arabic + Latin fonts with matched x-height; test mixed text and numbers (Arabic-Indic vs Western digits, be consistent).

## Deliverable
Palette table (hex + role + contrast pair), font pairing, type scale, and CSS variable snippet.
