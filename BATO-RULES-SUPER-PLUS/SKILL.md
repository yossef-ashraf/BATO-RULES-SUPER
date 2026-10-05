---
name: bato-rules
description: A working-standards and skills bundle organized in six categories (Programming, documents-and-office, communication-and-emails, Design, ai-and-modern-tools, professional-skills). The Programming category is further subdivided into Backend, Frontend, Mobile, Web, and core-and-devops. Each category has skills/ plus providers/ templates. Load at the start of any task and route to the category skill.md then the sub-skill for the phase and stack so work passes review the first time.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "3.3.0"
  category: Engineering Standards
---

# BATO Rules Super Plus

One bundle, **six categories**. The **Programming** category is modularly subdivided into specialized domains (**Backend, Frontend, Mobile, Web, core-and-devops**).

Every category and subcategory maintains the same pair of folders:
- `skills/` — instructions the agent loads
- `providers/` — checklists, contracts, and report templates (read when the skill says so)

| Category | Index | What lives there |
|----------|-------|------------------|
| **Programming** | `programming/skill.md` | Subdivided into Backend, Frontend, Mobile, Web, and core-and-devops |
| **documents-and-office** | `documents-and-office/skill.md` | Microsoft Word (docx), Excel (xlsx), PowerPoint (pptx), Adobe PDF, Invoice Organizer |
| **communication-and-emails** | `communication-and-emails/skill.md` | Email, business comms, technical writing, docs, clients, requirements, grill-me, specs, changelog |
| **Design** | `design/skill.md` | UI/UX, web, responsive, design systems, canvas, themes, brand guidelines, Figma, plus Flutter RTL/a11y |
| **ai-and-modern-tools** | `ai-and-modern-tools/skill.md` | MCP Builder, LangSmith, Composio automation, prompts, coding tools, AI review, CLI delegate |
| **professional-skills** | `professional-skills/skill.md` | Problem solving, critical thinking, time, teamwork, leadership, project management, decision making |

Load **`skill.md` in the category / subcategory**, then only the sub-skills that match the task.

---

## The golden rule

**If you are not sure — ask. Do not invent.** Any business rule, condition, or edge case that
is not written in the ticket or visible in the code is confirmed with the task owner before it
is implemented. Never present an assumption as a fact.

## The PR / push gate (hard rule — never bypass)

Never run `git push`, `gh pr create`, `gh pr merge`, or open / update / merge a pull request
on your own initiative. To do any of these:

1. **Ask directly** — a clear yes/no question naming exactly what you want to do (which branch,
   which base, which PR).
2. Wait for an explicit **yes** from the task owner.
3. **Ask a second time** to confirm.
4. Proceed only after a second explicit **yes**.

Any single "no", silence, hesitation, or an answer about something else = **do not proceed**.
Never treat "the work is done" or "looks good" as approval to push or open a PR.

Detail: `programming/core-and-devops/skills/git-version-control.md`.

---

## ⚡ The Mandatory 7-Phase Universal Engineering Loop (إلزامي في كل مهمة)

1. **Analysis & Spec:**
   - Restate ticket, list files to touch, search for existing code, state assumptions (`SKILLS-analysis`, `grill-me`, `to-spec`).
2. **Worktree Isolation (Optional but recommended):**
   - Isolate feature branch using worktrees (`using-git-worktrees`).
3. **TDD First (مرحلة التيست الإلزامية):**
   - **Write the failing test first** before writing any implementation code (`test-driven-development`).
4. **Strict Standard Implementation (مرحلة البرمجة):**
   - Implement within layered architecture, zero comments, FormRequest validation, enums (`SKILLS-coding`, `frontend-development`, Flutter Strict Six).
5. **Systematic Debugging (عند أي عطل):**
   - When encountering failures, apply the 4-step root-cause process before proposing fixes (`systematic-debugging`).
6. **Verification Before Completion (التحقق القاطع بالأدلة):**
   - **MANDATORY:** Run tests/linters, capture command output, and verify before claiming work is done (`verification-before-completion`).
7. **Code Review & Pre-Push (مرحلة المراجعة):**
   - Strip comments (`SKILLS-comment-cleanup`), self-review & scorecard (`SKILLS-review`), evaluate reviewer feedback rigorously (`receiving-code-review`), and pass through the **PR Double-Yes Gate**.

