---
name: landing-page-conversion
description: Strategy, copy and a strict visual system for high-converting landing pages and marketing sites — one offer, one audience, one primary action. Use when building, editing, styling, reviewing or writing copy for a landing page, marketing site, hero, pricing or FAQ section.
source: elayadesign/ai-design-skills — landing-page-design (MIT)
---

# Landing Page Conversion

**Core principle:** one offer, one audience, one primary action. An explicit user prompt wins over this file; this file wins over framework defaults.

## Part A — Strategy

### A1 Intake (ask once, in one batch)
Primary action · exact offer · what counts as a conversion · ICP · problem · top 3 objections · traffic source · what visitors already know · proof available (logos, testimonials, numbers, case studies, guarantees, refund/cancel terms) · brand voice · design direction · mobile priority.
If unanswered: assume, state the assumption in one line, continue.

### A2 Page structure
- **Above the fold, in order:** headline (outcome + audience) → subheadline → primary CTA (verb + what they get) → one proof signal → hero visual.
- **Mid page:** problem → solution; 3–5 outcome benefits; how it works in 3 steps; social proof; tagline reveal (B11).
- **Bottom:** FAQ (6–12 questions) → risk reversal (trial, cancel anytime, guarantee) → final CTA identical to the top CTA.

### A3 Layout type (pick one, say why)
| Type | Use when |
|---|---|
| A — Classic hero + sections | Default |
| B — Long-form story | Skeptical buyers |
| C — Minimal conversion | High-intent traffic, short offer (download, waitlist) |
| D — Comparison | "X vs Y" search intent |

### A4 Conversion rules
- Mirror the ad headline in the hero when traffic comes from ads.
- One primary CTA; no competing CTAs above the fold.
- Benefit before feature; be specific ("Cut weekly reporting from 4 hours to 15 minutes", not "Save time").
- At least one risk reducer. Objections get their own section. Proof sits next to the claim it supports.

### A5 Copy
- Headline formulas: `{Outcome} without {pain}` · `The {category} for {audience}` · `Ship {result} in {time}`.
- Subhead 1–2 sentences. CTA = verb + object ("Start free trial", "Get the checklist") — never "Learn more" / "Submit".
- Benefit bullets: bold benefit, then proof or detail.

### A6–A8 Build, SEO, pitfalls
- Build order: hero → benefits → how it works → proof → FAQ → final CTA. Section by section; never rebuild the whole page per iteration.
- `noindex` ad-only/time-bound pages; index evergreen pages; plain Q&A FAQ (+ FAQ schema when appropriate).
- Pitfalls: many CTAs above the fold, vague value props ("streamline", "optimize"), features without outcomes, proof buried at the bottom, broken mobile readability, no clear next step.

## Part B — Visual system

| Area | Rule |
|---|---|
| Fonts | One typeface per site (e.g. Geist, Manrope, Poppins); mono only for code/data. No italics. Cap weight at bold (no 900). |
| Copy hygiene | No orphans: `text-wrap: balance` on headings, `text-wrap: pretty` on body. |
| Type scale | Scale steps only (12/14/16/18/20/24/30/36/48/60/72/96/128). No arbitrary sizes; snap down. Named styles: Heading 1–6, Title 1–5, Body 1–6, Button-lg/md/sm, Caption 1–5. |
| Spacing | Only 0, 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96 px. Main button padding 8×12. |
| Radius | Scale values only. Nested: inner = outer − gap (when gap < 32 and result > 2). |
| Borders/bg | No single-side card borders. No background gradients. |
| Hero | Only gradient allowed is on heading text (left→right). Heading/subhead max-width 680px; break lines where the thought breaks. |
| Icons | One icon set, one stroke weight (Phosphor, Solar, Iconamoon). |
| Motion | Base curve `cubic-bezier(0.22,1,0.36,1)`; 500ms layout, 300ms hover color/opacity (never < 200ms). Animate transform + opacity only. Reduced motion → plain opacity. Scroll reveals: rise 32px + fade, 600–800ms, once, via IntersectionObserver. |
| Nav | Compact floating bar, centred, translucent + blur; mobile = full-height panel; links stagger 60ms, total ≤ 400ms. |

### B8 Content realism
Real draft copy (no lorem). Never invent facts about a real product — prices, stats, testimonials, logos come from the user or a marked placeholder `{{price}}`. Banned: "revolutionize", "supercharge", "cutting edge", "effortless", "world class", "harness the power". Sentence case. System messages calm and specific, no exclamation marks.

### B9 States (every interactive element)
Hover · active (`scale(.98)` or `translateY(1px)`) · visible focus ring · loading (layout-shaped skeleton) · empty (composed getting-started view) · error (inline, specific, never `alert()`). No dead links or `href="#"`.

### B10 Ship checklist
Privacy/terms links · branded 404 · client validation · skip link · cookie consent where required · favicon · title/meta/og tags · alt text · semantic landmarks · at 390px: no horizontal overflow and primary action on the first screen.

### B11 Tagline reveal
Large-type section separate from the hero, ≥ 2 lines, a benefit statement. Words start at ~30% opacity and activate one by one as they cross a trigger line. Reduced motion → show full text.

## Output before code
Page outline · hero copy (headline, subhead, CTA, proof) · 3–5 benefits · 3 steps · 6–12 FAQ · SEO decision · layout type + reason. Then build section by section.
