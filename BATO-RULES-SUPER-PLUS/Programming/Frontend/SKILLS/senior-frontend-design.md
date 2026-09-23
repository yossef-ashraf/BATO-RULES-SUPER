---
name: senior-frontend-design
description: Design and build distinctive, production-quality frontend interfaces (web pages, landing pages, dashboards, components, small apps) with senior-level craft in layout, typography, color, spacing, states, motion, accessibility and copy. Use this skill whenever the user asks to build, redesign, restyle or polish any UI, HTML/CSS/React page or component, or asks for something "modern", "professional", "cleaner" or "better looking" — even if they never say the word "design". Also use it for Arabic / RTL interfaces and for reviewing an existing UI.
---

# Senior Frontend Design

Work like a senior product designer who also writes clean code. The goal is an interface that looks like it was made for this specific subject and audience, not a template with the content swapped in. Reply in the user's language (Arabic replies are fine); keep code, class names and tokens in English.

## Step 1 — Ground the brief

Before designing, pin down four things. If the user did not give them, propose them in one short sentence and continue (ask at most one question, and only if a wrong guess would waste real work):

1. **Subject** — what is this about, concretely?
2. **Audience** — who uses it and in what situation (phone on a bus, analyst at a desk)?
3. **Primary job** — the one thing the page must help someone do.
4. **Constraints** — stack, existing brand, language/direction (LTR or RTL), device priority.

The subject's own world (materials, vocabulary, tools, culture) is the best source of distinctive visual choices. A clinic booking page and a crypto dashboard should not share a palette, type or density.

If the user has an existing brand or design system, follow it exactly and skip the exploration below.

## Step 2 — Write a short design plan before any code

Keep it compact. It is a decision record, not an essay.

- **Color:** 4–6 named hex values (background, surface, text, muted text, accent, and a danger/success color only if needed).
- **Type:** one or two families and the role of each; a scale (for example 14 / 16 / 20 / 28 / 40 / 56) with weights and line heights.
- **Spacing and shape:** a spacing scale on a 4 or 8 px base; a radius rule (for example small on inputs, larger on containers) — not one radius on everything.
- **Layout:** one sentence of prose plus a rough ASCII wireframe. State alignment (start-aligned by default; centered only for short, self-contained blocks).
- **The one memorable thing:** the single element that carries the personality. Everything else stays quiet.

Then review the plan against the brief. If a choice is what you would produce for any similar page, replace it with a choice made for this subject and say what you changed. Common defaults to question: cream background with a serif and a clay accent; near-black with one neon accent; identical rounded cards with the same soft shadow; a small all-caps label above every heading; gradient washes as decoration.

## Step 3 — Build rules

**Typography**
- Body text 16–18 px, line height 1.5–1.7, measure under about 75 characters. Serif body text gets slightly more line height.
- Use at most two families. Make hierarchy with size, weight and spacing before reaching for color.
- Avoid: one accented word inside every headline, all-caps micro labels everywhere, decorative labels that carry no information.

**Layout and spacing**
- Build on a grid and a spacing scale; repeat the same few gaps. Group related items with less space than unrelated ones.
- Structural devices (borders, numbering, dividers) must carry meaning. Number things only when they are truly a sequence.
- Give the first screen one clear focal point and one primary action.

**Color**
- Text contrast at least 4.5:1 (3:1 for large text and UI outlines). Do not signal state by color alone.
- Use the accent sparingly so it still means something. Tint neutrals slightly toward the brand hue instead of pure grey.
- If dark mode is requested, design it separately (lower surface contrast, desaturated accents), do not just invert.

**Components and states** — every interactive element needs default, hover, focus-visible, active, disabled, and loading where relevant. Forms need labels, helpful errors and sensible input types. Design the empty state and the error state, not only the happy path.

**Motion** — use it to show what changed (open, expand, confirm) and for at most one deliberate entrance moment. Respect `prefers-reduced-motion`. No scattered hover animations on everything.

**Responsive and accessible by default**
- Mobile first; test mentally at 360, 768 and 1280 px. Touch targets at least 44 px.
- Semantic HTML (`header`, `nav`, `main`, `button`, `label`), visible keyboard focus, meaningful `alt` text, correct heading order.

**Performance** — no heavy libraries for simple pages, compress or inline small assets, avoid layout shift by reserving image space.

## Arabic and RTL

When the interface is Arabic or bilingual:
- Set `<html lang="ar" dir="rtl">` and use CSS logical properties (`margin-inline-start`, `padding-inline`, `inset-inline-end`, `text-align: start`) so one stylesheet works in both directions.
- Choose an Arabic-first typeface with real weights (for example Cairo, Tajawal, IBM Plex Sans Arabic, Noto Naskh Arabic for long reading). Do not pair a Latin display font with an unrelated Arabic fallback without checking they sit well together.
- Arabic needs more line height (about 1.7–1.9) and slightly larger size than Latin text at the same visual weight. Never letter-space Arabic; it breaks the joins.
- Mirror direction-bearing icons (arrows, back/forward, progress) but not logos, clocks, media controls or numerals' meaning. Decide deliberately between Western (0–9) and Eastern Arabic numerals and stay consistent.

## Copy inside the interface

Words are part of the design. Write from the user's point of view in plain language: buttons say what will happen ("Save changes", not "Submit"); the same action keeps the same name through the whole flow; errors say what went wrong and how to fix it without apologizing; empty screens tell people what to do next. Prefer real, specific content over lorem ipsum, and never invent statistics or testimonials presented as real.

## Step 4 — Self-critique before delivering

Take one pass and fix what you find:
1. Squint test: is the hierarchy obvious with the details blurred?
2. Remove one decoration that does not serve the brief.
3. Check contrast, focus states, and the narrowest screen.
4. Check that spacing and radius follow the scale, and no two selectors fight each other in CSS (watch specificity on section padding).
5. Read all copy once out loud; cut filler.

## Output conventions

- Default to a single self-contained HTML file (CSS in `<style>`, JS in `<script>`) unless the user wants a framework. Define colors, type and spacing as CSS variables at `:root` so the design is easy to retheme.
- Briefly list the tokens you chose (colors, fonts) after delivering, so the user can adjust them.
- When reviewing an existing UI instead of building one, return findings grouped as Blocker / Should fix / Polish, each with the specific change to make.
