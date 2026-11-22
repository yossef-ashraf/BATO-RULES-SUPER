# BATO Rules Super

A tool-neutral library of engineering skills, workflows, and guardrails for AI coding agents (**Claude Code**, **Codex**, **Cursor**, **Copilot**, **Windsurf**, **Gemini**, **Antigravity**).
**One command per area.** You never have to browse folders to find a skill.

> النسخة العربية: [`README.ar.md`](README.ar.md) · خريطة المشروع: [`floorplan.md`](floorplan.md) · الفهرس الكامل: [`catalog.md`](catalog.md)

## Overview

BATO Rules Super is a structured knowledge and instruction bundle—**not a standalone runtime application**. The core rules are maintained in [`AGENTS.md`](AGENTS.md), and [`scripts/sync-to-ide.mjs`](scripts/sync-to-ide.mjs) generates native entry points for supported AI coding assistants so every tool follows the exact same engineering standards and verification gates.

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
| **Name the file** | `read .bato/programming/backend/skills/safe-database-migrations.md and add the column` | You already know the exact skill. |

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
- If nothing matches, it searches [`catalog.md`](catalog.md) and tells you which file it used.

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
| Laravel / PHP controllers, services, repositories | [`programming/backend/skills/coding-standards.md`](programming/backend/skills/coding-standards.md) + [`programming/backend/skills/backend-development.md`](programming/backend/skills/backend-development.md) |
| API endpoints, REST design, status codes, pagination | [`programming/backend/skills/api-development.md`](programming/backend/skills/api-development.md) + [`programming/backend/skills/api-validation-error-handling.md`](programming/backend/skills/api-validation-error-handling.md) |
| Auth, permissions, tokens | [`programming/backend/skills/authentication-authorization.md`](programming/backend/skills/authentication-authorization.md) |
| Database schema, normalization, data model | [`programming/backend/skills/database-design.md`](programming/backend/skills/database-design.md) + [`programming/backend/skills/data-modeling.md`](programming/backend/skills/data-modeling.md) |
| Migrations | [`programming/backend/skills/safe-database-migrations.md`](programming/backend/skills/safe-database-migrations.md) |
| Slow SQL, N+1, indexes | [`programming/backend/skills/sql-query-optimization.md`](programming/backend/skills/sql-query-optimization.md) + [`programming/backend/skills/indexing-strategy.md`](programming/backend/skills/indexing-strategy.md) |
| Transactions, locks, race conditions | [`programming/backend/skills/transactions-and-concurrency.md`](programming/backend/skills/transactions-and-concurrency.md) |
| Queues, jobs, workers | [`programming/backend/skills/background-jobs-queues.md`](programming/backend/skills/background-jobs-queues.md) |
| Caching, Redis | [`programming/backend/skills/caching-strategies.md`](programming/backend/skills/caching-strategies.md) |
| Webhooks | [`programming/backend/references/idempotent-webhooks-pipeline.md`](programming/backend/references/idempotent-webhooks-pipeline.md) |
| Multi-tenancy | [`programming/backend/references/multi-tenancy-isolation.md`](programming/backend/references/multi-tenancy-isolation.md) |
| Money, wallets, ledger | [`programming/backend/references/financial-transactions-ledger.md`](programming/backend/references/financial-transactions-ledger.md) |
| Ticket / task analysis before coding | [`programming/backend/skills/ticket-analysis.md`](programming/backend/skills/ticket-analysis.md) |
| Code review of backend code | [`programming/backend/skills/code-review.md`](programming/backend/skills/code-review.md) + [`programming/backend/references/review-template-pr.md`](programming/backend/references/review-template-pr.md) |
| Clean up comments | [`programming/backend/skills/comment-cleanup.md`](programming/backend/skills/comment-cleanup.md) |
| Anything else backend | [`programming/backend/skill.md`](programming/backend/skill.md) |

### `/bato-frontend`

React frontends: component architecture, state, responsive CSS, performance, accessibility, polish and browser tests.

**Run:**

```text
/bato-frontend the dashboard re-renders on every keystroke, fix it
```

