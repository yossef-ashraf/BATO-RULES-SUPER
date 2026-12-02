# BATO Rules Super

A tool-neutral library of engineering skills, workflows, and guardrails for AI coding agents (**Claude Code**, **Codex**, **Cursor**, **Copilot**, **Windsurf**, **Gemini**, **Antigravity**).
**One command per area.** You never have to browse folders to find a skill.

> النسخة العربية: [`README.ar.md`](README.ar.md) · الخريطة السريعة: [`core/map.md`](core/map.md) · مهارة التوجيه الذاتي: [`core/task-router/SKILL.md`](core/task-router/SKILL.md) · الفهرس الكامل: [`core/catalog.md`](core/catalog.md)

## Overview

BATO Rules Super is a structured knowledge and instruction bundle—**not a standalone runtime application**. The core rules are maintained in [`AGENTS.md`](AGENTS.md) and [`core/task-router/SKILL.md`](core/task-router/SKILL.md), and [`scripts/sync-to-ide.mjs`](scripts/sync-to-ide.mjs) generates native entry points for supported AI coding assistants so every tool follows the exact same engineering standards and verification gates.

### Core Categories & Autonomous Routing

Guided by [`core/task-router/SKILL.md`](core/task-router/SKILL.md) and [`core/map.md`](core/map.md), the AI asks what you need when unclear—or understands the task autonomously and routes across **one or multiple domains and sections**:

1. **Software (`domains/software/`):** `backend`, `frontend`, `ui-21st-dev`, `mobile`, `web`, `testing`, `core-and-devops`, `review-and-security`
2. **Design (`domains/design/`):** UI/UX, design systems, tokens, Figma, brand, RTL
3. **Content Writing & Review (`domains/content-and-review/`):** `documents-and-office`, `communication-and-emails`, `professional-skills`
4. **AI & Automation (`domains/ai-and-automation/`):** prompts, LLMs, MCP servers, skill creation, CLI delegation

## Quick start

1. **Install into your project** (or use `--global` for the supported user-level targets):
   ```bash
   node scripts/sync-to-ide.mjs /path/to/your/project
   ```
2. **Open your agent in that project and type** `/bato`. It asks for the task area; for Web, it then asks whether the work is backend, frontend, full-stack, or uncertain.
3. **Work through a command**, for example `/bato-backend add pagination to the users API`.
4. **Before you commit, type** `/bato-md`. It checks your changes against the known mistakes.

## How to run a skill

There are three ways to run a skill, and they all end up reading the same files:

| Way | Example | When |
|---|---|---|
| **Slash command** | `/bato-backend add a refund endpoint` | Your tool supports custom commands (Claude Code, Cursor, Windsurf, Copilot prompts, Gemini CLI, Codex). |
| **Say the command name** | `use bato-backend: add a refund endpoint` | Your tool has no slash commands, or you are in a chat window. |
| **Name the file** | `read .bato/domains/software/backend/skills/safe-database-migrations.md and add the column` | You already know the exact skill. |

What happens when you use `/bato`:

1. `/bato` asks which area the task belongs to. If you choose Web, it asks which layer. For a broad request, it can then offer relevant specialties from that category; “Not sure” lets the agent inspect the task and repository. It asks one question at a time.
2. Before acting on the selected task, the agent reads [`commands/bato-md.md`](commands/bato-md.md) and warns you with **`⚠️ /bato-md: #N`** before it breaks a matching rule.
3. It reads the category index, maps the request to its specialties, and loads all directly relevant skill files—without loading unrelated skills. It combines specialties when the task needs them.
4. It runs the checks those skills ask for before it says "done".

If you run `/bato` with no task, it starts with the area question and then asks for the task description. Use `/bato list commands` to print the command table. A specialist command with no task text shows its table and asks what you want.

## The two special commands

### `/bato` — interactive intake and auto-route

- `/bato` starts the interactive area intake. `/bato list commands` lists all commands.
- `/bato <task>` asks for the area and, for Web, the layer. It asks about specialty only when the task leaves multiple plausible routes.
- BATO reads the selected category index and loads all skills needed for the task's specialties; it does not load the whole category.
- If nothing matches, it searches [`core/catalog.md`](core/catalog.md) and tells you which file it used.

### `/bato-md` — warnings (mistakes we keep making)

[`commands/bato-md.md`](commands/bato-md.md) holds 38 traps, grouped as **All tasks**, **Backend**, **Database**, **Frontend**, **Mobile** and **Security**.

```text
/bato-md                          → check the current git diff + the plan in this chat
/bato-md plan: add wallet top-up  → check a plan before any code is written
/bato-md app/Services/Order.php   → check one file or folder
```

The output is a table (`# | Trap | ❌ violated / ⚠️ at risk | Where | Fix`), then the first thing to fix and the command that verifies it. `/bato-md` warns but does not fix anything unless you ask.
**Add your own repeated mistakes** to the *My personal traps* table at the bottom of the file. `/bato-md` checks them on every run.

## Commands — what each one does and how to run it

### `/bato-backend`

Laravel/PHP backends: APIs, auth, database design, migrations, SQL performance, transactions, queues, caching, webhooks, multi-tenancy and money.

**Run:**

```text
/bato-backend add a refund endpoint to the orders API
```

