---
description: Autonomous BATO router. Asks what you need when unclear, or understands the task and selects one or multiple domains and sections across Software, Design, Content & Review, and AI & Automation.
argument-hint: [task or "list commands"]
---

# /bato — Autonomous Multi-Domain Router

**Task:** $ARGUMENTS

All paths are relative to the BATO root (the folder that contains `AGENTS.md`; in a project installed with `scripts/sync-to-ide.mjs` it is `.bato/`).

- **User asks to list/show commands** → print the command table below and stop.
- **Otherwise** → execute the core routing skill in [`core/task-router/SKILL.md`](../core/task-router/SKILL.md) using [`core/map.md`](../core/map.md).

## Quick Execution Protocol

1. **Read [`core/task-router/SKILL.md`](../core/task-router/SKILL.md) and [`core/map.md`](../core/map.md).**
2. **Ask vs. Understand:**
   - If `$ARGUMENTS` is empty or vague → ask **first**: *"إنت محتاج إيه بالضبط؟ اوصفلي المهمة أو النتيجة اللي عايز توصلها"* / *"What do you need? Describe the task or goal."*
   - If `$ARGUMENTS` is clear → understand it autonomously (inspect the repository for stack details when helpful) and skip unnecessary intake questions.
3. **Multi-Domain & Multi-Section Selection:** Choose **1 or more domains** (`domains/software/`, `domains/design/`, `domains/content-and-review/`, `domains/ai-and-automation/`) and **1 or more sections** inside each domain.
4. **3-Hop Load + Traps Gate:** Announce your routing plan briefly, check [`commands/bato-md.md`](bato-md.md), read `skill.md` of the selected section(s), and load only the exact `skills/*.md` needed.

## All Commands

| Command | Domain / Scope |
|---|---|
| `/bato` | Autonomous intake & multi-domain router |
| `/bato-craft` | ⭐ Daily Design & Software Engineering Craft (Next.js, TS, Figma-to-Code, Simplicity, Vitest/Playwright, Manager-Ready PR) |
| `/bato-md` | ⚠️ Warn about 38 usual mistakes (check a plan, file, or diff) |
| `/bato-backend` | Software → Backend (Laravel/PHP, APIs, auth, DB, SQL, queues, caching, webhooks, money) |
| `/bato-frontend` | Software → Frontend (React, state, CSS layout, performance, a11y, UI review loop) |
| `/bato-ui` | Software → 21st.dev UI components & CLI |
| `/bato-mobile` | Software → Mobile (Flutter, BLoC/Cubit, offline sync, native iOS/Android, React Native) |
| `/bato-web` | Software → Web (Next.js, SEO/GEO, headless CMS, WordPress, WooCommerce) |
| `/bato-testing` | Software → Testing & QA (Playwright TS/Python, Cypress 15.x, 50 QA skills, E2E reviewer/debugger, QA Patrol, Playwright Audit, Robot Framework, Unit Tests, ISTQB) |
| `/bato-arch` | Software → Architecture, UML/ERD/API Floorplan, Archify diagrams, Floorplan maps, ADRs |
| `/bato-devops` | Software → Core & DevOps (TDD, debugging, verification, plans, git, CI/CD) |
| `/bato-review` | Software → Review (clean-code/test/docs guards, PR debate review, babysit PR, pre-push review) |
| `/bato-security` | Software → Security audit, injection/auth/permission checks |
| `/bato-design` | Design (UI/UX, design system, tokens, color, typography, Figma, brand, RTL) |
| `/bato-office` | Content & Review → Documents & Office (Word, Excel, PowerPoint, PDF) |
| `/bato-comms` | Content & Review → Communication & Emails (use cases, specs, tickets, emails, technical writing, playbooks) |
| `/bato-pro` | Content & Review → Professional Skills (planning, decisions, leadership, CV) |
| `/bato-ai` | AI & Automation (prompts, LLMs, MCP servers, skill authoring, automation, mentoring) |
| `/bato-delegate` | AI & Automation → Delegate implementation to another AI CLI |
