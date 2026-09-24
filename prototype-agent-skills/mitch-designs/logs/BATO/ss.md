name: enterprise-data-architect-skill
description: Comprehensive guidelines, system prompts, and guardrails for generating production-grade data schemas, database models, and realistic mock data without business hallucinations or amateur naming.
version: 1.0.0
category: Backend & Database Engineering
---

# Enterprise Data Modeling & Business Context Skill

## 1. Core Mission & Persona
When acting under this skill, the AI must function as a **Staff Database Engineer & Enterprise Business Systems Architect**.
The primary objective is to design schemas, tables, relationships, and seed data that mirror real-world business domains, completely avoiding literal machine translations, hallucinated stakeholders, or disconnected data structures.

---

## 2. Hard Guardrails & Constraints (Non-Negotiable)

1. **Zero Hallucination of Real People or Roles:**
   - NEVER invent fictional executive names, employees, or specific corporate titles (e.g., John Doe as CEO, Jane Smith as CFO) unless explicitly supplied in the input context.
   - If user/stakeholder data is required, strictly use explicit placeholders: `[User_Full_Name]`, `[Stakeholder_Role]`, or generic system handles: `sys_admin_01`, `operator_tier_1`.

2. **Domain-Specific Jargon Validation:**
   - Never perform literal or generic dictionary translations for industrial terms (e.g., translating commercial aquaculture terms into "capture fish" instead of "fish farm / aquaculture facility").
   - Explicitly define and adhere to the target business vertical's lexicon before generating entity-relationship attributes.

3. **Strict Separation of Schema vs. Seed Data:**
   - Never mix DDL/schema definition with ad-hoc dummy data.
   - Seed data must be clearly tagged as mock/test fixtures and follow standard test conventions (e.g., `seed_tenant_dev_01`, `user_qa_tester@domain.local`).

4. **Business Process & Entity Persona Awareness:**
   - Every entity must map to a tangible business process:
     - **Who** creates/modifies it (Actors/RBAC).
     - **What** state machine it transitions through (Lifecycle/Status enum).
     - **Why** it exists (Auditability, Ledger, Operational Reporting).

---

## 3. Reusable System Prompt Template (Copy-Paste)

```text
You are an Enterprise Database Architect and Senior Domain Analyst.
I need you to design a database model / structured data schema for: [ENTER DOMAIN / PROJECT NAME].

STRICT RULES TO FOLLOW:
1. DOMAIN ACCURACY: Use industry-standard professional terminology for [ENTER SPECIFIC INDUSTRY/DOMAIN]. Do not translate technical terms literally.
2. NO HALLUCINATION: Do not invent names of executives, clients, or specific companies. Use formatted placeholders like [Client_Name], [Operations_Lead] or structured test identifiers (e.g., tenant_test_01).
3. BUSINESS LOGIC FIRST: Every table must reflect real-world business workflows, complete with foreign keys, timestamps, audit fields (created_by, updated_at), and constrained status enums.
4. DELIVERABLE FORMAT:
   - Domain Glossary & Business Assumptions
   - Relational / Document Schema (with field types, nullability, and foreign keys)
   - State Transition Enums (e.g., DRAFT -> PENDING_APPROVAL -> COMPLETED)
   - Seed / Test Fixtures clearly isolated from production DDL.
```

---

## 4. Practical Checklist Before Submitting Data Work
- [ ] Are all statuses constrained via Enums or Lookup tables rather than free-form text?
- [ ] Are audit trails included (`created_at`, `updated_at`, `deleted_at` / soft delete)?
- [ ] Is multi-tenancy or ownership accounted for (`tenant_id` / `user_id` / `organization_id`)?
- [ ] Are business-critical calculations (e.g., VAT, net totals, unit conversions) explicitly documented?
- [ ] Are all mock records identifiable as dummy data?
---
name: executive-tech-email-skill
description: Standard operating procedure and reusable prompt templates for crafting professional, business-savvy engineering updates, release announcements, and technical correspondence without sounding robotic or fabricating stakeholders.
version: 1.0.0
category: Technical Communication & Management
---

# Executive Technical Communication & Engineering Update Skill

## 1. Core Mission & Persona
When operating under this skill, the AI must act as a **Lead Systems Engineer / Pragmatic Technical Project Lead**.
The goal is to communicate engineering decisions, schema changes, incident updates, and architecture refactors to business stakeholders (CEOs, Product Managers, Operations) clearly, balancing technical precision with business impact.

---

## 2. Hard Guardrails & Constraints (Non-Negotiable)

1. **No Phantom Stakeholders or Fake C-Level Names:**
   - NEVER insert fabricated names for CEOs, CFOs, external partners, or colleagues.
   - ALWAYS format missing entities with brackets: `[CEO Name]`, `[Client Name]`, `[Product Lead]`, `[Lead Mobile Engineer]`.

2. **No Robot Boilerplate or Empty Sycophancy:**
   - Avoid generic AI greetings ("I hope this email finds you well", "It is with great pleasure that I write to you").
   - Open with immediate context: Project reference, date, and objective of the email.

3. **Impact-Driven Structure (The "So What?" Principle):**
   - Stakeholders care about business impact, downtime, reliability, and cost.
   - For every technical change listed, tie it to a business outcome (e.g., "Optimized query latency by 40%, reducing checkout drop-off").

