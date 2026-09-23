---
name: bato-rules
description: A working-standards and skills bundle organized in six categories (Programming, Documents & Office, Communication & Emails, Design, AI & Modern Tools, Professional Skills). The Programming category is further subdivided into Backend, Frontend, Mobile, Web, and Core & DevOps. Each category has SKILLS/ plus PROVIDERS/ templates. Load at the start of any task and route to the category SKILL.md then the sub-skill for the phase and stack so work passes review the first time.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "3.3.0"
  category: Engineering Standards
---

# BATO Rules Super Plus

One bundle, **six categories**. The **Programming** category is modularly subdivided into specialized domains (**Backend, Frontend, Mobile, Web, Core & DevOps**).

Every category and subcategory maintains the same pair of folders:
- `SKILLS/` — instructions the agent loads
- `PROVIDERS/` — checklists, contracts, and report templates (read when the skill says so)

| Category | Index | What lives there |
|----------|-------|------------------|
| **Programming** | `Programming/SKILL.md` | Subdivided into Backend, Frontend, Mobile, Web, and Core & DevOps |
| **Documents & Office** | `Documents & Office/SKILL.md` | Microsoft Word (docx), Excel (xlsx), PowerPoint (pptx), Adobe PDF, Invoice Organizer |
| **Communication & Emails** | `Communication & Emails/SKILL.md` | Email, business comms, technical writing, docs, clients, requirements, grill-me, specs, changelog |
| **Design** | `Design/SKILL.md` | UI/UX, web, responsive, design systems, canvas, themes, brand guidelines, Figma, plus Flutter RTL/a11y |
| **AI & Modern Tools** | `AI & Modern Tools/SKILL.md` | MCP Builder, LangSmith, Composio automation, prompts, coding tools, AI review, CLI delegate |
| **Professional Skills** | `Professional Skills/SKILL.md` | Problem solving, critical thinking, time, teamwork, leadership, project management, decision making |

Load **`SKILL.md` in the category / subcategory**, then only the sub-skills that match the task.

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

Detail: `Programming/Core & DevOps/SKILLS/git-version-control.md`.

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

### 1. Programming — Backend (`Programming/Backend/`)

| Topic | Skill | Path |
|-------|-------|------|
| Backend Development | `backend-development` | `Programming/Backend/SKILLS/backend-development.md` |
| API Development | `api-development` | `Programming/Backend/SKILLS/api-development.md` |
| Database Design | `database-design` | `Programming/Backend/SKILLS/database-design.md` |
| Ticket & Bug Analysis | `SKILLS-analysis` | `Programming/Backend/SKILLS/SKILLS-analysis.md` |
| Laravel / PHP Coding Standards | `SKILLS-coding` | `Programming/Backend/SKILLS/SKILLS-coding.md` |
| Comment Cleanup | `SKILLS-comment-cleanup` | `Programming/Backend/SKILLS/SKILLS-comment-cleanup.md` |
| Enterprise Data Modeling | `SKILLS-data-modeling` | `Programming/Backend/SKILLS/SKILLS-data-modeling.md` |
| Code Review (Self, PR, Pre-push) | `SKILLS-review` | `Programming/Backend/SKILLS/SKILLS-review.md` |

