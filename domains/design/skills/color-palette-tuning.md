---
name: color-palette-tuning
description: Build, adjust, fix and audit color palettes — generate a palette from a mood or brand color, recolor an existing design, create 50–900 tint/shade scales, produce dark-mode versions, and check accessibility contrast (WCAG) with real numbers. Use this skill whenever the user mentions colors, palette, "غيّر الألوان", recoloring, brand colors, dark mode, contrast, readability of text on a background, or says a design "looks off", "too bright", "muddy" or "doesn't match" — even if they never mention accessibility.
---

# Color Palette Tuning

Color decisions should be explained and measured, not guessed. Reply in the user's language; keep hex codes and token names in English. Use the bundled script for the numbers instead of estimating contrast by eye.

## Two jobs, one method

- **Create:** build a palette from a brief (mood, industry, a starting color, or an image's feel).
- **Adjust:** change an existing palette or design (make it warmer, calmer, more contrast, on-brand, dark mode) while keeping what already works.

For "adjust", first list the current colors and their roles, say what you will change and what you will leave alone, then change the minimum needed. Show before → after for each color with the reason.

## Step 1 — Start from roles, not swatches

Define what each color does before choosing values:

| Role | Notes |
|---|---|
| Background, surface, surface-raised | Mostly neutral; the biggest area of the design |
| Text, muted text, disabled text | Must pass contrast on every surface they sit on |
| Primary | Main actions and brand recognition |
| Accent (optional) | Used sparingly so it still draws the eye |
| Semantic | Success, warning, danger, info — recognizable, and never the only signal (add icon or text) |
| Border / divider | Subtle, still visible; UI outlines need 3:1 when they identify a control |

A good palette is usually one dominant hue, one supporting hue, a tinted neutral scale, and semantic colors. More hues means more risk of clashing.

## Step 2 — Choose colors with intent

- Pick the primary from the subject and audience (what the color communicates in their culture and sector). Name the reasoning in one line.
- **Neutrals:** tint them slightly toward the primary hue rather than using pure grey; it makes the whole palette feel related.
- **Harmony:** analogous (neighbors on the wheel) is calm; complementary is energetic and best used as small accents; a triad needs one dominant and two supporting. Avoid using several fully saturated colors at equal weight.
- **Perceived lightness differs by hue.** Yellow looks brighter than blue at the same HSL lightness, so compare colors by measured contrast, and prefer OKLCH/OKLab thinking (equal lightness steps look equal) if the environment allows it. HSL is acceptable for quick work; check results with the script.
- **Saturation:** reduce it for large areas and for dark mode; keep it for small emphasis.
- Check the palette in grayscale: hierarchy should survive. Check common color-vision differences (red–green especially): do not distinguish states by red vs green alone.

## Step 3 — Measure

Use the script (available in Python and Node.js in `domains/design/scripts/`):

```bash
# Python:
python scripts/contrast.py ratio  "#111827" "#FFFFFF"          # ratio + pass/fail
python scripts/contrast.py fix    "#7A8AA0" "#FFFFFF"          # nudge lightness to reach 4.5:1
python scripts/contrast.py scale  "#1F5FBF"                     # 50..900 tints and shades
python scripts/contrast.py matrix "#FFFFFF" "#14181F" "#1F5FBF" # all pairs at a glance

# Node.js:
node scripts/contrast.mjs ratio  "#111827" "#FFFFFF"
node scripts/contrast.mjs fix    "#7A8AA0" "#FFFFFF"
node scripts/contrast.mjs scale  "#1F5FBF"
node scripts/contrast.mjs matrix "#FFFFFF" "#14181F" "#1F5FBF"
```

Targets to apply (WCAG 2.x):
- Body text: at least 4.5:1. Large text (about 24 px regular or 19 px bold and above): at least 3:1.
- UI components and meaningful graphics (input borders, icons that carry meaning): at least 3:1.
- Text over images or gradients: check the worst region, or add a scrim behind the text.
- Placeholder text and disabled controls still need to be readable when they carry information.

If the script is missing, compute relative luminance using the WCAG formula rather than guessing. Report actual ratios in the answer (for example "#6B7280 on white: 4.83:1, passes AA").

## Step 4 — Scales and dark mode

**Tint/shade scale (50–900):** generate from the brand color, then verify. Typical usage: 50–100 backgrounds and tints, 500–600 the main color for buttons, 700–900 for text-on-light and pressed states. Check that white text passes on the shade chosen for buttons; if 500 fails, use 600.

**Dark mode is its own design, not an inversion:**
- Use a dark grey-tinted background (not pure black) and lighter surfaces for elevation instead of heavy shadows.
- Desaturate and lighten accents so they do not vibrate against dark surfaces.
- Text at a slightly reduced white (for example 90% opacity) to limit glare; re-run contrast for every pair.
- Keep semantic meaning identical (danger stays a red-family color), only adjust lightness.

## Step 5 — Deliver

1. A table: role, name, HEX, and contrast against its most common background.
2. The tokens in the format the user needs: CSS variables (default), or JSON / Tailwind config / theme values for Word, PowerPoint or Excel if requested.
3. A short "why" (two or three sentences): the idea behind the palette and any accessibility fix you made.
4. When recoloring existing code or a file, apply the change in the file, keep the structure, replace hard-coded values with variables where that is a low-risk improvement, and list any spots you could not check.

## Common fixes (quick reference)

- *Looks muddy or dull:* raise saturation on small accents, lighten mid-tones, remove grey overlays over colors.
- *Too loud:* lower saturation and keep only one saturated color per screen area.
- *Text hard to read on brand color:* darken the background or use dark text; run `fix`.
- *Colors feel unrelated:* tint neutrals toward the primary hue and share one undertone (warm or cool) across the palette.
- *Brand color fails as text:* keep it for fills and icons, and use a darker shade of the same hue for text links.
- *Two states look the same to color-blind users:* add an icon, label, pattern, or weight change.

## Cultural and context notes

Color meanings vary by culture and sector (for example green for finance/health/religion in many Arabic-speaking contexts, red for warnings, white for weddings or mourning depending on the region). When the audience's culture matters, state the association you are relying on and offer an alternative if it could be misread.
