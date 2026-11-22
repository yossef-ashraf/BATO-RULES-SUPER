---
name: SKILLS-review
description: One review skill for backend Laravel / PHP work — merges the coding-standards checklist, the formal PR review, and the pre-push local-diff review. Use to self-review a diff, review a GitHub PR (formal Markdown report + optional inline comments + merge verdict), or gate local changes before a push (PASS/WARN/FAIL scorecard + push recommendation). Evidence-based, no feature implementation unless separately asked.
license: MIT
metadata:
  author: Youssef Ashraf
  merged_from: [SKILLS-review, laravel-pr-review by Ezzat Malak, pre-push-review by Ezzat Malak]
  version: "2.0.0"
  category: Code Review
---

# SKILLS-review

Review Laravel / PHP changes against the `SKILLS-coding` standards, plus security /
performance / clean-code depth. One skill, three targets:

| Target | Deliverable | Report file |
|--------|-------------|-------------|
| **Self-review** — your own diff, fast standards pass | findings grouped Blocker → Should fix → Nit, in chat | none |
| **PR review** — a GitHub PR / branch / commit range | one Markdown report + merge verdict, optional inline comments | `PR_REVIEW.md` |
| **Pre-push** — local uncommitted / unpushed changes | one Markdown report + PASS/WARN/FAIL scorecard + push recommendation | `PRE_PUSH_REVIEW.md` |

Reference material (read when the diff touches the area):
`../references/review-security.md`, `../references/review-performance.md`, `../references/review-clean-code.md`,
`../references/review-scoring.md`, and the two report templates, all in `../references/`.

---

## Phase 0 — Resolve target and mode

Echo these back before doing anything else:

1. **Target.** Self-review, PR (number/URL/branch/commit range), or pre-push (default: working
   tree + staged + untracked vs `HEAD`). If ambiguous, compare the current branch against the
   detected base (`origin/main`, `origin/master`, `main`, `master`).
2. **Report path.** PR → `PR_REVIEW.md`; pre-push → `PRE_PUSH_REVIEW.md`; self-review → none
   (chat only). Honor any path the user gives.
3. **Depth.** Default **Standard**.
   - **Quick** — diffs under ~150 lines with no controller/route/auth/DB changes. Phases 1–2,
     security + correctness + the standards checklist only, skip the build, report High/Critical
     and obvious wins.
   - **Standard** — all phases, all categories, safe validation, full report.
   - **Deep** — security-sensitive / large / pre-release. Standard plus: trace every changed
     route/controller/job/command end to end, run the test suite and static analysis, expand
     the reference checklists, add the Phase 8 self-audit.
4. **Inline comments** (PR only). Off by default. Only when the user explicitly asks, and only
   after the report exists (Phase 9).
5. **Fix mode.** Off by default. Do not modify code, deps, config, migrations, or tests unless
   the user explicitly asks for fixes after the review.

---

## Principles

1. Review the delta first, then read enough surrounding code to validate behavior and impact.
2. Report issues introduced or materially worsened by the change. Don't flood the report with
   unrelated legacy debt.
3. Every finding must be reproducible from code, config, test output, or a stated assumption.
4. Prefer few high-confidence findings over speculative warnings.
5. Explain **why** it matters in this codebase, not just the general rule.
6. Recommendations are concrete and proportionate — no broad rewrites when a focused fix is safer.
7. Framework behavior is version-dependent — read `composer.json` / `composer.lock` / config first.
8. Don't recommend caching, queues, repositories, or patterns without evidence of a real problem.
9. Correctness risks ≠ style preferences. Style-only opinions aren't findings unless they
   violate an established repo convention (PSR-12, Pint, the standards below).
10. A clean static-analysis/test result does not prove security, performance, or correctness.
11. **Verification Before Completion (إلزامي بالأدلة):** Evidence before assertions always. Never assert that a bug is resolved or a requirement is satisfied without running tests and capturing output (`verification-before-completion`).
12. **Receiving Code Review (التعامل الدقيق مع الملاحظات):** Follow `receiving-code-review` — never accept suggestions blindly or offer performative agreement. Verify technically against the codebase first.