| You want | Skill it loads |
|---|---|
| Laravel / PHP controllers, services, repositories | [`domains/software/backend/skills/coding-standards.md`](domains/software/backend/skills/coding-standards.md) + [`domains/software/backend/skills/backend-development.md`](domains/software/backend/skills/backend-development.md) |
| API endpoints, REST design, status codes, pagination | [`domains/software/backend/skills/api-development.md`](domains/software/backend/skills/api-development.md) + [`domains/software/backend/skills/api-validation-error-handling.md`](domains/software/backend/skills/api-validation-error-handling.md) |
| Auth, permissions, tokens | [`domains/software/backend/skills/authentication-authorization.md`](domains/software/backend/skills/authentication-authorization.md) |
| Database schema, normalization, data model | [`domains/software/backend/skills/database-design.md`](domains/software/backend/skills/database-design.md) + [`domains/software/backend/skills/data-modeling.md`](domains/software/backend/skills/data-modeling.md) |
| Migrations | [`domains/software/backend/skills/safe-database-migrations.md`](domains/software/backend/skills/safe-database-migrations.md) |
| Slow SQL, N+1, indexes | [`domains/software/backend/skills/sql-query-optimization.md`](domains/software/backend/skills/sql-query-optimization.md) + [`domains/software/backend/skills/indexing-strategy.md`](domains/software/backend/skills/indexing-strategy.md) |
| Transactions, locks, race conditions | [`domains/software/backend/skills/transactions-and-concurrency.md`](domains/software/backend/skills/transactions-and-concurrency.md) |
| Queues, jobs, workers | [`domains/software/backend/skills/background-jobs-queues.md`](domains/software/backend/skills/background-jobs-queues.md) |
| Caching, Redis | [`domains/software/backend/skills/caching-strategies.md`](domains/software/backend/skills/caching-strategies.md) |
| Webhooks | [`domains/software/backend/references/idempotent-webhooks-pipeline.md`](domains/software/backend/references/idempotent-webhooks-pipeline.md) |
| Multi-tenancy | [`domains/software/backend/references/multi-tenancy-isolation.md`](domains/software/backend/references/multi-tenancy-isolation.md) |
| Money, wallets, ledger | [`domains/software/backend/references/financial-transactions-ledger.md`](domains/software/backend/references/financial-transactions-ledger.md) |
| Ticket / task analysis before coding | [`domains/software/backend/skills/ticket-analysis.md`](domains/software/backend/skills/ticket-analysis.md) |
| Code review of backend code | [`domains/software/backend/skills/code-review.md`](domains/software/backend/skills/code-review.md) + [`domains/software/backend/references/review-template-pr.md`](domains/software/backend/references/review-template-pr.md) |
| Clean up comments | [`domains/software/backend/skills/comment-cleanup.md`](domains/software/backend/skills/comment-cleanup.md) |
| Anything else backend | [`domains/software/backend/skill.md`](domains/software/backend/skill.md) |

### `/bato-frontend`

React frontends: component architecture, state, responsive CSS, performance, accessibility, polish and browser tests.

**Run:**

```text
/bato-frontend the dashboard re-renders on every keystroke, fix it
```

| You want | Skill it loads |
|---|---|
| Ready-made UI component or 21st.dev | [`domains/software/ui-21st-dev/SKILL.md`](domains/software/ui-21st-dev/SKILL.md) (or use /bato-ui) |
| Component architecture, data flow | [`domains/software/frontend/skills/frontend-development.md`](domains/software/frontend/skills/frontend-development.md) + [`domains/software/frontend/skills/react-component-patterns.md`](domains/software/frontend/skills/react-component-patterns.md) |
| Clean frontend code, custom hooks | [`domains/software/frontend/skills/clean-code-frontend.md`](domains/software/frontend/skills/clean-code-frontend.md) |
| State: Zustand, Redux, React Query | [`domains/software/frontend/skills/frontend-state-management.md`](domains/software/frontend/skills/frontend-state-management.md) |
| Responsive layout, Grid, Flexbox | [`domains/software/frontend/skills/responsive-css-layout.md`](domains/software/frontend/skills/responsive-css-layout.md) |
| Slow page, Core Web Vitals, bundle size | [`domains/software/frontend/skills/web-performance.md`](domains/software/frontend/skills/web-performance.md) |
| Accessibility (WCAG, ARIA, keyboard) | [`domains/software/frontend/skills/web-accessibility-a11y.md`](domains/software/frontend/skills/web-accessibility-a11y.md) |
| Visual polish, typography, RTL, motion | [`domains/software/frontend/skills/senior-frontend-design.md`](domains/software/frontend/skills/senior-frontend-design.md) |
| Browser / E2E testing with Playwright | [`domains/software/frontend/skills/webapp-testing.md`](domains/software/frontend/skills/webapp-testing.md) + [`domains/software/core-and-devops/skills/e2e-testing-playwright.md`](domains/software/core-and-devops/skills/e2e-testing-playwright.md) |
| Record the UI and fix from user feedback | [`domains/software/frontend/skills/ui-review-loop/SKILL.md`](domains/software/frontend/skills/ui-review-loop/SKILL.md) |
| Multi-file React/Tailwind artifact | [`domains/software/frontend/skills/web-artifacts-builder.md`](domains/software/frontend/skills/web-artifacts-builder.md) |
| Anything else frontend | [`domains/software/frontend/skill.md`](domains/software/frontend/skill.md) |

### `/bato-ui`

Get a UI component: pick one of the 20 saved 21st.dev components, search/install from the live 21st.dev catalog, or generate a new one.

**Run:**

```text
/bato-ui I need an OTP verification screen
```

| You want | Skill it loads |
|---|---|
| Pick a saved component (20 ready components with preview) | [`domains/software/ui-21st-dev/SKILL.md`](domains/software/ui-21st-dev/SKILL.md) (table "Saved components") |
| Search / install from the live 21st.dev catalog | [`domains/software/ui-21st-dev/skills/21st-cli-use/SKILL.md`](domains/software/ui-21st-dev/skills/21st-cli-use/SKILL.md) |
| Generate a new component with 21st AI | [`domains/software/ui-21st-dev/skills/21st-ai/SKILL.md`](domains/software/ui-21st-dev/skills/21st-ai/SKILL.md) |
| Build a full page/section in this project | [`domains/software/ui-21st-dev/skills/21st-ui-build/SKILL.md`](domains/software/ui-21st-dev/skills/21st-ui-build/SKILL.md) |
| Show me several design directions | [`domains/software/ui-21st-dev/skills/21st-ui-explore/SKILL.md`](domains/software/ui-21st-dev/skills/21st-ui-explore/SKILL.md) |
| Review existing UI | [`domains/software/ui-21st-dev/skills/21st-ui-review/SKILL.md`](domains/software/ui-21st-dev/skills/21st-ui-review/SKILL.md) |
| Publish a component / theme | [`domains/software/ui-21st-dev/skills/21st-registry/SKILL.md`](domains/software/ui-21st-dev/skills/21st-registry/SKILL.md) + [`domains/software/ui-21st-dev/skills/21st-design-sync/SKILL.md`](domains/software/ui-21st-dev/skills/21st-design-sync/SKILL.md) |

