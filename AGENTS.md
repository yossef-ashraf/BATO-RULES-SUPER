# BATO Rules Super — Shared Agent Instructions

This is the canonical, tool-neutral rules file. Every supported coding agent uses these rules through its native entry point; tool-specific files point here rather than defining separate policies.

| Agent | Project instructions entry point |
|---|---|
| Claude Code | `CLAUDE.md` |
| OpenAI Codex | `AGENTS.md` |
| Cursor | `.cursorrules` |
| GitHub Copilot | `.github/copilot-instructions.md` |
| Windsurf | `.windsurfrules` |
| Gemini CLI | `GEMINI.md` |
| Other agents | Load `AGENTS.md` when supported; otherwise read [`core/task-router/SKILL.md`](core/task-router/SKILL.md). |

## Step 0 — Think, Ask or Understand, Then Route (Core Skill)

Before starting **any** task, follow [`core/task-router/SKILL.md`](core/task-router/SKILL.md) and [`core/map.md`](core/map.md):

1. **Ask vs. Understand:** If the user's goal is empty or ambiguous, ask **one** clear question first (*"إنت محتاج إيه بالضبط؟"* / *"What do you need?"*). If the task is clear (or stack info is in the repo), understand it autonomously without unnecessary questions.
2. **Multi-Domain & Multi-Section Selection:** Pick **one or multiple domains** (`domains/software/`, `domains/design/`, `domains/content-and-review/`, `domains/ai-and-automation/`) and **one or multiple sections** inside them as needed.
3. **3-Hop Loading:** `core/map.md` → `skill.md` of selected section(s) only → exact `skills/*.md` files only. Never dump whole folders into context.
4. **Traps Gate:** Before acting, read [`commands/bato-md.md`](commands/bato-md.md) and warn the user with **`⚠️ /bato-md: #N`** before breaking any matching rule.

| Command | Domain / Section |
|---|---|
| [`/bato`](commands/bato.md) | Autonomous intake & multi-domain router ([`core/task-router/SKILL.md`](core/task-router/SKILL.md)) |
| [`/bato-craft`](commands/bato-craft.md) | ⭐ Daily Design & Software Craft (Next.js/TS, Figma-to-Code, Feature Simplicity, Vitest/Playwright Gate, Manager-Ready PR) |
| [`/bato-md`](commands/bato-md.md) | Warnings and 38 known traps |
| [`/bato-backend`](commands/bato-backend.md) | Software → Backend (Laravel/PHP, APIs, DB, SQL, queues, caching, webhooks, money) |
| [`/bato-frontend`](commands/bato-frontend.md) | Software → Frontend (React, state, CSS, performance, a11y, UI review loop) |
| [`/bato-ui`](commands/bato-ui.md) | Software → 21st.dev UI components & CLI ([`domains/software/ui-21st-dev/SKILL.md`](domains/software/ui-21st-dev/SKILL.md)) |
| [`/bato-mobile`](commands/bato-mobile.md) | Software → Mobile (Flutter, BLoC, offline sync, native iOS/Android, RN) |
| [`/bato-web`](commands/bato-web.md) | Software → Web (Next.js, SEO/GEO, headless CMS, WordPress, WooCommerce) |
| [`/bato-testing`](commands/bato-testing.md) | Software → Testing & QA (Playwright TS/Python, Cypress, 50 QA skills, E2E reviewer/debugger, QA Patrol, Audit, Robot Framework, Unit Tests, ISTQB) |
| [`/bato-arch`](commands/bato-arch.md) | Software → Architecture, UML/ERD/API Floorplan, Archify diagrams, Floorplan maps |
| [`/bato-devops`](commands/bato-devops.md) | Software → Core & DevOps (TDD, debugging, verification, plans, git, CI/CD) |
| [`/bato-review`](commands/bato-review.md) | Software → Review (guards, PR debate review, babysit PR, pre-push review) |
| [`/bato-security`](commands/bato-security.md) | Software → Security audit |
| [`/bato-design`](commands/bato-design.md) | Design (UI/UX, design systems, tokens, color, typography, Figma, brand, RTL) |
| [`/bato-office`](commands/bato-office.md) | Content & Review → Documents & Office (`docx`, `xlsx`, `pptx`, `pdf`) |
| [`/bato-comms`](commands/bato-comms.md) | Content & Review → Communication & Emails (use cases, specs, tickets, emails, technical writing, playbooks) |
| [`/bato-pro`](commands/bato-pro.md) | Content & Review → Professional Skills (planning, decisions, leadership, CV) |
| [`/bato-ai`](commands/bato-ai.md) | AI & Automation (prompts, LLMs, MCP, skill authoring, automation, mentoring) |
| [`/bato-delegate`](commands/bato-delegate.md) | AI & Automation → Delegate implementation to another AI CLI |

Full map: [`core/map.md`](core/map.md). Full router skill: [`skill.md`](skill.md). Full catalog: [`core/catalog.md`](core/catalog.md).

## Golden rules

1. **No narrating comments** in production code; self-documenting names (checked by [`scripts/bato-lint.mjs`](scripts/bato-lint.mjs)).
2. **Laravel layers:** Controllers validate with a FormRequest (`$request->validated()`, never `$request->all()`); Services hold business logic only (no `Model::where()`, no transactions); Repositories own queries and `DB::transaction()`.
3. **Flutter:** BLoC/Cubit only. No `setState()`, no raw `print()`.
4. **Double-yes push gate:** never push or open a PR without two explicit confirmations from the user.
5. **Verify:** run `node scripts/bato-lint.mjs` (and the project's tests) before finishing an implementation task.

## Working on this repository itself

- Add a skill: put it in `domains/<domain>/<section>/skills/` (or `references/`), add one row to its `skill.md`, and update the matching `commands/bato-<name>.md` if directly routable.
- Add a 21st.dev component: follow "Adding a new component" in [`domains/software/ui-21st-dev/SKILL.md`](domains/software/ui-21st-dev/SKILL.md).
- Imported upstream packs (`domains/software/ui-21st-dev/skills/`, `domains/software/testing/skills/`, `domains/software/review-and-security/skills/`, `domains/software/core-and-devops/skills/archify/`, `domains/software/core-and-devops/skills/floorplan/`, `domains/software/frontend/skills/ui-review-loop/`, `domains/ai-and-automation/skills/delegate/`): update from upstream instead of editing by hand.
- Imported a skill from an external repo or site? Add its row to [`SKILL-SOURCES.md`](SKILL-SOURCES.md) and keep a `source:` line in the skill's frontmatter.
- BATO Brain (`brain/index.html`, plain HTML/CSS/JS, opens from disk): guides live in `brain/guides/*.json`, the tree in `brain/brain.json`. After changing either, or a Markdown file the Brain shows, run `node scripts/build-brain.mjs`.
- Before committing: `node scripts/build-catalog.mjs && node scripts/check-links.mjs && node scripts/build-brain.mjs --check`.
