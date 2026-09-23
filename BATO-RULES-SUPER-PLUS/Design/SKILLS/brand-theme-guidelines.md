---
name: brand-theme-guidelines
description: Create a brand guidelines document and design tokens (colors, typography, spacing, radius, shadows, voice and tone, logo usage) from a brief, OR apply an existing brand/theme consistently to new deliverables such as web pages, slides, documents, spreadsheets and posters. Use this skill whenever the user mentions brand guidelines, brand kit, style guide, theme, visual identity, "make it match our brand", design tokens, or wants several outputs to look consistent — even if they only say "use the same colors and fonts as before".
---

# Brand & Theme Guidelines

Two modes. Decide which one applies from the request, and say which you are using in one line.

- **Mode A — Create** a brand/theme system from a brief.
- **Mode B — Apply** an existing brand/theme to a deliverable.

Reply in the user's language; keep token names and code in English.

## Mode B first: if a brand already exists, it wins

If the user provides a brand file, hex values, fonts, a logo, or says "our brand", stop inventing. Read what they gave, list the rules you extracted (colors, fonts, logo rules, tone), and apply them exactly. Only fill gaps, and mark what you filled ("assumed: body size 16 px — not specified"). When the brand breaks a good practice (for example a low-contrast accent used for text), follow the brand for decoration and flag the problem with a fix that stays close to the brand color.

## Mode A — Creating guidelines

### 1. Gather the essentials (ask one question at most, otherwise assume and state it)
- What the organization or product does, and who it serves.
- 3 personality words (for example: warm, precise, playful) and 1–2 words it must not feel like.
- Where it will appear (web, print, social, slides, packaging).
- Language and direction (Arabic/RTL, English, both).
- Anything fixed already (logo, name, a color they love or hate).

### 2. Produce the guideline document
Use this structure (Markdown by default; offer PDF or Word only if asked):

1. **Brand essence** — one sentence purpose, personality words, what we are / are not.
2. **Logo usage** — versions (primary, icon, one-color, reversed), clear space (for example the height of the logo's main letter on every side), minimum size, backgrounds it may sit on, and 4–5 don'ts (stretching, recoloring, effects, low-contrast placement).
3. **Color** — roles, not just swatches:
   - Primary, secondary/accent, neutrals (a 5–7 step scale), and semantic colors (success, warning, danger, info).
   - Every color with HEX, RGB, and HSL (CMYK only if print is in scope, and note that it is an approximation).
   - A contrast table of approved text/background pairs with ratios (see the `color-palette-tuning` skill if available).
4. **Typography** — families and roles (display, body, UI, mono if needed), weights, a type scale with sizes and line heights for web and for print/slides, plus an Arabic pairing when the brand is bilingual.
5. **Layout and shape** — spacing scale, grid, radius, border, elevation/shadow rules, iconography style, image and illustration direction.
6. **Voice and tone** — 4 voice principles with a "we say / we don't say" example each, and how tone shifts across situations (marketing, support, error messages, legal).
7. **Applications** — short rules for web, slides, documents, social, email signature.
8. **Do / Don't** — a compact checklist people can scan.

### 3. Produce machine-readable tokens alongside it
Always give the system in a form code can consume, using role-based names so the theme can change without rewriting components:

```css
:root {
  --color-bg: #FFFFFF;
  --color-surface: #F6F7F9;
  --color-text: #14181F;
  --color-text-muted: #566070;
  --color-primary: #1F5FBF;
  --color-primary-contrast: #FFFFFF;
  --color-accent: #E0A100;
  --color-success: #1E7F4F;
  --color-danger: #C4302B;

  --font-display: "Your Display", system-ui, sans-serif;
  --font-body: "Your Body", system-ui, sans-serif;

  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px;
  --space-6: 24px; --space-8: 32px; --space-12: 48px;

  --radius-sm: 6px; --radius-md: 12px; --radius-lg: 20px;
  --shadow-sm: 0 1px 2px rgb(20 24 31 / 0.08);
  --shadow-md: 0 6px 20px rgb(20 24 31 / 0.10);
}
@media (prefers-color-scheme: dark) {
  :root { /* redefine the same roles; do not simply invert */ }
}
```

Also offer the same tokens as JSON (for design tools or Tailwind config) when the user works with those. The values above are placeholders showing the shape only; choose real values for the brief.

### 4. Make choices that belong to the brand
Palette and type come from the subject and audience, not from defaults. A brand that could belong to any company in its category has not been designed yet. Check that the palette works in grayscale (hierarchy survives), on both light and dark backgrounds, and for common color-vision differences.

## Applying a theme to deliverables (both modes)

- **Web:** load the tokens as CSS variables; never hard-code hex values in components.
- **Slides / Word / Excel:** map tokens to the file's theme (heading and body fonts, accent colors, table styles) instead of coloring each element by hand, so edits stay consistent. Use system-safe fallbacks if a brand font might not be installed on the recipient's machine, and say so.
- **Posters / social:** same palette and type roles, adapt the scale to the format; keep logo clear space.
- Before delivering, run a consistency pass: every color used is in the palette, every font is a brand font, the logo has clear space, contrast pairs are approved.

## Delivery

State in a few lines what was created or applied, list the token names used, and mention any assumption or brand-rule conflict you flagged. Do not claim a trademark, legal, or accessibility-compliance guarantee; these guidelines are design guidance.