### `/bato-mobile`

Flutter apps (BLoC/Cubit, clean code, API pipeline, navigation, offline sync) plus native iOS/Android and React Native.

**Run:**

```text
/bato-mobile build the login feature with BLoC
```

| You want | Skill it loads |
|---|---|
| New Flutter feature (end to end) | [`domains/software/mobile/skills/feature-development.md`](domains/software/mobile/skills/feature-development.md) + [`domains/software/mobile/skills/feature-prompt.md`](domains/software/mobile/skills/feature-prompt.md) |
| BLoC / Cubit, providers scoping | [`domains/software/mobile/skills/bloc-patterns.md`](domains/software/mobile/skills/bloc-patterns.md) + [`domains/software/mobile/skills/bloc-provider-scoping.md`](domains/software/mobile/skills/bloc-provider-scoping.md) |
| Clean code, Strict Six rules | [`domains/software/mobile/skills/clean-code-and-refactoring.md`](domains/software/mobile/skills/clean-code-and-refactoring.md) + [`domains/software/mobile/skills/coding-standards.md`](domains/software/mobile/skills/coding-standards.md) |
| API calls, forms → API | [`domains/software/mobile/skills/api-pipeline.md`](domains/software/mobile/skills/api-pipeline.md) + [`domains/software/mobile/skills/form-api-pipeline.md`](domains/software/mobile/skills/form-api-pipeline.md) |
| Navigation, multi-screen flows | [`domains/software/mobile/skills/navigation-patterns.md`](domains/software/mobile/skills/navigation-patterns.md) + [`domains/software/mobile/skills/multi-screen-flow.md`](domains/software/mobile/skills/multi-screen-flow.md) |
| Offline-first / sync | [`domains/software/mobile/references/offline-sync-architecture.md`](domains/software/mobile/references/offline-sync-architecture.md) |
| Errors, logging, debugging | [`domains/software/mobile/skills/error-handling-and-resilience.md`](domains/software/mobile/skills/error-handling-and-resilience.md) + [`domains/software/mobile/skills/logging-and-debugging.md`](domains/software/mobile/skills/logging-and-debugging.md) |
| Performance, widget rebuilds | [`domains/software/mobile/skills/performance-and-memory.md`](domains/software/mobile/skills/performance-and-memory.md) + [`domains/software/mobile/skills/widget-efficiency.md`](domains/software/mobile/skills/widget-efficiency.md) |
| Arabic / RTL | [`domains/design/skills/rtl-arabic.md`](domains/design/skills/rtl-arabic.md) |
| Figma → Flutter | [`domains/design/skills/figma-to-flutter.md`](domains/design/skills/figma-to-flutter.md) + [`domains/design/skills/figma-widget-mapping.md`](domains/design/skills/figma-widget-mapping.md) |
| Native iOS / Android / React Native | [`domains/software/mobile/skills/ios-application-dev.md`](domains/software/mobile/skills/ios-application-dev.md) / [`domains/software/mobile/skills/android-native-dev.md`](domains/software/mobile/skills/android-native-dev.md) / [`domains/software/mobile/skills/react-native-dev.md`](domains/software/mobile/skills/react-native-dev.md) |
| Review after finishing a feature | [`domains/software/mobile/skills/post-feature-review.md`](domains/software/mobile/skills/post-feature-review.md) |
| Anything else mobile | [`domains/software/mobile/skill.md`](domains/software/mobile/skill.md) |

### `/bato-web`

Fullstack web: Next.js, rendering/caching, SEO and AI-crawler (GEO) audits, headless CMS, WordPress and WooCommerce.

**Run:**

```text
/bato-web audit the SEO of the marketing site
```

| You want | Skill it loads |
|---|---|
| Fullstack web, SSR/SSG, caching headers | [`domains/software/web/skills/web-development.md`](domains/software/web/skills/web-development.md) |
| Next.js PR review | [`domains/software/web/skills/nextjs-pr-review.md`](domains/software/web/skills/nextjs-pr-review.md) |
| Technical SEO / AI crawlers (GEO) | [`domains/software/web/skills/technical-seo-geo-audit.md`](domains/software/web/skills/technical-seo-geo-audit.md) + [`domains/software/web/skills/seo-content-optimization.md`](domains/software/web/skills/seo-content-optimization.md) |
| Headless CMS, content model, editorial flow | [`domains/software/web/skills/headless-cms-content-modeling.md`](domains/software/web/skills/headless-cms-content-modeling.md) + [`domains/software/web/skills/editorial-workflow-roles.md`](domains/software/web/skills/editorial-workflow-roles.md) |
| WordPress theme / plugin | [`domains/software/web/skills/wordpress-theme-plugin-development.md`](domains/software/web/skills/wordpress-theme-plugin-development.md) + [`domains/software/review-and-security/skills/wp-guard/SKILL.md`](domains/software/review-and-security/skills/wp-guard/SKILL.md) |
| WooCommerce | [`domains/software/review-and-security/skills/woo-guard/SKILL.md`](domains/software/review-and-security/skills/woo-guard/SKILL.md) |
| Anything else web | [`domains/software/web/skill.md`](domains/software/web/skill.md) |

### `/bato-design`

UI/UX design work: doctrine, critique, design systems and tokens, atomic components, color and typography, wireframes, Figma, brand.

**Run:**

```text
/bato-design create a color palette and tokens for the app
```