| You want | Skill it loads |
|---|---|
| Ready-made UI component or 21st.dev | [`21st-dev/SKILL.md`](21st-dev/SKILL.md) (or use /bato-ui) |
| Component architecture, data flow | [`programming/frontend/skills/frontend-development.md`](programming/frontend/skills/frontend-development.md) + [`programming/frontend/skills/react-component-patterns.md`](programming/frontend/skills/react-component-patterns.md) |
| Clean frontend code, custom hooks | [`programming/frontend/skills/clean-code-frontend.md`](programming/frontend/skills/clean-code-frontend.md) |
| State: Zustand, Redux, React Query | [`programming/frontend/skills/frontend-state-management.md`](programming/frontend/skills/frontend-state-management.md) |
| Responsive layout, Grid, Flexbox | [`programming/frontend/skills/responsive-css-layout.md`](programming/frontend/skills/responsive-css-layout.md) |
| Slow page, Core Web Vitals, bundle size | [`programming/frontend/skills/web-performance.md`](programming/frontend/skills/web-performance.md) |
| Accessibility (WCAG, ARIA, keyboard) | [`programming/frontend/skills/web-accessibility-a11y.md`](programming/frontend/skills/web-accessibility-a11y.md) |
| Visual polish, typography, RTL, motion | [`programming/frontend/skills/senior-frontend-design.md`](programming/frontend/skills/senior-frontend-design.md) |
| Browser / E2E testing with Playwright | [`programming/frontend/skills/webapp-testing.md`](programming/frontend/skills/webapp-testing.md) + [`programming/core-and-devops/skills/e2e-testing-playwright.md`](programming/core-and-devops/skills/e2e-testing-playwright.md) |
| Record the UI and fix from user feedback | [`programming/frontend/skills/ui-review-loop/SKILL.md`](programming/frontend/skills/ui-review-loop/SKILL.md) |
| Multi-file React/Tailwind artifact | [`programming/frontend/skills/web-artifacts-builder.md`](programming/frontend/skills/web-artifacts-builder.md) |
| Anything else frontend | [`programming/frontend/skill.md`](programming/frontend/skill.md) |

### `/bato-ui`

Get a UI component: pick one of the 20 saved 21st.dev components, search/install from the live 21st.dev catalog, or generate a new one.

**Run:**

```text
/bato-ui I need an OTP verification screen
```

| You want | Skill it loads |
|---|---|
| Pick a saved component (20 ready components with preview) | [`21st-dev/SKILL.md`](21st-dev/SKILL.md) (table "Saved components") |
| Search / install from the live 21st.dev catalog | [`21st-dev/skills/21st-cli-use/SKILL.md`](21st-dev/skills/21st-cli-use/SKILL.md) |
| Generate a new component with 21st AI | [`21st-dev/skills/21st-ai/SKILL.md`](21st-dev/skills/21st-ai/SKILL.md) |
| Build a full page/section in this project | [`21st-dev/skills/21st-ui-build/SKILL.md`](21st-dev/skills/21st-ui-build/SKILL.md) |
| Show me several design directions | [`21st-dev/skills/21st-ui-explore/SKILL.md`](21st-dev/skills/21st-ui-explore/SKILL.md) |
| Review existing UI | [`21st-dev/skills/21st-ui-review/SKILL.md`](21st-dev/skills/21st-ui-review/SKILL.md) |
| Publish a component / theme | [`21st-dev/skills/21st-registry/SKILL.md`](21st-dev/skills/21st-registry/SKILL.md) + [`21st-dev/skills/21st-design-sync/SKILL.md`](21st-dev/skills/21st-design-sync/SKILL.md) |

### `/bato-mobile`

Flutter apps (BLoC/Cubit, clean code, API pipeline, navigation, offline sync) plus native iOS/Android and React Native.

**Run:**

```text
/bato-mobile build the login feature with BLoC
```

| You want | Skill it loads |
|---|---|
| New Flutter feature (end to end) | [`programming/mobile/skills/feature-development.md`](programming/mobile/skills/feature-development.md) + [`programming/mobile/skills/feature-prompt.md`](programming/mobile/skills/feature-prompt.md) |
| BLoC / Cubit, providers scoping | [`programming/mobile/skills/bloc-patterns.md`](programming/mobile/skills/bloc-patterns.md) + [`programming/mobile/skills/bloc-provider-scoping.md`](programming/mobile/skills/bloc-provider-scoping.md) |
| Clean code, Strict Six rules | [`programming/mobile/skills/clean-code-and-refactoring.md`](programming/mobile/skills/clean-code-and-refactoring.md) + [`programming/mobile/skills/coding-standards.md`](programming/mobile/skills/coding-standards.md) |
| API calls, forms → API | [`programming/mobile/skills/api-pipeline.md`](programming/mobile/skills/api-pipeline.md) + [`programming/mobile/skills/form-api-pipeline.md`](programming/mobile/skills/form-api-pipeline.md) |
| Navigation, multi-screen flows | [`programming/mobile/skills/navigation-patterns.md`](programming/mobile/skills/navigation-patterns.md) + [`programming/mobile/skills/multi-screen-flow.md`](programming/mobile/skills/multi-screen-flow.md) |
| Offline-first / sync | [`programming/mobile/references/offline-sync-architecture.md`](programming/mobile/references/offline-sync-architecture.md) |
| Errors, logging, debugging | [`programming/mobile/skills/error-handling-and-resilience.md`](programming/mobile/skills/error-handling-and-resilience.md) + [`programming/mobile/skills/logging-and-debugging.md`](programming/mobile/skills/logging-and-debugging.md) |
| Performance, widget rebuilds | [`programming/mobile/skills/performance-and-memory.md`](programming/mobile/skills/performance-and-memory.md) + [`programming/mobile/skills/widget-efficiency.md`](programming/mobile/skills/widget-efficiency.md) |
| Arabic / RTL | [`design/skills/rtl-arabic.md`](design/skills/rtl-arabic.md) |
| Figma → Flutter | [`design/skills/figma-to-flutter.md`](design/skills/figma-to-flutter.md) + [`design/skills/figma-widget-mapping.md`](design/skills/figma-widget-mapping.md) |
| Native iOS / Android / React Native | [`programming/mobile/skills/ios-application-dev.md`](programming/mobile/skills/ios-application-dev.md) / [`programming/mobile/skills/android-native-dev.md`](programming/mobile/skills/android-native-dev.md) / [`programming/mobile/skills/react-native-dev.md`](programming/mobile/skills/react-native-dev.md) |
| Review after finishing a feature | [`programming/mobile/skills/post-feature-review.md`](programming/mobile/skills/post-feature-review.md) |
| Anything else mobile | [`programming/mobile/skill.md`](programming/mobile/skill.md) |

