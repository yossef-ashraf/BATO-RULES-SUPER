---
name: responsive-css-layout
description: Build responsive, maintainable layouts with modern CSS (Flexbox, Grid, container queries, clamp, logical properties, RTL support). Use when the user needs mobile-first layouts, fixing overflow/alignment, breakpoints, Tailwind/CSS structure, or Arabic/RTL layouts.
---

# Responsive CSS Layout

## Mindset
Mobile-first, content-driven breakpoints, fluid by default.

## Tools
- **Flexbox**: one-dimensional (nav bars, toolbars, centering). `gap` instead of margins.
- **Grid**: two-dimensional layouts. Responsive cards without media queries:
  `grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));`
- **Container queries**: component-level responsiveness (`container-type: inline-size`).
- **Fluid sizing**: `clamp(1rem, 2vw + .5rem, 1.5rem)` for type and spacing; `rem` over `px`.
- **Modern units**: `dvh/svh` for mobile viewport height, `min()`/`max()`.
- `aspect-ratio`, `object-fit` for media; `max-width: 100%` on images.

## Logical properties for RTL
Use `margin-inline-start`, `padding-inline`, `inset-inline-end`, `text-align: start`, `border-start-start-radius` instead of left/right. Set `<html dir="rtl" lang="ar">`; flip directional icons.

## Architecture
- CSS variables for tokens; `@layer` to manage specificity; BEM/CSS Modules/Tailwind consistently.
- Avoid `!important`, deep selectors, fixed heights.
- Prevent horizontal scroll: check wide tables/code (wrap in `overflow-x:auto`).

## Meta
`<meta name="viewport" content="width=device-width, initial-scale=1">`.

## Test
Check 320px, 375px, 768px, 1024px, 1440px, landscape, 200% zoom, and RTL.
