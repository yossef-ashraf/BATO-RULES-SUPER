---
name: design-taste-anti-slop
description: Build or redesign company/product websites that look made for this client instead of a generic AI landing page — classify the business, plan by screens, deal layout/palette/fonts instead of choosing by habit, and gate the result. Use when a page "looks AI-made" or for any company, product, shop, cafe, SaaS, dev-tool or game site.
source: Leonxlnx/taste-skill — design-taste-frontend v2.5 (MIT)
---

# Design Taste (Anti-Slop)

Goal: a site that says plainly what is sold, shows the real thing on every screen, and looks made for this client.

## House rules (win over everything)
1. No caption under any image or visual; credits go in one footer line.
2. Every visual renders at 1440, 1024, 768 and 390 — no empty ground.
3. One section per screen: hero alone on the first screen; each section 1–2 screens tall at 1440×900; no next heading peeking in.
4. Equal left and right content edges; no sideways scroll.
5. Hover micro-motion only: linked card lifts 2px, photo zooms 1.02–1.03 inside its frame, buttons step on hover/press on click, underlines draw. No tilt, carousels or timed tabs. Hero enters once on load.
6. Real photographs where they fit; real full-colour product/brand icons, never drawn look-alikes.
7. Effects (shaders, 3D scenes, loops) only for technical trades (software, AI, dev tools, gaming, fintech, hardware) — never a cafe, bakery or local shop.
8. Addresses: street + district only; no house number, postcode, phone in a real format; demo contacts on `.example`.

## 1. Classify the business
| Business | Page type / kind |
|---|---|
| App, SaaS, AI, dev tool, fintech app | software |
| Game or studio launching a game | software / gaming |
| Hardware or tech device | product / tech |
| Other physical product or brand | product |
| People are hired (clinic, agency, law firm, trade) | service |
| People come to it (cafe, restaurant, hotel, shop, gym) | place |

Declare it on `<html data-type>` / `<meta name="page-type">`. Effects, dark heroes and loops are tech-only.

## 2. Plan by kind
- **Place:** photographs lead (12–20 on a full page); flat grounds, square photos, one button style, one type moment; no effects or diagrams.
- **Product / service:** product shown big (most of its frame), a different picture per section, every headline promise pictured; at most one still diagram.
- **Tech:** the client's own subject at true size — software shows its own UI as live HTML in one app frame, never a generic dashboard. 60–80 words per screen. One effect + 1–2 moments; ≤ 4 live WebGL contexts.
- One object never carries the page: the hero object appears in at most two more sections.
- Missing client assets get a finished-looking stand-in slot, named in a comment — never empty.

## 3. The run
1. **Stack:** empty folder → static page; existing project → its own stack.
2. **Brief:** kind, what is sold, buyer, the one main action ("Book a room", "Start free trial", or "Get directions"), real material available.
3. **Copy first:** h1 names the category and buyer (or the place). One hard fact on the first screen. A noun in every heading. Buttons = verb + object. Nothing invented except a coined brand name; assumed hours/prices marked `data-assumed`.
4. **Plan as screens:** kind; the deal and why the palette fits the trade; one line per section (idea, picture, 1 or 2 screens, which holds a moment).
5. **Deal, don't choose by taste:** rotate hero layouts (split, centred, product, photo, collage, editorial, word, film, statement, triptych) and palette/font pairings; avoid repeating the last project. Radius: sharp for fintech/dev tools, soft default, round for consumer apps, square for places. Avoid violet/lavender defaults.
6. **Build:** every section is `main > section` with one `.wrap`, h2 first; rewrite every name and number in pasted fragments.
7. **Check:** copy lint, consistency at 1440/1024/820/768/390, layout, screenshots, performance. At most three fix rounds; never game a check — waive a false failure with a written reason.
8. **Report:** gate result first, then waivers, kind, deal, what could not be checked, assumed facts, assets the client must supply.

## Checklist
- First screen: what is sold, for whom/where, one hard fact; hero fills the screen with its main button inside.
- One section per screen; nothing half empty; equal edges.
- Motion: everything answers the pointer; nothing tilts; loops 2.5–4s, > 5s get a pause button; nothing moves on scroll except a dealt moment; reduced motion rests everything.
- Accessibility & head: named controls, alt text, heading order, skip link, `lang`, title, description, share tags.
- One system: one button pair, one card style, one radius scale, nesting ≤ 2 boxes deep.
- Copy & links: ≤ 2 hero actions, every link works, forms really send, errors under their field, no slop words.
- 320–820px: no overflow, tap targets 44px, one column at 390 with full-width buttons.

## Never
Cards that fade in on scroll; fade-in on every section; parallax text; scroll-jacking. Stock photos passed off as the client's. A product page that never shows the product. Invented reviews, customers or figures. Copying a reference site's code, copy or signature effect.