### `/bato-web`

Fullstack web: Next.js, rendering/caching, SEO and AI-crawler (GEO) audits, headless CMS, WordPress and WooCommerce.

**Run:**

```text
/bato-web audit the SEO of the marketing site
```

| You want | Skill it loads |
|---|---|
| Fullstack web, SSR/SSG, caching headers | [`programming/web/skills/web-development.md`](programming/web/skills/web-development.md) |
| Next.js PR review | [`programming/web/skills/nextjs-pr-review.md`](programming/web/skills/nextjs-pr-review.md) |
| Technical SEO / AI crawlers (GEO) | [`programming/web/skills/technical-seo-geo-audit.md`](programming/web/skills/technical-seo-geo-audit.md) + [`programming/web/skills/seo-content-optimization.md`](programming/web/skills/seo-content-optimization.md) |
| Headless CMS, content model, editorial flow | [`programming/web/skills/headless-cms-content-modeling.md`](programming/web/skills/headless-cms-content-modeling.md) + [`programming/web/skills/editorial-workflow-roles.md`](programming/web/skills/editorial-workflow-roles.md) |
| WordPress theme / plugin | [`programming/web/skills/wordpress-theme-plugin-development.md`](programming/web/skills/wordpress-theme-plugin-development.md) + [`programming/review-and-security/skills/wp-guard/SKILL.md`](programming/review-and-security/skills/wp-guard/SKILL.md) |
| WooCommerce | [`programming/review-and-security/skills/woo-guard/SKILL.md`](programming/review-and-security/skills/woo-guard/SKILL.md) |
| Anything else web | [`programming/web/skill.md`](programming/web/skill.md) |

### `/bato-design`

UI/UX design work: doctrine, critique, design systems and tokens, atomic components, color and typography, wireframes, Figma, brand.

**Run:**

```text
/bato-design create a color palette and tokens for the app
```

| You want | Skill it loads |
|---|---|
| House rules for any design work | [`design/skills/design-doctrine.md`](design/skills/design-doctrine.md) |
| UI/UX design, heuristics, critique | [`design/skills/ui-ux-design.md`](design/skills/ui-ux-design.md) + [`design/skills/design-critique.md`](design/skills/design-critique.md) |
| Design system & tokens | [`design/skills/design-systems.md`](design/skills/design-systems.md) + [`design/skills/design-tokens.md`](design/skills/design-tokens.md) |
| Atomic components (atoms → templates) | [`design/skills/ux-ui-atoms.md`](design/skills/ux-ui-atoms.md) … [`design/skills/ux-ui-templates.md`](design/skills/ux-ui-templates.md) |
| Color, contrast, typography | [`design/skills/color-palette-tuning.md`](design/skills/color-palette-tuning.md) + [`design/skills/color-theory.md`](design/skills/color-theory.md) + [`design/skills/typography.md`](design/skills/typography.md) |
| Wireframes, user flows | [`design/skills/wireframing.md`](design/skills/wireframing.md) |
| Figma | [`design/skills/figma.md`](design/skills/figma.md) + [`design/skills/figma-mcp-mapping.md`](design/skills/figma-mcp-mapping.md) |
| Brand, logo, banners, posters | [`design/skills/brand-theme-guidelines.md`](design/skills/brand-theme-guidelines.md) + [`design/skills/logo-creation.md`](design/skills/logo-creation.md) + [`design/skills/poster-canvas-design.md`](design/skills/poster-canvas-design.md) |
| Arabic / RTL | [`design/skills/rtl-arabic.md`](design/skills/rtl-arabic.md) |
| Anything else design | [`design/skill.md`](design/skill.md) |