| You want | Skill it loads |
|---|---|
| House rules for any design work | [`domains/design/skills/design-doctrine.md`](domains/design/skills/design-doctrine.md) |
| UI/UX design, heuristics, critique | [`domains/design/skills/ui-ux-design.md`](domains/design/skills/ui-ux-design.md) + [`domains/design/skills/design-critique.md`](domains/design/skills/design-critique.md) |
| Design system & tokens | [`domains/design/skills/design-systems.md`](domains/design/skills/design-systems.md) + [`domains/design/skills/design-tokens.md`](domains/design/skills/design-tokens.md) |
| Atomic components (atoms → templates) | [`domains/design/skills/ux-ui-atoms.md`](domains/design/skills/ux-ui-atoms.md) … [`domains/design/skills/ux-ui-templates.md`](domains/design/skills/ux-ui-templates.md) |
| Color, contrast, typography | [`domains/design/skills/color-palette-tuning.md`](domains/design/skills/color-palette-tuning.md) + [`domains/design/skills/color-theory.md`](domains/design/skills/color-theory.md) + [`domains/design/skills/typography.md`](domains/design/skills/typography.md) |
| Wireframes, user flows | [`domains/design/skills/wireframing.md`](domains/design/skills/wireframing.md) |
| Figma | [`domains/design/skills/figma.md`](domains/design/skills/figma.md) + [`domains/design/skills/figma-mcp-mapping.md`](domains/design/skills/figma-mcp-mapping.md) |
| Brand, logo, banners, posters | [`domains/design/skills/brand-theme-guidelines.md`](domains/design/skills/brand-theme-guidelines.md) + [`domains/design/skills/logo-creation.md`](domains/design/skills/logo-creation.md) + [`domains/design/skills/poster-canvas-design.md`](domains/design/skills/poster-canvas-design.md) |
| Arabic / RTL | [`domains/design/skills/rtl-arabic.md`](domains/design/skills/rtl-arabic.md) |
| Anything else design | [`domains/design/skill.md`](domains/design/skill.md) |

### `/bato-arch`

Architecture and system design: boundaries, layering, scaling, monolith vs microservices, patterns, ADRs, interactive Floorplan codebase maps, and Archify HTML diagrams.

**Run:**

```text
/bato-arch draw the architecture of the payment flow
```

| You want | Skill it loads |
|---|---|
| Map a codebase as an interactive architecture graph | [`domains/software/core-and-devops/skills/floorplan/SKILL.md`](domains/software/core-and-devops/skills/floorplan/SKILL.md) |
| Draw a diagram (architecture, sequence, ERD, workflow, lifecycle, timeline) as HTML | [`domains/software/core-and-devops/skills/archify/SKILL.md`](domains/software/core-and-devops/skills/archify/SKILL.md) |
| Software architecture, boundaries, layering | [`domains/software/core-and-devops/skills/software-architecture.md`](domains/software/core-and-devops/skills/software-architecture.md) + [`domains/software/core-and-devops/skills/solid-clean-architecture.md`](domains/software/core-and-devops/skills/solid-clean-architecture.md) |
| System design, scaling, capacity | [`domains/software/core-and-devops/skills/system-design.md`](domains/software/core-and-devops/skills/system-design.md) |
| Monolith vs microservices | [`domains/software/core-and-devops/skills/monolith-vs-microservices.md`](domains/software/core-and-devops/skills/monolith-vs-microservices.md) |
| Design patterns | [`domains/software/core-and-devops/skills/design-patterns.md`](domains/software/core-and-devops/skills/design-patterns.md) |
| Record a decision (ADR) | [`domains/software/core-and-devops/skills/architecture-decision-records.md`](domains/software/core-and-devops/skills/architecture-decision-records.md) |
| Worked case studies | [`domains/software/core-and-devops/references/system-design-solutions/`](domains/software/core-and-devops/references/system-design-solutions/) |

### `/bato-devops`

Engineering process: TDD, systematic debugging, verification before "done", plans, git/worktrees, CI/CD, integration/load/E2E tests, production readiness.

**Run:**

```text
/bato-devops this test fails only on CI, find the root cause
```

| You want | Skill it loads |
|---|---|
| TDD / writing tests | [`domains/software/core-and-devops/skills/test-driven-development.md`](domains/software/core-and-devops/skills/test-driven-development.md) + [`domains/software/core-and-devops/skills/testing.md`](domains/software/core-and-devops/skills/testing.md) |
| Bug / failing test | [`domains/software/core-and-devops/skills/systematic-debugging.md`](domains/software/core-and-devops/skills/systematic-debugging.md) |
| Before saying done | [`domains/software/core-and-devops/skills/verification-before-completion.md`](domains/software/core-and-devops/skills/verification-before-completion.md) |
| Plan, then execute | [`domains/software/core-and-devops/skills/writing-plans.md`](domains/software/core-and-devops/skills/writing-plans.md) + [`domains/software/core-and-devops/skills/executing-plans.md`](domains/software/core-and-devops/skills/executing-plans.md) |
| Git, commits, worktrees | [`domains/software/core-and-devops/skills/git-version-control.md`](domains/software/core-and-devops/skills/git-version-control.md) + [`domains/software/core-and-devops/skills/using-git-worktrees.md`](domains/software/core-and-devops/skills/using-git-worktrees.md) |
| CI/CD pipelines | [`domains/software/core-and-devops/skills/devops-cicd.md`](domains/software/core-and-devops/skills/devops-cicd.md) |
| Integration / load / E2E tests | [`domains/software/core-and-devops/skills/integration-api-testing.md`](domains/software/core-and-devops/skills/integration-api-testing.md) + [`domains/software/core-and-devops/skills/performance-load-testing.md`](domains/software/core-and-devops/skills/performance-load-testing.md) + [`domains/software/core-and-devops/skills/e2e-testing-playwright.md`](domains/software/core-and-devops/skills/e2e-testing-playwright.md) |
| Production readiness | [`domains/software/core-and-devops/skills/production-readiness-review.md`](domains/software/core-and-devops/skills/production-readiness-review.md) |
| Clean code | [`domains/software/core-and-devops/skills/clean-code.md`](domains/software/core-and-devops/skills/clean-code.md) |
| Anything else | [`domains/software/core-and-devops/skill.md`](domains/software/core-and-devops/skill.md) |