---

## Phase 1 — Scope

1. Read repo guidance: `AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`, `README.md`, and this bundle.
2. Detect the stack: `composer.json` / `composer.lock`, PHP + `laravel/framework` version, key
   packages (Sanctum, Passport, Filament, Livewire, Horizon, Octane, Pest/PHPUnit, Larastan,
   Pint), L11/12 slim skeleton vs older, DB/queue/cache drivers, plain `app/` vs modular (`Modules/<Name>/...`) layout.
3. Get the exact diff:
   - GitHub PR → `gh pr view` / `gh pr diff` (pass the PR number).
   - Otherwise → merge-base of the target branch vs `HEAD`.
   - Pre-push → working tree + staged + untracked vs `HEAD` (or staged / unpushed / all-local
     if the user asked).
4. Record base, head, commit range, changed files, excluded generated files (`composer.lock`,
   compiled assets), and any limitations.

## Phase 2 — Understand the change

1. Summarize the intended behavior from the description, commits, tests, and code.
2. Trace changed entry points and their call paths: routes, controllers, middleware, Form
   Requests, Gates/Policies, models/relations/scopes/casts, migrations, jobs/listeners/events/
   commands/schedulers, notifications/mailables, API resources, external `Http` calls, storage,
   webhooks.
3. Identify trust boundaries, user-controlled inputs, privileged operations, expensive paths,
   and code shared across routes/jobs.
4. Compare implementation behavior with tests and established project patterns.

## Phase 3 — Safe validation

Non-destructive checks only. Do not install packages, run migrations against real data, or
change files without permission. Preferred order:

1. Focused tests for the changed behavior (`php artisan test`, `phpunit`, `pest`).
2. Static analysis when configured (`phpstan` / Larastan, Psalm).
3. Style check, report-only (`vendor/bin/pint --test`).
4. Broader unit/feature tests.
5. `composer audit` when already configured.

Never run `migrate:fresh`, `db:wipe`, or `migrate` on a real DB. Record every command, its
outcome, and the reason for any skipped check. Never claim a check passed that was not run.

---

## Phase 4 — Standards checklist (the primary lens — run every time)

Each hit is a finding; scope / architecture hits are
usually **Blocker**.

### Scope & reuse
- [ ] New file / class / model / Interface / Job / Command / Trait created where one already exists? → **Blocker**
- [ ] New API / param / cron added where an existing one does the job?
- [ ] Changes larger than the ticket needs? Added keys / fields not asked for?
- [ ] Edits to files unrelated to the task?

### Comments
- [ ] Any comment or docblock added? → must be removed (run `SKILLS-comment-cleanup`).
- [ ] Commented-out code left behind? Debug `dd`/`dump`/logs left in?

### Architecture (layered: Controller → FormRequest → Service → Repository/Queries → Model)
- [ ] Business logic in Repository / Controller / Model / Resource instead of Service? → **Blocker**
- [ ] Model used directly inside a Service (`Model::where`)? Must go through the Repository.
- [ ] `DB::transaction` in the Service instead of the Repository?
- [ ] Controller + Service + Repository created per small feature/report?
- [ ] Reusable logic placed in the wrong class instead of a shared one?
- [ ] A new function written where an existing scope / relation does the job?

### Enums & constants
- [ ] Fixed status/type/channel strings repeated across methods/files instead of one Enum?
- [ ] Enum outside its module? Values not `snake_case`? `toArray()`/`values()` not DRY?

### Validation
- [ ] Validation in the Service/Controller instead of the FormRequest?
- [ ] `$request->all()` instead of `$request->validated()`?
- [ ] Backend-computed values (`total_amount`, `subtotal`) accepted from the frontend?
- [ ] Fields that should not be sent made `nullable` instead of removed?
- [ ] FormRequest name not unique/descriptive?
- [ ] Weak assumptions (any non-email treated as a phone)?

