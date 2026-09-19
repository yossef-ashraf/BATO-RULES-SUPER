---
name: bato-rules
description: A working-standards and skills bundle spanning backend Laravel / PHP (analysis, coding, review, comment cleanup, data modeling), Flutter / Figma feature development, Next.js / React PR review, technical SEO / GEO audits, technical communication, and delegating to other model CLIs. Load at the start of any task and route to the sub-skill for the phase and stack so work passes review the first time.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "3.0.0"
  category: Engineering Standards
---

# BATO Rules

One bundle. Skills fall into three groups:

- **Backend standards** — how backend Laravel / PHP work should be done: `SKILLS-analysis`,
  `SKILLS-coding`, `SKILLS-review`.
- **Tools** — cleaning comments, data modeling, technical communication, delegating to other
  CLIs, Next.js PR review, technical SEO / GEO audit.
- **Frontend / Flutter · Figma library** — 29 skills for Flutter feature development, Figma
  conversion, BLoC/Cubit patterns, and the coding standards behind them (see the section below).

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

## Route by phase

| Phase | Skill | Path |
|-------|-------|------|
| Understand a ticket / codebase before writing code; investigate a bug; analyze data | `SKILLS-analysis` | `SKILLS/SKILLS-analysis.md` |
| Write or change code; fast guardrail check at any point (the recurring-mistakes table is its first section) | `SKILLS-coding` | `SKILLS/SKILLS-coding.md` |
| Review anything — self-review a diff, review a GitHub PR (report + verdict), or gate local changes before a push (scorecard) | `SKILLS-review` | `SKILLS/SKILLS-review.md` |
| Strip comments/docblocks to standard after coding | `SKILLS-comment-cleanup` | `SKILLS/SKILLS-comment-cleanup.md` |
| Design a schema / ER model / status enums / seed fixtures | `SKILLS-data-modeling` | `SKILLS/SKILLS-data-modeling.md` |
| Write an update / email to executives, product, or ops (schema change, migration, incident, release) | `SKILLS-tech-communication` | `SKILLS/SKILLS-tech-communication.md` |
| Hand a task to Codex / Gemini / Cursor / Aider and summarize | `SKILLS-delegate` | `SKILLS/SKILLS-delegate.md` |
| Review a Next.js / React PR or diff (App or Pages Router) | `nextjs-pr-review` | `SKILLS/nextjs-pr-review.md` |
| Technical SEO / GEO audit of a live site or codebase (crawlability, SSR, Core Web Vitals, structured data, AI-crawler access) | `technical-seo-geo-audit` | `SKILLS/technical-seo-geo-audit.md` |
| Build a Flutter feature / convert a Figma design / apply Flutter coding standards | Flutter · Figma library | see the section below |

`SKILLS-review` was merged from the standalone `laravel-pr-review` and `pre-push-review` skills;
their reference material and report templates now live in `PROVIDERS/`. The standalone
`SKILLS-recurring-mistakes` guardrail was merged into `SKILLS-coding` (its first section).
`nextjs-pr-review` and `technical-seo-geo-audit` are vendored copies (by Ezzat Malak) — their
Node / shell / Python scripts are not bundled; each file's header says what to run by hand, and
their references / templates are the `PROVIDERS/REVIEW-NEXTJS-*` and `PROVIDERS/SEO-*` files.

## Frontend / Flutter · Figma skill library

29 skills under `SKILLS/`, for a specific Flutter architecture ("Flutter_Base"). Load the ones
relevant to the task.

**Feature workflow**
- `feature-development` / `feature-prompt` — the full phase checklist (Figma MCP + Postman MCP → verify)
- `post-feature-review` — automatic code review after finishing a feature
- `multi-screen-flow` · `navigation-patterns` · `scaffold-patterns` — screen flow, routing, scaffolds

**Figma → Flutter**
- `figma-to-flutter` · `figma-widget-mapping` · `figma-mcp-mapping` · `design-tokens` — design → code + token mapping
- `figma-task-extractor` — extract screens from a Figma file into task files

**API & forms**
- `api-design` — generate a Postman collection from Figma screens
- `api-pipeline` — Postman → Model → Entity → DataSource → Repository → UseCase → Cubit → UI
- `form-api-pipeline` — FormMixin / ViewController / validation / LoadingButton / upload / success handling
- `search-field-debounce` — real search field with rxdart debounce

**State (BLoC / Cubit)**
- `bloc-patterns` — AsyncCubit, CRUD local updates, PaginatedCubit, BlocListener
- `bloc-provider-scoping` — where to provide cubits, single vs multi, shared vs isolated
- `di-and-architecture` — DI usage and layering

**Standards & quality**
- `coding-standards` — colors, sizes, text styles, core widgets, extensions, forms, naming
- `clean-code-and-refactoring` · `widget-efficiency` · `flutter-patterns` — clean, minimal-depth widget trees
- `error-handling-and-resilience` · `logging-and-debugging` · `performance-and-memory` — resilience, safe logging, perf/memory
- `accessibility` · `rtl-arabic` — a11y (labels, tap targets, contrast) and RTL Arabic
- `notifications` — FCM push via awesome_notifications
- `pubspec-manager` — package detection, platform config, method channels

## The standard task loop

1. **`SKILLS-analysis`** — restate the ticket, list the files to touch, search for what
   already exists, name the assumptions, confirm scope. Report back before writing code.
2. **`SKILLS-coding`** — implement inside the layered architecture, no new files/comments/
   migrations without asking, all validation in FormRequests, fixed values as Enums.
3. **`SKILLS-comment-cleanup`** — sweep the changed files; the coding standard is zero comments.
4. **`SKILLS-review`** (self-review target) — run the standards checklist over your diff.
5. **`SKILLS-review`** (pre-push target) — score Security / Performance / Clean Code before push.
6. For a formal review of someone else's PR, use **`SKILLS-review`** with the PR target.
7. Never `git push` or open a PR yourself — see **The PR / push gate** above (double yes required).

The backend loop above is for Laravel / PHP work. For Flutter features follow
`feature-development` / `feature-prompt` then `post-feature-review`; for a Next.js PR use
`nextjs-pr-review`; for an SEO/GEO check use `technical-seo-geo-audit`.

## Notes

- `SKILLS-coding` §0 says "zero comments"; `SKILLS-comment-cleanup` is the tool that enforces it.
- `SKILLS-review` has three targets in one skill — self-review (chat only), PR (formal report
  + merge verdict + optional inline comments), pre-push (PASS/WARN/FAIL scorecard + push
  recommendation). They share the same standards checklist as the primary lens.
- `SKILLS-data-modeling` pairs with `SKILLS-coding` when a schema gets implemented (one
  migration per table, Enums beside the code that owns them).
- `SKILLS-tech-communication` is for outward-facing writeups — never fabricate stakeholder
  names; bracket every unknown as `[Placeholder]`.

## Context: the stack

- **Backend:** Laravel 9–12, PHP 8.1–8.4. Plain `app/` layout or modular (`Modules/<Name>/...`).
  Layers: **Controller → FormRequest → Service → Repository / Queries → Model**.
- **Frontend:** a specific Flutter architecture ("Flutter_Base") — BLoC/Cubit, clean-architecture
  layering, Figma-driven; and Next.js / React (App or Pages Router) for web review.
- Adjust every rule to the installed framework version and the repository's own conventions —
  read `composer.json` / `composer.lock` and any `CLAUDE.md` / `AGENTS.md` / `CONTRIBUTING.md`
  first. Where a repo convention and a rule here disagree, the repo convention wins.
