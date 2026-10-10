---
name: bato-programming
description: Programming category of BATO Rules Super Plus organized into 5 specialized subcategories (Backend, Frontend, Mobile, Web, core-and-devops). Each subcategory has its own skills/ and providers/. Load at the start of any programming task to route directly to the target specialization.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "3.2.0"
  category: Programming
---

# Programming (المصفوفة الهندسية للبرمجة)

Organized into **5 specialized engineering subcategories**, each containing its own `skills/` and `providers/`:

| Subcategory | Index | Focus & Tech Stack |
|-------------|-------|--------------------|
| **Backend** | `backend/skill.md` | Server architecture, APIs, databases, Laravel/PHP stack, review loop, layered architecture |
| **Frontend** | `frontend/skill.md` | Modern client apps, component architecture, state management, web performance, clean code |
| **Mobile** | `mobile/skill.md` | Flutter_Base clean architecture, The Strict Six Rules, BLoC/Cubit, Figma-to-code pipelines |
| **Web** | `web/skill.md` | Fullstack web development, Next.js PR review, Technical SEO & AI crawler GEO audits |
| **core-and-devops** | `core-and-devops/skill.md` | Software architecture, system design, clean code, design patterns, git, testing, CI/CD, AI development |

---

## 1. Backend (`Backend/`)
- **Skills (19 Backend Skills):** `backend-development`, `api-development`, `database-design`, `SKILLS-analysis`, `SKILLS-coding` (recurring-mistakes table), `SKILLS-comment-cleanup`, `SKILLS-data-modeling`, `SKILLS-review`, `enterprise-data-architect`, `indexing-strategy`, `safe-database-migrations`, `schema-design-normalization`, `sql-query-optimization`, `transactions-and-concurrency`, `api-validation-error-handling`, `authentication-authorization`, `background-jobs-queues`, `caching-strategies`, `rest-api-design`.
- **Providers:** Checklists, contracts, Laravel review templates (`REVIEW-SECURITY`, `REVIEW-PERFORMANCE`, `REVIEW-CLEAN-CODE`, `REVIEW-SCORING`, `REVIEW-TEMPLATE-PR`, `REVIEW-TEMPLATE-PRE-PUSH`), PR Review report template (`pr-review-report-template.md`), Enterprise Architecture Blueprints (`idempotent-webhooks-pipeline.md`, `multi-tenancy-isolation.md`, `financial-transactions-ledger.md`).

## 2. Frontend (`Frontend/`)
- **Skills (12 Frontend Skills):** `frontend-development`, `clean-code-frontend`, `web-performance`, `web-artifacts-builder`, `webapp-testing`, `widget-efficiency`, `senior-frontend-design`, `frontend-state-management`, `react-component-patterns`, `responsive-css-layout`, `web-accessibility-a11y`, `web-performance-core-web-vitals`.
- **Component Gallery (`components/`):** 15 interactive production UI packages (`action-toolbar`, `animated-card-status-list`, `ascii-art-effect`, `beams-background`, `bento-card`, `checkbox`, `fraud-card`, `gradient-stop`, `macos-desktop-portfolio`, `multi-step-form`, `project-detail-view`, `reorder-list`, `timeline`, `todo-card`, `trello-kanban-board`).
- **Providers:** `FRONTEND-ARCHITECTURE-CHECKLIST`, `FRONTEND-PERFORMANCE-CHECKLIST`, `COMPONENT-DESIGN-GUIDELINES`.

## 3. Mobile (`Mobile/`)
- **Skills (26 Mobile Skills):**
  - **Flutter_Base (22 skills):** `feature-development`, `feature-prompt`, `post-feature-review`, `coding-standards`, `bloc-patterns`, `bloc-provider-scoping`, `flutter-patterns`, `multi-screen-flow`, `navigation-patterns`, `scaffold-patterns`, `api-design`, `api-pipeline`, `form-api-pipeline`, `search-field-debounce`, `di-and-architecture`, `error-handling-and-resilience`, `logging-and-debugging`, `performance-and-memory`, `pubspec-manager`, `notifications`, `clean-code-and-refactoring`, `widget-efficiency`.
  - **Native & Cross-Platform (4 skills):** `ios-application-dev` (Swift/SwiftUI), `android-native-dev` (Kotlin/Compose), `react-native-dev`, `shader-dev`.
- **Providers:** `FLUTTER-FEATURE-CHECKLIST`, `BLOC-STATE-MANAGEMENT-TEMPLATE`, `MOBILE-PERFORMANCE-RUBRIC`, `MOBILE-RELEASE-CHECKLIST`, Enterprise Blueprints (`offline-sync-architecture.md`).

## 4. Web (`Web/`)
- **Skills (8 Web Skills):** `web-development`, `nextjs-pr-review`, `technical-seo-geo-audit`, `cms-media-localization`, `editorial-workflow-roles`, `headless-cms-content-modeling`, `seo-content-optimization`, `wordpress-theme-plugin-development`.
- **Providers:** `WEB-ARCHITECTURE-CHECKLIST`, Next.js review guidelines (`REVIEW-NEXTJS-*`), SEO & GEO check catalogs (`SEO-CHECKS`, `GEO-CHECKS`, `SEO-GEO-AUDIT-TEMPLATE`, `SEO-SEVERITY-RUBRIC`).

## 5. core-and-devops (`core-and-devops/`)
- **Skills (31 Core Skills):**
  - **Mandatory Quality Gates:** `test-driven-development` (TDD), `systematic-debugging`, `verification-before-completion`, `receiving-code-review`, `requesting-code-review`.
  - **Execution & Isolation:** `using-git-worktrees`, `writing-plans`, `executing-plans`, `subagent-driven-development`.
  - **Architecture & Foundations:** `software-architecture`, `system-design`, `clean-code`, `design-patterns`, `git-version-control` (the PR gate), `testing`, `debugging`, `devops-cicd`, `ai-assisted-development`, `architecture-decision-records`, `design-patterns-selection`, `monolith-vs-microservices`, `scalability-system-design`, `solid-clean-architecture`.
  - **Testing & Verification Matrix:** `unit-testing-tdd`, `integration-api-testing`, `e2e-testing-playwright`, `performance-load-testing`, `mocking-test-data`.
  - **Pairing & Production Readiness:** `pair-debugging`, `production-readiness-review`, `socratic-system-design`.
- **Providers:** `system-guide.md`, Common Bug Prevention Blueprints (`bug-injection-sql-xss`, `bug-memory-resource-leaks`, `bug-null-undefined-errors`, `bug-off-by-one-boundary-errors`, `bug-race-conditions`), `SYSTEM-DESIGN-SOLUTIONS/` (8 major real-world architectures: Twitter, Pastebin, Mint, Web Crawler, Scaling AWS, Query Cache, Social Graph, Sales Rank), checklists for architecture, TDD, testing, debugging, and CI/CD.

---

## The Golden Rules
1. **If you are not sure — ask. Do not invent.**
2. **The PR / push gate:** Never run `git push`, `gh pr create`, or `gh pr merge` on your own. Direct question + first explicit yes + confirmation question + second explicit yes.
