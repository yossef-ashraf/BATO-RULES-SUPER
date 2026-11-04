---
name: bato-rules
description: >-
  BATO Rules Super — engineering skills router. Use at the start of any coding,
  design, review, documentation or AI-tooling task to find the exact skill file
  to read. Slash commands: /bato (help), /md (warnings), /backend, /frontend,
  /ui, /mobile, /web, /design, /arch, /devops, /review, /security, /delegate,
  /office, /comms, /ai, /pro.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "4.0.0"
---

# BATO Rules Super

One router, one command per area. You never need to browse folders.

## 1. Use a command

Each command lives in [`commands/`](commands/) and is a short table: *what you want → which file to read*. Every command first reads [`commands/md.md`](commands/md.md) so the AI warns you before it repeats a known mistake.

| Command | Use it for |
|---|---|
| [`/bato`](commands/bato.md) | Help — list commands, or let BATO pick for you |
| [`/md`](commands/md.md) | ⚠️ Warnings: check a plan, a file or the current diff against the known traps |
| [`/backend`](commands/backend.md) | Laravel/PHP, APIs, auth, databases, SQL, queues, caching, webhooks, money |
| [`/frontend`](commands/frontend.md) | React, state, CSS, performance, accessibility, frontend tests |
| [`/ui`](commands/ui.md) | 21st.dev: 20 saved components + search/install/generate |
| [`/mobile`](commands/mobile.md) | Flutter, BLoC/Cubit, offline sync, native, React Native |
| [`/web`](commands/web.md) | Next.js, SEO/GEO, headless CMS, WordPress, WooCommerce |
| [`/design`](commands/design.md) | UI/UX, design system, tokens, color, Figma, brand |
| [`/arch`](commands/arch.md) | Architecture, system design, ADRs, Archify diagrams |
| [`/devops`](commands/devops.md) | TDD, debugging, verification, plans, git, CI/CD |
| [`/review`](commands/review.md) | Guards (clean-code/tests/docs), debate PR review, babysit PR |
| [`/security`](commands/security.md) | Security audit, injection, auth/permissions |
| [`/delegate`](commands/delegate.md) | Hand work to another AI CLI and review its diff |
| [`/office`](commands/office.md) | docx, xlsx, pptx, pdf |
| [`/comms`](commands/comms.md) | Specs, tickets, emails, technical writing |
| [`/ai`](commands/ai.md) | Prompts, LLMs, MCP, automation, mentoring |
| [`/pro`](commands/pro.md) | Planning, decisions, leadership, CV |

No slash commands in your tool? Just say "use BATO /backend" (or any command name) and read `commands/<name>.md`.

## 2. Folder map (same shape everywhere)

```
<area>/skill.md        index of the area
<area>/skills/         how-to guides (one task each)
<area>/references/     checklists, templates, deep dives
```

| Area | Index |
|---|---|
| Backend | [`programming/backend/skill.md`](programming/backend/skill.md) |
| Frontend | [`programming/frontend/skill.md`](programming/frontend/skill.md) |
| 21st.dev components & skills | [`21st-dev/SKILL.md`](21st-dev/SKILL.md) |
| Mobile | [`programming/mobile/skill.md`](programming/mobile/skill.md) |
| Web | [`programming/web/skill.md`](programming/web/skill.md) |
| Review & security | [`programming/review-and-security/skill.md`](programming/review-and-security/skill.md) |
| Core, architecture & DevOps | [`programming/core-and-devops/skill.md`](programming/core-and-devops/skill.md) |
| Design | [`design/skill.md`](design/skill.md) |
| AI & modern tools (incl. delegate pack) | [`ai-and-modern-tools/skill.md`](ai-and-modern-tools/skill.md) |
| Documents & office | [`documents-and-office/skill.md`](documents-and-office/skill.md) |
| Communication & emails | [`communication-and-emails/skill.md`](communication-and-emails/skill.md) |
| Professional skills | [`professional-skills/skill.md`](professional-skills/skill.md) |
| Every file, one line each | [`catalog.md`](catalog.md) |

## 3. Rules that always apply

The full list with examples is [`commands/md.md`](commands/md.md). The short version:

1. No guessing: ask when business rules or edge cases are unclear.
2. Tests first, root-cause debugging, and real terminal output before saying "done".
3. No narrating comments in production code (`node scripts/bato-lint.mjs` checks PHP/Dart).
4. Laravel: Controller → FormRequest (`validated()`) → Service (no queries) → Repository (queries + transactions).
5. Flutter: BLoC/Cubit only, no `setState()`, no `print()`.
6. Never `git push` or open a PR without two explicit confirmations.
