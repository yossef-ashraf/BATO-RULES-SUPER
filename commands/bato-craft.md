---
description: Daily Design & Software Engineering Craft (Next.js, React, TypeScript, Figma-to-Code, Feature Architecture, Simplicity, Vitest/Playwright Quality Gate, and Manager-Ready PR Review)
argument-hint: [task: build feature, Figma-to-Next.js, refactor for simplicity, or pre-PR review]
---

# /bato-craft — Design & Software Engineering Craft

**Task:** $ARGUMENTS

Core doctrine: **Don't write more code. Write better, simpler, strictly typed, UX-complete code.**

All paths are relative to the BATO root (the folder that contains `AGENTS.md`; in a project installed with `scripts/sync-to-ide.mjs` it is `.bato/`).

1. Read [`commands/bato-md.md`](bato-md.md) and keep the **All tasks** + **Frontend** traps in mind. Warn the user *before* you break one.
2. Pick **every** row below that applies to the task (combine multiple rows when building full features from design to PR).
3. If the task above is empty, show this table and ask the user what they are building or reviewing today.
4. Before saying "done", run type-check, lint, formatting, and real tests (`tsc`, `eslint`, `vitest`/`playwright`) and share real terminal output.

| If the task is about... | Read |
|---|---|
| **Next.js App Router, React & TypeScript** (RSC vs Client, strict types, hooks, state, perf) | `domains/software/frontend/skills/advanced-typescript-nextjs.md` |
| **Figma → Next.js / Tailwind / shadcn/ui** (Design Tokens, Auto Layout, 5 UX states, pixel-perfect, a11y) | `domains/software/frontend/skills/figma-to-nextjs-design-engineering.md` + `domains/design/skills/design-systems.md` |
| **Feature-based Architecture, Simplicity & API Integration** (Rule of Three, defensive programming) | `domains/software/core-and-devops/skills/feature-architecture-and-simplicity.md` |
| **Vitest Unit/Integration, Edge Cases, ESLint & Prettier Gate** | `domains/software/testing/skills/vitest-and-frontend-quality-gate.md` |
| **Playwright / E2E / Visual / A11y / QA Testing** | `domains/software/testing/skill.md` |
| **Strict Manager-Ready Code Review, Bug Hunt & PR Communication** (Quality, Delivery, Reliability, Collaboration) | `domains/software/review-and-security/skills/manager-ready-pr-and-code-review.md` |
| **Design Tokens, UX Flows, Figma Handoff, RTL** | `domains/design/skill.md` |
