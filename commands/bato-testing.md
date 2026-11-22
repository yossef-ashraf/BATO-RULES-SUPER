---
description: QA & Test Automation (Playwright TS/Python, Cypress 15.x, 50 QA skills, E2E reviewer/debugger, QA Patrol, Playwright Audit, Robot Framework, Unit Tests, ISTQB/Selenium)
argument-hint: [what you want to test or audit]
---

# /bato-testing — QA & Test Automation

**Task:** $ARGUMENTS

All paths are relative to the BATO root (the folder that contains `AGENTS.md`; in a project installed with `scripts/sync-to-ide.mjs` it is `.bato/`).

1. Read [`commands/bato-md.md`](bato-md.md) and keep the **All tasks** traps in mind. Warn the user *before* you break one.
2. Pick only the rows below that match the task and read those files. Do not load every pack.
3. If the task above is empty, show this table to the user and ask what they want to test.
4. Before saying "done", run the actual test command and provide real terminal output.

| If the task is about... | Read |
|---|---|
| Vitest unit/integration tests, React Testing Library, edge-case matrix & ESLint/Prettier gate | `domains/software/testing/skills/vitest-and-frontend-quality-gate.md` |
| Playwright (TS/JS): E2E, API, component, visual, a11y, CI, POM, migration | `domains/software/testing/skills/playwright-skill/SKILL.md` |
| Cypress 15.x E2E, `cy.session`, stubbing, flake elimination | `domains/software/testing/skills/cypress-agent-skill/SKILL.md` |
| Broad QA strategy, risk-based planning, API/mobile/security/payment/chaos testing (50 skills) | `domains/software/testing/skills/qa-skills/README.md` |
| Tool-agnostic QA orchestrator, ISTQB manual QA, Selenium/Playwright agents, WCAG 2.1 AA | `domains/software/testing/skills/test-automation-skills-agents/README.md` |
| SaaS browser patrol, 39 bug patterns, Supabase auth / Stripe payment smoke plans | `domains/software/testing/skills/qa-patrol/SKILL.md` |
| Automated web audit (SEO, performance, a11y) with Markdown evidence reports | `domains/software/testing/skills/playwright-audit-skill/skills/playwright-auditor/SKILL.md` |
| Generate E2E specs, review specs for 24 anti-patterns, or debug flaky Playwright/Cypress reports | `domains/software/testing/skills/e2e-skills/README.md` |
| Python Playwright browser automation & validation (PEP 723) | `domains/software/testing/skills/playwright-py-skill/skills/playwright-py-skill/SKILL.md` |
| Robot Framework (Browser, Selenium, Appium, Requests, RESTinstance, PlatynUI) | `domains/software/testing/skills/robotframework-agentskills/README.md` |
| Unit test case design & JUnit 5 / Mockito / AssertJ test generation | `domains/software/testing/skills/unit-tests-skills/README.md` |
| TDD, integration/API contracts, load testing, mocking, or test-guard review | `domains/software/testing/skill.md` |
