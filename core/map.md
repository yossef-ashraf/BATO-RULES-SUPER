# BATO Rules Super — 1-Page Architecture Map

Read this file first (Hop 1) to locate the exact domain(s) and section(s) for any task. You may combine **multiple domains** and **multiple sections** in a single task.

## Core (Brain & Safety)
- [`core/task-router/SKILL.md`](task-router/SKILL.md) — Autonomous Ask-vs-Understand intake & multi-domain routing protocol
- [`commands/bato-craft.md`](../commands/bato-craft.md) — Daily Design & Software Craft (`/bato-craft`: Next.js/TS, Figma-to-Code, Simplicity, Vitest/Playwright, Manager-Ready PR)
- [`commands/bato-md.md`](../commands/bato-md.md) — 38 mandatory traps checklist (check before acting; warn with `⚠️ /bato-md: #N`)
- [`core/catalog.md`](catalog.md) — Auto-generated full index of every skill file (fallback search)

## 1. Software (`domains/software/`)
Umbrella index: [`domains/software/skill.md`](../domains/software/skill.md)

| Section | Index | Command | Scope |
|---|---|---|---|
| **Backend** | [`domains/software/backend/skill.md`](../domains/software/backend/skill.md) | `/bato-backend` | Laravel/PHP, REST APIs, auth, DB design, migrations, SQL perf, transactions, queues, Redis, webhooks, multi-tenancy, money/ledgers |
| **Frontend** | [`domains/software/frontend/skill.md`](../domains/software/frontend/skill.md) | `/bato-frontend` | React architecture, state (Zustand/Redux/React Query), responsive CSS, Core Web Vitals, a11y, UI review loop |
| **UI Components (21st.dev)** | [`domains/software/ui-21st-dev/SKILL.md`](../domains/software/ui-21st-dev/SKILL.md) | `/bato-ui` | 20 ready shadcn/Tailwind components + live 21st.dev CLI search, AI generation, page building, UI review |
| **Mobile** | [`domains/software/mobile/skill.md`](../domains/software/mobile/skill.md) | `/bato-mobile` | Flutter (BLoC/Cubit, clean code, API pipeline, navigation, offline sync), native iOS/Android, React Native |
| **Web** | [`domains/software/web/skill.md`](../domains/software/web/skill.md) | `/bato-web` | Next.js, SSR/SSG/caching, Technical SEO & AI-crawler GEO audits, headless CMS, WordPress, WooCommerce |
| **Testing & QA** | [`domains/software/testing/skill.md`](../domains/software/testing/skill.md) | `/bato-testing` | Playwright (TS/JS & Python), Cypress 15.x, 50 QA skills, E2E reviewer/debugger, QA Patrol, Playwright Audit, Robot Framework, Unit Test generation, ISTQB & Selenium |
| **Core, Architecture & DevOps** | [`domains/software/core-and-devops/skill.md`](../domains/software/core-and-devops/skill.md) | `/bato-arch`, `/bato-devops` | Software/system architecture, UML/ERD/API Floorplan, Archify HTML diagrams, Floorplan codebase maps, ADRs, TDD, systematic debugging, Git/worktrees, CI/CD, verification |
| **Review & Security** | [`domains/software/review-and-security/skill.md`](../domains/software/review-and-security/skill.md) | `/bato-review`, `/bato-security` | Clean-code/test/docs/WP/Woo guards, two-model debate PR review, babysit PR, Cloudflare security audit, pre-push review |

## 2. Design (`domains/design/`)
| Section | Index | Command | Scope |
|---|---|---|---|
| **Design** | [`domains/design/skill.md`](../domains/design/skill.md) | `/bato-design` | Design doctrine, UI/UX critique, design systems & tokens, atomic components, color & typography, wireframes, Figma/MCP, brand/logos, Arabic RTL |

## 3. Content Writing & Review (`domains/content-and-review/`)
Umbrella index: [`domains/content-and-review/skill.md`](../domains/content-and-review/skill.md)

| Section | Index | Command | Scope |
|---|---|---|---|
| **Documents & Office** | [`domains/content-and-review/documents-and-office/skill.md`](../domains/content-and-review/documents-and-office/skill.md) | `/bato-office` | Word (`.docx`), Excel (`.xlsx`), PowerPoint (`.pptx`), PDF, invoice & file organizing |
| **Communication & Emails** | [`domains/content-and-review/communication-and-emails/skill.md`](../domains/content-and-review/communication-and-emails/skill.md) | `/bato-comms` | Use cases, specs/PRDs, tickets, grill-me interviews, client & executive emails, technical writing, operational playbooks, changelogs |
| **Professional Skills** | [`domains/content-and-review/professional-skills/skill.md`](../domains/content-and-review/professional-skills/skill.md) | `/bato-pro` | Project management, time management, decision making, problem solving, leadership, teamwork, tailored resume/CV |

## 4. AI & Automation (`domains/ai-and-automation/`) — Supporting Domain
| Section | Index | Command | Scope |
|---|---|---|---|
| **AI & Automation** | [`domains/ai-and-automation/skill.md`](../domains/ai-and-automation/skill.md) | `/bato-ai`, `/bato-delegate` | Prompt engineering, LLM integration, MCP servers, skill creation, workflow automation, mentoring/quizzes, diff explanation, multi-CLI delegation |
