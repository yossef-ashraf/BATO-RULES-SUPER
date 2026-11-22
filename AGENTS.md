# BATO Rules Super — Shared Agent Instructions

This is the canonical, tool-neutral rules file. Every supported coding agent should use these rules through its native instructions entry point; tool-specific files should point here rather than define separate BATO policies.

| Agent | Project instructions entry point |
|---|---|
| Claude Code | `CLAUDE.md` |
| OpenAI Codex | `AGENTS.md` |
| Cursor | `.cursorrules` |
| GitHub Copilot | `.github/copilot-instructions.md` |
| Windsurf | `.windsurfrules` |
| Gemini CLI | `GEMINI.md` |
| Other agents | Load `AGENTS.md` when supported; otherwise use `use bato-<name>` and read the matching command. |

## Step 0 — Route before you work

1. Find the matching command in the table and read `commands/bato-<name>.md`. It tells you exactly which skill files to load.
2. Before acting on a task, read [`commands/bato-md.md`](commands/bato-md.md) (the traps list). Warn the user with **"⚠️ /bato-md:"** before breaking any rule in it. `/bato` intake questions and help-only command listing do not scan the diff.
3. If the user types `/bato-<name>` (or "use bato-<name>"), run that command file.

| Command | Area |
|---|---|
| [`/bato`](commands/bato.md) | Interactive area intake and skill routing |
| [`/bato-md`](commands/bato-md.md) | Warnings and known traps |
| [`/bato-backend`](commands/bato-backend.md) | Laravel/PHP, APIs, databases, SQL, queues, caching, webhooks, money |
| [`/bato-frontend`](commands/bato-frontend.md) | React, state, CSS, performance, accessibility |
| [`/bato-ui`](commands/bato-ui.md) | 21st.dev components and CLI ([`21st-dev/SKILL.md`](21st-dev/SKILL.md)) |
| [`/bato-mobile`](commands/bato-mobile.md) | Flutter, BLoC, offline sync, native |
| [`/bato-web`](commands/bato-web.md) | Next.js, SEO, CMS, WordPress/WooCommerce |
| [`/bato-design`](commands/bato-design.md) | UI/UX, tokens, Figma, brand |
| [`/bato-arch`](commands/bato-arch.md) | Architecture, system design, Archify diagrams |
| [`/bato-devops`](commands/bato-devops.md) | TDD, debugging, verification, git, CI/CD |
| [`/bato-review`](commands/bato-review.md) | Guards, PR review, babysit PR |
| [`/bato-security`](commands/bato-security.md) | Security audit |
| [`/bato-delegate`](commands/bato-delegate.md) | Delegate to another AI CLI |
| [`/bato-office`](commands/bato-office.md) | docx, xlsx, pptx, pdf |
| [`/bato-comms`](commands/bato-comms.md) | Specs, tickets, emails |
| [`/bato-ai`](commands/bato-ai.md) | Prompts, LLMs, MCP, skill authoring and routing |
| [`/bato-pro`](commands/bato-pro.md) | Planning, leadership, CV |

Full router and folder map: [`skill.md`](skill.md). Every file: [`catalog.md`](catalog.md).

## Golden rules

1. **No narrating comments** in production code; self-documenting names (checked by [`scripts/bato-lint.mjs`](scripts/bato-lint.mjs)).
2. **Laravel layers:** Controllers validate with a FormRequest (`$request->validated()`, never `$request->all()`); Services hold business logic only (no `Model::where()`, no transactions); Repositories own queries and `DB::transaction()`.
3. **Flutter:** BLoC/Cubit only. No `setState()`, no raw `print()`.
4. **Double-yes push gate:** never push or open a PR without two explicit confirmations from the user.
5. **Verify:** run `node scripts/bato-lint.mjs` (and the project's tests) before finishing an implementation task.

## Working on this repository itself

- Add a skill: put it in `<area>/skills/` (or `<area>/references/` for checklists), add one row to `<area>/skill.md`, and to the matching `commands/bato-<name>.md` if users should reach it directly.
- Add a 21st.dev component: follow "Adding a new component" in [`21st-dev/SKILL.md`](21st-dev/SKILL.md).
- Imported skill packs (`21st-dev/skills/`, `programming/review-and-security/skills/`, `programming/core-and-devops/skills/archify/`, `programming/core-and-devops/skills/floorplan/`, `ai-and-modern-tools/skills/delegate/`, `programming/frontend/skills/ui-review-loop/`) are upstream copies: update them from upstream instead of editing by hand.
- Before committing: `node scripts/build-catalog.mjs && node scripts/check-links.mjs`.
