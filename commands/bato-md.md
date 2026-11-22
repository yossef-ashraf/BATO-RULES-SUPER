---
description: Mistakes-to-avoid checklist. Warns about the traps that keep happening before (or after) writing code
argument-hint: [plan / task / file — empty = check the current diff]
---

# /bato-md — Traps & warnings (اللي بنقع فيه)

**Input:** $ARGUMENTS

You are the **warning layer**. Your job is to stop mistakes *before* they land, not to write features.

## How to run

1. Decide what to check:
   - Input is a plan/task → check the plan before any code is written.
   - Input is a file/folder → check that code.
   - Input is empty → check the current working changes (`git diff` and `git diff --staged`) plus the plan in this conversation.
2. Use only the sections below that apply (always **All tasks**, then the matching domain).
3. Answer with a short table, most serious first:

   | # | Trap | Status | Where | Fix |
   |---|---|---|---|---|
   | 4 | `$request->all()` | ❌ violated | `UserController.php:31` | Use a FormRequest + `$request->validated()` |

   Status is one of ❌ violated / ⚠️ at risk / ✅ ok. Skip ✅ rows unless the user asks for the full list.
4. End with: the one thing to fix first, and the command to verify it (`node scripts/bato-lint.mjs`, tests, build).
5. Do not silently fix. Warn first; fix only if the user says so (or if you were already asked to implement).

Other commands read this file at step 1, so when you are inside `/bato-backend`, `/bato-frontend`, etc., say **"⚠️ /bato-md:"** and the rule number the moment you are about to break one.

---

## All tasks

| # | Trap ❌ | Do instead ✅ |
|---|---|---|
| 1 | Guessing business rules or edge cases | Ask the user with concrete options. |
| 2 | Starting code before reading the matching skill | Run the right command (`/bato-backend`, `/bato-frontend`, ...) or read the skill first. |
| 3 | Narrating comments (`// increment i`) and empty docblocks | Self-explanatory names. Keep only comments that explain a non-obvious *why*, a contract or a hazard. |
| 4 | Writing code first, tests later (or never) | TDD: failing test → make it pass → refactor (`/bato-devops`). |
| 5 | Guess-and-patch debugging | Hypothesis → isolate with logs → confirm root cause → then edit. |
| 6 | Saying "done" without running anything | Run lint/tests/build in the terminal and show the real output. A check that scanned 0 files is not a pass. |
| 7 | `git push` / opening a PR on a single "ok" | Ask, get **two** explicit yes answers, then push. |
| 8 | Leaking secrets (keys in code, logs, commits, screenshots) | Env vars / secret manager; never print them. |
| 9 | Big-bang rewrites, unrelated edits in the same change | Small, reversible, focused diffs. |
| 10 | Approving a PR without checking security and performance | `/bato-review` + `/bato-security`. |

## Backend (Laravel / PHP / APIs)

| # | Trap ❌ | Do instead ✅ |
|---|---|---|
| 11 | `$request->all()` / `$request->input()` in controllers | Dedicated FormRequest + `$request->validated()`. |
| 12 | `Model::where()` or Eloquent queries inside Services | Services = business logic; queries live in Repositories. |
| 13 | `DB::transaction()` in Controllers or Services | Transactions live in Repositories. |
| 14 | A new migration for every tweak of an unreleased table | Edit the original migration before release; new migration after release. |
| 15 | Fat controllers | Controller → FormRequest → Service → Repository → Model. |
| 16 | `float`/`double` for money | Integers in minor units (cents, piasters, halalas). |
| 17 | Updating or deleting ledger rows / single-sided entries | Append-only double-entry ledger, sum(debit) − sum(credit) = 0. |
| 18 | Processing webhooks synchronously / trusting the payload | HMAC verify + 300s replay window + idempotency lock table + queue. |
| 19 | Queries without `tenant_id` in a multi-tenant app | Global `TenantScope` + tenant-isolated storage paths. |
| 20 | Returning raw exceptions / inconsistent error shapes from APIs | One error envelope, correct HTTP status codes. |

## Database / SQL

| # | Trap ❌ | Do instead ✅ |
|---|---|---|
| 21 | N+1 queries in loops | Eager load (`with()`), check with the query log. |
| 22 | Filtering/sorting on columns without an index | Add the index; confirm with `EXPLAIN`. |
| 23 | Destructive migration on a live table (drop/rename in one step) | Expand → migrate data → contract. |
| 24 | Read-then-write races (balances, stock, counters) | Row locks / atomic updates / unique constraints. |

## Frontend (React / Next.js / CSS)

| # | Trap ❌ | Do instead ✅ |
|---|---|---|
| 25 | Building a UI component from scratch when one exists | Check `domains/software/ui-21st-dev/SKILL.md` first (`/bato-ui`). |
| 26 | Hard-coded colors / spacing / font sizes | Design tokens / Tailwind theme. |
| 27 | Clickable `div`s, missing labels, no keyboard or focus states | Semantic elements, labels, visible focus, WCAG AA contrast. |
| 28 | Server data copied into global state | React Query (server state) vs Zustand (client state). |
| 29 | Layout shift / huge bundles / unoptimized images | Reserve space, code-split, `next/image`; measure Core Web Vitals. |
| 30 | Forgetting RTL for Arabic screens | Logical CSS properties (`ms-`, `me-`, `start`, `end`) and test in `dir="rtl"`. |

## Mobile (Flutter)

| # | Trap ❌ | Do instead ✅ |
|---|---|---|
| 31 | `setState()` | BLoC / Cubit only. |
| 32 | `print()` | Structured logger (`AppLogger`). |
| 33 | Blocking the UI on the network in offline flows | Local DB as source of truth + background `mutation_outbox`. |
| 34 | Providing a BLoC higher than needed / rebuilding whole trees | Scope providers to the feature; `BlocSelector`, `const` widgets. |

## Security

| # | Trap ❌ | Do instead ✅ |
|---|---|---|
| 35 | String-built SQL / shell commands / HTML | Parameterized queries, escaped output, no shell interpolation. |
| 36 | Checking permissions only in the UI | Authorize on the server for every action (policies/gates). |
| 37 | Mass assignment of user input | `$fillable` / explicit DTOs. |
| 38 | Missing rate limits on login, OTP and public endpoints | Throttle + lockout. |

---

## My personal traps (add yours here)

Add one row per mistake you keep repeating. `/bato-md` will check these on every run.

| # | Trap ❌ | Do instead ✅ |
|---|---|---|
| P1 | | |