### Resource / response
- [ ] Service calls or calculations inside a Resource?
- [ ] Value recomputed every time instead of read from DB?
- [ ] Duplicate keys for the same value (`subTotal` + `sub_total`)?
- [ ] Extra keys the frontend doesn't need?
- [ ] Shared Resource response shape changed without checking every other caller?
- [ ] Translation not conditioned on the current locale (`->translations->first()`)?
- [ ] Function name doesn't match what it returns?

### Performance
- [ ] N+1 — missing `with()` before a loop?
- [ ] External API call inside a loop or on every created record?
- [ ] Heavy DB work inside an Observer? (eager-load with `with()` before it runs)
- [ ] Email/notification sent instantly instead of queued?
- [ ] Unstable cache key (lat/lng)?

### Migrations & DB
- [ ] New migration file for a table still in development instead of editing the original?
- [ ] Table columns split across multiple migration files?
- [ ] New column where an existing one works (`created_at` vs a new `expires_at`)?
- [ ] Columns with no purpose? `string` where `text` is needed for long values?
- [ ] A computed `isExpired()` where a DB status belongs?

### Naming & location
- [ ] Class / file / function not following the framework's naming conventions?
- [ ] Non-descriptive names (the name says how it's used, not what it is)?
- [ ] Wrong place — mobile vs web routes, module vs main app, Admin vs Booking directory?
- [ ] Full class paths inline instead of `use` at the top?

### Error handling & logging
- [ ] Missing failure handling for operations that can fail (OTP send, refund)?
- [ ] Missing log line per step in a sync/job?
- [ ] Variable possibly undefined in a `catch` (initialize to `null`)?
- [ ] Function return used without checking an expected key exists?
- [ ] Pointless `try/catch` that swallows the error?

### Complexity
- [ ] Long method chains that make debugging hard?
- [ ] Method called only once kept separate?
- [ ] Two near-identical internal functions?
- [ ] Code that is simply "not readable"?

### Business correctness (ask — don't assume)
- [ ] Any implemented rule/condition not backed by the ticket or code? → flag as an Open Question
- [ ] Step ordering wrong (status updated before the refund succeeds)?
- [ ] Not all cases handled?
- [ ] Handles conditions that should never happen?

---

## Phase 5 — Depth lenses (Standard + Deep)

Apply on top of Phase 4 when the diff touches these areas.

**Security** — read `../references/review-security.md`. At minimum: authz on every privileged entry
point (Policies/Gates/`authorize`/`can`/FormRequest `authorize()`); mass assignment
(`$fillable`/`$guarded`, `$request->all()` into `create`/`update`); SQL injection (`DB::raw`,
`whereRaw`, `orderByRaw`, dynamic columns); XSS (`{!! !!}`, `Js::from`, `HtmlString`); CSRF /
SameSite; injection & unsafe execution (`exec`, `eval`, `unserialize`, path traversal); SSRF &
open redirects; secret exposure (`APP_DEBUG`, `dd()`, logs, job payloads); token/cookie safety;
rate limiting on login/reset/OTP/upload/webhook + webhook signature checks; file-upload
validation; data leakage from over-broad resources or missing tenant/user scoping. Every
security finding must describe a reachable attack or failure path.

**Performance** — read `../references/review-performance.md`. N+1; queries in loops; `SELECT *` on
wide tables; unbounded result sets that need `chunk`/`cursor`/pagination; missing indexes for
new filter/sort/FK columns; redundant queries; expensive synchronous work that should be
queued; caching correctness (per-user/tenant keys, invalidation on writes); over- and
under-eager-loading; Octane static/singleton state leakage.

**Clean code** — read `../references/review-clean-code.md`. Names/intent/cohesion per PSR-12; correct
separation of concerns without inventing layers; risky duplication vs premature abstraction;
type safety (param/return/property types, enums, readonly, DTOs); predictable error handling
and transactions around multi-step writes; Eloquent idioms; dead code / magic values / stale
comments; tests for new behavior, regressions, authz, validation, failure cases; migration
safety and reversibility (`down`, non-destructive changes).

---

## Phase 6 — Classify findings

IDs by category: `SEC-001`, `PERF-001`, `CLEAN-001`, `STD-001` (standards).

**Severity:** Critical (directly exploitable / catastrophic) · High (likely breach, major
correctness failure, serious data exposure, substantial regression) · Medium (meaningful risk
under realistic conditions, or debt likely to cause defects) · Low (limited/localized).

**Confidence:** High (confirmed by code path / test / command output / framework behavior) ·
Medium (strong evidence, runtime/config could alter it) · Low (plausible — put under Open
Questions, not a blocking finding).

Each finding: ID + title · severity + confidence · exact file and line/range · evidence and
affected path · why it matters here · concrete recommendation · verification guidance / suggested
test · reference (project rule, docs, standard). Don't duplicate one root cause across
categories — file it under primary impact, cross-reference the rest.

---

## Phase 7 — Verdict / Scorecard

### PR review → one merge verdict
- **Block** — ≥1 confirmed Critical, or a confirmed High security/correctness issue that makes merging unsafe.
- **Needs changes** — High issues, or material Medium issues, to fix before merge.
- **Approve with follow-ups** — no blocker; only bounded Medium/Low to track separately.
- **Approve** — no substantiated issues in scope.

### Pre-push → scorecard + push recommendation
Read `../references/review-scoring.md` and apply mechanically. Per measurement (Security, Performance,
Clean Code — and Standards), count confirmed (High/Medium confidence) findings by severity:
- **FAIL** if any Critical or High · **WARN** if a Medium, or 3+ Low · else **PASS**.

Overall push recommendation from the worst level:
- **Do not push** — any FAIL from a Critical, or a confirmed High security/correctness issue.
- **Fix before push** — any High-driven FAIL, or 2+ WARN with material Medium issues.
- **Push with follow-ups** — no FAIL; only WARN/PASS with bounded items to track.
- **Ready to push** — all measurements PASS.

The verdict/recommendation follows the evidence, not the comment count.

---

## Phase 8 — Write the report

- **Self-review:** no file. In chat: findings grouped Blocker → Should fix → Nit (file:line,
  what's wrong, the fix), then the verdict line.
- **PR:** fill `../references/review-template-pr.md`. H1 `# Laravel PR Code Review`.
- **Pre-push:** fill `../references/review-template-pre-push.md`, including the Scorecard
  and push recommendation.

One report only — never split security/performance/clean-code into separate files. Include all
category sections even when empty ("No substantiated findings in the reviewed scope."). Include
the validation commands run and any limitations. Never reproduce a secret value — report the
variable, file, and risk only.

**Deep-mode self-audit before finishing:** every finding has a concrete location, a reachable
path/reproduction, and a proportionate fix; remove anything that is only a style preference or
can't be substantiated; the verdict follows the evidence, not the finding count; no secret is
in the report.

In chat, return only: a concise summary, the verdict/scorecard + counts by severity, and the
report path. Do not paste the full report into chat.

---

## Phase 9 — Optional: inline PR comments (PR target only)

Only when the user explicitly asks and the target is a GitHub PR with `gh` installed and
authenticated.

1. Confirm the exact scope (which findings, which PR) — posting is outward-facing and hard to undo.
2. Keep each comment short: finding ID, severity/confidence, one-line impact, the fix. Link to the report.
3. Anchor each comment to the precise file and line. Never include a secret value.
4. Prefer one batched review over many comments. Summarize what was posted in chat afterward.
5. Do not approve, request changes, or merge on the user's behalf unless explicitly told to.

## The PR / push gate (applies across every target)

Reviewing a diff never authorizes acting on it. Never run `git push`, `gh pr create`,
`gh pr merge`, or open / update / merge a pull request on your own. To do any of these: ask a
direct yes/no question naming exactly what you'll do, get an explicit **yes**, ask again, get a
second **yes**. Any "no", silence, or off-topic reply = stop. A passing scorecard, an "Approve"
verdict, "done", or "looks good" is **not** approval to push or open a PR.
