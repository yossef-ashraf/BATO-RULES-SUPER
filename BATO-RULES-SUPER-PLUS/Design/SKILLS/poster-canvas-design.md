---
name: poster-canvas-design
description: Design static visual pieces — posters, flyers, social media graphics, story/cover images, invitations, banners, certificates, thumbnails, infographics — as SVG or HTML and export them to PNG or PDF. Use this skill whenever the user asks for a poster, flyer, post design, cover, banner, invitation, "تصميم", or any single-canvas graphic they will look at or print, including Arabic/RTL layouts and print-ready requests (bleed, size, resolution).
---

# Poster & Canvas Design

A poster is judged in about two seconds from a distance. Design for that glance first, the details second. Reply in the user's language; keep file names and code in English.

## Step 1 — Fix the format before drawing

Decide these, asking one short question only if a wrong guess would waste the whole design:

| Question | Why it matters |
|---|---|
| Where is it used: print, screen, social? | Sets size, resolution, color handling |
| Exact size or platform? | See the size table below |
| Language and direction (Arabic RTL, English, both)? | Reading order and font choice |
| The one message and the one action | Drives the hierarchy |
| Required content: logo, date, place, contact, QR, legal line | Must fit; plan space for it now |
| Brand or colors already fixed? | If yes, follow them exactly |

Common sizes (px at 1x; export at 2x for crisp social images):

- Instagram post 1080×1350 (portrait) or 1080×1080; story/reel cover 1080×1920
- Facebook/LinkedIn link image 1200×630; YouTube thumbnail 1280×720; X header 1500×500
- Print: A4 210×297 mm, A3 297×420 mm, A5 148×210 mm; business card 90×50 mm (confirm the local standard)
- For print add 3 mm bleed on every side, keep text and logos at least 5 mm inside the trim, and design at 300 dpi at final size. Screens are RGB; a printer converts to CMYK, so vivid RGB colors (neon, saturated blues) may look duller in print. Say this when relevant.

## Step 2 — Plan the composition (write it down in 5 lines)

1. **Focal point:** one dominant element (a headline, an image, a shape, a number).
2. **Hierarchy:** three levels only — headline, supporting line, details. Size ratio between levels of at least about 1.6×.
3. **Grid:** choose a simple grid (for example 12 columns or a modular 4×6) and a margin. Align everything to it; irregularity should look intentional.
4. **Palette:** 2–3 main colors plus a neutral. A dark or saturated background with a light headline is stronger at distance than mid-tones.
5. **Type:** one or two families. A display face for the headline, a quiet family for details. Keep body details at a size readable at the intended viewing distance.

A useful check: could someone understand what this is and what to do with it in two seconds, from three meters away?

## Step 3 — Build rules

- **Space is a design element.** Leave generous empty areas; crowded posters read as noise. If everything is big, nothing is.
- **One idea.** A strong shape, image or typographic treatment beats many small ornaments. Cut decoration that carries no meaning.
- **Contrast.** Text against background at least 4.5:1, and much higher for headlines that must read at distance. When text sits on an image, add a scrim (a semi-opaque gradient) or place text in a calm area of the image.
- **Alignment and rhythm.** Repeat spacing values. Group by proximity: date, place and time belong together.
- **Type as image.** Let the headline do visual work through scale, weight, cropping or rotation, but keep it legible. Avoid stretching or faking bold. Limit lines to a comfortable length; break headlines at natural phrases.
- **Imagery.** Do not use copyrighted characters, logos of other brands, or real people's likenesses without the user providing them. Prefer geometric shapes, patterns, illustration made with SVG, or images the user supplies. Never use unlicensed images from the web.
- **Icons and QR codes.** Keep icon style consistent (stroke width, corner style). Leave a quiet zone around QR codes and make them at least about 2 cm in print.

## Arabic and bilingual layouts

- Arabic reads right to left: place the primary block and the logo on the right by default, and set `direction: rtl` and `text-align: right`/`start` so punctuation lands correctly.
- Use a display face designed for Arabic (Cairo, Tajawal, Changa, Reem Kufi for headlines; Noto Naskh Arabic or IBM Plex Sans Arabic for details). Do not add letter-spacing to Arabic and do not stretch it; both break the joins.
- Give Arabic text about 1.7–1.9 line height and avoid tiny sizes; diacritics and joins need room.
- For bilingual designs, give both languages the same hierarchy level, align them to a shared axis, and match visual weight (Arabic usually needs a slightly larger size than Latin to look equal). Decide numerals (٠١٢ or 012) once and stay consistent.

## Step 4 — Build and export

Prefer **SVG** for pure graphics (crisp at any size) and **HTML/CSS** for layouts with lots of live text; both export well.

1. Write a single file with a fixed canvas (for example `<svg viewBox="0 0 1080 1350">` or a div with exact pixel size). Put colors and fonts in variables at the top so they are easy to change.
2. Fonts: use web-safe or locally available fonts, or embed fonts as base64 if the export must be portable. If a specific font may be missing where the file is opened, say so, and convert headline text to outlines in a vector editor for print handoff.
3. Export with whatever the environment provides, after checking it is installed (for example headless Chromium or Playwright for HTML → PNG/PDF, or cairosvg / Inkscape for SVG → PNG/PDF). Export social images at 2x. For print PDF, use the exact trim + bleed size.
4. Look at the rendered result (open the PNG) and fix problems before delivering: cropped text, overlaps, low contrast, wrong reading order, awkward line breaks.

## Delivery

- Deliver the final PNG or PDF plus the editable source (SVG/HTML) so the user can change text or colors.
- State the size, whether it includes bleed, the fonts used, and the palette (hex codes) in two or three lines.
- Offer one or two variations (for example a different crop, a dark version, a story-size adaptation) rather than long explanations.
