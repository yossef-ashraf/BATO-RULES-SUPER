# BATO Rules Super — AI Agent Operating Instructions (AGENTS.md)

This repository contains **BATO Rules Super**, the enterprise AI engineering governance system. Every coding agent (Codex, Antigravity, Cursor, Claude Code, GitHub Copilot, Windsurf, Aider) working in this workspace must follow this protocol.

---

## ⚡ Step 0: Immediate Intent Routing (MANDATORY)

Before writing any code or answering technical questions, identify the user's intent and read the corresponding authoritative skill file:

| If the user task involves... | Load this Skill File immediately: |
|---|---|
| **Laravel, PHP Backend, Controllers, Services, APIs** | [`programming/backend/skills/api-development.md`](programming/backend/skills/api-development.md) & [`programming/backend/skills/coding-standards.md`](programming/backend/skills/coding-standards.md) |
| **Database Schemas, Migrations, Normalization, 3NF** | [`programming/backend/skills/database-design.md`](programming/backend/skills/database-design.md) & [`programming/backend/skills/safe-database-migrations.md`](programming/backend/skills/safe-database-migrations.md) |
| **SQL Performance, N+1 Queries, EXPLAIN, Indexing** | [`programming/backend/skills/sql-query-optimization.md`](programming/backend/skills/sql-query-optimization.md) & [`programming/backend/skills/indexing-strategy.md`](programming/backend/skills/indexing-strategy.md) |
| **Transactions, Concurrency, Locking, Deadlocks** | [`programming/backend/skills/transactions-and-concurrency.md`](programming/backend/skills/transactions-and-concurrency.md) |
| **Background Jobs, Distributed Queues, Workers** | [`programming/backend/skills/background-jobs-queues.md`](programming/backend/skills/background-jobs-queues.md) |
| **Caching Strategies, Cache-Aside, Redis, TTL** | [`programming/backend/skills/caching-strategies.md`](programming/backend/skills/caching-strategies.md) |
| **Idempotent Webhook Processing Pipeline** | [`programming/backend/providers/idempotent-webhooks-pipeline.md`](programming/backend/providers/idempotent-webhooks-pipeline.md) |
| **Multi-Tenancy & Data Isolation Patterns** | [`programming/backend/providers/multi-tenancy-isolation.md`](programming/backend/providers/multi-tenancy-isolation.md) |
| **Financial Ledger (Double-Entry Accounting)** | [`programming/backend/providers/financial-transactions-ledger.md`](programming/backend/providers/financial-transactions-ledger.md) |
| **Code Review, PR Review, Pre-push Scorecard** | [`programming/backend/skills/code-review.md`](programming/backend/skills/code-review.md) & [`programming/backend/providers/pr-review-report-template.md`](programming/backend/providers/pr-review-report-template.md) |
| **React / shadcn / Tailwind UI Components (20 Gallery)** | [`programming/frontend/skill.md`](programming/frontend/skill.md) & [`programming/frontend/components/`](programming/frontend/components/) |
| **21st.dev Component Search, Install, AI Generation** | [`programming/frontend/skills/21st-dev/21st-cli-use/SKILL.md`](programming/frontend/skills/21st-dev/21st-cli-use/SKILL.md) & [`programming/frontend/skills/21st-dev/21st-ai/SKILL.md`](programming/frontend/skills/21st-dev/21st-ai/SKILL.md) |
| **Responsive CSS Layouts (Grid, Flexbox, Container)** | [`programming/frontend/skills/responsive-css-layout.md`](programming/frontend/skills/responsive-css-layout.md) |
| **Frontend State Management (Zustand, React Query)** | [`programming/frontend/skills/frontend-state-management.md`](programming/frontend/skills/frontend-state-management.md) |
| **Core Web Vitals Optimization (LCP, INP, CLS)** | [`programming/frontend/skills/web-performance-core-web-vitals.md`](programming/frontend/skills/web-performance-core-web-vitals.md) |
| **Web Accessibility (WCAG 2.1 AA, ARIA, Focus)** | [`programming/frontend/skills/web-accessibility-a11y.md`](programming/frontend/skills/web-accessibility-a11y.md) |
| **Playwright Browser End-to-End Testing** | [`programming/frontend/skills/webapp-testing.md`](programming/frontend/skills/webapp-testing.md) |
| **Flutter Clean Architecture, BLoC/Cubit, Strict 6** | [`programming/mobile/skills/bloc-patterns.md`](programming/mobile/skills/bloc-patterns.md) & [`programming/mobile/skills/clean-code-and-refactoring.md`](programming/mobile/skills/clean-code-and-refactoring.md) |
| **Flutter Offline-First Sync & Outbox Architecture** | [`programming/mobile/providers/offline-sync-architecture.md`](programming/mobile/providers/offline-sync-architecture.md) |
| **Flutter Arabic / RTL Layout Standards** | [`design/skills/rtl-arabic.md`](design/skills/rtl-arabic.md) |
| **Next.js App Router, SSR, Server Actions** | [`programming/web/skills/nextjs-pr-review.md`](programming/web/skills/nextjs-pr-review.md) |
| **Technical SEO, AI Crawler GEO Audits, Schema** | [`programming/web/skills/technical-seo-geo-audit.md`](programming/web/skills/technical-seo-geo-audit.md) |
| **Software Architecture, TDD Workflows, CI/CD** | [`programming/core-and-devops/skills/software-architecture.md`](programming/core-and-devops/skills/software-architecture.md) & [`programming/core-and-devops/skills/unit-testing-tdd.md`](programming/core-and-devops/skills/unit-testing-tdd.md) |
| **UI/UX Design, Design Doctrine, Wireframing** | [`design/skills/ui-ux-design.md`](design/skills/ui-ux-design.md) & [`design/skills/design-doctrine.md`](design/skills/design-doctrine.md) |
| **Atomic Design Tokens (Atoms, Molecules, Organisms)** | [`design/skills/ux-ui-atoms.md`](design/skills/ux-ui-atoms.md), [`ux-ui-molecules.md`](design/skills/ux-ui-molecules.md) & [`ux-ui-organisms.md`](design/skills/ux-ui-organisms.md) |
| **Color Contrast Verification (WCAG AA/AAA)** | [`design/skills/color-palette-tuning.md`](design/skills/color-palette-tuning.md) & [`design/scripts/contrast.mjs`](design/scripts/contrast.mjs) |
| **Word Document Generation (.docx)** | [`documents-and-office/skills/docx.md`](documents-and-office/skills/docx.md) |
| **Excel Spreadsheet Generation (.xlsx)** | [`documents-and-office/skills/xlsx.md`](documents-and-office/skills/xlsx.md) |
| **PowerPoint Deck Generation (.pptx)** | [`documents-and-office/skills/pptx.md`](documents-and-office/skills/pptx.md) |
| **PDF Documents & Invoices** | [`documents-and-office/skills/pdf.md`](documents-and-office/skills/pdf.md) & [`documents-and-office/skills/invoice-organizer.md`](documents-and-office/skills/invoice-organizer.md) |
| **Technical Specifications & PRDs** | [`communication-and-emails/skills/to-spec.md`](communication-and-emails/skills/to-spec.md) |
| **Convert Spec to Jira/GitHub Tickets** | [`communication-and-emails/skills/to-tickets.md`](communication-and-emails/skills/to-tickets.md) |
| **Executive Tech Emails & Incident Dispatches** | [`communication-and-emails/skills/executive-tech-email.md`](communication-and-emails/skills/executive-tech-email.md) |
| **MCP Server Development & Tooling** | [`ai-and-modern-tools/skills/mcp-builder.md`](ai-and-modern-tools/skills/mcp-builder.md) |
| **Prompt Engineering & LLM Integration** | [`ai-and-modern-tools/skills/prompt-engineering.md`](ai-and-modern-tools/skills/prompt-engineering.md) & [`ai-and-modern-tools/skills/llm-integration.md`](ai-and-modern-tools/skills/llm-integration.md) |

---

## 🔒 Mandatory Golden Rules

1. **Zero Comments in Production Code:** Code must be expressive and self-documenting. Never leave inline comments or trivial docblocks. (Enforced by [`scripts/bato-lint.mjs`](scripts/bato-lint.mjs)).
2. **Layered Isolation (Backend):**
   - Controllers: FormRequest validation only (`$request->validated()`, NEVER `$request->all()`).
   - Services: Pure business logic. NEVER call `Model::where()` or manage DB transactions.
   - Repositories: All database queries and transactions live here.
3. **Flutter State Management:** Strictly BLoC/Cubit. ZERO `setState()` calls. ZERO raw `print()` statements.
4. **Double-Yes Push Gate:** NEVER push or merge code to remote without asking the user twice and receiving two explicit confirmations.
5. **Validation:** Run `node scripts/bato-lint.mjs` before finishing any implementation task.