### `/bato-arch`

Architecture and system design: boundaries, layering, scaling, monolith vs microservices, patterns, ADRs, interactive Floorplan codebase maps, and Archify HTML diagrams.

**Run:**

```text
/bato-arch draw the architecture of the payment flow
```

| You want | Skill it loads |
|---|---|
| Map a codebase as an interactive architecture graph | [`programming/core-and-devops/skills/floorplan/SKILL.md`](programming/core-and-devops/skills/floorplan/SKILL.md) |
| Draw a diagram (architecture, sequence, ERD, workflow, lifecycle, timeline) as HTML | [`programming/core-and-devops/skills/archify/SKILL.md`](programming/core-and-devops/skills/archify/SKILL.md) |
| Software architecture, boundaries, layering | [`programming/core-and-devops/skills/software-architecture.md`](programming/core-and-devops/skills/software-architecture.md) + [`programming/core-and-devops/skills/solid-clean-architecture.md`](programming/core-and-devops/skills/solid-clean-architecture.md) |
| System design, scaling, capacity | [`programming/core-and-devops/skills/system-design.md`](programming/core-and-devops/skills/system-design.md) |
| Monolith vs microservices | [`programming/core-and-devops/skills/monolith-vs-microservices.md`](programming/core-and-devops/skills/monolith-vs-microservices.md) |
| Design patterns | [`programming/core-and-devops/skills/design-patterns.md`](programming/core-and-devops/skills/design-patterns.md) |
| Record a decision (ADR) | [`programming/core-and-devops/skills/architecture-decision-records.md`](programming/core-and-devops/skills/architecture-decision-records.md) |
| Worked case studies | [`programming/core-and-devops/references/system-design-solutions/`](programming/core-and-devops/references/system-design-solutions/) |

### `/bato-devops`

Engineering process: TDD, systematic debugging, verification before "done", plans, git/worktrees, CI/CD, integration/load/E2E tests, production readiness.

**Run:**

```text
/bato-devops this test fails only on CI, find the root cause
```

| You want | Skill it loads |
|---|---|
| TDD / writing tests | [`programming/core-and-devops/skills/test-driven-development.md`](programming/core-and-devops/skills/test-driven-development.md) + [`programming/core-and-devops/skills/testing.md`](programming/core-and-devops/skills/testing.md) |
| Bug / failing test | [`programming/core-and-devops/skills/systematic-debugging.md`](programming/core-and-devops/skills/systematic-debugging.md) |
| Before saying done | [`programming/core-and-devops/skills/verification-before-completion.md`](programming/core-and-devops/skills/verification-before-completion.md) |
| Plan, then execute | [`programming/core-and-devops/skills/writing-plans.md`](programming/core-and-devops/skills/writing-plans.md) + [`programming/core-and-devops/skills/executing-plans.md`](programming/core-and-devops/skills/executing-plans.md) |
| Git, commits, worktrees | [`programming/core-and-devops/skills/git-version-control.md`](programming/core-and-devops/skills/git-version-control.md) + [`programming/core-and-devops/skills/using-git-worktrees.md`](programming/core-and-devops/skills/using-git-worktrees.md) |
| CI/CD pipelines | [`programming/core-and-devops/skills/devops-cicd.md`](programming/core-and-devops/skills/devops-cicd.md) |
| Integration / load / E2E tests | [`programming/core-and-devops/skills/integration-api-testing.md`](programming/core-and-devops/skills/integration-api-testing.md) + [`programming/core-and-devops/skills/performance-load-testing.md`](programming/core-and-devops/skills/performance-load-testing.md) + [`programming/core-and-devops/skills/e2e-testing-playwright.md`](programming/core-and-devops/skills/e2e-testing-playwright.md) |
| Production readiness | [`programming/core-and-devops/skills/production-readiness-review.md`](programming/core-and-devops/skills/production-readiness-review.md) |
| Clean code | [`programming/core-and-devops/skills/clean-code.md`](programming/core-and-devops/skills/clean-code.md) |
| Anything else | [`programming/core-and-devops/skill.md`](programming/core-and-devops/skill.md) |

### `/bato-review`

Review code after it is written: clean-code / test / docs guards, two-model debate PR review, PR babysitting until merge, Laravel and Next.js review.

**Run:**

```text
/bato-review run the guards on my last change
```