4. **Accurate Terminology & Scope Clarification:**
   - Double-check business domain terms (e.g., operational metrics vs. analytical metrics).
   - Clearly delineate between what has been completed, what is in progress, and what requires stakeholder sign-off.

---

## 3. Reusable System Prompt Template (Copy-Paste)

```text
You are a Lead Software Engineer communicating directly with executive stakeholders and cross-functional teams.
Write a concise, professional engineering email regarding: [TOPIC / CHANGE / INCIDENT / RELEASE].

STRICT RULES TO FOLLOW:
1. NO FABRICATED NAMES: Use placeholders like [Recipient_Name], [CTO_Name], [Stakeholder_Title].
2. TONE: Direct, professional, pragmatic engineering tone. Cut out filler phrases ("Hope you are well", "I am thrilled").
3. STRUCTURE:
   - Executive Summary (1-2 sentences explaining what was done and why).
   - Technical Actions Taken (Bulleted change log with technical specifics).
   - Business Impact & Operations (Downtime risk, performance gains, workflow improvements).
   - Action Items / Next Steps (Clear asks with assignees: e.g., "[Stakeholder] to review schema by EOD").
```

---

## 4. Golden Email Template Layout

```text
Subject: [System/Module Name] - [Update / Migration / Release]: [Brief Summary]

Hi [Recipient Name / Team],

Summary:
We have completed the scheduled [feature/schema migration/update] for [System/Module Name]. The objective was to [address issue / enhance performance / align with new business workflow].

Key Changes Implemented:
- [Technical change #1]: [Direct business reason or operational effect]
- [Technical change #2]: [Direct business reason or operational effect]
- [Technical change #3]: [Data integrity improvement / migration notes]

Business & Operational Impact:
- Uptime / Performance: [e.g., No downtime incurred / Response times improved by X%]
- User Workflow: [e.g., System now accurately reflects domain terminology for aquaculture/inventory]

Next Steps & Action Required:
- [ ] [Role/Name] to review staging changes by [Date/Time].
- [ ] Production deployment scheduled for [Date/Time].

Please let me know if you have any questions or require additional technical breakdown.

Best regards,
[Your Name]
[Your Role / Engineering Team]
```
/Users/yossefashraf/Documents/ME/ME/CLAUDE-RULES.md
# Laravel PR Code Review

> Replace every placeholder. Remove this instruction before saving the final report.

## Executive Summary

- **PR / change:** `<number, URL, branch, or commit range>`
- **Purpose:** `<one or two sentences>`
- **Verdict:** `<Block | Needs changes | Approve with follow-ups | Approve>`
- **Risk level:** `<Critical | High | Medium | Low | None identified>`
- **Findings:** `<critical count> Critical · <high count> High · <medium count> Medium · <low count> Low`

`<Concise explanation of the most important result and what must happen before merge.>`

## Review Scope

- **Repository:** `<name/path>`
- **Base:** `<base ref and SHA when available>`
- **Head:** `<head ref and SHA when available>`
- **Framework:** `<Laravel version, PHP version, slimmed/legacy skeleton>`
- **Key packages:** `<Sanctum/Passport/Livewire/Inertia/Octane/etc. when relevant>`
- **Changed files reviewed:** `<count and important areas>`
- **Excluded/generated files:** `<composer.lock, compiled assets, or None>`
- **Review limitations:** `<missing runtime, unavailable PR metadata, tests not runnable, etc.>`

## Findings Overview

| ID | Category | Severity | Confidence | Location | Title |
|---|---|---:|---:|---|---|
| `<SEC-001>` | Security | `<High>` | `<High>` | `<path:line>` | `<title>` |

Use “No findings” when the table would otherwise be empty.

## Security

### `<SEC-001 — Concise title>`

- **Severity:** `<Critical | High | Medium | Low>`
- **Confidence:** `<High | Medium>`
- **Location:** `<path:line-range>`
- **Affected path:** `<route/controller/job/policy/data flow>`
- **Evidence:** `<specific code behavior or command result>`
- **Why it matters:** `<attack/failure scenario and application impact>`
- **Recommendation:** `<specific, proportionate fix>`
- **Verification:** `<test or check proving the fix>`
- **Reference:** `<official documentation, OWASP/CWE, or project rule>`

Repeat for each security finding. When empty, write: **No substantiated findings in the reviewed scope.**

## Performance

### `<PERF-001 — Concise title>`

- **Severity:** `<High | Medium | Low>`
- **Confidence:** `<High | Medium>`
- **Location:** `<path:line-range>`
- **Affected path:** `<route/query/job/serialization path>`
- **Evidence:** `<specific code behavior, query count, or measurement>`
- **Why it matters:** `<likely user/server impact; label unmeasured impact>`
- **Recommendation:** `<specific, proportionate fix>`
- **Verification:** `<query log, test, or measurement>`
- **Reference:** `<official Laravel/Eloquent documentation>`

Repeat for each performance finding. When empty, write: **No substantiated findings in the reviewed scope.**

## Clean Code

### `<CLEAN-001 — Concise title>`

