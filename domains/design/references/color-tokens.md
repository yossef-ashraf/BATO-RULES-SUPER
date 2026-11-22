---
name: color-tokens
description: Reference/checklist/template: Semantic Color Token & Contrast Mapping. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: design/references
---

# Semantic Color Token & Contrast Mapping

| Semantic Intent | Token Name | Light Mode Value | Dark Mode Value | Applied To | WCAG Contrast Ratio |
|---|---|---|---|---|---|
| Primary Action | `--color-action-primary` | `#0F172A` | `#F8FAFC` | Primary CTA background | >= 4.5:1 (AA) |
| Primary Text | `--color-text-primary` | `#090D16` | `#F1F5F9` | Body copy & headings | >= 7.0:1 (AAA) |
| Muted Text | `--color-text-muted` | `#475569` | `#94A3B8` | Captions & metadata | >= 4.5:1 (AA) |
| Surface Default | `--color-surface-base` | `#FFFFFF` | `#0B0F19` | Page & card backgrounds | — |
| Danger / Destructive | `--color-status-danger` | `#DC2626` | `#F87171` | Destructive buttons & errors | >= 4.5:1 (AA) |

## Verification Rules
- Never hardcode hex/RGB values in components; reference semantic tokens only.
- Verify both Light and Dark mode pairings against WCAG 2.2 AA (4.5:1 normal text, 3:1 large text and interactive boundaries).
