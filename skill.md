---
name: bato-rules
description: >-
  BATO Rules Super — engineering skills router. Use at the start of coding,
  design, review, documentation, or AI-tooling tasks to map the category and
  specialty to every exact skill the task needs.
  `/bato` starts an interactive area intake and asks for the web layer when
  relevant. Slash commands: /bato, /bato-md, /bato-backend, /bato-frontend,
  /bato-ui, /bato-mobile, /bato-web, /bato-design, /bato-arch, /bato-devops,
  /bato-review, /bato-security, /bato-delegate, /bato-office, /bato-comms,
  /bato-ai, /bato-pro.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "4.0.0"
---

# BATO Rules Super

One router, one command per area. You never need to browse folders.

## 1. Use a command

Each task command lives in [`commands/`](commands/) and maps *what you want → which file to read*. `/bato` starts with an area question, then asks for the web layer when the user selects Web. Before acting on the selected task, read [`commands/bato-md.md`](commands/bato-md.md) and warn the user before breaking a matching rule. Intake and help-only command listing do not scan the diff.

For automatic routing, classify the request by **category → specialty → exact skill files**. Read the category index, then load every task-specific skill that directly covers a distinct requirement; combine specialties when needed without loading unrelated files. When commands overlap, use the primary deliverable and the tie-breakers in [`commands/bato.md`](commands/bato.md). If no command fits, search [`catalog.md`](catalog.md) and inspect enough entries to cover the task (usually 1–3).

| Command | Use it for |
|---|---|
| [`/bato`](commands/bato.md) | Interactive area intake and skill routing; list commands on request |
| [`/bato-md`](commands/bato-md.md) | ⚠️ Warnings: check a plan, a file or the current diff against the known traps |
| [`/bato-backend`](commands/bato-backend.md) | Laravel/PHP, APIs, auth, databases, SQL, queues, caching, webhooks, money |
| [`/bato-frontend`](commands/bato-frontend.md) | React, state, CSS, performance, accessibility, frontend tests |
| [`/bato-ui`](commands/bato-ui.md) | 21st.dev: 20 saved components + search/install/generate |
| [`/bato-mobile`](commands/bato-mobile.md) | Flutter, BLoC/Cubit, offline sync, native, React Native |
| [`/bato-web`](commands/bato-web.md) | Next.js, SEO/GEO, headless CMS, WordPress, WooCommerce |
| [`/bato-design`](commands/bato-design.md) | UI/UX, design system, tokens, color, Figma, brand |
| [`/bato-arch`](commands/bato-arch.md) | Architecture, system design, ADRs, Floorplan codebase maps, Archify diagrams |
| [`/bato-devops`](commands/bato-devops.md) | TDD, debugging, verification, plans, git, CI/CD |
| [`/bato-review`](commands/bato-review.md) | Guards (clean-code/tests/docs), debate PR review, babysit PR |
| [`/bato-security`](commands/bato-security.md) | Security audit, injection, auth/permissions |
| [`/bato-delegate`](commands/bato-delegate.md) | Hand work to another AI CLI and review its diff |
| [`/bato-office`](commands/bato-office.md) | docx, xlsx, pptx, pdf |
| [`/bato-comms`](commands/bato-comms.md) | Specs, tickets, emails, technical writing |
| [`/bato-ai`](commands/bato-ai.md) | Prompts, LLMs, MCP, skill authoring and routing, automation, mentoring |
| [`/bato-pro`](commands/bato-pro.md) | Planning, decisions, leadership, CV |

No slash commands in your tool? Just say "use bato-backend" (or any command name) and read `commands/bato-<name>.md`.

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

The full list with examples is [`commands/bato-md.md`](commands/bato-md.md). The short version:

1. No guessing: ask when business rules or edge cases are unclear.
2. Tests first, root-cause debugging, and real terminal output before saying "done".
3. No narrating comments in production code (`node scripts/bato-lint.mjs` checks PHP/Dart).
4. Laravel: Controller → FormRequest (`validated()`) → Service (no queries) → Repository (queries + transactions).
5. Flutter: BLoC/Cubit only, no `setState()`, no `print()`.
6. Never `git push` or open a PR without two explicit confirmations.