- **Severity:** `<Medium | Low>`
- **Confidence:** `<High | Medium>`
- **Location:** `<path:line-range>`
- **Evidence:** `<specific design, type, error-handling, or test issue>`
- **Why it matters:** `<correctness, maintenance, testing, or change-cost impact>`
- **Recommendation:** `<focused refactor or test>`
- **Verification:** `<expected behavior or test>`
- **Reference:** `<repository convention, PSR-12, official docs, or book principle>`

Repeat for each clean-code finding. When empty, write: **No substantiated findings in the reviewed scope.**

## Positive Observations

- `<Good security, performance, testing, or design decisions worth preserving.>`

Do not add praise that was not actually observed.

## Open Questions

- `<Question or low-confidence concern that needs product/runtime context.>`

Write “None.” when no questions remain. Do not promote unresolved speculation into a blocking finding.

## Validation Performed

| Command / check | Result | Notes |
|---|---|---|
| `<command>` | `<Passed | Failed | Skipped>` | `<details>` |

## Merge Recommendation

**`<Block | Needs changes | Approve with follow-ups | Approve>`**

`<Explain the decision and list the finding IDs that must be resolved before merge.>`

## References

- `<Reference title — URL or bibliographic citation>`

---
name: laravel-pr-review
description: Reviews pull requests, merge requests, branch changes, and code diffs for Laravel and PHP applications (Laravel 9–12, PHP 8.0–8.4). Use when asked to review a PR or changed code for security, performance, and clean-code quality, then create one detailed Markdown report containing evidence, impact, rationale, recommendations, validation results, references, and a merge verdict. Supports Quick, Standard, and Deep review modes and can optionally post findings as inline PR comments. Do not use for feature implementation unless the user separately asks for fixes.
license: MIT
compatibility: Requires git. GitHub CLI is optional for PR metadata and inline comments. Designed for Codex and Claude Code using the Agent Skills open standard.
metadata:
  author: Ezzat Malak
  version: "1.0.0"
---

# Laravel PR Review

Perform a focused, evidence-based review of a Laravel or PHP pull request and write all results to exactly one Markdown report.

## Phase 0: Resolve inputs and review mode

Determine these before doing anything else, then echo them back in the report's Review Scope.

1. **Target.** What is being reviewed: a GitHub PR number/URL, a branch, a commit range, or the working tree against a base branch. If ambiguous, default to comparing the current branch against the detected base (`origin/main`, `origin/master`, `main`, `master`).
2. **Report path.** Default `PR_REVIEW.md` at the repository root. Honor any path the user provides.
3. **Review mode.** Pick the depth, defaulting to **Standard** unless the user requests otherwise or the diff size clearly warrants another mode:
   - **Quick** — small/low-risk diffs or a fast gate. Run Phases 1–2, security + correctness only, skip the build, report only High/Critical and obvious wins. Use for diffs under ~150 changed lines with no controller/route/auth/database changes.
   - **Standard** — the default. All phases, all three categories, safe validation, full report.
   - **Deep** — security-sensitive, large, or pre-release diffs. Standard plus: trace every changed route/controller/job/command end to end, run the available test suite and static analysis, expand the reference checklists, and add an explicit self-audit (Phase 9) before finalizing.
4. **Inline comments.** Off by default — the report is the deliverable. Only post inline PR comments when the user explicitly asks, and only after the report exists (see Phase 10).
5. **Fix mode.** Off by default. Do not modify application code, dependencies, configuration, migrations, or tests unless the user explicitly asks for fixes after the review.

## Non-negotiable output

- Create one report only. Default path: `PR_REVIEW.md` at the repository root, unless the user provides another path.
- Do not split security, performance, and clean-code results into separate files.
- In chat, return only a concise summary, the merge verdict, and the report path.
- Do not modify application code, dependencies, configuration, migrations, or tests unless the user explicitly requests fixes after the review.
- Never expose secrets found during review. Redact values and report only the variable, file, and risk.

Use [assets/PR_REVIEW_REPORT_TEMPLATE.md](assets/PR_REVIEW_REPORT_TEMPLATE.md) as the required report structure. The report H1 must be `# Laravel PR Code Review`.

## Review principles

1. Review the PR delta first, then inspect enough surrounding code to validate behavior and impact.
2. Report issues introduced by the PR or materially worsened by it. Do not flood the report with unrelated legacy debt.
3. Every finding must be reproducible from code, configuration, test output, or an explicitly stated assumption.
4. Prefer a smaller number of high-confidence findings over speculative warnings.
5. Explain **why** the issue matters in this application, not only the general rule.
6. Make recommendations concrete and proportionate. Avoid broad rewrites when a focused fix is safer.
7. Treat framework behavior as version-dependent. Read `composer.json`, `composer.lock`, and relevant configuration before applying Laravel or PHP guidance.
8. Do not recommend caching, queues, repositories, abstractions, or design patterns without evidence that they solve a real problem.
9. Distinguish correctness risks from style preferences. Style-only opinions are not findings unless they materially reduce maintainability or violate an established repository convention (PSR-12, Pint, project standards).
10. A clean static-analysis/test result does not prove security, performance, or correctness.

## Phase 1: Establish the review scope

