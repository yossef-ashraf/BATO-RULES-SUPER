---
name: bato-rules
description: >-
  Universal Engineering Governance Bundle and Fast Router for AI Coding Agents.
  ALWAYS load this file FIRST at the start of any programming, UI design, document,
  communication, architecture, or code-review task to route to the exact skill.
  Triggers: automatically triggers on all coding, refactoring, API building, UI styling,
  bug fixing, database design, Flutter development, PR review, or documentation tasks.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "3.5.0"
  category: Engineering Standards
---

# BATO Rules — AI Gateway & Fast Router

## 1. AI Agent Mandatory Execution Protocol

When answering or executing any user request, follow this exact 4-step protocol:

1. **Step 1 — Identify User Intent & Domain:** Match the user prompt against the **Fast-Path Intent Matrix** below.
2. **Step 2 — Load Exact Skill File(s):** Read ONLY the specific skill file(s) mapped to that intent. Do NOT guess or invent code rules.
3. **Step 3 — Apply Universal Quality Gates:**
   - Adhere strictly to [`core-rules.md`](core-rules.md) (Layered boundaries, zero comments in code, self-documenting code).
   - If writing backend code, ensure Controllers only validate, Services hold business logic, Repositories handle queries.
   - If writing Flutter code, strictly use BLoC/Cubit; never use `setState()` or raw `print()`.
4. **Step 4 — Verification:** Run `node scripts/bato-lint.mjs` before claiming completion.

---

## 2. Universal Fast-Path Intent Matrix (Instant Router)

Consult this table to immediately identify the exact skill file for any request:

