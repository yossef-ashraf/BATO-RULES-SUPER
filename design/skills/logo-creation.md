---
name: logo-creation
description: Create original logos and brand marks as clean vector SVG — wordmarks, monograms, symbols and combination marks — with concept exploration, light/dark/one-color variants, and icon versions. Use this skill whenever the user asks for a logo, brand mark, emblem, app icon, favicon, "شعار" or "لوجو", or wants to redesign, simplify or recolor an existing logo. Works for Arabic, Latin and bilingual names.
---

# Logo Creation

A logo is a small, simple, memorable mark that still works when it is tiny, one-color, or on a busy background. Simplicity wins over cleverness. Reply in the user's language; keep file names in English.

## What this skill will not do

- Do not copy or closely imitate an existing brand's logo, mascot or trademarked shape. If the user asks for "something like Nike/Apple/…", take the *qualities* they like (energy, simplicity) and design something original.
- Do not present the result as legally cleared. Say once that the user should run a trademark search in their market before committing to a name or mark.

## Step 1 — Brief (ask one question at most; otherwise assume and state it)

Collect: the name exactly as it must be written (in every script it will appear), what the business does, the audience, three personality words, colors liked/disliked, where the logo will live (app icon, storefront sign, stamp, letterhead), and any must-have symbol. If the name is Arabic or bilingual, confirm the spelling and whether the Arabic or the Latin version leads.

## Step 2 — Explore 3 different directions

Give real variety, not three recolors. Choose from:

1. **Wordmark** — the name set in custom-adjusted type. Best for long or distinctive names.
2. **Monogram / lettermark** — one to three letters in a strong shape. Best for long names and small sizes.
3. **Symbol (pictorial/abstract)** — a simple shape that can stand alone. Best when the brand will be recognized without its name.
4. **Combination mark** — symbol plus wordmark in a fixed lockup, with a symbol-only version for small sizes.

For each direction write one line: the idea and why it fits the brief (for example "the negative space between two hands forms a house"). Then draw them.

## Step 3 — Design rules

- **Geometry first.** Build from circles, rectangles, arcs and a consistent stroke width. Use a construction grid and snap to it. Keep the point count low; fewer nodes means cleaner curves.
- **Small-size test.** The mark must read at 16×16 px and at 32 px. If detail disappears, simplify.
- **One-color test.** It must work in a single solid color with no gradient, shadow or transparency. Gradients can be an optional enhancement, never the thing that makes the mark work.
- **Contrast and balance.** Check optical balance (a shape can look off-center even when mathematically centered), even stroke weights, and consistent corner radius.
- **Color.** Use one primary color and at most one accent. Pick a color with meaning for the audience and confirm it holds up on white and on a dark background. Contrast for the mark on its intended backgrounds at least 3:1.
- **Typography.** A wordmark's letter spacing (kerning) matters more than the font choice; adjust pairs by eye. Avoid overused display fonts and never stretch or fake bold. Do not depend on installed fonts for the final deliverable (see below).
- **Avoid clichés specific to the sector** (a swoosh, a globe with orbit, a lightbulb) unless the brief demands them and you can give them a real twist.

### Arabic and bilingual marks

- Arabic letters connect and change shape; never split, space out, or reorder letters of one word. Keep the connections and the baseline flow.
- For calligraphic styles (Thuluth, Diwani, Kufic, Naskh, Ruqaa), do not imitate a style poorly. If the exact style is required, say that a specialist calligrapher should finalize it, and give a clean modern alternative in the meantime.
- In a bilingual lockup, match cap-height/x-height visually (Arabic often needs a larger size to look equal to Latin), align to a shared baseline or a shared center axis, and provide a horizontal and a stacked version.
- Check the mark for accidental readings in both scripts (letters that look like other letters or symbols when rotated or mirrored).

## Step 4 — Build the SVG

- Write hand-authored SVG with a `viewBox` and no fixed width/height, so it scales. Use basic shapes and paths; group logically with readable `id`s.
- Put the colors in CSS variables or a clearly named list at the top so recoloring is one edit.
- **Text in SVG:** live `<text>` depends on the viewer having the font. For a final handoff, either convert text to paths using a tool available in the environment (for example Inkscape, or a font library that can outline glyphs), or state clearly that the text is live, name the font and give the download source. Never claim outlining was done if it was not.
- Keep clear space around the mark (about the height of its main letter or shape on every side) and a safe padding inside the artboard.

### Files to deliver per chosen direction

| File | Purpose |
|---|---|
| `logo-primary.svg` | Full-color, main lockup |
| `logo-mono.svg` | One solid color (dark) for stamps, print, embroidery |
| `logo-reversed.svg` | For dark backgrounds |
| `icon.svg` | Symbol/monogram only, square, for avatars and favicons |
| `logo-preview.png` (optional) | A rendered preview so the user can see it quickly |

Also provide the color values (HEX and RGB), the fonts used, and the minimum size and clear-space rule in three lines.

## Step 5 — Check what you built

Render it and look at it, including at small size and on both a light and a dark background. Fix uneven spacing, muddy curves, cropped edges, or text that did not render as intended. Then present the options side by side, recommend one with a two-sentence reason, and ask which to refine.

## Iteration

When the user says "make it more X", change one variable at a time (shape, weight, color, spacing) and show before/after, so they can tell what caused the improvement. Keep earlier versions available under clear names (`logo-v1`, `logo-v2`).
