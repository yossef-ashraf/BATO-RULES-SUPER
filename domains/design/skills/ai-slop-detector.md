---
name: ai-slop-detector
description: Catalog of 68 "AI design tells" plus a shared design vocabulary of 24 commands (shape, critique, audit, polish, distill, harden, typeset, colorize, layout, animate, quieter, bolder…). Use to critique or audit a UI for generic AI-generated patterns, or to pick the right refinement verb for a design request.
source: impeccable.style (pbakaus/impeccable)
---

# AI Slop Detector & Design Vocabulary

Each finding is **a reason to look closer**, not an automatic error. Check three ways: **Source** (code/styles), **Browser** (rendered page), **Design review** (judgment).

## Project context files
- `PRODUCT.md` — `## Users`, `## Product Purpose`, `## Accessibility & Inclusion`. Read before polish/audit/layout.
- `DESIGN.md` — color, type, shape tokens and components (see `design-md-spec.md`). Anything outside it is flagged: font, color, radius or font size not in DESIGN.md.

## Command vocabulary (map the user's words to one verb)
| Group | Verb → outcome |
|---|---|
| Create | **shape** idea → buildable brief · **impeccable** describe what to make |
| Evaluate | **audit** implementation problems, prioritized · **critique** what holds the design back, what to fix first |
| Refine | **animate** motion that explains change · **bolder** more presence · **colorize** color that clarifies actions/states · **delight** satisfying moments · **layout** where to look · **overdrive** push past expected · **quieter** less noise, same personality · **typeset** readable, scannable text |
| Simplify | **adapt** another screen/device · **clarify** what happened and what next · **distill** remove clutter |
| Harden | **harden** survive failing data/network/actions · **onboard** first useful result · **optimize** measure and fix slowness · **polish** feel finished |
| System | **document** write DESIGN.md · **extract** repeated patterns → shared components · **generate** compare variations · **live** iterate on the running page |

Design around the job of the page: **Persuade · Operate · Read · Experience**. Reuse existing design-system colors and components; don't invent new ones.

## The tell catalog
**Visual details:** decorative grid background · hard offset shadow · border accent on a rounded element · glassmorphism everywhere · side-tab (thick colored stripe on one side) · hairline border + wide soft shadow · repeating-gradient stripes · over-rounded cards · sketchy SVG illustrations.

**Typography:** kicker label above every heading · tiny UI text · one-word last line (straggler) · stub last line on headings · flat type hierarchy · icon tile stacked above heading · italic serif display headline · badge chip above the hero headline · oversized h1 · extreme negative tracking · overused font · one font for everything · all-caps body text.

**Color & contrast:** radial halo background · soft spotlight glow behind content · stock "AI palette" · dark mode with glowing accents · gradient text · gray text on colored backgrounds · cream/beige palette by default.

**Layout & space:** tiny numbered section labels · cards flush against the scroller edge · text covered by another element · unbalanced first-viewport columns · heading too close to the previous section · hero-metric layout · identical card grids · monotonous spacing · nested cards · lines longer than ~75 characters · content overflowing its container · clipped menus/popovers.

**Motion:** pulsing status dot · decorative blinking cursor · auto-scrolling marquee · bounce/elastic easing.

**Copy:** same text repeated in one container · em-dash overuse · generic marketing claims · forced contrast cadence ("Not a feature. A platform.") · dismissive "theater" phrasing.

**Imagery:** shape-assembled placeholder illustrations · jagged organic clip masks · images buried under overlays · broken/placeholder images.

**General quality:** JS errors on load · content stuck at opacity 0 waiting to reveal · cramped padding · body text touching the viewport edge · justified text · low-contrast text (fails WCAG) · skipped heading levels · tight line height · tiny body text · wide letter-spacing on body text.

## How to run a critique
1. Read PRODUCT.md / DESIGN.md if present.
2. Scan source for the source-checkable tells; open the page at 1440 and 390 for the browser tells.
3. Report a table: tell · where (`file:line` or selector) · why it reads as generic · fix. Most damaging first.
4. Recommend **one** refinement verb to apply first (usually `distill` or `quieter` before `bolder`).
