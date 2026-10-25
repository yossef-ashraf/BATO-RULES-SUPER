---
name: design-to-dev-handoff
description: Prepare and review design handoff between designers and developers (specs, assets, states, responsive rules, QA of implemented UI, Figma dev mode). Use when the user needs design specs, implementation checklist, pixel/visual QA, or to resolve design-dev mismatches.
---

# Design-to-Dev Handoff

## What a ready design includes
- Final screens for **all breakpoints** (mobile, tablet, desktop) with responsive behavior notes (what stacks, hides, scales).
- **All states**: hover, focus, active, disabled, loading, empty, error, success, long text, 0/1/many items.
- Components and tokens named identically in design and code (use Figma variables).
- Auto-layout/spacing visible; constraints defined.
- Assets: SVG icons (single color, `currentColor`), optimized images with 1x/2x or vector, fonts and licenses.
- Interaction specs: transitions (duration/easing), animations, keyboard behavior, focus order.
- Content: real copy, error messages, microcopy, RTL/localization notes.
- Accessibility: contrast verified, alt text, heading structure, ARIA notes.

## Developer checklist
1. Reuse existing components/tokens before creating new ones.
2. Implement mobile-first; verify at real breakpoints.
3. Handle content extremes (very long names, missing images, Arabic text).
4. Compare against design (overlay/Figma Dev Mode/visual regression), tolerate small sub-pixel diffs, flag real mismatches.

## QA template
| Screen | Issue | Expected | Actual | Severity | Owner |
|---|---|---|---|---|---|

## Process
Kickoff walkthrough, shared Slack/Jira thread, "ready for dev" status only when checklist passes, design review of staging build before release, update the design system if a new pattern was introduced.