---

## Route by category then skill

### 1. Programming — Backend (`programming/backend/`)

| Topic | Skill | Path |
|-------|-------|------|
| Backend Development | `backend-development` | `programming/backend/skills/backend-development.md` |
| API Development & REST Design | `api-development` | `programming/backend/skills/api-development.md` |
| REST API Design Standards | `rest-api-design` | `programming/backend/skills/rest-api-design.md` |
| API Validation & RFC 7807 Errors | `api-validation-error-handling` | `programming/backend/skills/api-validation-error-handling.md` |
| Database Design | `database-design` | `programming/backend/skills/database-design.md` |
| Indexing Strategy (B-Tree, GIN, Partial) | `indexing-strategy` | `programming/backend/skills/indexing-strategy.md` |
| Safe Database Migrations (Zero Downtime) | `safe-database-migrations` | `programming/backend/skills/safe-database-migrations.md` |
| Schema Design & Normalization (1-3NF) | `schema-design-normalization` | `programming/backend/skills/schema-design-normalization.md` |
| SQL Query Optimization & EXPLAIN | `sql-query-optimization` | `programming/backend/skills/sql-query-optimization.md` |
| Transactions, Concurrency & Deadlocks | `transactions-and-concurrency` | `programming/backend/skills/transactions-and-concurrency.md` |
| Authentication, JWT & RBAC/ABAC | `authentication-authorization` | `programming/backend/skills/authentication-authorization.md` |
| Background Jobs, Queues & Retries | `background-jobs-queues` | `programming/backend/skills/background-jobs-queues.md` |
| Caching Strategies & Stampede Protection | `caching-strategies` | `programming/backend/skills/caching-strategies.md` |
| Ticket & Bug Analysis | `SKILLS-analysis` | `programming/backend/skills/skills-analysis.md` |
| Laravel / PHP Coding Standards | `SKILLS-coding` | `programming/backend/skills/skills-coding.md` |
| Comment Cleanup | `SKILLS-comment-cleanup` | `programming/backend/skills/skills-comment-cleanup.md` |
| Enterprise Data Modeling & Architecture | `SKILLS-data-modeling` | `programming/backend/skills/skills-data-modeling.md` |
| Enterprise Data Architect Standards | `enterprise-data-architect` | `programming/backend/skills/enterprise-data-architect.md` |
| Code Review (Self, PR, Pre-push) | `SKILLS-review` | `programming/backend/skills/skills-review.md` |