Review & Security templates: `Programming/Backend/PROVIDERS/REVIEW-*.md`.
Enterprise Architecture Blueprints:
- Idempotent Webhooks Pipeline: [`IDEMPOTENT-WEBHOOKS-PIPELINE.md`](file:///D:/Repository/Codex/sandbox/BATO-RULES-SUPER/BATO-RULES-SUPER-PLUS/Programming/Backend/PROVIDERS/IDEMPOTENT-WEBHOOKS-PIPELINE.md)
- Multi-Tenancy & Data Isolation: [`MULTI-TENANCY-ISOLATION.md`](file:///D:/Repository/Codex/sandbox/BATO-RULES-SUPER/BATO-RULES-SUPER-PLUS/Programming/Backend/PROVIDERS/MULTI-TENANCY-ISOLATION.md)
- Double-Entry Financial Ledger: [`FINANCIAL-TRANSACTIONS-LEDGER.md`](file:///D:/Repository/Codex/sandbox/BATO-RULES-SUPER/BATO-RULES-SUPER-PLUS/Programming/Backend/PROVIDERS/FINANCIAL-TRANSACTIONS-LEDGER.md)


### 2. Programming — Frontend (`Programming/Frontend/`)

| Topic | Skill | Path |
|-------|-------|------|
| Frontend Development | `frontend-development` | `Programming/Frontend/SKILLS/frontend-development.md` |
| Clean Code in Frontend | `clean-code-frontend` | `Programming/Frontend/SKILLS/clean-code-frontend.md` |
| Web Performance & CWV | `web-performance` | `Programming/Frontend/SKILLS/web-performance.md` |
| Web Artifacts Builder | `web-artifacts-builder` | `Programming/Frontend/SKILLS/web-artifacts-builder.md` |
| Web App Testing (Playwright) | `webapp-testing` | `Programming/Frontend/SKILLS/webapp-testing.md` |
| Component / Widget Efficiency | `widget-efficiency` | `Programming/Frontend/SKILLS/widget-efficiency.md` |
| Senior Frontend Design | `senior-frontend-design` | `Programming/Frontend/SKILLS/senior-frontend-design.md` |


Frontend checklists: `Programming/Frontend/PROVIDERS/FRONTEND-*.md`.

### 3. Programming — Mobile (`Programming/Mobile/`)

| Topic | Skill | Path |
|-------|-------|------|
| iOS Native (Swift/SwiftUI) | `ios-application-dev` | `Programming/Mobile/SKILLS/ios-application-dev.md` |
| Android Native (Kotlin/Compose) | `android-native-dev` | `Programming/Mobile/SKILLS/android-native-dev.md` |
| React Native & Expo | `react-native-dev` | `Programming/Mobile/SKILLS/react-native-dev.md` |
| GPU Shaders Development | `shader-dev` | `Programming/Mobile/SKILLS/shader-dev.md` |
| Flutter Feature Development | `feature-development` | `Programming/Mobile/SKILLS/feature-development.md` |
| Feature Prompt System | `feature-prompt` | `Programming/Mobile/SKILLS/feature-prompt.md` |
| Post-Feature Review | `post-feature-review` | `Programming/Mobile/SKILLS/post-feature-review.md` |
| Flutter Coding Standards | `coding-standards` | `Programming/Mobile/SKILLS/coding-standards.md` |
| BLoC & Cubit Patterns | `bloc-patterns` | `Programming/Mobile/SKILLS/bloc-patterns.md` |
| BLoC Provider Scoping | `bloc-provider-scoping` | `Programming/Mobile/SKILLS/bloc-provider-scoping.md` |
| Clean Code & Refactoring | `clean-code-and-refactoring` | `Programming/Mobile/SKILLS/clean-code-and-refactoring.md` |
| Widget Rendering Efficiency | `widget-efficiency` | `Programming/Mobile/SKILLS/widget-efficiency.md` |
| DI & Architecture | `di-and-architecture` | `Programming/Mobile/SKILLS/di-and-architecture.md` |
| API Pipeline (Postman to UI) | `api-pipeline` | `Programming/Mobile/SKILLS/api-pipeline.md` |
| Form API Pipeline | `form-api-pipeline` | `Programming/Mobile/SKILLS/form-api-pipeline.md` |
| Navigation Patterns | `navigation-patterns` | `Programming/Mobile/SKILLS/navigation-patterns.md` |
| Multi-Screen Flow | `multi-screen-flow` | `Programming/Mobile/SKILLS/multi-screen-flow.md` |
| Search Field Debounce | `search-field-debounce` | `Programming/Mobile/SKILLS/search-field-debounce.md` |
| Error Handling & Resilience | `error-handling-and-resilience` | `Programming/Mobile/SKILLS/error-handling-and-resilience.md` |
| Logging & Debugging | `logging-and-debugging` | `Programming/Mobile/SKILLS/logging-and-debugging.md` |
| Performance & Memory | `performance-and-memory` | `Programming/Mobile/SKILLS/performance-and-memory.md` |
| Push Notifications | `notifications` | `Programming/Mobile/SKILLS/notifications.md` |
| Pubspec & Platform Manager | `pubspec-manager` | `Programming/Mobile/SKILLS/pubspec-manager.md` |

Mobile checklists & templates: `Programming/Mobile/PROVIDERS/`.
Enterprise Mobile Blueprints:
- Offline-First Sync Architecture: [`OFFLINE-SYNC-ARCHITECTURE.md`](file:///D:/Repository/Codex/sandbox/BATO-RULES-SUPER/BATO-RULES-SUPER-PLUS/Programming/Mobile/PROVIDERS/OFFLINE-SYNC-ARCHITECTURE.md)


### 4. Programming — Web (`Programming/Web/`)

| Topic | Skill | Path |
|-------|-------|------|
| Fullstack Web Development | `web-development` | `Programming/Web/SKILLS/web-development.md` |
| Next.js PR Review | `nextjs-pr-review` | `Programming/Web/SKILLS/nextjs-pr-review.md` |
| Technical SEO & GEO Audit | `technical-seo-geo-audit` | `Programming/Web/SKILLS/technical-seo-geo-audit.md` |

Web reviews & SEO catalogs: `Programming/Web/PROVIDERS/`.

### 5. Programming — Core & DevOps (`Programming/Core & DevOps/`)

| Topic | Skill | Path |
|-------|-------|------|
| **Test-Driven Development (TDD)** | `test-driven-development` | `Programming/Core & DevOps/SKILLS/test-driven-development.md` |
| **Systematic Debugging** | `systematic-debugging` | `Programming/Core & DevOps/SKILLS/systematic-debugging.md` |
| **Verification Before Completion** | `verification-before-completion` | `Programming/Core & DevOps/SKILLS/verification-before-completion.md` |
| **Receiving Code Review** | `receiving-code-review` | `Programming/Core & DevOps/SKILLS/receiving-code-review.md` |
| **Requesting Code Review** | `requesting-code-review` | `Programming/Core & DevOps/SKILLS/requesting-code-review.md` |
| **Using Git Worktrees** | `using-git-worktrees` | `Programming/Core & DevOps/SKILLS/using-git-worktrees.md` |
| Writing Plans | `writing-plans` | `Programming/Core & DevOps/SKILLS/writing-plans.md` |
| Executing Plans | `executing-plans` | `Programming/Core & DevOps/SKILLS/executing-plans.md` |
| Subagent-Driven Development | `subagent-driven-development` | `Programming/Core & DevOps/SKILLS/subagent-driven-development.md` |
| Software Architecture | `software-architecture` | `Programming/Core & DevOps/SKILLS/software-architecture.md` |
| System Design | `system-design` | `Programming/Core & DevOps/SKILLS/system-design.md` |
| Clean Code | `clean-code` | `Programming/Core & DevOps/SKILLS/clean-code.md` |
| Design Patterns | `design-patterns` | `Programming/Core & DevOps/SKILLS/design-patterns.md` |
| Git & Version Control | `git-version-control` | `Programming/Core & DevOps/SKILLS/git-version-control.md` |
| Testing | `testing` | `Programming/Core & DevOps/SKILLS/testing.md` |
| Debugging | `debugging` | `Programming/Core & DevOps/SKILLS/debugging.md` |
| DevOps & CI/CD | `devops-cicd` | `Programming/Core & DevOps/SKILLS/devops-cicd.md` |
| AI-Assisted Development | `ai-assisted-development` | `Programming/Core & DevOps/SKILLS/ai-assisted-development.md` |

Core checklists & System Design solutions: `Programming/Core & DevOps/PROVIDERS/`.

---

### 6. Documents & Office (`Documents & Office/`)

| Topic | Skill | Path |
|-------|-------|------|
| Word Documents (DOCX) | `docx` | `Documents & Office/SKILLS/docx.md` |
| Excel Spreadsheets (XLSX) | `xlsx` | `Documents & Office/SKILLS/xlsx.md` |
| PowerPoint Decks (PPTX) | `pptx` | `Documents & Office/SKILLS/pptx.md` |
| PDF Document Engine | `pdf` | `Documents & Office/SKILLS/pdf.md` |
| Invoice & Receipt Organizer | `invoice-organizer` | `Documents & Office/SKILLS/invoice-organizer.md` |

### 7. Communication & Emails (`Communication & Emails/`)

| Topic | Skill | Path |
|-------|-------|------|
| Interactive Interview | `grill-me` | `Communication & Emails/SKILLS/grill-me.md` |
| Converting to Technical Spec | `to-spec` | `Communication & Emails/SKILLS/to-spec.md` |
| Splitting to Tickets | `to-tickets` | `Communication & Emails/SKILLS/to-tickets.md` |
| Automated Changelog Generator | `changelog-generator` | `Communication & Emails/SKILLS/changelog-generator.md` |
| Internal & Incident Comms | `internal-comms` | `Communication & Emails/SKILLS/internal-comms.md` |
| Engineering Update Email | `SKILLS-tech-communication` | `Communication & Emails/SKILLS/SKILLS-tech-communication.md` |
| Professional Email Writing | `professional-email-writing` | `Communication & Emails/SKILLS/professional-email-writing.md` |
| Business Communication | `business-communication` | `Communication & Emails/SKILLS/business-communication.md` |
| Technical Writing | `technical-writing` | `Communication & Emails/SKILLS/technical-writing.md` |
| Documentation | `documentation` | `Communication & Emails/SKILLS/documentation.md` |
| Client Communication | `client-communication` | `Communication & Emails/SKILLS/client-communication.md` |
| Requirements Gathering | `requirements-gathering` | `Communication & Emails/SKILLS/requirements-gathering.md` |
| Presentation Skills | `presentation-skills` | `Communication & Emails/SKILLS/presentation-skills.md` |
| Negotiation | `negotiation` | `Communication & Emails/SKILLS/negotiation.md` |

### 8. Design (`Design/`)

| Topic | Skill | Path |
|-------|-------|------|
| Canvas Design & Posters | `canvas-design` | `Design/SKILLS/canvas-design.md` |
| Theme Factory & Color Palettes | `theme-factory` | `Design/SKILLS/theme-factory.md` |
| Brand Guidelines & Look-and-Feel | `brand-guidelines` | `Design/SKILLS/brand-guidelines.md` |
| Brand & Theme Tokens | `brand-theme-guidelines` | `Design/SKILLS/brand-theme-guidelines.md` |
| Color Palette Tuning & WCAG | `color-palette-tuning` | `Design/SKILLS/color-palette-tuning.md` |
| Logo Creation (SVG/Bilingual) | `logo-creation` | `Design/SKILLS/logo-creation.md` |
| Poster & Canvas Design | `poster-canvas-design` | `Design/SKILLS/poster-canvas-design.md` |
| Slack Animated GIFs | `slack-gif-creator` | `Design/SKILLS/slack-gif-creator.md` |
| UI/UX Design | `ui-ux-design` | `Design/SKILLS/ui-ux-design.md` |
| Web Design | `web-design` | `Design/SKILLS/web-design.md` |
| Responsive Design | `responsive-design` | `Design/SKILLS/responsive-design.md` |
| Design Systems | `design-systems` | `Design/SKILLS/design-systems.md` |
| Wireframing | `wireframing` | `Design/SKILLS/wireframing.md` |
| Prototyping | `prototyping` | `Design/SKILLS/prototyping.md` |
| Typography | `typography` | `Design/SKILLS/typography.md` |
| Color Theory | `color-theory` | `Design/SKILLS/color-theory.md` |
| Figma Master Skill | `figma` | `Design/SKILLS/figma.md` |

Design tools & scripts: `Design/scripts/contrast.py` & `Design/scripts/contrast.mjs` (WCAG contrast, auto-fix, 50-900 tint/shade scale).


### 9. AI & Modern Tools (`AI & Modern Tools/`)

| Topic | Skill | Path |
|-------|-------|------|
| Model Context Protocol (MCP) Builder | `mcp-builder` | `AI & Modern Tools/SKILLS/mcp-builder.md` |
| LangSmith Agent Tracing | `langsmith-fetch` | `AI & Modern Tools/SKILLS/langsmith-fetch.md` |
| Composio Cloud Automation | `composio-automation` | `AI & Modern Tools/SKILLS/composio-automation.md` |
| Prompt Engineering | `prompt-engineering` | `AI & Modern Tools/SKILLS/prompt-engineering.md` |
| AI Coding Tools | `ai-coding-tools` | `AI & Modern Tools/SKILLS/ai-coding-tools.md` |
| AI-Assisted Code Review | `ai-assisted-code-review` | `AI & Modern Tools/SKILLS/ai-assisted-code-review.md` |
| AI Automation | `ai-automation` | `AI & Modern Tools/SKILLS/ai-automation.md` |
| LLM Integration | `llm-integration` | `AI & Modern Tools/SKILLS/llm-integration.md` |
| Workflow Automation | `workflow-automation` | `AI & Modern Tools/SKILLS/workflow-automation.md` |
| Delegate to a Named CLI | `SKILLS-delegate` | `AI & Modern Tools/SKILLS/SKILLS-delegate.md` |

### 10. Professional Skills (`Professional Skills/`)

| Topic | Skill | Path |
|-------|-------|------|
| Problem Solving | `problem-solving` | `Professional Skills/SKILLS/problem-solving.md` |
| Critical Thinking | `critical-thinking` | `Professional Skills/SKILLS/critical-thinking.md` |
| Time Management | `time-management` | `Professional Skills/SKILLS/time-management.md` |
| Teamwork | `teamwork` | `Professional Skills/SKILLS/teamwork.md` |
| Leadership | `leadership` | `Professional Skills/SKILLS/leadership.md` |
| Project Management | `project-management` | `Professional Skills/SKILLS/project-management.md` |
| Decision Making | `decision-making` | `Professional Skills/SKILLS/decision-making.md` |

---

### 11. CLI Tooling & Quick Reference

| Tool / Reference | Purpose | Path |
| :--- | :--- | :--- |
| **BATO Rules Linter** | Automated CLI verification of zero-comments, Laravel layers & Flutter rules | [`bato-lint.mjs`](file:///D:/Repository/Codex/sandbox/BATO-RULES-SUPER/BATO-RULES-SUPER-PLUS/bato-lint.mjs) |
| **Multi-IDE Sync** | Synchronizes rules to Cursor, Copilot, Windsurf & Claude Code | [`sync-to-ide.mjs`](file:///D:/Repository/Codex/sandbox/BATO-RULES-SUPER/BATO-RULES-SUPER-PLUS/sync-to-ide.mjs) |
| **Universal Cheatsheet** | 1-page summary of the 18 commandments and quality pipeline | [`CHEATSHEET.md`](file:///D:/Repository/Codex/sandbox/BATO-RULES-SUPER/BATO-RULES-SUPER-PLUS/CHEATSHEET.md) |

