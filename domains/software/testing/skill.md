---
name: bato-software-testing
description: Comprehensive QA and test automation domain of BATO Rules Super covering Playwright (TS/JS & Python), Cypress 15.x, 50 QA skills, ISTQB & Selenium automation, E2E anti-pattern review & flake debugging, QA Patrol SaaS flows, Playwright SEO/a11y/perf audits, Robot Framework, and unit test generation.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: domains/software/testing
---

# Software — Testing & QA (اختبار البرمجيات وضمان الجودة)

End-to-end, API, component, visual, accessibility, security, performance, and unit testing skill packs. Load **only** the pack(s) that match the user's testing stack and goal.

---

## Testing Packs Router

| You want | Pack / Entry Point | Highlights |
|---|---|---|
| **Vitest, React Testing Library, Edge Cases & ESLint/Prettier Gate** | [`skills/vitest-and-frontend-quality-gate.md`](skills/vitest-and-frontend-quality-gate.md) | Practical testing pyramid, high-signal Vitest + RTL tests, mandatory edge-case matrix, `tsc`/`eslint`/`prettier`/`vitest` gate |
| **Playwright (TS/JS) — comprehensive guides** | [`skills/playwright-skill/SKILL.md`](skills/playwright-skill/SKILL.md) | 70+ production guides: E2E, API, component, visual, a11y, security, CI/CD, CLI automation, trace debugging, Page Objects (`pom/`), migration |
| **Cypress 15.x E2E & component testing** | [`skills/cypress-agent-skill/SKILL.md`](skills/cypress-agent-skill/SKILL.md) | Selector strategy, network stubbing, `cy.session` auth, CI parallelization, flake elimination, TypeScript |
| **50 QA & test automation skills (all disciplines)** | [`skills/qa-skills/README.md`](skills/qa-skills/README.md) (`skills/qa-skills/skills/<name>/SKILL.md`) | Test strategy, risk-based planning, API, unit, mobile, visual, performance, security, payment, contract, chaos, shift-left, release readiness |
| **Tool-agnostic QA engineers & ISTQB / Selenium / Playwright agents** | [`skills/test-automation-skills-agents/README.md`](skills/test-automation-skills-agents/README.md) | QA orchestrator & specialist agents (`agents/`), WCAG 2.1 AA a11y, flaky test investigation, ISTQB manual QA, Selenium & Playwright E2E/regression |
| **AI SaaS QA Patrol (auth, payments, 39 bug patterns)** | [`skills/qa-patrol/SKILL.md`](skills/qa-patrol/SKILL.md) | Automated browser patrol, 39 bug patterns, YAML templates for smoke tests, Supabase auth, Stripe payments, full SaaS test plans |
| **Playwright Web Audits (SEO, perf, a11y, Markdown reports)** | [`skills/playwright-audit-skill/skills/playwright-auditor/SKILL.md`](skills/playwright-audit-skill/skills/playwright-auditor/SKILL.md) | Technical SEO, Core Web Vitals/performance, accessibility audits, evidence collection, Markdown audit report generation |
| **E2E Test Generator, Anti-Pattern Reviewer & Flake Debugger** | [`skills/e2e-skills/README.md`](skills/e2e-skills/README.md) | `playwright-test-generator`, `e2e-reviewer` (24 anti-patterns / silent-always-pass smells), `e2e-debugger` (from Playwright/Cypress reports) |
| **Playwright in Python (PEP 723 autonomous scripts)** | [`skills/playwright-py-skill/skills/playwright-py-skill/SKILL.md`](skills/playwright-py-skill/skills/playwright-py-skill/SKILL.md) | Autonomous Python Playwright browser automation & validation with PEP 723 inline dependency management |
| **Robot Framework (Browser, Selenium, Appium, Requests)** | [`skills/robotframework-agentskills/README.md`](skills/robotframework-agentskills/README.md) | Keyword/testcase/resource skills (`rf-browser`, `rf-selenium`, `rf-appium`, `rf-requests`, `rf-restinstance`, `rf-platynui`, `rf-language`, `rf-setup`) |
| **Unit Test Case Design & Test Code Generation (Java / JUnit 5 / Mockito / AssertJ)** | [`skills/unit-tests-skills/README.md`](skills/unit-tests-skills/README.md) | Two-stage workflow: `generate-test-cases` (code analysis → test cases) → `generate-tests` (executable JUnit 5/Mockito/AssertJ tests) |

---

## Core BATO Testing & Verification Foundations

Combine with these core engineering skills when writing tests inside any project:
- TDD (Red-Green-Refactor): [`../core-and-devops/skills/test-driven-development.md`](../core-and-devops/skills/test-driven-development.md)
- Unit / Integration / Regression fundamentals: [`../core-and-devops/skills/testing.md`](../core-and-devops/skills/testing.md)
- Integration & API contracts: [`../core-and-devops/skills/integration-api-testing.md`](../core-and-devops/skills/integration-api-testing.md)
- Performance & load testing (k6/JMeter): [`../core-and-devops/skills/performance-load-testing.md`](../core-and-devops/skills/performance-load-testing.md)
- Mocking & test data safety: [`../core-and-devops/skills/mocking-test-data.md`](../core-and-devops/skills/mocking-test-data.md)
- Test quality guard: [`../review-and-security/skills/test-guard/SKILL.md`](../review-and-security/skills/test-guard/SKILL.md)

---

## Upstream Sources

| Pack | Repository |
|---|---|
| `playwright-skill` | [testdino-hq/playwright-skill](https://github.com/testdino-hq/playwright-skill) |
| `cypress-agent-skill` | [KahlilR23/cypress-agent-skill](https://github.com/KahlilR23/cypress-agent-skill) |
| `qa-skills` | [petrkindlmann/qa-skills](https://github.com/petrkindlmann/qa-skills) |
| `test-automation-skills-agents` | [fugazi/test-automation-skills-agents](https://github.com/fugazi/test-automation-skills-agents) |
| `qa-patrol` | [tahseen137/qa-patrol](https://github.com/tahseen137/qa-patrol) |
| `playwright-audit-skill` | [mauricio2093/playwright-audit-skill](https://github.com/mauricio2093/playwright-audit-skill) |
| `e2e-skills` | [voidmatcha/e2e-skills](https://github.com/voidmatcha/e2e-skills) |
| `playwright-py-skill` | [akaihola/playwright-py-skill](https://github.com/akaihola/playwright-py-skill) |
| `robotframework-agentskills` | [manykarim/robotframework-agentskills](https://github.com/manykarim/robotframework-agentskills) |
| `unit-tests-skills` | [mavka-ai/unit-tests-skills](https://github.com/mavka-ai/unit-tests-skills) |