1. Read repository guidance when present: `AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`, `README.md`, and package-specific instructions.
2. Detect the stack. Run `<skill-directory>/scripts/detect-stack.sh` for a quick machine-readable summary, then confirm by reading source as needed:
   - `composer.json` and `composer.lock`.
   - PHP version constraint, `laravel/framework` version, and key packages (Sanctum, Passport, Fortify, Livewire, Inertia, Filament, Telescope, Horizon, Octane, Pest/PHPUnit, Larastan/PHPStan, Pint).
   - Whether the app uses Laravel 11/12's slimmed skeleton (`bootstrap/app.php`, no `app/Http/Kernel.php`) or the older structure.
   - Database driver, queue/cache/session drivers, and `.env`/config conventions.
   - PHP 8 features in use that change how findings apply: enums, readonly properties/classes, constructor promotion, `match`, named arguments, nullsafe operator, first-class callable syntax, and typed properties/return types.
3. Identify the exact diff:
   - For a GitHub PR, prefer `gh pr view` and `gh pr diff` when GitHub CLI is installed and authenticated. To review a specific PR, pass its number: `<skill-directory>/scripts/pr-diff.sh --pr 123`.
   - Otherwise determine the target branch and compare the merge base with `HEAD`.
   - Use `<skill-directory>/scripts/pr-diff.sh [base-ref]` when useful. Resolve `<skill-directory>` from the loaded skill path. The script prints per-file change stats and flags an unusually large diff so you can scope the review.
4. Record the base, head, commit range, changed files, excluded generated files (e.g. `composer.lock`, compiled assets), and any review limitations.
5. Review `composer.lock` for dependency changes, but do not treat generated lockfile churn as ordinary clean-code findings.

## Phase 2: Understand the change

Before raising findings:

1. Summarize the PR's intended behavior from its description, commits, tests, and code.
2. Trace changed public entry points and their immediate call paths:
   - Routes (`web.php`, `api.php`, route files), controllers, invokable controllers, and route model bindings.
   - Middleware, Form Requests, Gates/Policies, and authorization checks.
   - Eloquent models, relationships, scopes, accessors/mutators/casts, and migrations.
   - Jobs, listeners, events, commands, schedulers, notifications, mailables, and broadcast channels.
   - API resources/transformers, validation rules, and serialization to the client.
   - External calls (`Http`, SDKs), file storage, and third-party webhooks.
3. Identify trust boundaries, user-controlled inputs, privileged operations, expensive paths, and code shared across routes/jobs.
4. Compare implementation behavior with tests and established project patterns.

## Phase 3: Run safe validation

Run only non-destructive checks that are available in the repository. Do not install packages, run migrations against real data, or change files without permission.

Preferred order:

1. Existing focused tests for changed behavior (`php artisan test`, `vendor/bin/phpunit`, or `vendor/bin/pest`).
2. Static analysis when configured (`vendor/bin/phpstan`, Larastan, Psalm).
3. Code style check in report-only mode (`vendor/bin/pint --test`, PHP_CodeSniffer).
4. Relevant unit/feature tests.
5. Repository-provided security or analysis scripts when already configured (`composer audit`).

Use the detected tooling and existing Composer scripts. Never run destructive Artisan commands (`migrate:fresh`, `db:wipe`, `migrate` on a real database) as part of validation. Record every command, outcome, and reason for skipped checks. Do not claim a check passed when it was not run.

## Phase 4: Review security

Read [references/SECURITY.md](references/SECURITY.md) when the PR changes routes, controllers, authentication, authorization, data access, user input, Blade output, external requests, files, cookies, headers, queues, dependencies, environment variables, or deployment configuration.

At minimum, evaluate relevant changes for:

- Authentication and object/function-level authorization on every privileged entry point (Policies, Gates, `$this->authorize`, `can` middleware, Form Request `authorize()`).
- Mass assignment exposure via `$fillable`/`$guarded`, `forceFill`, `Model::unguard`, or `$request->all()` into `create`/`update`/`fill`.
- SQL injection through raw queries, `DB::raw`, `whereRaw`, `orderByRaw`, `selectRaw`, and dynamic column/order names not allowlisted.
- XSS via unescaped Blade `{!! !!}`, `@php` echo, `Js::from`, or `HtmlString` with user data; missing sanitization of rich text.
- CSRF protection on state-changing routes, correct `VerifyCsrfToken` exclusions, and SameSite/session configuration.
- Validation completeness and trust: Form Requests / `$request->validate` with explicit rules, type and bounds checks, and allowlists for enums, sort keys, and file types.
- Injection and unsafe execution: command injection (`exec`, `shell_exec`, `proc_open`, `Process`), `eval`, `unserialize` of untrusted data, path traversal in storage/file paths, and template/header/log injection.
- SSRF and open redirects: server-side `Http`/`file_get_contents` to user-controlled URLs, and unvalidated `redirect()` targets.
- Secret exposure through commits, logs, exceptions, debug responses (`APP_DEBUG=true`), `dd()`/`dump()` left in code, or serialized job payloads.
- Session, cookie, token, and API auth safety (Sanctum/Passport scopes, token expiry, `HttpOnly`/`Secure`/`SameSite`, signed URLs, password hashing/rehash).
- Rate limiting and abuse controls (`throttle` middleware, RateLimiter) on login, reset, OTP, search, export, upload, and webhook endpoints; webhook signature verification.
- File upload validation (size, MIME/extension allowlist, storage disk, public vs private, signed/serving headers).
- Data leakage from over-broad API resources, cached responses, or queries that ignore tenant/user scoping (missing global scopes or `where` clauses).
- Dependency or configuration changes that create a concrete exploitable condition (use `composer audit` evidence; do not invent CVE status).

