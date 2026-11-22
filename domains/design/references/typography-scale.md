---
name: typography-scale
description: Reference/checklist/template: Typography Scale & Semantic Role Mapping. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: design/references
---

# Typography Scale & Semantic Role Mapping

| Semantic Role | Figma Style | CSS / Token Name | Size / Line-Height | Weight | Max Measure & RTL Notes |
|---|---|---|---|---|---|
| Display / Hero | Display LG | `--font-display-lg` | `2.25rem / 1.2` | 700 | Max `20ch`; increase line-height `+0.1` in Arabic |
| Page Title (H1) | Heading XL | `--font-heading-xl` | `1.75rem / 1.25` | 600 | Single H1 per view |
| Section Title (H2) | Heading LG | `--font-heading-lg` | `1.375rem / 1.3` | 600 | Clear hierarchy above body |
| Body Default | Body MD | `--font-body-md` | `1rem / 1.5` | 400 | `60ch–75ch` max reading width |
| Numeric / Data | Mono Tabular | `--font-mono-sm` | `0.875rem / 1.4` | 500 | Enforce `font-variant-numeric: tabular-nums` |
| Caption / Helper | Caption SM | `--font-caption-sm` | `0.75rem / 1.4` | 400 | Minimum `12px`; never below WCAG AA contrast |