| You want | Skill it loads |
|---|---|
| Just wrote/changed code: clean-code pass | [`programming/review-and-security/skills/clean-code-guard/SKILL.md`](programming/review-and-security/skills/clean-code-guard/SKILL.md) |
| Tests written/changed | [`programming/review-and-security/skills/test-guard/SKILL.md`](programming/review-and-security/skills/test-guard/SKILL.md) |
| Docs written/changed | [`programming/review-and-security/skills/docs-guard/SKILL.md`](programming/review-and-security/skills/docs-guard/SKILL.md) |
| Deep PR review (two models debate) | [`programming/review-and-security/skills/debate-review/SKILL.md`](programming/review-and-security/skills/debate-review/SKILL.md) |
| Keep a PR moving until merge | [`programming/review-and-security/skills/babysit-pr/SKILL.md`](programming/review-and-security/skills/babysit-pr/SKILL.md) |
| Laravel PR scorecard | [`programming/backend/skills/code-review.md`](programming/backend/skills/code-review.md) |
| Next.js PR | [`programming/web/skills/nextjs-pr-review.md`](programming/web/skills/nextjs-pr-review.md) |
| UI review | [`21st-dev/skills/21st-ui-review/SKILL.md`](21st-dev/skills/21st-ui-review/SKILL.md) + [`programming/frontend/skills/ui-review-loop/SKILL.md`](programming/frontend/skills/ui-review-loop/SKILL.md) |
| Receiving review comments | [`programming/core-and-devops/skills/receiving-code-review.md`](programming/core-and-devops/skills/receiving-code-review.md) |
| Everything in this area | [`programming/review-and-security/skill.md`](programming/review-and-security/skill.md) |

### `/bato-security`

Security: full codebase audit (Cloudflare method), injection checks, backend/Next.js security review, auth and permissions, WordPress/WooCommerce.

**Run:**

```text
/bato-security audit this repo
```

| You want | Skill it loads |
|---|---|
| Full codebase security audit | [`programming/review-and-security/skills/security-audit/SKILL.md`](programming/review-and-security/skills/security-audit/SKILL.md) |
| SQLi / XSS / injection quick check | [`programming/core-and-devops/references/bug-injection-sql-xss.md`](programming/core-and-devops/references/bug-injection-sql-xss.md) |
| Backend security review | [`programming/backend/references/review-security.md`](programming/backend/references/review-security.md) |
| Auth & permissions | [`programming/backend/skills/authentication-authorization.md`](programming/backend/skills/authentication-authorization.md) |
| Next.js security | [`programming/web/references/review-nextjs-security.md`](programming/web/references/review-nextjs-security.md) |
| WordPress / WooCommerce security | [`programming/review-and-security/skills/wp-guard/SKILL.md`](programming/review-and-security/skills/wp-guard/SKILL.md) + [`programming/review-and-security/skills/woo-guard/SKILL.md`](programming/review-and-security/skills/woo-guard/SKILL.md) |

### `/bato-delegate`

Hand implementation to another AI CLI (Codex, Claude Code, Cursor, Aider, OpenCode, Copilot, ...), then review its diff yourself.

**Run:**

```text
/bato-delegate have Codex write the tests for services/billing
```

| You want | Skill it loads |
|---|---|
| First time: choose which CLI handles which work | [`ai-and-modern-tools/skills/delegate/delegate-setup/SKILL.md`](ai-and-modern-tools/skills/delegate/delegate-setup/SKILL.md) |
| Codex / Claude Code / Cursor / Aider / OpenCode / Antigravity / Copilot / ... | `ai-and-modern-tools/skills/delegate/<cli>-delegate/SKILL.md` (list in ai-and-modern-tools/skills/delegate/README.md) |
| Split work across parallel subagents | [`programming/core-and-devops/skills/subagent-driven-development.md`](programming/core-and-devops/skills/subagent-driven-development.md) |

### `/bato-office`

Create or edit Word, Excel, PowerPoint and PDF files; organize invoices and files.

**Run:**

```text
/bato-office turn this report into a PowerPoint deck
```

| You want | Skill it loads |
|---|---|
| Word (.docx) | [`documents-and-office/skills/docx.md`](documents-and-office/skills/docx.md) |
| Excel (.xlsx) | [`documents-and-office/skills/xlsx.md`](documents-and-office/skills/xlsx.md) |
| PowerPoint (.pptx) | [`documents-and-office/skills/pptx.md`](documents-and-office/skills/pptx.md) |
| PDF | [`documents-and-office/skills/pdf.md`](documents-and-office/skills/pdf.md) |
| Invoices / file organizing | [`documents-and-office/skills/invoice-organizer.md`](documents-and-office/skills/invoice-organizer.md) + [`documents-and-office/skills/file-organizer.md`](documents-and-office/skills/file-organizer.md) |

### `/bato-comms`

Specs, tickets, "grill me" interviews, executive/incident emails, client emails, technical writing and changelogs.

**Run:**

```text
/bato-comms write a spec for the notifications feature
```