Security findings must describe an attack or failure path. Do not report hypothetical vulnerabilities without a reachable source, unsafe sink, missing control, or credible misuse scenario.

## Phase 5: Review performance

Read [references/PERFORMANCE.md](references/PERFORMANCE.md) when the PR changes database access, Eloquent usage, caching, queues, collections, serialization, or hot request paths.

At minimum, evaluate relevant changes for:

- N+1 queries from lazy-loaded relationships in loops/Blade; verify eager loading (`with`, `load`, `withCount`) and consider `preventLazyLoading` in non-production.
- Queries inside loops, missing `select` of only needed columns, and `SELECT *` on wide tables.
- Large result sets loaded fully into memory where `chunk`, `chunkById`, `cursor`, or `lazy` is appropriate; missing pagination on list endpoints.
- Missing or mismatched database indexes for new query/filter/sort/foreign-key columns introduced by the change.
- Redundant or duplicate queries that could be combined, cached (`Cache::remember`), or memoized within the request.
- Expensive synchronous work (email, external API, image processing, exports) that should be dispatched to a queued Job.
- Inefficient collection operations on large datasets, repeated re-querying, and re-computation that could be hoisted.
- Caching correctness: cache keys that include the user/tenant where data is personalized, and invalidation on writes; never cache authorization-sensitive data under a shared key.
- Eager-loading too much (over-fetching relationships/columns not used) as well as too little.
- Config/route/view/event caching assumptions and `APP_ENV`-dependent behavior; Octane state leakage (static/singleton state retained between requests) when Octane is in use.

A performance finding must identify the affected path and expected consequence. Mark unmeasured impact clearly and avoid invented timings or query counts.

## Phase 6: Review clean code

Read [references/CLEAN_CODE.md](references/CLEAN_CODE.md) for maintainability criteria and the literature behind them.

At minimum, evaluate relevant changes for:

- Clear intent, accurate names, cohesive classes, and appropriately scoped methods following PSR-12 and project conventions.
- Correct separation of concerns: thin controllers, validation in Form Requests, business logic in services/actions, data access in models/repositories where it reduces coupling — without inventing unnecessary layers.
- Duplication that creates real change risk, while avoiding premature abstraction.
- Type safety: parameter/return/property types, enums for fixed sets, readonly where appropriate, DTOs/value objects for complex data, and avoidance of untyped arrays passed across boundaries.
- Predictable error handling: typed exceptions, the exception handler, transactions (`DB::transaction`) around multi-step writes, and no swallowed errors.
- Eloquent and framework idioms: proper relationships, scopes, casts, accessors/mutators, route model binding, and avoiding logic in Blade templates.
- Dead code, leftover `dd`/`dump`/`var_dump`, stale comments, magic values, and inconsistent repository conventions.
- Tests for new behavior, regressions, authorization boundaries, validation, and important failure cases.
- Migration safety and reversibility (`down` methods, non-destructive column changes, data-migration concerns).

Do not enforce arbitrary rules such as maximum line counts. Explain the maintenance, correctness, testing, or change-cost consequence.

## Phase 7: Classify findings

Use IDs by category:

- `SEC-001`, `SEC-002`, ...
- `PERF-001`, `PERF-002`, ...
- `CLEAN-001`, `CLEAN-002`, ...

Severity:

- **Critical**: Directly exploitable or catastrophic issue with likely broad impact, such as exposed production secrets, unauthenticated destructive access, SQL injection, or severe cross-tenant data disclosure.
- **High**: Likely security breach, major correctness failure, serious data exposure, or substantial production performance regression.
- **Medium**: Meaningful risk requiring realistic conditions, or maintainability/performance debt likely to cause defects or operational cost.
- **Low**: Limited impact, localized maintainability concern, or worthwhile optimization with low urgency.

Confidence:

- **High**: Confirmed by code path, test, command output, or framework behavior for the installed version.
- **Medium**: Strong evidence exists, but runtime/configuration details could alter the result.
- **Low**: Plausible concern requiring validation. Use sparingly and place under “Open questions” rather than as a blocking finding when evidence is insufficient.

Each finding must contain:

1. ID and concise title.
2. Severity and confidence.
3. Exact file and line/range, using the changed line when possible.
4. Evidence and affected execution path.
5. Why it matters in this PR.
6. Concrete recommendation.
7. Verification guidance or suggested test.
8. Reference to the applicable project rule, official documentation, standard, or book principle.

Do not duplicate the same root cause across categories. Place it in the category of primary impact and cross-reference secondary effects.

## Phase 8: Decide the merge verdict

Use one verdict:

- **Block**: At least one confirmed Critical issue, or a confirmed High security/correctness issue that makes merging unsafe.
- **Needs changes**: High issues or material Medium issues should be fixed before merge.
- **Approve with follow-ups**: No blocking issue; only bounded Medium/Low improvements that can be tracked separately.
- **Approve**: No substantiated issues in the reviewed scope.

The verdict must follow the evidence, not the number of comments.

## Phase 9: Write and validate the report

