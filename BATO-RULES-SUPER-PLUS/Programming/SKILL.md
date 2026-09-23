---
name: bato-programming
description: Programming category of BATO Rules Super Plus organized into 5 specialized subcategories (Backend, Frontend, Mobile, Web, Core & DevOps). Each subcategory has its own SKILLS/ and PROVIDERS/. Load at the start of any programming task to route directly to the target specialization.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "3.2.0"
  category: Programming
---

# Programming (المصفوفة الهندسية للبرمجة)

Organized into **5 specialized engineering subcategories**, each containing its own `SKILLS/` and `PROVIDERS/`:

| Subcategory | Index | Focus & Tech Stack |
|-------------|-------|--------------------|
| **Backend** | `Backend/SKILL.md` | Server architecture, APIs, databases, Laravel/PHP stack, review loop, layered architecture |
| **Frontend** | `Frontend/SKILL.md` | Modern client apps, component architecture, state management, web performance, clean code |
| **Mobile** | `Mobile/SKILL.md` | Flutter_Base clean architecture, The Strict Six Rules, BLoC/Cubit, Figma-to-code pipelines |
| **Web** | `Web/SKILL.md` | Fullstack web development, Next.js PR review, Technical SEO & AI crawler GEO audits |
| **Core & DevOps** | `Core & DevOps/SKILL.md` | Software architecture, system design, clean code, design patterns, git, testing, CI/CD, AI development |

---

## 1. Backend (`Backend/`)
- **Skills:** `backend-development`, `api-development`, `database-design`, `SKILLS-analysis`, `SKILLS-coding` (recurring-mistakes table), `SKILLS-comment-cleanup`, `SKILLS-data-modeling`, `SKILLS-review`.
- **Providers:** Checklists, contracts, Laravel review templates (`REVIEW-SECURITY`, `REVIEW-PERFORMANCE`, `REVIEW-CLEAN-CODE`, `REVIEW-SCORING`, `REVIEW-TEMPLATE-PR`, `REVIEW-TEMPLATE-PRE-PUSH`), Enterprise Architecture Blueprints (`IDEMPOTENT-WEBHOOKS-PIPELINE.md`, `MULTI-TENANCY-ISOLATION.md`, `FINANCIAL-TRANSACTIONS-LEDGER.md`).

## 2. Frontend (`Frontend/`)
- **Skills:** `frontend-development`, `clean-code-frontend`, `web-performance`, `web-artifacts-builder`, `webapp-testing`, `widget-efficiency`.
- **Providers:** `FRONTEND-ARCHITECTURE-CHECKLIST`, `FRONTEND-PERFORMANCE-CHECKLIST`, `COMPONENT-DESIGN-GUIDELINES`.

## 3. Mobile (`Mobile/`)
- **Skills (26 Mobile Skills):**
  - **Flutter_Base (22 skills):** `feature-development`, `feature-prompt`, `post-feature-review`, `coding-standards`, `bloc-patterns`, `bloc-provider-scoping`, `flutter-patterns`, `multi-screen-flow`, `navigation-patterns`, `scaffold-patterns`, `api-design`, `api-pipeline`, `form-api-pipeline`, `search-field-debounce`, `di-and-architecture`, `error-handling-and-resilience`, `logging-and-debugging`, `performance-and-memory`, `pubspec-manager`, `notifications`, `clean-code-and-refactoring`, `widget-efficiency`.
  - **Native & Cross-Platform (4 skills):** `ios-application-dev` (Swift/SwiftUI), `android-native-dev` (Kotlin/Compose), `react-native-dev`, `shader-dev`.
- **Providers:** `FLUTTER-FEATURE-CHECKLIST`, `BLOC-STATE-MANAGEMENT-TEMPLATE`, `MOBILE-PERFORMANCE-RUBRIC`, `MOBILE-RELEASE-CHECKLIST`, Enterprise Blueprints (`OFFLINE-SYNC-ARCHITECTURE.md`).


## 4. Web (`Web/`)
- **Skills:** `web-development`, `nextjs-pr-review`, `technical-seo-geo-audit`.
- **Providers:** `WEB-ARCHITECTURE-CHECKLIST`, Next.js review guidelines (`REVIEW-NEXTJS-*`), SEO & GEO check catalogs (`SEO-CHECKS`, `GEO-CHECKS`, `SEO-GEO-AUDIT-TEMPLATE`, `SEO-SEVERITY-RUBRIC`).

## 5. Core & DevOps (`Core & DevOps/`)
- **Skills (18 Core Skills):**
  - **Mandatory Quality Gates:** `test-driven-development` (TDD), `systematic-debugging`, `verification-before-completion`, `receiving-code-review`, `requesting-code-review`.
  - **Execution & Isolation:** `using-git-worktrees`, `writing-plans`, `executing-plans`, `subagent-driven-development`.
  - **Architecture & Foundations:** `software-architecture`, `system-design`, `clean-code`, `design-patterns`, `git-version-control` (the PR gate), `testing`, `debugging`, `devops-cicd`, `ai-assisted-development`.
- **Providers:** `SYSTEM-DESIGN-SOLUTIONS/` (8 major real-world architectures: Twitter, Pastebin, Mint, Web Crawler, Scaling AWS, Query Cache, Social Graph, Sales Rank), checklists for architecture, TDD, testing, debugging, and CI/CD.

---

## The Golden Rules
1. **If you are not sure — ask. Do not invent.**
2. **The PR / push gate:** Never run `git push`, `gh pr create`, or `gh pr merge` on your own. Direct question + first explicit yes + confirmation question + second explicit yes.
