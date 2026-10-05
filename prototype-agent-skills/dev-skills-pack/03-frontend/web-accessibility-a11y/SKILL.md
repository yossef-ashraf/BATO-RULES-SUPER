---
name: web-accessibility-a11y
description: Build accessible web interfaces following WCAG 2.2 (semantic HTML, ARIA, keyboard, contrast, screen readers, focus, forms). Use when the user asks about accessibility, a11y, WCAG, screen readers, keyboard navigation, ARIA, color contrast, or legal compliance of a website or app.
---

# Web Accessibility (WCAG 2.2 AA)

## POUR principles
Perceivable, Operable, Understandable, Robust.

## Must-do list
1. **Semantic HTML first**: `button`, `a`, `nav`, `main`, `header`, `h1-h6` in order, `label`, `ul/ol`, `table` with `th`. ARIA only when HTML can't express it ("no ARIA is better than bad ARIA").
2. **Keyboard**: everything reachable and operable with Tab/Enter/Space/Esc; visible focus style (never `outline: none` without replacement); logical tab order; no keyboard traps; skip-to-content link.
3. **Contrast**: text 4.5:1 (large 3:1); UI components and focus 3:1; don't rely on color alone.
4. **Images**: meaningful `alt`; decorative `alt=""`. Video captions, audio transcripts.
5. **Forms**: visible `<label for>`, error messages linked with `aria-describedby`, `aria-invalid`, clear instructions, `autocomplete` attributes.
6. **Dynamic content**: `aria-live` for toasts/status; manage focus on modals (trap, return focus), route changes (move focus/announce title).
7. **Targets & motion**: touch targets >= 24px (44px recommended); respect `prefers-reduced-motion`; allow zoom to 200%.
8. **Language & direction**: `lang` attribute, `dir="rtl"` for Arabic.

## Testing
- Automated: axe DevTools, Lighthouse, `jest-axe`/`@axe-core/playwright` (catches ~30-40% of issues).
- Manual: keyboard-only pass, screen reader (NVDA, VoiceOver), zoom 200%, high contrast.

## Deliverable
List issues by severity with WCAG criterion number and a code fix for each.