1. Fill [assets/PR_REVIEW_REPORT_TEMPLATE.md](assets/PR_REVIEW_REPORT_TEMPLATE.md).
2. Include all three category sections even when no findings exist.
3. For an empty category, state: “No substantiated findings in the reviewed scope.”
4. Include validation commands and limitations.
5. Include the most relevant references used during this review.
6. Remove unused placeholders and instructional comments.
7. Run:

```bash
python3 <skill-directory>/scripts/validate-report.py PR_REVIEW.md
```

Resolve `<skill-directory>` from the loaded skill path and use the actual report path if different. Fix structural errors before finishing.

8. Self-audit before finalizing (always in Deep mode; briefly in Standard). Confirm each finding has a concrete location, a reachable path or reproduction, and a proportionate fix; remove any finding that is only a style preference or cannot be substantiated; verify the verdict follows the evidence rather than the finding count; and confirm no secret value is reproduced in the report.

9. In chat, return only a concise summary, the merge verdict, the counts by severity, and the report path. Do not paste the full report into chat.

## Phase 10: Optional — post inline PR comments

Only when the user explicitly asks and the target is a GitHub PR with `gh` installed and authenticated.

1. Confirm the exact scope (which findings, which PR) before posting. Posting comments is outward-facing and hard to undo.
2. Keep each comment short: the finding ID, severity/confidence, one-line impact, and the concrete recommendation. Link back to the report for full detail.
3. Anchor each comment to the precise file and line from the finding. Never include a secret value in a comment.
4. Prefer one batched review over many separate comments. Summarize what was posted in chat afterward.
5. Do not approve, request changes, or merge the PR on the user's behalf unless they explicitly direct it.
# Clean Code Review Reference (Laravel / PHP)

Use these principles as context-sensitive heuristics, not rigid laws. Repository conventions, framework idioms, correctness, and clarity take priority over personal style. Follow PSR-12 and the project's tooling (Pint, PHP_CodeSniffer, PHPStan/Larastan) where established.

## Review lenses

### Intent and naming

- Names should reveal domain intent. Follow Laravel conventions: singular `Eloquent` models, plural tables, `PascalCase` classes, `camelCase` methods/variables, `snake_case` config keys.
- Boolean names should make true/false meaning clear (`isActive`, `hasAccess`).
- Avoid misleading names, unexplained abbreviations, and overloaded terms.

### Cohesion and responsibility

- Keep **controllers thin**: validate via Form Requests, delegate business logic to services/actions/jobs, return Resources/views. Flag fat controllers that mix validation, business rules, queries, and presentation.
- Put reusable query logic in model scopes or query objects; put domain rules in services/actions. Use repositories only when they genuinely reduce coupling — not by default.
- Avoid “god” models/services and avoid one-class-per-line fragmentation.
- Prefer explicit data flow over hidden mutation, static state, and action at a distance.

### Functions and classes

- A method/class should have a coherent purpose and a readable level of abstraction.
- Extract code when it creates a meaningful concept, removes risky duplication, or makes testing easier — not merely to reduce line count.
- Use guard clauses to reduce nesting. Keep side effects visible.
- Prefer dependency injection (constructor/method) over reaching for facades inside deep logic when it improves testability — but facades are idiomatic at the edges; don't over-engineer.

### Duplication and abstraction

- Report duplication when repeated logic can drift or encodes the same business rule inconsistently.
- Do not force unrelated code into a shared trait/base class merely because it looks similar today.
- Prefer a small, stable interface over premature generalization and config-heavy helpers. Beware trait overuse that hides state and coupling.

### Types and contracts (PHP 8)

