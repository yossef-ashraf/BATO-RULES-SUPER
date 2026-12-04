---
name: bato-programming-frontend
description: Frontend programming category of BATO Rules Super Plus covering component-driven architecture, state management, render performance, accessibility, clean UI code, and widget efficiency across modern client stacks.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "3.2.0"
  category: domains/software/frontend
---

# Programming — Frontend

World-class frontend engineering standards for web client applications and user interfaces.

## Specialties & Skills

Load every skill that directly covers the task; combine specialties when a change crosses their boundaries.

### Application & Component Architecture

| Skill | Path | Focus |
|-------|------|-------|
| **Advanced TypeScript & Next.js** | `skills/advanced-typescript-nextjs.md` | Strict typing, Discriminated Unions, RSC vs Client boundaries, Hooks, State hierarchy |
| **Figma → Next.js Design Engineering** | `skills/figma-to-nextjs-design-engineering.md` | Design tokens, Auto Layout, shadcn/Radix + `cva`, all 5 UX states, pixel-perfect & WCAG AA |
| Frontend Development | `skills/frontend-development.md` | Component architecture, data flow, state colocation, accessibility |
| Clean Code for Frontend | `skills/clean-code-frontend.md` | Single responsibility, custom hooks, anti-pattern elimination |
| React Component Patterns | `skills/react-component-patterns.md` | Compound components, render props, slot patterns, headless hooks |

### State & Data Flow

| Skill | Path | Focus |
|-------|------|-------|
| Frontend State Management | `skills/frontend-state-management.md` | Zustand, Redux Toolkit, React Query, optimistic mutations, offline cache |

### Interface Design & Responsive Styling

| Skill | Path | Focus |
|-------|------|-------|
| Senior Frontend Design | `skills/senior-frontend-design.md` | Production craft in layout, typography, color tokens, Arabic/RTL & motion |
| Responsive CSS & Layout | `skills/responsive-css-layout.md` | CSS Grid, Flexbox, container queries, subgrid, fluid typography |
| Web Artifacts Builder | `skills/web-artifacts-builder.md` | Multi-component React/Tailwind/shadcn interactive web applications |

### Accessibility

| Skill | Path | Focus |
|-------|------|-------|
| Web Accessibility (a11y) | `skills/web-accessibility-a11y.md` | WCAG 2.1 AA/AAA compliance, ARIA attributes, keyboard navigation |
| Web Interface Guidelines Audit | `skills/web-interface-guidelines.md` | file:line audit: a11y, focus, forms, motion, typography, performance, i18n, copy |

### Performance & Verification

| Skill | Path | Focus |
|-------|------|-------|
| Web Performance | `skills/web-performance.md` | Core Web Vitals (LCP, INP, CLS), bundle budgeting, code-splitting |
| Web App Testing | `skills/webapp-testing.md` | End-to-end browser testing with Playwright, screenshots, assertions |

## UI Components & 21st.dev (moved to its own skill)

All ready-made React/shadcn components and the 21st.dev CLI/AI skills now live in one top-level skill:
[`../ui-21st-dev/SKILL.md`](../ui-21st-dev/SKILL.md) — slash command `/bato-ui`.

## UI Review Loop

### Visual Review & Iteration

- [`skills/ui-review-loop/SKILL.md`](skills/ui-review-loop/SKILL.md) — record a browser session of the UI, let the user annotate it, then fix from the feedback (Node 22+, `agent-browser` CLI).

## References & Checklists

- `references/frontend-architecture-checklist.md` — Structural verification before PR.
- `references/frontend-performance-checklist.md` — Core Web Vitals and bundle audit.
- `references/component-design-guidelines.md` — Component sizing, composition, and styling standards.