| User Intent / Keywords in Prompt | Action Domain | Exact File to Read |
|---|---|---|
| **Laravel / API / Controller / Service / Repository** | Backend | [`programming/backend/skills/api-development.md`](programming/backend/skills/api-development.md) & [`programming/backend/skills/coding-standards.md`](programming/backend/skills/coding-standards.md) |
| **Database Schema / Migration / 3NF / Normalization** | Backend Persistence | [`programming/backend/skills/database-design.md`](programming/backend/skills/database-design.md) & [`programming/backend/skills/safe-database-migrations.md`](programming/backend/skills/safe-database-migrations.md) |
| **SQL Query / N+1 Problem / EXPLAIN / Indexes** | Database Performance | [`programming/backend/skills/sql-query-optimization.md`](programming/backend/skills/sql-query-optimization.md) & [`programming/backend/skills/indexing-strategy.md`](programming/backend/skills/indexing-strategy.md) |
| **Transactions / Locks / Concurrency / Deadlocks** | Backend Concurrency | [`programming/backend/skills/transactions-and-concurrency.md`](programming/backend/skills/transactions-and-concurrency.md) |
| **Background Jobs / Queues / Workers / Redis** | Distributed Jobs | [`programming/backend/skills/background-jobs-queues.md`](programming/backend/skills/background-jobs-queues.md) |
| **Caching / Cache-Aside / TTL / Stampede** | Caching Architecture | [`programming/backend/skills/caching-strategies.md`](programming/backend/skills/caching-strategies.md) |
| **Idempotent Webhooks Pipeline** | Reliability Architecture | [`programming/backend/providers/idempotent-webhooks-pipeline.md`](programming/backend/providers/idempotent-webhooks-pipeline.md) |
| **Multi-Tenancy & Data Isolation** | Enterprise Architecture | [`programming/backend/providers/multi-tenancy-isolation.md`](programming/backend/providers/multi-tenancy-isolation.md) |
| **Double-Entry Financial Accounting Ledger** | FinTech Architecture | [`programming/backend/providers/financial-transactions-ledger.md`](programming/backend/providers/financial-transactions-ledger.md) |
| **Code Review / PR Review / Pre-push Scorecard** | Code Quality | [`programming/backend/skills/code-review.md`](programming/backend/skills/code-review.md) & [`programming/backend/providers/pr-review-report-template.md`](programming/backend/providers/pr-review-report-template.md) |
| **React / shadcn / Tailwind UI Components** | Frontend UI | [`programming/frontend/skill.md`](programming/frontend/skill.md) & [`programming/frontend/components/`](programming/frontend/components/) |
| **21st.dev Component Search / CLI / AI Generation** | Frontend 21st | [`programming/frontend/skills/21st-dev/21st-cli-use/SKILL.md`](programming/frontend/skills/21st-dev/21st-cli-use/SKILL.md) & [`programming/frontend/skills/21st-dev/21st-ai/SKILL.md`](programming/frontend/skills/21st-dev/21st-ai/SKILL.md) |
| **Responsive Layout / CSS Grid / Flexbox** | Frontend CSS | [`programming/frontend/skills/responsive-css-layout.md`](programming/frontend/skills/responsive-css-layout.md) |
| **Frontend State / Zustand / React Query / Optimistic** | Frontend State | [`programming/frontend/skills/frontend-state-management.md`](programming/frontend/skills/frontend-state-management.md) |
| **Core Web Vitals / LCP / INP / CLS / Bundle Audit** | Frontend Performance | [`programming/frontend/skills/web-performance-core-web-vitals.md`](programming/frontend/skills/web-performance-core-web-vitals.md) |
| **Accessibility (a11y) / WCAG 2.1 AA / ARIA** | Frontend A11y | [`programming/frontend/skills/web-accessibility-a11y.md`](programming/frontend/skills/web-accessibility-a11y.md) |
| **End-to-End Browser Testing / Playwright** | Frontend Testing | [`programming/frontend/skills/webapp-testing.md`](programming/frontend/skills/webapp-testing.md) |
| **Flutter Architecture / BLoC / Cubit / Strict Six** | Mobile Flutter | [`programming/mobile/skills/bloc-patterns.md`](programming/mobile/skills/bloc-patterns.md) & [`programming/mobile/skills/clean-code-and-refactoring.md`](programming/mobile/skills/clean-code-and-refactoring.md) |
| **Flutter Offline-First Sync & Outbox Queue** | Mobile Architecture | [`programming/mobile/providers/offline-sync-architecture.md`](programming/mobile/providers/offline-sync-architecture.md) |
| **Flutter Navigation / Deep Linking / Multi-Screen** | Mobile Navigation | [`programming/mobile/skills/navigation-patterns.md`](programming/mobile/skills/navigation-patterns.md) & [`programming/mobile/skills/multi-screen-flow.md`](programming/mobile/skills/multi-screen-flow.md) |
| **Flutter Arabic / RTL Layout Standards** | Mobile RTL | [`design/skills/rtl-arabic.md`](design/skills/rtl-arabic.md) |
| **Next.js App Router / SSR / Server Actions PR** | Fullstack Web | [`programming/web/skills/nextjs-pr-review.md`](programming/web/skills/nextjs-pr-review.md) |
| **Technical SEO / AI Crawler GEO Audits / Sitemap** | Technical SEO | [`programming/web/skills/technical-seo-geo-audit.md`](programming/web/skills/technical-seo-geo-audit.md) |
| **Software Architecture / System Design / TDD** | Core & DevOps | [`programming/core-and-devops/skills/software-architecture.md`](programming/core-and-devops/skills/software-architecture.md) & [`programming/core-and-devops/skills/unit-testing-tdd.md`](programming/core-and-devops/skills/unit-testing-tdd.md) |
| **Bug Blueprints (SQLi, Memory Leaks, Race Conditions)** | Debugging | [`programming/core-and-devops/providers/debugging-report.md`](programming/core-and-devops/providers/debugging-report.md) & [`programming/core-and-devops/providers/bug-race-conditions.md`](programming/core-and-devops/providers/bug-race-conditions.md) |
| **UI/UX Design / Design Doctrine / Wireframing** | UI/UX Design | [`design/skills/ui-ux-design.md`](design/skills/ui-ux-design.md) & [`design/skills/design-doctrine.md`](design/skills/design-doctrine.md) |
| **Atomic Design Tokens / Atoms / Molecules / Organisms** | Design Systems | [`design/skills/ux-ui-atoms.md`](design/skills/ux-ui-atoms.md), [`ux-ui-molecules.md`](design/skills/ux-ui-molecules.md) & [`ux-ui-organisms.md`](design/skills/ux-ui-organisms.md) |
| **Color Contrast (WCAG) / Theme Palette Tuning** | Color Systems | [`design/skills/color-palette-tuning.md`](design/skills/color-palette-tuning.md) & [`design/scripts/contrast.mjs`](design/scripts/contrast.mjs) |
| **Figma MCP / Figma to Flutter / Widget Mapping** | Figma Tooling | [`design/skills/figma-mcp-mapping.md`](design/skills/figma-mcp-mapping.md) & [`design/skills/figma-to-flutter.md`](design/skills/figma-to-flutter.md) |
| **Word Document Generation (.docx)** | Office / Docs | [`documents-and-office/skills/docx.md`](documents-and-office/skills/docx.md) |
| **Excel Spreadsheet Generation (.xlsx)** | Office / Docs | [`documents-and-office/skills/xlsx.md`](documents-and-office/skills/xlsx.md) |
| **PowerPoint Deck Generation (.pptx)** | Office / Docs | [`documents-and-office/skills/pptx.md`](documents-and-office/skills/pptx.md) |
| **PDF Generation & Invoicing** | Office / Docs | [`documents-and-office/skills/pdf.md`](documents-and-office/skills/pdf.md) & [`documents-and-office/skills/invoice-organizer.md`](documents-and-office/skills/invoice-organizer.md) |
| **Technical Spec / PRD / User Stories** | Communications | [`communication-and-emails/skills/to-spec.md`](communication-and-emails/skills/to-spec.md) |
| **Convert Spec to Actionable Tickets** | Communications | [`communication-and-emails/skills/to-tickets.md`](communication-and-emails/skills/to-tickets.md) |
| **Executive Tech Emails / Outage & Incident Updates** | Communications | [`communication-and-emails/skills/executive-tech-email.md`](communication-and-emails/skills/executive-tech-email.md) |
| **Grill-Me Architectural Interview** | Planning & Consensus | [`communication-and-emails/skills/grill-me.md`](communication-and-emails/skills/grill-me.md) |
| **MCP Server Development & Building** | AI Tooling | [`ai-and-modern-tools/skills/mcp-builder.md`](ai-and-modern-tools/skills/mcp-builder.md) |
| **Advanced Prompt Engineering & LLM Integration** | AI Engineering | [`ai-and-modern-tools/skills/prompt-engineering.md`](ai-and-modern-tools/skills/prompt-engineering.md) & [`ai-and-modern-tools/skills/llm-integration.md`](ai-and-modern-tools/skills/llm-integration.md) |
| **LangSmith Tracing & Observability** | AI Observability | [`ai-and-modern-tools/skills/langsmith-fetch.md`](ai-and-modern-tools/skills/langsmith-fetch.md) |
| **Task Delegation Across CLI Agents** | Agent Tooling | [`ai-and-modern-tools/skills/task-delegation.md`](ai-and-modern-tools/skills/task-delegation.md) |