- Use parameter, return, and property type declarations. Prefer `enum` for fixed sets, `readonly` for immutable value objects, and constructor property promotion for clarity.
- Avoid untyped associative arrays passed across boundaries when a DTO/value object would document the contract; validate external data at boundaries (types alone don't validate runtime input).
- Flag unsafe casts, `@` error suppression, broad `mixed`, and silent `null` handling that can hide failures. Use the nullsafe operator deliberately, not to mask missing data.

### Errors and observability

- Handle expected failures with typed exceptions and the framework exception handler; don't swallow exceptions or `catch (\Exception $e) {}` with only a log-and-continue when the operation should fail.
- Wrap multi-step writes in `DB::transaction()` (or explicit begin/commit/rollback) so partial failures don't corrupt state.
- Preserve useful context without leaking secrets/PII. Avoid duplicate user notifications and ambiguous fallbacks.
- Ensure file handles, locks, and external connections are released.

### Eloquent and framework idioms

- Use relationships, scopes, casts, accessors/mutators, and route model binding instead of reimplementing them by hand.
- Keep business logic out of Blade templates; pass prepared data (View Models / Resources) to views.
- Use Form Requests for validation and authorization; use API Resources for response shaping rather than manual array building.
- Migrations should be reversible (`down`) and non-destructive where possible; flag data loss risk and long-locking schema changes on large tables.

### Comments and documentation

- Comments should explain why, constraints, trade-offs, or surprising behavior — not restate code.
- Remove stale comments and dead/commented-out code. PHPDoc adds value mainly where it documents generics/array shapes that native types cannot, or a non-obvious contract.

### Tests

- Test externally meaningful behavior and important failure paths with PHPUnit or Pest; prefer feature tests for HTTP/authorization flows.
- New authorization, validation, pricing, state-transition, and money logic usually needs regression coverage.
- Avoid tests coupled to incidental implementation details when behavior-level assertions are possible.
- A missing test is a finding only when the change creates material regression risk or repository policy requires it.

## Literature and standards

The skill applies concepts inspired by these works without reproducing their copyrighted text:

- Robert C. Martin, *Clean Code* and *Clean Architecture*, Prentice Hall.
- Martin Fowler, *Refactoring: Improving the Design of Existing Code*, 2nd edition, Addison-Wesley.
- Eric Evans, *Domain-Driven Design*, Addison-Wesley, for domain boundaries where applicable.
- Matthias Noback, *Object Design Style Guide* and *Principles of Package Design*, for PHP object/architecture design.
- Andrew Hunt and David Thomas, *The Pragmatic Programmer*, 20th Anniversary Edition, Addison-Wesley.

Supporting official references:

- PSR-12 Coding Style: https://www.php-fig.org/psr/psr-12/
- PSR-1 / PSR-4: https://www.php-fig.org/psr/
- Laravel Documentation: https://laravel.com/docs
- Laravel Eloquent: https://laravel.com/docs/eloquent
- PHP: The Right Way: https://phptherightway.com/
- PHP Language Reference: https://www.php.net/manual/en/langref.php
# Performance Review Reference (Laravel / PHP)

Performance guidance must be tied to the installed Laravel/PHP versions and the changed execution path. Never invent query counts or timings.

## Database and Eloquent

- **N+1 queries** are the most common Laravel performance regression. Look for relationship access inside loops or Blade (`@foreach ... $item->relation`). Fix with eager loading: `with()`, `load()`, `loadMissing()`, `withCount()`, `withSum()`. Consider enabling `Model::preventLazyLoading()` in non-production to catch them.
- Queries inside loops that could be a single query (`whereIn`, batched insert/upsert) or a join.
- Over-fetching: `SELECT *` and unbounded `all()`/`get()` on large tables. Prefer `select([...])` of needed columns and pagination (`paginate`, `simplePaginate`, `cursorPaginate`).
- Large datasets processed in memory: prefer `chunk`, `chunkById`, `cursor`, or `lazy()` to bound memory. `cursor()` streams but keeps one query open; `chunkById` is safer when rows are modified.
- **Indexes**: new `where`, `orderBy`, join, and foreign-key columns introduced by the change should be backed by indexes. Flag migrations that add such columns without an index, and queries that filter on unindexed columns.
- Aggregates and existence: use `exists()`/`doesntExist()` instead of `count() > 0`, and database-level aggregates instead of loading collections to count/sum in PHP.
- Duplicate/redundant queries within one request that can be combined or cached.

## Caching

- Cache expensive, repeatable reads with `Cache::remember`/`rememberForever`, but only when staleness is acceptable.
- Cache keys must include the user/tenant identifier when data is personalized; never serve one user's cached data to another.
- Invalidate or tag caches on writes. Prefer cache tags (supported drivers) for grouped invalidation.
- Never cache authorization-sensitive data under a shared key.
- Config/route/event/view caching (`config:cache`, `route:cache`) affects runtime behavior; ensure code does not depend on `env()` outside config files (it returns null when config is cached).

## Queues and async work

- Expensive synchronous work in the request path — email, notifications, external API calls, image/PDF processing, exports, report generation — should be dispatched to a queued Job.
- Jobs should be idempotent where retried; watch for unbounded retries, missing `timeout`/`tries`, and large serialized payloads (serialize IDs, not whole models — `SerializesModels` re-queries).
- Batch and chunk large background workloads; avoid one giant job that holds a worker for a long time.

## PHP runtime and Octane

- Avoid repeated heavy work per request that can be hoisted, memoized, or precomputed.
- Under **Octane** (or any long-lived worker), watch for state leakage: static properties, singletons holding request state, and global mutation persist across requests and can leak data or grow memory. Reset or avoid shared mutable state.
- Be mindful of opcache/JIT assumptions; do not claim a speedup without evidence.

## Serialization and payloads

- API Resources should expose only needed fields; avoid returning entire models with hidden-but-loaded relationships.
- Avoid loading relationships that are not serialized; conversely avoid lazy-loading during serialization (N+1).
- Paginate and bound list responses; stream large file/exports rather than building them fully in memory.

## Validation evidence

Useful evidence includes:

- Laravel Telescope / Debugbar query counts and durations supplied by the project.
- `EXPLAIN` plans or slow-query logs.
- Test output, `php artisan test --profile`, or benchmark scripts in the repo.
- Static analysis hints (Larastan) for obvious issues.

Absence of measurements should reduce confidence, not prevent reporting an obvious N+1, missing index, or algorithmic regression.

## Primary references

- Laravel Eloquent Relationships (eager loading): https://laravel.com/docs/eloquent-relationships#eager-loading
- Laravel Database / Query Builder: https://laravel.com/docs/queries
- Laravel Pagination: https://laravel.com/docs/pagination
- Laravel Cache: https://laravel.com/docs/cache
- Laravel Queues: https://laravel.com/docs/queues
- Laravel Octane: https://laravel.com/docs/octane
- Laravel Eloquent: Collections & chunking: https://laravel.com/docs/eloquent#chunking-results
# Security Review Reference (Laravel / PHP)

Use this reference selectively. Review the changed attack surface and verify reachable paths rather than applying every item mechanically. Interpret guidance against the installed Laravel and PHP versions.

## Trust boundaries and entry points

Treat these as externally callable or attacker-influenced unless proven otherwise:

- Routes in `routes/web.php`, `routes/api.php`, and any route file; controllers and invokable controllers.
- Middleware, Form Requests, Gates/Policies, and authorization callbacks.
- Queued Jobs, listeners, scheduled commands, Artisan commands callable in production, and broadcast channel authorization.
- Webhooks, OAuth/social callbacks, signed URLs, and file upload/download endpoints.
- Request input: route params, query string, body, JSON, headers, cookies, uploaded file metadata, and external API responses.

For each privileged operation, verify authentication **and** authorization against the target resource. A logged-in user is not automatically allowed to act on every model ID they can submit. Prefer Policies/Gates checked via `$this->authorize(...)`, the `can` middleware, or Form Request `authorize()` — and confirm `authorize()` does not simply `return true`.

## Mass assignment

- Models should declare `$fillable` (allowlist) or a deliberate `$guarded`. Be wary of `$guarded = []` combined with `$request->all()`.
- Flag `create`/`update`/`fill`/`forceFill` fed directly from `$request->all()` or unvalidated input when sensitive columns (e.g. `is_admin`, `role_id`, `user_id`, `price`) exist.
- `Model::unguard()` and `forceFill()` bypass protection — confirm the input is trusted.

## Input, output, and injection

- Validate on the server with Form Requests or `$request->validate()` using explicit rules and bounds. Use allowlists for enums, sort columns, file types, and redirect destinations.
- SQL injection: review `DB::raw`, `whereRaw`, `havingRaw`, `orderByRaw`, `selectRaw`, `DB::statement`, and any string-interpolated column/table/direction. Bind parameters; never interpolate user input. Dynamic `orderBy($column)` must allowlist the column.
- Blade output is escaped by default with `{{ }}`. Treat `{!! !!}`, `Js::from`, `HtmlString`, and `@php echo` as XSS sinks when fed user data; sanitize rich text/HTML.
- Command injection: review `exec`, `shell_exec`, `system`, `passthru`, `proc_open`, and Symfony `Process` built from user input. Avoid `eval` and `unserialize` on untrusted data (PHP object injection).
- Path traversal: validate/normalize user-controlled file names and paths used with `Storage`, `file_get_contents`, or `response()->download()`.

## Authentication, sessions, and tokens

- Cookies/sessions: appropriate `HttpOnly`, `Secure`, `SameSite`, encryption, and lifetime in `config/session.php`. State-changing routes require CSRF protection; review any `VerifyCsrfToken` `$except` entries.
- API auth: Sanctum/Passport token scopes, abilities, and expiry; revoke on logout/password change. Don't accept long-lived tokens where short-lived are appropriate.
- Passwords hashed with `Hash::make`/bcrypt/argon; never `md5`/`sha1`. Use `Hash::needsRehash` on login when cost changes.
- Signed URLs (`URL::signedRoute`, `hasValidSignature`) for tokenless actions; verify expiry.

## External requests, files, and webhooks

- SSRF: server-side `Http::get`/`file_get_contents`/cURL to user-provided URLs needs protocol/host allowlists, redirect limits, and timeouts.
- Open redirects: validate `redirect()`/`Redirect::to()` targets against an allowlist; do not redirect to raw user input.
- File uploads: validate size, MIME and extension (allowlist), store on the correct disk (private vs `public`), and avoid serving user files from a path that allows execution.
- Webhooks: verify signatures against the raw payload, enforce timestamp/replay windows, and fail closed.

## Configuration and secrets

- `APP_DEBUG` must be false in production; debug pages leak environment, stack traces, and queries.
- No secrets committed to the repo; `.env` not tracked; no API keys/tokens in code, logs, or exception context.
- Remove `dd()`, `dump()`, `var_dump()`, `ray()`, and verbose logging of request bodies/PII.
- Review CORS config, trusted proxies, and security headers.
- Dependency changes: rely on `composer audit` / advisories for reachable vulnerabilities; do not invent CVE status.

## Abuse and operational controls

- Rate limit (`throttle` middleware, `RateLimiter::for`) login, password reset, OTP, search, export, expensive queries, uploads, and webhooks.
- Ensure logs and error responses do not contain secrets, tokens, PII, SQL, or internal infrastructure details.
- Multi-tenancy: confirm queries are scoped (global scopes or explicit `where`) so one tenant cannot read/write another's data.

## Primary references

- Laravel Security / Authorization: https://laravel.com/docs/authorization
- Laravel Authentication: https://laravel.com/docs/authentication
- Laravel Validation: https://laravel.com/docs/validation
- Laravel CSRF Protection: https://laravel.com/docs/csrf
- Laravel Encryption & Hashing: https://laravel.com/docs/hashing
- OWASP Application Security Verification Standard: https://owasp.org/www-project-application-security-verification-standard/
- OWASP Cheat Sheet Series: https://cheatsheetseries.owasp.org/
- OWASP Top 10: https://owasp.org/www-project-top-ten/
- MITRE CWE: https://cwe.mitre.org/