| You want | Skill it loads |
|---|---|
| Write a spec / PRD | [`communication-and-emails/skills/to-spec.md`](communication-and-emails/skills/to-spec.md) |
| Spec → tickets | [`communication-and-emails/skills/to-tickets.md`](communication-and-emails/skills/to-tickets.md) |
| Interview me before building (grill me) | [`communication-and-emails/skills/grill-me.md`](communication-and-emails/skills/grill-me.md) |
| Executive / incident email | [`communication-and-emails/skills/executive-tech-email.md`](communication-and-emails/skills/executive-tech-email.md) |
| Client or professional email | [`communication-and-emails/skills/client-communication.md`](communication-and-emails/skills/client-communication.md) + [`communication-and-emails/skills/professional-email-writing.md`](communication-and-emails/skills/professional-email-writing.md) |
| Docs, technical writing, changelog | [`communication-and-emails/skills/technical-writing.md`](communication-and-emails/skills/technical-writing.md) + [`communication-and-emails/skills/changelog-generator.md`](communication-and-emails/skills/changelog-generator.md) |
| Anything else | [`communication-and-emails/skill.md`](communication-and-emails/skill.md) |

### `/bato-ai`

AI tooling: prompt engineering, LLM integration, MCP servers, creating or improving skills and their routes, automation, mentoring/quizzes, explaining a diff.

**Run:**

```text
/bato-ai build an MCP server for our Jira
```

| You want | Skill it loads |
|---|---|
| Prompt engineering | [`ai-and-modern-tools/skills/prompt-engineering.md`](ai-and-modern-tools/skills/prompt-engineering.md) |
| Integrate an LLM in an app | [`ai-and-modern-tools/skills/llm-integration.md`](ai-and-modern-tools/skills/llm-integration.md) |
| Build an MCP server | [`ai-and-modern-tools/skills/mcp-builder.md`](ai-and-modern-tools/skills/mcp-builder.md) |
| Create a new skill | [`ai-and-modern-tools/skills/skill-creator.md`](ai-and-modern-tools/skills/skill-creator.md) |
| Automation / workflows | [`ai-and-modern-tools/skills/ai-automation.md`](ai-and-modern-tools/skills/ai-automation.md) + [`ai-and-modern-tools/skills/workflow-automation.md`](ai-and-modern-tools/skills/workflow-automation.md) |
| Learn / mentor me / quiz me | [`ai-and-modern-tools/skills/mentor.md`](ai-and-modern-tools/skills/mentor.md) |
| Explain a diff | [`ai-and-modern-tools/skills/explain-the-diff.md`](ai-and-modern-tools/skills/explain-the-diff.md) |
| Anything else | [`ai-and-modern-tools/skill.md`](ai-and-modern-tools/skill.md) |

### `/bato-pro`

Professional skills: project planning, time management, decisions, problem solving, leadership, teamwork, tailored CV.

**Run:**

```text
/bato-pro help me plan this project in two-week milestones
```

| You want | Skill it loads |
|---|---|
| Project plan, time management | [`professional-skills/skills/project-management.md`](professional-skills/skills/project-management.md) + [`professional-skills/skills/time-management.md`](professional-skills/skills/time-management.md) |
| Decision making, critical thinking, problem solving | [`professional-skills/skills/decision-making.md`](professional-skills/skills/decision-making.md) + [`professional-skills/skills/problem-solving.md`](professional-skills/skills/problem-solving.md) |
| Leadership, teamwork | [`professional-skills/skills/leadership.md`](professional-skills/skills/leadership.md) + [`professional-skills/skills/teamwork.md`](professional-skills/skills/teamwork.md) |
| CV / resume | [`professional-skills/skills/tailored-resume-generator.md`](professional-skills/skills/tailored-resume-generator.md) |
| Anything else | [`professional-skills/skill.md`](professional-skills/skill.md) |

## Imported skill packs — how to run them

These packs are copied unchanged from upstream. Most of them need nothing installed. Some ship scripts, and those need the tools listed below.

### 21st.dev (`/bato-ui`) — [`21st-dev/SKILL.md`](21st-dev/SKILL.md)