---

## 3. Domain Master Categories

If your task spans multiple topics, enter through the domain category router:

1. **Programming Master:** [`programming/skill.md`](programming/skill.md)
   - Backend: [`programming/backend/skill.md`](programming/backend/skill.md)
   - Frontend & 20 UI Components: [`programming/frontend/skill.md`](programming/frontend/skill.md)
   - Mobile & Flutter: [`programming/mobile/skill.md`](programming/mobile/skill.md)
   - Fullstack Web & SEO: [`programming/web/skill.md`](programming/web/skill.md)
   - Core DevOps & Architecture: [`programming/core-and-devops/skill.md`](programming/core-and-devops/skill.md)
2. **Design & UI/UX:** [`design/skill.md`](design/skill.md)
3. **Documents & Office (Word/Excel/PowerPoint/PDF):** [`documents-and-office/skill.md`](documents-and-office/skill.md)
4. **Communication, Tickets & Specs:** [`communication-and-emails/skill.md`](communication-and-emails/skill.md)
5. **AI, Prompts & MCP Tooling:** [`ai-and-modern-tools/skill.md`](ai-and-modern-tools/skill.md)
6. **Professional & Soft Skills:** [`professional-skills/skill.md`](professional-skills/skill.md)

---

## 4. Rule Precedence & Absolute Gates

When executing tasks, apply this strict precedence order:

1. **Explicit user instructions** for the current task.
2. **Safety, privacy, and security constraints** (never expose keys, tokens, or private customer data).
3. **Core BATO Engineering Standards** ([`core-rules.md`](core-rules.md)).
4. **The specific domain skill**.
5. **The Double-Yes Push Protocol:** NEVER run `git push` or open a pull request without two explicit confirmations from the user.

---

## 5. Automated Governance & Verification

- **Automated Linter:** Run `node scripts/bato-lint.mjs` to verify zero comments, proper layering, and Flutter rules.
- **Multi-IDE Synchronizer:** Run `node scripts/sync-to-ide.mjs` to sync rules into Cursor, Copilot, Windsurf, or Claude Code.
- **Full Inventory:** Master directory of all skills, components, and providers is in [`catalog.md`](catalog.md).
