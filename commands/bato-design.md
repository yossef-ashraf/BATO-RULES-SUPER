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
| House rules for any design work | `design/skills/design-doctrine.md` |
| UI/UX design, heuristics, critique | `design/skills/ui-ux-design.md` + `design/skills/design-critique.md` |
| Design system & tokens | `design/skills/design-systems.md` + `design/skills/design-tokens.md` |
| Atomic components (atoms → templates) | `design/skills/ux-ui-atoms.md` … `design/skills/ux-ui-templates.md` |
| Color, contrast, typography | `design/skills/color-palette-tuning.md` + `design/skills/color-theory.md` + `design/skills/typography.md` |
| Wireframes, user flows | `design/skills/wireframing.md` |
| Figma | `design/skills/figma.md` + `design/skills/figma-mcp-mapping.md` |
| Brand, logo, banners, posters | `design/skills/brand-theme-guidelines.md` + `design/skills/logo-creation.md` + `design/skills/poster-canvas-design.md` |
| Arabic / RTL | `design/skills/rtl-arabic.md` |
| Anything else design | `design/skill.md` |