| Skill | What it does | Run it like | Needs |
|---|---|---|---|
| Saved components (`21st-dev/components/<name>/`) | 20 ready React/shadcn components. Each one has `prompt.md` (code + integration steps) and `preview.png`. | `/bato-ui add the kanban board component to the projects page` | A shadcn + Tailwind + TypeScript project |
| [`21st-cli-use`](21st-dev/skills/21st-cli-use/SKILL.md) | Search, install and pull code from the 21st.dev catalog | `/bato-ui search 21st for a pricing table and install the best one` | `npx @21st-dev/cli` |
| [`21st-ai`](21st-dev/skills/21st-ai/SKILL.md) | Generate a new component with 21st AI | `/bato-ui generate a glassmorphism login card with 21st AI` | 21st account with AI credits |
| [`21st-ui-build`](21st-dev/skills/21st-ui-build/SKILL.md) | Build a full page/section in your project using 21st parts | `/bato-ui build the landing page hero + features + pricing` | 21st CLI |
| [`21st-ui-explore`](21st-dev/skills/21st-ui-explore/SKILL.md) | Show several design directions before building | `/bato-ui show me 3 directions for the dashboard` | 21st CLI |
| [`21st-ui-review`](21st-dev/skills/21st-ui-review/SKILL.md) | Review existing UI and suggest fixes | `/bato-ui review the settings page` | — |
| [`21st-registry`](21st-dev/skills/21st-registry/SKILL.md) | Publish your component/theme/template to 21st | `/bato-ui publish our Button to 21st` | 21st API key (`API_KEY_21ST`) |
| [`21st-design-sync`](21st-dev/skills/21st-design-sync/SKILL.md) | Sync your design tokens/theme with 21st | `/bato-ui publish our theme to 21st` | 21st API key |

### Archify (`/bato-arch`) — [`programming/core-and-devops/skills/archify/SKILL.md`](programming/core-and-devops/skills/archify/SKILL.md)

Draws architecture, workflow, sequence, data-flow, lifecycle/state, ERD, class, tree, timeline and waterfall diagrams as a standalone interactive HTML file. It checks the diagram before delivering it.
**Run:** `/bato-arch draw a sequence diagram of the login flow from the code`. **Needs:** Node.js (it runs `node bin/archify.mjs` from the skill folder). Output goes to `.archify/<type>-<slug>-<time>/`.

### Floorplan (`/bato-arch`) — [`programming/core-and-devops/skills/floorplan/SKILL.md`](programming/core-and-devops/skills/floorplan/SKILL.md)

Maps a codebase into an interactive graph of its parts, files, routes, and connections. **Run:** `/bato-arch map this codebase`. **Needs:** Node.js 18+.

### Delegate pack (`/bato-delegate`) — [`ai-and-modern-tools/skills/delegate/`](ai-and-modern-tools/skills/delegate/README.md)

Your agent stays the orchestrator. Another CLI writes the code, and your agent reviews the diff and commits.

1. Run once: `/bato-delegate set up my fleet`. This loads [`delegate-setup`](ai-and-modern-tools/skills/delegate/delegate-setup/SKILL.md), which finds the CLIs you have installed and suggests lanes such as `feature`, `tests` and `ui`. It writes the config only after you approve.
2. Then: `/bato-delegate have Codex implement the refactor in services/billing` (or `--lane tests`).

One skill per CLI: `agy`, `aider`, `claude`, `cline`, `codex` (+ `codex-background`), `commandcode`, `copilot`, `cursor`, `grok`, `kimi`, `muse`, `omp`, `opencode`, `pi`, `qoder`, `vibe`, `warp`, `zcode` → `ai-and-modern-tools/skills/delegate/<cli>-delegate/SKILL.md`.
**Needs:** Node 18+, plus the CLI you delegate to.

### Guards (`/bato-review`) — [`programming/review-and-security/`](programming/review-and-security/skill.md)

Instruction-only checklists. Nothing to install. Run them after writing code.

| Skill | What it checks | Run it like |
|---|---|---|
| [`clean-code-guard`](programming/review-and-security/skills/clean-code-guard/SKILL.md) | Clean Code, SOLID, DRY/KISS/YAGNI, common LLM mistakes | `/bato-review run clean-code-guard on my last change` |
| [`test-guard`](programming/review-and-security/skills/test-guard/SKILL.md) | Test quality (Jest, PHPUnit, pytest, LLM apps) | `/bato-review run test-guard on tests/Feature` |
| [`docs-guard`](programming/review-and-security/skills/docs-guard/SKILL.md) | README, docstrings, API docs, changelog | `/bato-review run docs-guard on README.md` |
| [`wp-guard`](programming/review-and-security/skills/wp-guard/SKILL.md) | WordPress plugin/theme/block code | `/bato-web run wp-guard on the plugin` |
| [`woo-guard`](programming/review-and-security/skills/woo-guard/SKILL.md) | WooCommerce orders, checkout, HPOS, money | `/bato-web run woo-guard on the checkout changes` |

### PR review (`/bato-review`)

| Skill | What it does | Run it like | Needs |
|---|---|---|---|
| [`debate-review`](programming/review-and-security/skills/debate-review/SKILL.md) | Two models review the PR and argue over findings, then post only the agreed ones | `/bato-review debate-review PR #42` | Node 18+, `gh`/`glab`/`az` logged in, the delegate pack |
| [`babysit-pr`](programming/review-and-security/skills/babysit-pr/SKILL.md) | Reads review threads, fixes, replies and re-checks CI until the PR can be merged | `/bato-review babysit PR #42` | `gh` or `glab` logged in, `jq` |