### `/bato-review`

Review code after it is written: clean-code / test / docs guards, two-model debate PR review, PR babysitting until merge, Laravel and Next.js review.

**Run:**

```text
/bato-review run the guards on my last change
```

| You want | Skill it loads |
|---|---|
| Just wrote/changed code: clean-code pass | [`domains/software/review-and-security/skills/clean-code-guard/SKILL.md`](domains/software/review-and-security/skills/clean-code-guard/SKILL.md) |
| Tests written/changed | [`domains/software/review-and-security/skills/test-guard/SKILL.md`](domains/software/review-and-security/skills/test-guard/SKILL.md) |
| Docs written/changed | [`domains/software/review-and-security/skills/docs-guard/SKILL.md`](domains/software/review-and-security/skills/docs-guard/SKILL.md) |
| Deep PR review (two models debate) | [`domains/software/review-and-security/skills/debate-review/SKILL.md`](domains/software/review-and-security/skills/debate-review/SKILL.md) |
| Keep a PR moving until merge | [`domains/software/review-and-security/skills/babysit-pr/SKILL.md`](domains/software/review-and-security/skills/babysit-pr/SKILL.md) |
| Laravel PR scorecard | [`domains/software/backend/skills/code-review.md`](domains/software/backend/skills/code-review.md) |
| Next.js PR | [`domains/software/web/skills/nextjs-pr-review.md`](domains/software/web/skills/nextjs-pr-review.md) |
| UI review | [`domains/software/ui-21st-dev/skills/21st-ui-review/SKILL.md`](domains/software/ui-21st-dev/skills/21st-ui-review/SKILL.md) + [`domains/software/frontend/skills/ui-review-loop/SKILL.md`](domains/software/frontend/skills/ui-review-loop/SKILL.md) |
| Receiving review comments | [`domains/software/core-and-devops/skills/receiving-code-review.md`](domains/software/core-and-devops/skills/receiving-code-review.md) |
| Everything in this area | [`domains/software/review-and-security/skill.md`](domains/software/review-and-security/skill.md) |

### `/bato-security`

Security: full codebase audit (Cloudflare method), injection checks, backend/Next.js security review, auth and permissions, WordPress/WooCommerce.

**Run:**

```text
/bato-security audit this repo
```

| You want | Skill it loads |
|---|---|
| Full codebase security audit | [`domains/software/review-and-security/skills/security-audit/SKILL.md`](domains/software/review-and-security/skills/security-audit/SKILL.md) |
| SQLi / XSS / injection quick check | [`domains/software/core-and-devops/references/bug-injection-sql-xss.md`](domains/software/core-and-devops/references/bug-injection-sql-xss.md) |
| Backend security review | [`domains/software/backend/references/review-security.md`](domains/software/backend/references/review-security.md) |
| Auth & permissions | [`domains/software/backend/skills/authentication-authorization.md`](domains/software/backend/skills/authentication-authorization.md) |
| Next.js security | [`domains/software/web/references/review-nextjs-security.md`](domains/software/web/references/review-nextjs-security.md) |
| WordPress / WooCommerce security | [`domains/software/review-and-security/skills/wp-guard/SKILL.md`](domains/software/review-and-security/skills/wp-guard/SKILL.md) + [`domains/software/review-and-security/skills/woo-guard/SKILL.md`](domains/software/review-and-security/skills/woo-guard/SKILL.md) |

### `/bato-delegate`

Hand implementation to another AI CLI (Codex, Claude Code, Cursor, Aider, OpenCode, Copilot, ...), then review its diff yourself.

**Run:**

```text
/bato-delegate have Codex write the tests for services/billing
```

| You want | Skill it loads |
|---|---|
| First time: choose which CLI handles which work | [`domains/ai-and-automation/skills/delegate/delegate-setup/SKILL.md`](domains/ai-and-automation/skills/delegate/delegate-setup/SKILL.md) |
| Codex / Claude Code / Cursor / Aider / OpenCode / Antigravity / Copilot / ... | `domains/ai-and-automation/skills/delegate/<cli>-delegate/SKILL.md` (list in domains/ai-and-automation/skills/delegate/README.md) |
| Split work across parallel subagents | [`domains/software/core-and-devops/skills/subagent-driven-development.md`](domains/software/core-and-devops/skills/subagent-driven-development.md) |

### `/bato-office`

Create or edit Word, Excel, PowerPoint and PDF files; organize invoices and files.

**Run:**

```text
/bato-office turn this report into a PowerPoint deck
```

| You want | Skill it loads |
|---|---|
| Word (.docx) | [`domains/content-and-review/documents-and-office/skills/docx.md`](domains/content-and-review/documents-and-office/skills/docx.md) |
| Use Case Word (.docx) specification | [`domains/content-and-review/communication-and-emails/skills/use-case-spec.md`](domains/content-and-review/communication-and-emails/skills/use-case-spec.md) + [`domains/content-and-review/documents-and-office/skills/docx.md`](domains/content-and-review/documents-and-office/skills/docx.md) |
| Excel (.xlsx) | [`domains/content-and-review/documents-and-office/skills/xlsx.md`](domains/content-and-review/documents-and-office/skills/xlsx.md) |
| PowerPoint (.pptx) | [`domains/content-and-review/documents-and-office/skills/pptx.md`](domains/content-and-review/documents-and-office/skills/pptx.md) |
| PDF | [`domains/content-and-review/documents-and-office/skills/pdf.md`](domains/content-and-review/documents-and-office/skills/pdf.md) |
| Invoices / file organizing | [`domains/content-and-review/documents-and-office/skills/invoice-organizer.md`](domains/content-and-review/documents-and-office/skills/invoice-organizer.md) + [`domains/content-and-review/documents-and-office/skills/file-organizer.md`](domains/content-and-review/documents-and-office/skills/file-organizer.md) |

### `/bato-comms`

Use cases, specs, tickets, "grill me" interviews, executive/incident emails, client emails, technical writing and changelogs.

**Run:**

```text
/bato-comms write a spec for the notifications feature
```

