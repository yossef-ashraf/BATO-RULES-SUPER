---
name: bato-task-router
description: >-
  Core autonomous intent-discovery and multi-domain routing skill for BATO Rules
  Super. Teaches any AI agent when to ask the user first vs. when to infer from
  the task and repository, how to combine multiple categories (Software, Design,
  Content & Review, AI & Automation) and multiple sections inside them, and how
  to load only the exact needed skills in 3 hops without bloating context.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "5.0.0"
---

# Core Skill: Autonomous Task Discovery & Multi-Domain Routing

This is the **primary brain skill** of BATO Rules Super. Every AI agent reading `AGENTS.md` or running `/bato` follows this protocol before writing code, designing UI, testing, reviewing, or authoring content.

---

## 1. Ask vs. Understand Gate (متى تسأل ومتى تفهم وتختار لوحدك؟)

Never guess blindly, and never waste the user's time with obvious questions.

| Situation | Required Action |
|---|---|
| **Empty or vague request** (e.g., `/bato`, "ظبطلي المشروع", "اعمل صفحة جديدة") | **Ask FIRST** — one crisp question in the user's language: *"إنت محتاج إيه بالضبط؟ اوصفلي المهمة أو النتيجة اللي عايز توصلها"* / *"What do you need? Describe the task or target outcome."* |
| **Stack or layer can be verified from the repo** (e.g., Laravel vs. Next.js vs. Flutter, Playwright vs. Cypress) | **Inspect the repository first** (`package.json`, `composer.json`, `pubspec.yaml`, `playwright.config.*`, `cypress.config.*`) instead of asking the user to spell out their stack. |
| **Clear, specific task** (e.g., "ابني API للـ refunds مع migration آمن واختبارات Playwright ووثيقة تشغيل") | **Understand & route autonomously** — do NOT ask redundant intake questions; decompose the task immediately and pick every matching category and section yourself. |
| **Real ambiguity that changes deliverables** (e.g., UX design only vs. full code implementation; diagram only vs. production refactor) | **Ask ONE focused disambiguation question** offering the concrete choices + *"Not sure — choose for me."* |

---

## 2. Intent Decomposition & Multi-Category Selection

A single user task frequently spans **multiple categories** AND **multiple sections** inside a category. Never restrict yourself to a single folder when the deliverable requires more than one discipline.

### The 3 Primary Domains (+ 1 Supporting Domain)

1. **`domains/software/` (البرمجة والسوفت وير)**
   - `backend/` — Laravel/PHP, APIs, auth, DB schema, migrations, SQL, queues, caching, webhooks, money
   - `frontend/` — React, state, CSS layout, performance, a11y, UI review loop
   - `ui-21st-dev/` — 21 saved 21st.dev components + 21st CLI / AI / UI build & review
   - `mobile/` — Flutter, BLoC/Cubit, offline sync, native iOS/Android, React Native
   - `web/` — Next.js, SEO/GEO audits, headless CMS, WordPress, WooCommerce
   - `testing/` — Playwright (TS/JS & Python), Cypress, QA Strategy/50 QA Skills, E2E Review & Debug, QA Patrol, Playwright Audit, Robot Framework, Unit Test Generation, ISTQB & Selenium
   - `core-and-devops/` — Architecture, UML/ERD/Floorplan/Archify diagrams, TDD, systematic debugging, CI/CD, Git, verification
   - `review-and-security/` — Clean-code/test/docs/WP/Woo guards, PR debate review, babysit PR, security audit, pre-push review
2. **`domains/design/` (التصميم)**
   - UI/UX doctrine, design critique, design systems, tokens, color, typography, wireframes, Figma, brand, Arabic/RTL
3. **`domains/content-and-review/` (كتابة المحتوى ومراجعته)**
   - `domains/content-and-review/documents-and-office/` — Word (`.docx`), Excel (`.xlsx`), PowerPoint (`.pptx`), PDF, invoices, file organizing
   - `domains/content-and-review/communication-and-emails/` — Use cases (`UC_XXXX`), specs/PRDs, tickets, grill-me interviews, client/executive emails, technical writing, operational playbooks, changelogs
   - `domains/content-and-review/professional-skills/` — Project planning, time management, decisions, problem solving, leadership, teamwork, tailored CV
4. **`domains/ai-and-automation/` (أدوات الـ AI والوكلاء — تصنيف داعم)**
   - Prompts, LLM integration, MCP servers, skill creation, workflow automation, mentoring, multi-CLI delegation (`delegate/`)

### Multi-Domain Combination Examples

| Task | Autonomous Selection |
|---|---|
| "صمم شاشة Checkout ونفذها بـ 21st.dev واربطها بـ API محمي واكتب لها E2E tests" | `design` + `software/ui-21st-dev` + `software/frontend` + `software/backend` + `software/testing` + `software/review-and-security` |
| "اعمل مسقط معماري للـ API وUML وERD واكتب دليل تشغيل للفريق" | `software/core-and-devops` + `content-and-review/communication-and-emails` |
| "راجع اختبارات Playwright الفلاكي وحسّن الـ SEO وأداء الصفحة" | `software/testing` + `software/web` + `software/frontend` |
| "اعمل عرض PowerPoint لخطة المشروع وايميل رسمي للعميل" | `content-and-review/documents-and-office` + `content-and-review/professional-skills` + `content-and-review/communication-and-emails` |

---

## 3. The 3-Hop Zero-Bloat Loading Rule

Never dump entire folders into your context window. Always reach the exact skill files in **3 hops**:

1. **Hop 1 — Map:** Read [`core/map.md`](../map.md) (one-page overview of all domains and sections).
2. **Hop 2 — Section Index:** Read `skill.md` (or `SKILL.md`) of **only the selected section(s)**.
3. **Hop 3 — Targeted Skills + Traps Gate:**
   - Load **only** the specific `skills/*.md` (or nested `SKILL.md`) files whose scope directly covers a requirement in the user's request.
   - Load `references/` only when a selected skill explicitly points to them or you need their checklist/template.
   - Always check [`commands/bato-md.md`](../../commands/bato-md.md) before acting and warn the user with **`⚠️ /bato-md: #N`** before violating any matching trap.
   - Fallback: If nothing in the selected section index fits, search [`core/catalog.md`](../catalog.md) using the task's nouns and verbs (inspect 1–3 matches).

---

## 4. Routing Transparency & Execution Contract

Before executing a non-trivial task:
1. State your routing plan in **1–2 concise lines** (selected domains, sections, and key skill files).
2. Execute following all loaded skills and quality gates (tests first when coding, root-cause debugging, double-yes push gate).
3. Verify with real command output before reporting completion.
