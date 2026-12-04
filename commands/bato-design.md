---
description: Load UI/UX design skills for the task
argument-hint: [what you want to do]
---

# /bato-design — Design: UI/UX, tokens, Figma, brand

**Task:** $ARGUMENTS

All paths are relative to the BATO root (the folder that contains `AGENTS.md`; in a project installed with `scripts/sync-to-ide.mjs` it is `.bato/`).

1. Read [`commands/bato-md.md`](bato-md.md) and keep the **All tasks** traps in mind. Warn the user *before* you break one.
2. Pick only the rows below that match the task and read those files. Do not load the whole folder.
3. If the task above is empty, show this table to the user and ask what they want to do.
4. Before saying "done", run the checks named in the files you used.

| If the task is about... | Read |
|---|---|
| House rules for any design work | `domains/design/skills/design-doctrine.md` |
| Turn a product requirement into user flows, interactions, and states | `domains/design/skills/ui-ux-design.md` |
| Review usability, onboarding, forms, or conversion issues | `domains/design/skills/ux-heuristics-review.md` + `domains/design/skills/ui-ux-design.md` |
| Create a product screen or flow (design, not code) | `domains/design/skills/ui-ux-design.md` + `domains/design/skills/design-screen.md` |
| Build, redesign, or polish a coded frontend interface | `/bato-frontend` → `domains/software/frontend/skills/senior-frontend-design.md` |
| Company / product / landing site that must not look AI-made | `domains/design/skills/design-taste-anti-slop.md` + `domains/design/skills/landing-page-conversion.md` |
| Critique a UI for generic AI patterns, pick a refinement verb | `domains/design/skills/ai-slop-detector.md` |
| Write or use a DESIGN.md | `domains/design/skills/design-md-spec.md` |
| Critique a rendered interface | `domains/software/ui-21st-dev/skills/21st-ui-review/SKILL.md` |
| Design system & tokens | `domains/design/skills/design-systems.md` + `domains/design/skills/design-tokens.md` |
| Atomic components (atoms → templates) | `domains/design/skills/ux-ui-atoms.md` … `domains/design/skills/ux-ui-templates.md` |
| Color, contrast, typography | `domains/design/skills/color-palette-tuning.md` + `domains/design/skills/color-theory.md` + `domains/design/skills/typography.md` |
| Wireframes, user flows | `domains/design/skills/wireframing.md` |
| Figma | `domains/design/skills/figma.md` + `domains/design/skills/figma-mcp-mapping.md` |
| Build in Figma with variables, styles and full states | `domains/design/skills/figma-variables-designer.md` |
| Brand, logo, banners, posters | `domains/design/skills/brand-theme-guidelines.md` + `domains/design/skills/logo-creation.md` + `domains/design/skills/poster-canvas-design.md` |
| Arabic / RTL | `domains/design/skills/rtl-arabic.md` |
| Implement the designed web interface | `/bato-frontend` (or `/bato-web` when its framework/platform guidance applies) |
| Anything else design | `domains/design/skill.md` |