| You want | Skill it loads |
|---|---|
| Write a Use Case (`UC_XXXX` + user stories / matrix) | [`domains/content-and-review/communication-and-emails/skills/use-case-spec.md`](domains/content-and-review/communication-and-emails/skills/use-case-spec.md) |
| Write a spec / PRD | [`domains/content-and-review/communication-and-emails/skills/to-spec.md`](domains/content-and-review/communication-and-emails/skills/to-spec.md) |
| Spec → tickets | [`domains/content-and-review/communication-and-emails/skills/to-tickets.md`](domains/content-and-review/communication-and-emails/skills/to-tickets.md) |
| Interview me before building (grill me) | [`domains/content-and-review/communication-and-emails/skills/grill-me.md`](domains/content-and-review/communication-and-emails/skills/grill-me.md) |
| Executive / incident email | [`domains/content-and-review/communication-and-emails/skills/executive-tech-email.md`](domains/content-and-review/communication-and-emails/skills/executive-tech-email.md) |
| Client or professional email | [`domains/content-and-review/communication-and-emails/skills/client-communication.md`](domains/content-and-review/communication-and-emails/skills/client-communication.md) + [`domains/content-and-review/communication-and-emails/skills/professional-email-writing.md`](domains/content-and-review/communication-and-emails/skills/professional-email-writing.md) |
| Docs, technical writing, changelog | [`domains/content-and-review/communication-and-emails/skills/technical-writing.md`](domains/content-and-review/communication-and-emails/skills/technical-writing.md) + [`domains/content-and-review/communication-and-emails/skills/changelog-generator.md`](domains/content-and-review/communication-and-emails/skills/changelog-generator.md) |
| Anything else | [`domains/content-and-review/communication-and-emails/skill.md`](domains/content-and-review/communication-and-emails/skill.md) |

### `/bato-ai`

AI tooling: prompt engineering, LLM integration, MCP servers, creating or improving skills and their routes, automation, mentoring/quizzes, explaining a diff.

**Run:**

```text
/bato-ai build an MCP server for our Jira
```

| You want | Skill it loads |
|---|---|
| Prompt engineering | [`domains/ai-and-automation/skills/prompt-engineering.md`](domains/ai-and-automation/skills/prompt-engineering.md) |
| Integrate an LLM in an app | [`domains/ai-and-automation/skills/llm-integration.md`](domains/ai-and-automation/skills/llm-integration.md) |
| Build an MCP server | [`domains/ai-and-automation/skills/mcp-builder.md`](domains/ai-and-automation/skills/mcp-builder.md) |
| Create a new skill | [`domains/ai-and-automation/skills/skill-creator.md`](domains/ai-and-automation/skills/skill-creator.md) |
| Automation / workflows | [`domains/ai-and-automation/skills/ai-automation.md`](domains/ai-and-automation/skills/ai-automation.md) + [`domains/ai-and-automation/skills/workflow-automation.md`](domains/ai-and-automation/skills/workflow-automation.md) |
| Learn / mentor me / quiz me | [`domains/ai-and-automation/skills/mentor.md`](domains/ai-and-automation/skills/mentor.md) |
| Explain a diff | [`domains/ai-and-automation/skills/explain-the-diff.md`](domains/ai-and-automation/skills/explain-the-diff.md) |
| Anything else | [`domains/ai-and-automation/skill.md`](domains/ai-and-automation/skill.md) |

### `/bato-pro`

Professional skills: project planning, time management, decisions, problem solving, leadership, teamwork, tailored CV.

**Run:**

```text
/bato-pro help me plan this project in two-week milestones
```

| You want | Skill it loads |
|---|---|
| Project plan, time management | [`domains/content-and-review/professional-skills/skills/project-management.md`](domains/content-and-review/professional-skills/skills/project-management.md) + [`domains/content-and-review/professional-skills/skills/time-management.md`](domains/content-and-review/professional-skills/skills/time-management.md) |
| Decision making, critical thinking, problem solving | [`domains/content-and-review/professional-skills/skills/decision-making.md`](domains/content-and-review/professional-skills/skills/decision-making.md) + [`domains/content-and-review/professional-skills/skills/problem-solving.md`](domains/content-and-review/professional-skills/skills/problem-solving.md) |
| Leadership, teamwork | [`domains/content-and-review/professional-skills/skills/leadership.md`](domains/content-and-review/professional-skills/skills/leadership.md) + [`domains/content-and-review/professional-skills/skills/teamwork.md`](domains/content-and-review/professional-skills/skills/teamwork.md) |
| CV / resume | [`domains/content-and-review/professional-skills/skills/tailored-resume-generator.md`](domains/content-and-review/professional-skills/skills/tailored-resume-generator.md) |
| Anything else | [`domains/content-and-review/professional-skills/skill.md`](domains/content-and-review/professional-skills/skill.md) |

## Imported skill packs — how to run them

These packs are copied unchanged from upstream. Most of them need nothing installed. Some ship scripts, and those need the tools listed below.

### 21st.dev (`/bato-ui`) — [`domains/software/ui-21st-dev/SKILL.md`](domains/software/ui-21st-dev/SKILL.md)

