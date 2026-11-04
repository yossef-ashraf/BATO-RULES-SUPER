# BATO Rules Super — Agent Instructions

Every coding agent (Claude Code, Codex, Cursor, Copilot, Windsurf, Antigravity, Gemini, Aider) working here follows this file.

## Step 0 — Route before you work

1. Find the matching command in the table and read `commands/<name>.md`. It tells you exactly which skill files to load.
2. Every command starts by reading [`commands/md.md`](commands/md.md) (the traps list). Warn the user with **"⚠️ BATO /md:"** before breaking any rule in it.
3. If the user types `/<name>` (or "use BATO <name>"), run that command file.

| Command | Area |
|---|---|
| [`/bato`](commands/bato.md) | Help / auto-route |
| [`/md`](commands/md.md) | Warnings and known traps |
| [`/backend`](commands/backend.md) | Laravel/PHP, APIs, databases, SQL, queues, caching, webhooks, money |
| [`/frontend`](commands/frontend.md) | React, state, CSS, performance, accessibility |
| [`/ui`](commands/ui.md) | 21st.dev components and CLI ([`21st-dev/SKILL.md`](21st-dev/SKILL.md)) |
| [`/mobile`](commands/mobile.md) | Flutter, BLoC, offline sync, native |
| [`/web`](commands/web.md) | Next.js, SEO, CMS, WordPress/WooCommerce |
| [`/design`](commands/design.md) | UI/UX, tokens, Figma, brand |
| [`/arch`](commands/arch.md) | Architecture, system design, Archify diagrams |
| [`/devops`](commands/devops.md) | TDD, debugging, verification, git, CI/CD |
| [`/review`](commands/review.md) | Guards, PR review, babysit PR |
| [`/security`](commands/security.md) | Security audit |
| [`/delegate`](commands/delegate.md) | Delegate to another AI CLI |
| [`/office`](commands/office.md) | docx, xlsx, pptx, pdf |
| [`/comms`](commands/comms.md) | Specs, tickets, emails |
| [`/ai`](commands/ai.md) | Prompts, LLMs, MCP |
| [`/pro`](commands/pro.md) | Planning, leadership, CV |

Full router and folder map: [`skill.md`](skill.md). Every file: [`catalog.md`](catalog.md).

## Golden rules

1. **No narrating comments** in production code; self-documenting names (checked by [`scripts/bato-lint.mjs`](scripts/bato-lint.mjs)).
2. **Laravel layers:** Controllers validate with a FormRequest (`$request->validated()`, never `$request->all()`); Services hold business logic only (no `Model::where()`, no transactions); Repositories own queries and `DB::transaction()`.
3. **Flutter:** BLoC/Cubit only. No `setState()`, no raw `print()`.
4. **Double-yes push gate:** never push or open a PR without two explicit confirmations from the user.
5. **Verify:** run `node scripts/bato-lint.mjs` (and the project's tests) before finishing an implementation task.

## Working on this repository itself

- Add a skill: put it in `<area>/skills/` (or `<area>/references/` for checklists), add one row to `<area>/skill.md`, and to the matching `commands/<name>.md` if users should reach it directly.
- Add a 21st.dev component: follow "Adding a new component" in [`21st-dev/SKILL.md`](21st-dev/SKILL.md).
- Imported skill packs (`21st-dev/skills/`, `programming/review-and-security/skills/`, `programming/core-and-devops/skills/archify/`, `ai-and-modern-tools/skills/delegate/`, `programming/frontend/skills/ui-review-loop/`) are upstream copies: update them from upstream instead of editing by hand.
- Before committing: `node scripts/build-catalog.mjs && node scripts/check-links.mjs`.
