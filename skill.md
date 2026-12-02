---
name: bato-rules
description: >-
  BATO Rules Super — autonomous engineering, testing, design, and content skills
  router. Read core/task-router/SKILL.md and core/map.md first to ask when
  unclear or autonomously select one or multiple domains and sections across
  Software, Design, Content & Review, and AI & Automation.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "5.0.0"
---

# BATO Rules Super

One autonomous router, clean 3-tier folder tree (`core/` → `domains/` → `commands/`).

## 1. Always Start with the Brain (`core/`)

Read [`core/task-router/SKILL.md`](core/task-router/SKILL.md) and [`core/map.md`](core/map.md):
- **Unclear request?** Ask first (*"إنت محتاج إيه بالضبط؟"* / *"What do you need?"*).
- **Clear request?** Understand it autonomously, inspect the repo if needed, and combine **multiple domains** and **multiple sections** without asking redundant questions.
- **Traps gate:** Check [`commands/bato-md.md`](commands/bato-md.md) before acting and warn with `⚠️ /bato-md: #N`.

## 2. Commands

| Command | Domain / Use it for |
|---|---|
| [`/bato`](commands/bato.md) | Autonomous intake & multi-domain routing; list commands on request |
| [`/bato-craft`](commands/bato-craft.md) | ⭐ Daily Design & Software Craft (Next.js/TS, Figma-to-Code, Simplicity, Vitest/Playwright, Manager-Ready PR) |
| [`/bato-md`](commands/bato-md.md) | ⚠️ Warnings: check a plan, a file or the current diff against 38 traps |
| [`/bato-backend`](commands/bato-backend.md) | Software → Backend (Laravel/PHP, APIs, auth, DB, SQL, queues, caching, webhooks, money) |
| [`/bato-frontend`](commands/bato-frontend.md) | Software → Frontend (React, state, CSS, performance, a11y, UI review loop) |
| [`/bato-ui`](commands/bato-ui.md) | Software → 21st.dev (20 saved components + search/install/generate) |
| [`/bato-mobile`](commands/bato-mobile.md) | Software → Mobile (Flutter, BLoC/Cubit, offline sync, native, React Native) |
| [`/bato-web`](commands/bato-web.md) | Software → Web (Next.js, SEO/GEO, headless CMS, WordPress, WooCommerce) |
| [`/bato-testing`](commands/bato-testing.md) | Software → Testing & QA (Playwright TS/Python, Cypress, 50 QA skills, E2E reviewer/debugger, QA Patrol, Audit, Robot Framework, Unit Tests, ISTQB) |
| [`/bato-arch`](commands/bato-arch.md) | Software → Architecture, UML/ERD/API Floorplan, Archify diagrams, Floorplan maps |
| [`/bato-devops`](commands/bato-devops.md) | Software → Core & DevOps (TDD, debugging, verification, plans, git, CI/CD) |
| [`/bato-review`](commands/bato-review.md) | Software → Review (guards, debate PR review, babysit PR, pre-push review) |
| [`/bato-security`](commands/bato-security.md) | Software → Security audit, injection, auth/permissions |
| [`/bato-design`](commands/bato-design.md) | Design (UI/UX, design system, tokens, color, Figma, brand, RTL) |
| [`/bato-office`](commands/bato-office.md) | Content & Review → Documents & Office (docx, xlsx, pptx, pdf) |
| [`/bato-comms`](commands/bato-comms.md) | Content & Review → Communication & Emails (use cases, specs, tickets, emails, technical writing, playbooks) |
| [`/bato-pro`](commands/bato-pro.md) | Content & Review → Professional Skills (planning, decisions, leadership, CV) |
| [`/bato-ai`](commands/bato-ai.md) | AI & Automation (prompts, LLMs, MCP, skill authoring, automation, mentoring) |
| [`/bato-delegate`](commands/bato-delegate.md) | AI & Automation → Delegate work to another AI CLI and review its diff |

No slash commands in your tool? Say "use bato-testing" (or any command name) and read `commands/bato-<name>.md`.

## 3. Domain Map (3-Hop Structure)

```text
core/
  task-router/SKILL.md   Autonomous intake & multi-domain routing skill
  map.md                 1-page map of all domains & sections
  catalog.md             Auto-generated full file index
domains/
  software/              backend | frontend | ui-21st-dev | mobile | web | testing | core-and-devops | review-and-security
  design/                UI/UX, design systems, tokens, Figma, brand, RTL
  content-and-review/    documents-and-office | communication-and-emails | professional-skills
  ai-and-automation/     prompts, LLMs, MCP, skill creator, delegate pack
```

Full interactive map: [`core/map.md`](core/map.md) · Full catalog: [`core/catalog.md`](core/catalog.md).