| Skill | What it does | Run it like | Needs |
|---|---|---|---|
| Saved components (`domains/software/ui-21st-dev/components/<name>/`) | 20 ready React/shadcn components. Each one has `prompt.md` (code + integration steps) and `preview.png`. | `/bato-ui add the kanban board component to the projects page` | A shadcn + Tailwind + TypeScript project |
| [`21st-cli-use`](domains/software/ui-21st-dev/skills/21st-cli-use/SKILL.md) | Search, install and pull code from the 21st.dev catalog | `/bato-ui search 21st for a pricing table and install the best one` | `npx @21st-dev/cli` |
| [`21st-ai`](domains/software/ui-21st-dev/skills/21st-ai/SKILL.md) | Generate a new component with 21st AI | `/bato-ui generate a glassmorphism login card with 21st AI` | 21st account with AI credits |
| [`21st-ui-build`](domains/software/ui-21st-dev/skills/21st-ui-build/SKILL.md) | Build a full page/section in your project using 21st parts | `/bato-ui build the landing page hero + features + pricing` | 21st CLI |
| [`21st-ui-explore`](domains/software/ui-21st-dev/skills/21st-ui-explore/SKILL.md) | Show several design directions before building | `/bato-ui show me 3 directions for the dashboard` | 21st CLI |
| [`21st-ui-review`](domains/software/ui-21st-dev/skills/21st-ui-review/SKILL.md) | Review existing UI and suggest fixes | `/bato-ui review the settings page` | — |
| [`21st-registry`](domains/software/ui-21st-dev/skills/21st-registry/SKILL.md) | Publish your component/theme/template to 21st | `/bato-ui publish our Button to 21st` | 21st API key (`API_KEY_21ST`) |
| [`21st-design-sync`](domains/software/ui-21st-dev/skills/21st-design-sync/SKILL.md) | Sync your design tokens/theme with 21st | `/bato-ui publish our theme to 21st` | 21st API key |

### Archify (`/bato-arch`) — [`domains/software/core-and-devops/skills/archify/SKILL.md`](domains/software/core-and-devops/skills/archify/SKILL.md)

Draws architecture, workflow, sequence, data-flow, lifecycle/state, ERD, class, tree, timeline and waterfall diagrams as a standalone interactive HTML file. It checks the diagram before delivering it.
**Run:** `/bato-arch draw a sequence diagram of the login flow from the code`. **Needs:** Node.js (it runs `node bin/archify.mjs` from the skill folder). Output goes to `.archify/<type>-<slug>-<time>/`.

### Floorplan (`/bato-arch`) — [`domains/software/core-and-devops/skills/floorplan/SKILL.md`](domains/software/core-and-devops/skills/floorplan/SKILL.md)

Maps a codebase into an interactive graph of its parts, files, routes, and connections. **Run:** `/bato-arch map this codebase`. **Needs:** Node.js 18+.

### Delegate pack (`/bato-delegate`) — [`domains/ai-and-automation/skills/delegate/`](domains/ai-and-automation/skills/delegate/README.md)

Your agent stays the orchestrator. Another CLI writes the code, and your agent reviews the diff and commits.

1. Run once: `/bato-delegate set up my fleet`. This loads [`delegate-setup`](domains/ai-and-automation/skills/delegate/delegate-setup/SKILL.md), which finds the CLIs you have installed and suggests lanes such as `feature`, `tests` and `ui`. It writes the config only after you approve.
2. Then: `/bato-delegate have Codex implement the refactor in services/billing` (or `--lane tests`).

One skill per CLI: `agy`, `aider`, `claude`, `cline`, `codex` (+ `codex-background`), `commandcode`, `copilot`, `cursor`, `grok`, `kimi`, `muse`, `omp`, `opencode`, `pi`, `qoder`, `vibe`, `warp`, `zcode` → `domains/ai-and-automation/skills/delegate/<cli>-delegate/SKILL.md`.
**Needs:** Node 18+, plus the CLI you delegate to.

### Guards (`/bato-review`) — [`domains/software/review-and-security/`](domains/software/review-and-security/skill.md)

Instruction-only checklists. Nothing to install. Run them after writing code.

| Skill | What it checks | Run it like |
|---|---|---|
| [`clean-code-guard`](domains/software/review-and-security/skills/clean-code-guard/SKILL.md) | Clean Code, SOLID, DRY/KISS/YAGNI, common LLM mistakes | `/bato-review run clean-code-guard on my last change` |
| [`test-guard`](domains/software/review-and-security/skills/test-guard/SKILL.md) | Test quality (Jest, PHPUnit, pytest, LLM apps) | `/bato-review run test-guard on tests/Feature` |
| [`docs-guard`](domains/software/review-and-security/skills/docs-guard/SKILL.md) | README, docstrings, API docs, changelog | `/bato-review run docs-guard on README.md` |
| [`wp-guard`](domains/software/review-and-security/skills/wp-guard/SKILL.md) | WordPress plugin/theme/block code | `/bato-web run wp-guard on the plugin` |
| [`woo-guard`](domains/software/review-and-security/skills/woo-guard/SKILL.md) | WooCommerce orders, checkout, HPOS, money | `/bato-web run woo-guard on the checkout changes` |

### PR review (`/bato-review`)

| Skill | What it does | Run it like | Needs |
|---|---|---|---|
| [`debate-review`](domains/software/review-and-security/skills/debate-review/SKILL.md) | Two models review the PR and argue over findings, then post only the agreed ones | `/bato-review debate-review PR #42` | Node 18+, `gh`/`glab`/`az` logged in, the delegate pack |
| [`babysit-pr`](domains/software/review-and-security/skills/babysit-pr/SKILL.md) | Reads review threads, fixes, replies and re-checks CI until the PR can be merged | `/bato-review babysit PR #42` | `gh` or `glab` logged in, `jq` |

### Security audit (`/bato-security`) — [`security-audit`](domains/software/review-and-security/skills/security-audit/SKILL.md)

Cloudflare's method: map the code, hunt by attack class, confirm each finding, then write a report. **Run:** `/bato-security audit this repo` or `/bato-security audit only the auth module`. **Needs:** nothing extra.

### UI review loop (`/bato-frontend`) — [`ui-review-loop`](domains/software/frontend/skills/ui-review-loop/SKILL.md)

Records the agent testing your UI in a browser (video + DOM timeline + network). You review and annotate the recording on a local page, and the agent fixes from your notes.
**Run:** `/bato-frontend run ui-review-loop on the signup flow`. **Needs:** Node 22+ and the `agent-browser` CLI.

### QA & Testing Suite (`/bato-testing`) — [`domains/software/testing/skill.md`](domains/software/testing/skill.md)

10 production-tested QA and test automation skill packs covering Playwright (TS/JS & Python), Cypress 15.x, 50 QA skills, ISTQB & Selenium agents, QA Patrol SaaS flows, Playwright SEO/a11y/perf audits, E2E anti-pattern reviewer & flake debugger, Robot Framework, and unit test generation.
**Run:** `/bato-testing write Playwright E2E tests for checkout and audit for flaky patterns`.