### Security audit (`/bato-security`) — [`security-audit`](programming/review-and-security/skills/security-audit/SKILL.md)

Cloudflare's method: map the code, hunt by attack class, confirm each finding, then write a report. **Run:** `/bato-security audit this repo` or `/bato-security audit only the auth module`. **Needs:** nothing extra.

### UI review loop (`/bato-frontend`) — [`ui-review-loop`](programming/frontend/skills/ui-review-loop/SKILL.md)

Records the agent testing your UI in a browser (video + DOM timeline + network). You review and annotate the recording on a local page, and the agent fixes from your notes.
**Run:** `/bato-frontend run ui-review-loop on the signup flow`. **Needs:** Node 22+ and the `agent-browser` CLI.

## Every other skill

The commands cover the common tasks. The full list (380 files, one line each, with links) is [`catalog.md`](catalog.md). Run any skill there by naming it, e.g. `read .bato/design/skills/logo-creation.md and make 3 logo concepts`.

Every area has the same layout:

```
<area>/skill.md       index of the area
<area>/skills/        how-to guides (one task each)
<area>/references/    checklists, templates, deep dives
```

## Repository layout

```
commands/                    slash commands (/bato /bato-md /bato-backend ...)
21st-dev/                    components/<name>/{prompt.md,preview.png} + skills/ (from github.com/21st-dev/skill)
programming/
  backend/ frontend/ mobile/ web/ core-and-devops/
  review-and-security/       guard-skills + review-skills + cloudflare security-audit
design/  ai-and-modern-tools/  documents-and-office/  communication-and-emails/  professional-skills/
scripts/                     bato-lint, sync-to-ide, build-catalog, check-links
```

## Scripts

```bash
node scripts/sync-to-ide.mjs /path/to/project            # install into a project
node scripts/sync-to-ide.mjs --global                    # install for your user (~/.bato, ~/.claude, ~/.codex, ~/.gemini)
node scripts/sync-to-ide.mjs /path/to/project --dry-run  # preview only
node scripts/bato-lint.mjs /path/to/project              # check Laravel/Flutter/comment rules (PHP + Dart)
node scripts/build-catalog.mjs                           # rebuild catalog.md after adding/removing skills
node scripts/check-links.mjs                             # make sure every internal link works
```

For a project install, `sync-to-ide.mjs` copies the bundle to `.bato/`, installs commands for Claude Code, Cursor, Windsurf, Copilot and Gemini CLI, and adds shared instruction entry points for Claude Code (`CLAUDE.md`), Codex/Copilot (`AGENTS.md`), Cursor (`.cursorrules`), Windsurf (`.windsurfrules`), Copilot (`.github/copilot-instructions.md`) and Gemini CLI (`GEMINI.md`). With `--global`, it installs the shared rules for Claude Code, Codex and Gemini CLI. All entry points use the same policy; none defines Claude-only rules. Existing user files are preserved unless `--force` is passed, in which case a `.bato-backup` copy is kept.

## Adding things

- **New skill:** put it in `<area>/skills/`, add one row to `<area>/skill.md` (and to the matching `commands/bato-<name>.md` if people should reach it from a command), then run `node scripts/build-catalog.mjs`.
- **New 21st.dev component:** follow "Adding a new component" in [`21st-dev/SKILL.md`](21st-dev/SKILL.md).
- **New personal trap:** add a row to *My personal traps* in [`commands/bato-md.md`](commands/bato-md.md).

## Sources of imported skills

| Skill | Source |
|---|---|
| `21st-dev/skills/` | [21st-dev/skill](https://github.com/21st-dev/skill) |
| `programming/core-and-devops/skills/archify/` | [tt-a1i/archify](https://github.com/tt-a1i/archify) |
| `ai-and-modern-tools/skills/delegate/` | [amElnagdy/delegate-skills](https://github.com/amElnagdy/delegate-skills) |
| `programming/review-and-security/skills/{clean-code,test,docs,wp,woo}-guard/` | [amElnagdy/guard-skills](https://github.com/amElnagdy/guard-skills) |
| `programming/review-and-security/skills/{debate-review,babysit-pr}/` | [amElnagdy/review-skills](https://github.com/amElnagdy/review-skills) |
| `programming/frontend/skills/ui-review-loop/` | [amElnagdy/ui-review-loop](https://github.com/amElnagdy/ui-review-loop) |
| `programming/review-and-security/skills/security-audit/` | [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) |

Each imported pack keeps its own LICENSE. Update packs from their upstream source instead of editing them by hand.
