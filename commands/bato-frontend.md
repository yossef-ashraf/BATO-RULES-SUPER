---
description: Load frontend (React, state, CSS, performance, a11y, testing) skills for the task
argument-hint: [what you want to do]
---

# /bato-frontend — Frontend: React, CSS, state, performance

**Task:** $ARGUMENTS

All paths are relative to the BATO root (the folder that contains `AGENTS.md`; in a project installed with `scripts/sync-to-ide.mjs` it is `.bato/`).

1. Read [`commands/bato-md.md`](bato-md.md) and keep the **All tasks** + **Frontend** traps in mind. Warn the user *before* you break one.
2. Pick only the rows below that match the task and read those files. Do not load the whole folder.
3. If the task above is empty, show this table to the user and ask what they want to do.
4. Before saying "done", run the checks named in the files you used.

| If the task is about... | Read |
|---|---|
| Ready-made UI component or 21st.dev | `21st-dev/SKILL.md` (or use `/bato-ui`)` |
| Component architecture, data flow | `programming/frontend/skills/frontend-development.md` + `programming/frontend/skills/react-component-patterns.md` |
| Clean frontend code, custom hooks | `programming/frontend/skills/clean-code-frontend.md` |
| State: Zustand, Redux, React Query | `programming/frontend/skills/frontend-state-management.md` |
| Responsive layout, Grid, Flexbox | `programming/frontend/skills/responsive-css-layout.md` |
| Slow page, Core Web Vitals, bundle size | `programming/frontend/skills/web-performance.md` |
| Accessibility (WCAG, ARIA, keyboard) | `programming/frontend/skills/web-accessibility-a11y.md` |
| Visual polish, typography, RTL, motion | `programming/frontend/skills/senior-frontend-design.md` |
| Browser / E2E testing with Playwright | `programming/frontend/skills/webapp-testing.md` + `programming/core-and-devops/skills/e2e-testing-playwright.md` |
| Record the UI and fix from user feedback | `programming/frontend/skills/ui-review-loop/SKILL.md` |
| Multi-file React/Tailwind artifact | `programming/frontend/skills/web-artifacts-builder.md` |
| Anything else frontend | `programming/frontend/skill.md` |