## Every other skill

The commands cover the common tasks. The full catalog (one line per skill, with links) is [`core/catalog.md`](core/catalog.md). Run any skill there by naming it, e.g. `read .bato/domains/design/skills/logo-creation.md and make 3 logo concepts`.

Every section has the same layout:

```text
<section>/skill.md       index of the section
<section>/skills/        how-to guides & imported packs
<section>/references/    checklists, templates, deep dives
```

## Repository layout

```text
core/
  task-router/SKILL.md       autonomous Ask-vs-Understand & multi-domain routing brain
  map.md                     1-page map of all domains and sections
  catalog.md                 auto-generated full catalog
domains/
  software/
    backend/  frontend/  ui-21st-dev/  mobile/  web/  testing/  core-and-devops/  review-and-security/
  design/                    UI/UX, design systems, tokens, Figma, brand, RTL
  content-and-review/
    documents-and-office/  communication-and-emails/  professional-skills/
  ai-and-automation/         prompts, LLMs, MCP, skill authoring, delegate pack
commands/                    slash commands (/bato /bato-md /bato-testing /bato-backend ...)
scripts/                     sync-to-ide, build-catalog, check-links, bato-lint
```

## Scripts

```bash
node scripts/sync-to-ide.mjs /path/to/project            # install into a project
node scripts/sync-to-ide.mjs --global                    # install for your user (~/.bato, ~/.claude, ~/.codex, ~/.gemini)
node scripts/sync-to-ide.mjs /path/to/project --dry-run  # preview only
node scripts/bato-lint.mjs /path/to/project              # check Laravel/Flutter/comment rules (PHP + Dart)
node scripts/build-catalog.mjs                           # rebuild core/catalog.md after adding/removing skills
node scripts/check-links.mjs                             # make sure every internal link works
```

For a project install, `sync-to-ide.mjs` copies the bundle to `.bato/`, installs commands for Claude Code, Cursor, Windsurf, Copilot and Gemini CLI, and adds shared instruction entry points for Claude Code (`CLAUDE.md`), Codex/Copilot (`AGENTS.md`), Cursor (`.cursorrules`), Windsurf (`.windsurfrules`), Copilot (`.github/copilot-instructions.md`) and Gemini CLI (`GEMINI.md`). With `--global`, it installs the shared rules for Claude Code, Codex and Gemini CLI. All entry points use the same policy; none defines Claude-only rules. Existing user files are preserved unless `--force` is passed, in which case a `.bato-backup` copy is kept.

## Adding things

- **New skill:** put it in `domains/<domain>/<section>/skills/`, add one row to its `skill.md` (and to the matching `commands/bato-<name>.md` if people should reach it from a command), then run `node scripts/build-catalog.mjs`.
- **New 21st.dev component:** follow "Adding a new component" in [`domains/software/ui-21st-dev/SKILL.md`](domains/software/ui-21st-dev/SKILL.md).
- **New personal trap:** add a row to *My personal traps* in [`commands/bato-md.md`](commands/bato-md.md).

## Sources of imported skills

| Skill | Source |
|---|---|
| `domains/software/ui-21st-dev/skills/` | [21st-dev/skill](https://github.com/21st-dev/skill) |
| `domains/software/core-and-devops/skills/archify/` | [tt-a1i/archify](https://github.com/tt-a1i/archify) |
| `domains/software/core-and-devops/skills/floorplan/` | [haydenschmitty/floorplan](https://github.com/haydenschmitty/floorplan) |
| `domains/ai-and-automation/skills/delegate/` | [amElnagdy/delegate-skills](https://github.com/amElnagdy/delegate-skills) |
| `domains/software/review-and-security/skills/{clean-code,test,docs,wp,woo}-guard/` | [amElnagdy/guard-skills](https://github.com/amElnagdy/guard-skills) |
| `domains/software/review-and-security/skills/{debate-review,babysit-pr}/` | [amElnagdy/review-skills](https://github.com/amElnagdy/review-skills) |
| `domains/software/frontend/skills/ui-review-loop/` | [amElnagdy/ui-review-loop](https://github.com/amElnagdy/ui-review-loop) |
| `domains/software/review-and-security/skills/security-audit/` | [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) |
| `domains/software/testing/skills/playwright-skill/` | [testdino-hq/playwright-skill](https://github.com/testdino-hq/playwright-skill) |
| `domains/software/testing/skills/cypress-agent-skill/` | [KahlilR23/cypress-agent-skill](https://github.com/KahlilR23/cypress-agent-skill) |
| `domains/software/testing/skills/qa-skills/` | [petrkindlmann/qa-skills](https://github.com/petrkindlmann/qa-skills) |
| `domains/software/testing/skills/test-automation-skills-agents/` | [fugazi/test-automation-skills-agents](https://github.com/fugazi/test-automation-skills-agents) |
| `domains/software/testing/skills/qa-patrol/` | [tahseen137/qa-patrol](https://github.com/tahseen137/qa-patrol) |
| `domains/software/testing/skills/playwright-audit-skill/` | [mauricio2093/playwright-audit-skill](https://github.com/mauricio2093/playwright-audit-skill) |
| `domains/software/testing/skills/e2e-skills/` | [voidmatcha/e2e-skills](https://github.com/voidmatcha/e2e-skills) |
| `domains/software/testing/skills/playwright-py-skill/` | [akaihola/playwright-py-skill](https://github.com/akaihola/playwright-py-skill) |
| `domains/software/testing/skills/robotframework-agentskills/` | [manykarim/robotframework-agentskills](https://github.com/manykarim/robotframework-agentskills) |
| `domains/software/testing/skills/unit-tests-skills/` | [mavka-ai/unit-tests-skills](https://github.com/mavka-ai/unit-tests-skills) |

Each imported pack keeps its own LICENSE. Update packs from their upstream source instead of editing them by hand.