Review & Security templates: `programming/backend/providers/REVIEW-*.md`.
Enterprise Architecture Blueprints:
- Idempotent Webhooks Pipeline: [`idempotent-webhooks-pipeline.md`](file:///D:/Repository/Codex/sandbox/BATO-RULES-SUPER/BATO-RULES-SUPER-PLUS/programming/backend/providers/idempotent-webhooks-pipeline.md)
- Multi-Tenancy & Data Isolation: [`multi-tenancy-isolation.md`](file:///D:/Repository/Codex/sandbox/BATO-RULES-SUPER/BATO-RULES-SUPER-PLUS/programming/backend/providers/multi-tenancy-isolation.md)
- Double-Entry Financial Ledger: [`financial-transactions-ledger.md`](file:///D:/Repository/Codex/sandbox/BATO-RULES-SUPER/BATO-RULES-SUPER-PLUS/programming/backend/providers/financial-transactions-ledger.md)


### 2. Programming — Frontend (`programming/frontend/`)

| Topic | Skill | Path |
|-------|-------|------|
| Frontend Development | `frontend-development` | `programming/frontend/skills/frontend-development.md` |
| Clean Code in Frontend | `clean-code-frontend` | `programming/frontend/skills/clean-code-frontend.md` |
| Frontend State Management (Server vs Local) | `frontend-state-management` | `programming/frontend/skills/frontend-state-management.md` |
| React Component Patterns (Compound/Render Props) | `react-component-patterns` | `programming/frontend/skills/react-component-patterns.md` |
| Responsive CSS Layout (Grid & Container Queries) | `responsive-css-layout` | `programming/frontend/skills/responsive-css-layout.md` |
| Web Accessibility (WCAG 2.1 AA/AAA) | `web-accessibility-a11y` | `programming/frontend/skills/web-accessibility-a11y.md` |
| Web Performance & Core Web Vitals (LCP/INP/CLS) | `web-performance-core-web-vitals` | `programming/frontend/skills/web-performance-core-web-vitals.md` |
| Web Artifacts Builder | `web-artifacts-builder` | `programming/frontend/skills/web-artifacts-builder.md` |
| Web App Testing (Playwright) | `webapp-testing` | `programming/frontend/skills/webapp-testing.md` |
| Component / Widget Efficiency | `widget-efficiency` | `programming/frontend/skills/widget-efficiency.md` |
| Senior Frontend Design | `senior-frontend-design` | `programming/frontend/skills/senior-frontend-design.md` |

Interactive UI Component Gallery (15 React/Tailwind/TypeScript components): `programming/frontend/components/` (Bento Card, Beams Background, Action Toolbar, Multi-Step Form, Kanban Board, Timeline, etc.).
Frontend checklists: `programming/frontend/providers/FRONTEND-*.md`.


### 3. Programming — Mobile (`programming/mobile/`)

| Topic | Skill | Path |
|-------|-------|------|
| iOS Native (Swift/SwiftUI) | `ios-application-dev` | `programming/mobile/skills/ios-application-dev.md` |
| Android Native (Kotlin/Compose) | `android-native-dev` | `programming/mobile/skills/android-native-dev.md` |
| React Native & Expo | `react-native-dev` | `programming/mobile/skills/react-native-dev.md` |
| GPU Shaders Development | `shader-dev` | `programming/mobile/skills/shader-dev.md` |
| Flutter Feature Development | `feature-development` | `programming/mobile/skills/feature-development.md` |
| Feature Prompt System | `feature-prompt` | `programming/mobile/skills/feature-prompt.md` |
| Post-Feature Review | `post-feature-review` | `programming/mobile/skills/post-feature-review.md` |
| Flutter Coding Standards | `coding-standards` | `programming/mobile/skills/coding-standards.md` |
| BLoC & Cubit Patterns | `bloc-patterns` | `programming/mobile/skills/bloc-patterns.md` |
| BLoC Provider Scoping | `bloc-provider-scoping` | `programming/mobile/skills/bloc-provider-scoping.md` |
| Clean Code & Refactoring | `clean-code-and-refactoring` | `programming/mobile/skills/clean-code-and-refactoring.md` |
| Widget Rendering Efficiency | `widget-efficiency` | `programming/mobile/skills/widget-efficiency.md` |
| DI & Architecture | `di-and-architecture` | `programming/mobile/skills/di-and-architecture.md` |
| API Pipeline (Postman to UI) | `api-pipeline` | `programming/mobile/skills/api-pipeline.md` |
| Form API Pipeline | `form-api-pipeline` | `programming/mobile/skills/form-api-pipeline.md` |
| Navigation Patterns | `navigation-patterns` | `programming/mobile/skills/navigation-patterns.md` |
| Multi-Screen Flow | `multi-screen-flow` | `programming/mobile/skills/multi-screen-flow.md` |
| Search Field Debounce | `search-field-debounce` | `programming/mobile/skills/search-field-debounce.md` |
| Error Handling & Resilience | `error-handling-and-resilience` | `programming/mobile/skills/error-handling-and-resilience.md` |
| Logging & Debugging | `logging-and-debugging` | `programming/mobile/skills/logging-and-debugging.md` |
| Performance & Memory | `performance-and-memory` | `programming/mobile/skills/performance-and-memory.md` |
| Push Notifications | `notifications` | `programming/mobile/skills/notifications.md` |
| Pubspec & Platform Manager | `pubspec-manager` | `programming/mobile/skills/pubspec-manager.md` |

Mobile checklists & templates: `programming/mobile/providers/`.
Enterprise Mobile Blueprints:
- Offline-First Sync Architecture: [`offline-sync-architecture.md`](file:///D:/Repository/Codex/sandbox/BATO-RULES-SUPER/BATO-RULES-SUPER-PLUS/programming/mobile/providers/offline-sync-architecture.md)


### 4. Programming — Web (`programming/web/`)

| Topic | Skill | Path |
|-------|-------|------|
| Fullstack Web Development | `web-development` | `programming/web/skills/web-development.md` |
| Headless CMS & Content Modeling | `headless-cms-content-modeling` | `programming/web/skills/headless-cms-content-modeling.md` |
| WordPress Theme & Plugin Dev | `wordpress-theme-plugin-development` | `programming/web/skills/wordpress-theme-plugin-development.md` |
| Editorial Workflow & Roles | `editorial-workflow-roles` | `programming/web/skills/editorial-workflow-roles.md` |
| CMS Media Localization | `cms-media-localization` | `programming/web/skills/cms-media-localization.md` |
| SEO Content Optimization | `seo-content-optimization` | `programming/web/skills/seo-content-optimization.md` |
| Next.js PR Review | `nextjs-pr-review` | `programming/web/skills/nextjs-pr-review.md` |
| Technical SEO & GEO Audit | `technical-seo-geo-audit` | `programming/web/skills/technical-seo-geo-audit.md` |

Web reviews, checklists & SEO catalogs: `programming/web/providers/`.


### 5. Programming — core-and-devops (`programming/core-and-devops/`)

| Topic | Skill | Path |
|-------|-------|------|
| **Test-Driven Development (TDD)** | `test-driven-development` | `programming/core-and-devops/skills/test-driven-development.md` |
| **Systematic Debugging** | `systematic-debugging` | `programming/core-and-devops/skills/systematic-debugging.md` |
| **Verification Before Completion** | `verification-before-completion` | `programming/core-and-devops/skills/verification-before-completion.md` |
| **Receiving Code Review** | `receiving-code-review` | `programming/core-and-devops/skills/receiving-code-review.md` |
| **Requesting Code Review** | `requesting-code-review` | `programming/core-and-devops/skills/requesting-code-review.md` |
| **Using Git Worktrees** | `using-git-worktrees` | `programming/core-and-devops/skills/using-git-worktrees.md` |
| Writing Plans | `writing-plans` | `programming/core-and-devops/skills/writing-plans.md` |
| Executing Plans | `executing-plans` | `programming/core-and-devops/skills/executing-plans.md` |
| Subagent-Driven Development | `subagent-driven-development` | `programming/core-and-devops/skills/subagent-driven-development.md` |
| Software Architecture | `software-architecture` | `programming/core-and-devops/skills/software-architecture.md` |
| Architecture Decision Records (ADRs) | `architecture-decision-records` | `programming/core-and-devops/skills/architecture-decision-records.md` |
| Monolith vs Microservices | `monolith-vs-microservices` | `programming/core-and-devops/skills/monolith-vs-microservices.md` |
| Scalability & System Design | `scalability-system-design` | `programming/core-and-devops/skills/scalability-system-design.md` |
| System Design | `system-design` | `programming/core-and-devops/skills/system-design.md` |
| SOLID & Clean Architecture | `solid-clean-architecture` | `programming/core-and-devops/skills/solid-clean-architecture.md` |
| Clean Code | `clean-code` | `programming/core-and-devops/skills/clean-code.md` |
| Design Patterns | `design-patterns` | `programming/core-and-devops/skills/design-patterns.md` |
| Design Patterns Selection Guide | `design-patterns-selection` | `programming/core-and-devops/skills/design-patterns-selection.md` |
| Git & Version Control | `git-version-control` | `programming/core-and-devops/skills/git-version-control.md` |
| Testing (Unit, Feature, Integration) | `testing` | `programming/core-and-devops/skills/testing.md` |
| Unit Testing & TDD Workflow | `unit-testing-tdd` | `programming/core-and-devops/skills/unit-testing-tdd.md` |
| Integration & API Testing | `integration-api-testing` | `programming/core-and-devops/skills/integration-api-testing.md` |
| E2E Testing with Playwright | `e2e-testing-playwright` | `programming/core-and-devops/skills/e2e-testing-playwright.md` |
| Mocking & Test Data Isolation | `mocking-test-data` | `programming/core-and-devops/skills/mocking-test-data.md` |
| Performance & Load Testing (k6/Locust) | `performance-load-testing` | `programming/core-and-devops/skills/performance-load-testing.md` |
| Debugging | `debugging` | `programming/core-and-devops/skills/debugging.md` |
| DevOps & CI/CD | `devops-cicd` | `programming/core-and-devops/skills/devops-cicd.md` |
| AI-Assisted Development | `ai-assisted-development` | `programming/core-and-devops/skills/ai-assisted-development.md` |

Core checklists, System Guide & Common Bugs Prevention: `programming/core-and-devops/providers/` (`system-guide.md`, `bug-injection-sql-xss`, `bug-memory-resource-leaks`, `bug-null-undefined-errors`, `bug-off-by-one-boundary-errors`, `bug-race-conditions`).


---

### 6. documents-and-office (`documents-and-office/`)

| Topic | Skill | Path |
|-------|-------|------|
| Word Documents (DOCX) | `docx` | `documents-and-office/skills/docx.md` |
| Excel Spreadsheets (XLSX) | `xlsx` | `documents-and-office/skills/xlsx.md` |
| PowerPoint Decks (PPTX) | `pptx` | `documents-and-office/skills/pptx.md` |
| PDF Document Engine | `pdf` | `documents-and-office/skills/pdf.md` |
| Invoice & Receipt Organizer | `invoice-organizer` | `documents-and-office/skills/invoice-organizer.md` |

### 7. communication-and-emails (`communication-and-emails/`)

| Topic | Skill | Path |
|-------|-------|------|
| Interactive Interview | `grill-me` | `communication-and-emails/skills/grill-me.md` |
| Converting to Technical Spec | `to-spec` | `communication-and-emails/skills/to-spec.md` |
| Splitting to Tickets | `to-tickets` | `communication-and-emails/skills/to-tickets.md` |
| Automated Changelog Generator | `changelog-generator` | `communication-and-emails/skills/changelog-generator.md` |
| Internal & Incident Comms | `internal-comms` | `communication-and-emails/skills/internal-comms.md` |
| Engineering Update Email | `SKILLS-tech-communication` | `communication-and-emails/skills/skills-tech-communication.md` |
| Executive Tech Email Standards | `executive-tech-email` | `communication-and-emails/skills/executive-tech-email.md` |
| Professional Email Writing | `professional-email-writing` | `communication-and-emails/skills/professional-email-writing.md` |
| Business Communication | `business-communication` | `communication-and-emails/skills/business-communication.md` |
| Technical Writing | `technical-writing` | `communication-and-emails/skills/technical-writing.md` |
| Documentation | `documentation` | `communication-and-emails/skills/documentation.md` |
| Client Communication | `client-communication` | `communication-and-emails/skills/client-communication.md` |
| Requirements Gathering | `requirements-gathering` | `communication-and-emails/skills/requirements-gathering.md` |
| Presentation Skills | `presentation-skills` | `communication-and-emails/skills/presentation-skills.md` |
| Negotiation | `negotiation` | `communication-and-emails/skills/negotiation.md` |

### 8. Design (`design/`)

| Topic | Skill | Path |
|-------|-------|------|
| Canvas Design & Posters | `canvas-design` | `design/skills/canvas-design.md` |
| Theme Factory & Color Palettes | `theme-factory` | `design/skills/theme-factory.md` |
| Brand Guidelines & Look-and-Feel | `brand-guidelines` | `design/skills/brand-guidelines.md` |
| Brand & Theme Tokens | `brand-theme-guidelines` | `design/skills/brand-theme-guidelines.md` |
| Color & Typography Systems | `color-and-typography` | `design/skills/color-and-typography.md` |
| Color Palette Tuning & WCAG | `color-palette-tuning` | `design/skills/color-palette-tuning.md` |
| Logo Creation (SVG/Bilingual) | `logo-creation` | `design/skills/logo-creation.md` |
| Poster & Canvas Design | `poster-canvas-design` | `design/skills/poster-canvas-design.md` |
| Design Systems & Tokens Bridge | `design-systems-tokens` | `design/skills/design-systems-tokens.md` |
| Design to Dev Handoff Protocol | `design-to-dev-handoff` | `design/skills/design-to-dev-handoff.md` |
| UX Heuristics Review (Nielsen 10) | `ux-heuristics-review` | `design/skills/ux-heuristics-review.md` |
| Wireframing & User Flows | `wireframing-user-flows` | `design/skills/wireframing-user-flows.md` |
| Slack Animated GIFs | `slack-gif-creator` | `design/skills/slack-gif-creator.md` |
| UI/UX Design | `ui-ux-design` | `design/skills/ui-ux-design.md` |
| Web Design | `web-design` | `design/skills/web-design.md` |
| Responsive Design | `responsive-design` | `design/skills/responsive-design.md` |
| Design Systems | `design-systems` | `design/skills/design-systems.md` |
| Wireframing | `wireframing` | `design/skills/wireframing.md` |
| Prototyping | `prototyping` | `design/skills/prototyping.md` |
| Typography | `typography` | `design/skills/typography.md` |
| Color Theory | `color-theory` | `design/skills/color-theory.md` |
| Figma Master Skill | `figma` | `design/skills/figma.md` |


Design tools & scripts: `design/scripts/contrast.py` & `design/scripts/contrast.mjs` (WCAG contrast, auto-fix, 50-900 tint/shade scale).


### 9. ai-and-modern-tools (`ai-and-modern-tools/`)

| Topic | Skill | Path |
|-------|-------|------|
| Model Context Protocol (MCP) Builder | `mcp-builder` | `ai-and-modern-tools/skills/mcp-builder.md` |
| LangSmith Agent Tracing | `langsmith-fetch` | `ai-and-modern-tools/skills/langsmith-fetch.md` |
| Composio Cloud Automation | `composio-automation` | `ai-and-modern-tools/skills/composio-automation.md` |
| Prompt Engineering | `prompt-engineering` | `ai-and-modern-tools/skills/prompt-engineering.md` |
| AI Coding Tools | `ai-coding-tools` | `ai-and-modern-tools/skills/ai-coding-tools.md` |
| AI-Assisted Code Review | `ai-assisted-code-review` | `ai-and-modern-tools/skills/ai-assisted-code-review.md` |
| AI Automation | `ai-automation` | `ai-and-modern-tools/skills/ai-automation.md` |
| LLM Integration | `llm-integration` | `ai-and-modern-tools/skills/llm-integration.md` |
| Workflow Automation | `workflow-automation` | `ai-and-modern-tools/skills/workflow-automation.md` |
| Delegate to a Named CLI | `SKILLS-delegate` | `ai-and-modern-tools/skills/skills-delegate.md` |

### 10. professional-skills (`professional-skills/`)

| Topic | Skill | Path |
|-------|-------|------|
| Problem Solving | `problem-solving` | `professional-skills/skills/problem-solving.md` |
| Critical Thinking | `critical-thinking` | `professional-skills/skills/critical-thinking.md` |
| Time Management | `time-management` | `professional-skills/skills/time-management.md` |
| Teamwork | `teamwork` | `professional-skills/skills/teamwork.md` |
| Leadership | `leadership` | `professional-skills/skills/leadership.md` |
| Project Management | `project-management` | `professional-skills/skills/project-management.md` |
| Decision Making | `decision-making` | `professional-skills/skills/decision-making.md` |

---

### 11. CLI Tooling & Quick Reference

| Tool / Reference | Purpose | Path |
| :--- | :--- | :--- |
| **BATO Rules Linter** | Automated CLI verification of zero-comments, Laravel layers & Flutter rules | [`bato-lint.mjs`](file:///D:/Repository/Codex/sandbox/BATO-RULES-SUPER/BATO-RULES-SUPER-PLUS/bato-lint.mjs) |
| **Multi-IDE Sync** | Synchronizes rules to Cursor, Copilot, Windsurf & Claude Code | [`sync-to-ide.mjs`](file:///D:/Repository/Codex/sandbox/BATO-RULES-SUPER/BATO-RULES-SUPER-PLUS/sync-to-ide.mjs) |
| **Universal Cheatsheet** | 1-page summary of the 18 commandments and quality pipeline | [`cheatsheet.md`](file:///D:/Repository/Codex/sandbox/BATO-RULES-SUPER/BATO-RULES-SUPER-PLUS/cheatsheet.md) |

