# BATO-RULES — every rule, one per row

Every atomic rule in the bundle, listed separately. **File · rule · why it exists.**
`SKILLS-recurring-mistakes` was merged into `SKILLS-coding` (its first section). `SKILLS-review`
Phase 4 re-applies the `SKILLS-coding` rules as review checks — those are not repeated here; the
review-only rules are.

| # | File | Rule | Why it exists |
|---|------|------|---------------|
| 1 | SKILL.md | If you are not sure, ask — never invent a rule, condition, or edge case | Confident guesses about business logic produce the wrong feature. |
| 2 | SKILL.md | Any business rule / condition / edge case not in the ticket or code is confirmed with the owner before implementing | The ticket and the code are the only sources of truth. |
| 3 | SKILL.md | Never run `git push` on your own initiative | Pushing is outward-facing and hard to undo. |
| 4 | SKILL.md | Never run `gh pr create` / `gh pr merge` or open / update / merge a PR on your own | Same — the task owner controls what gets published. |
| 5 | SKILL.md | To push / PR: ask a direct yes/no question naming the branch, base, and PR | Approval must be explicit, not inferred. |
| 6 | SKILL.md | Wait for an explicit "yes" from the task owner | A vague answer is not consent. |
| 7 | SKILL.md | Then ask a second time and wait for a second explicit "yes" | Double confirmation for an irreversible action. |
| 8 | SKILL.md | Any "no", silence, hesitation, or off-topic answer = do not proceed | Removes the benefit of the doubt on a risky action. |
| 9 | SKILL.md | "The work is done" / "looks good" is never approval to push or open a PR | These phrases get misread as go-aheads. |
| 10 | SKILL.md | Route to the sub-skill that matches the current phase | Keeps the right checklist in front of you. |
| 11 | SKILL.md | Follow the standard task loop: analysis → coding → comment-cleanup → review (self) → review (pre-push) | Encodes the intended flow of work. |
| 12 | SKILL.md | For a formal review of someone else's PR, use `SKILLS-review` with the PR target | Right tool for that job. |
| 13 | SKILL.md | Treat the stack as context — Laravel 9–12, PHP 8.1–8.4, plain or modular layout, layers Controller→FormRequest→Service→Repository→Model — and adjust every rule to the installed version and the repo's own conventions | Guidance must match the codebase; the repo convention wins on conflict. |
| 14 | SKILLS-analysis | Read the ticket word by word and restate exactly what is asked, quoting the acceptance criteria | Half-read tickets produce work that misses the point. |
| 15 | SKILLS-analysis | If the ticket title and description disagree, stop and ask | An ambiguous ticket cannot be implemented correctly. |
| 16 | SKILLS-analysis | List the files you will touch and do not go outside that list without asking | Scope creep and unrelated edits get the diff rejected. |
| 17 | SKILLS-analysis | Search for an existing Service / Repository / Queries class before creating one | A duplicate class is the most common rejection. |
| 18 | SKILLS-analysis | Search for an existing scope or relation before writing a new function | The framework often already does the job. |
| 19 | SKILLS-analysis | Search for an existing Enum, config value, cron / command, or migration for the target table | Parallel implementations drift apart. |
| 20 | SKILLS-analysis | Search for an existing API or parameter before adding a parallel one | Reusing the existing path keeps the surface small. |
| 21 | SKILLS-analysis | State the expected scope up front | Lets the owner catch an over-large plan early. |
| 22 | SKILLS-analysis | If the change grows bigger than the ticket while analyzing, stop and confirm | Over-scoping is a recurring rejection. |
| 23 | SKILLS-analysis | List every business assumption not in the ticket or code and get it confirmed | Unconfirmed assumptions become bugs. |
| 24 | SKILLS-analysis | Never present an invented rule as a fact | It misleads the reviewer and the owner. |
| 25 | SKILLS-analysis | Reproduce a bug with concrete inputs first | You cannot fix what you cannot reproduce. |
| 26 | SKILLS-analysis | Produce one "before" case and the same case "after" | Concrete evidence beats a narrative. |
| 27 | SKILLS-analysis | Explain with numbers and code paths, not theory | Untraced mechanisms are guesses. |
| 28 | SKILLS-analysis | Identify every failing case, not just the first | A partial fix bounces back from QA. |
| 29 | SKILLS-analysis | Check whether the fix location is shared and whether other callers break | A local fix in shared code breaks other features. |
| 30 | SKILLS-analysis | When analyzing data, work only from the local data and state the source files and record counts | Makes the analysis verifiable. |
| 31 | SKILLS-analysis | Separate substantive feedback from noise and report the honest count | Inflated counts mislead. |
| 32 | SKILLS-analysis | Do not treat automated bot comments as equivalent to human reviewer feedback | Different signal quality. |
| 33 | SKILLS-analysis | Say when keyword bucketing is approximate and keep the raw data | Transparency about method limits. |
| 34 | SKILLS-analysis | Do not double-count one comment across categories | Avoids inflated totals. |
| 35 | SKILLS-analysis | A plan contains: restated ticket + criteria, glossary / assumptions, exact file list, step-by-step (no code), open questions | The format that lets the owner approve before code exists. |
| 36 | SKILLS-coding | Never write a comment or docblock in the code | Comments are extra prose to maintain that drifts out of sync. |
| 37 | SKILLS-coding | Never create a new file / class / model / Interface / Job / Command / Trait / Resource without asking | One usually already exists that does the same job. |
| 38 | SKILLS-coding | Never add a new migration to change a table still in development — edit the original file | Keeps the table's shape in one place. |
| 39 | SKILLS-coding | Put all columns of a table in ONE migration file | A scattered schema is hard to read and review. |
| 40 | SKILLS-coding | Never add a new cron / job / API when one exists that does something close — extend it | Parallel paths drift and double the maintenance. |
| 41 | SKILLS-coding | Never change the response shape of a shared Resource — ask; maybe a separate Resource | Other callers depend on the current shape. |
| 42 | SKILLS-coding | Before touching a shared Resource, check it is not used by other callers | A shape change silently breaks other APIs. |
| 43 | SKILLS-coding | Never repeat a fixed string / status value in more than one place | The set drifts across call sites. |
| 44 | SKILLS-coding | Never write complex code, long method chains, or a method called only once | Hard to read, hard to debug. |
| 45 | SKILLS-coding | Inline single-use methods; match the style of the surrounding code | Fewer hops when tracing behavior. |
| 46 | SKILLS-coding | Never wrap code in a pointless `try/catch` or swallow an exception | A swallowed error hides a real failure. |
| 47 | SKILLS-coding | If you don't know how an exception is handled, ask | Guessing the error path introduces silent bugs. |
| 48 | SKILLS-coding | Never edit code outside the task, even if it has a bug — just flag it | Unrequested changes pollute the diff. |
| 49 | SKILLS-coding | All business logic lives in the Service class — not Repository, Controller, Model, or Resource | One predictable place for logic. |
| 50 | SKILLS-coding | The Repository / Queries class is for DB access only | Keeps the data layer thin. |
| 51 | SKILLS-coding | `DB::transaction` goes inside the Repository, not the Service | Transactions belong with data access. |
| 52 | SKILLS-coding | Never use a Model directly (`Model::where(...)`) inside a Service — go through the Repository | Keeps DB access out of the logic layer. |
| 53 | SKILLS-coding | Keep Controllers / Services bounded — no Controller + Service + Repository per tiny feature | Class-per-line fragmentation hurts cohesion. |
| 54 | SKILLS-coding | Put reusable logic in the class that owns the concept, not wherever it was first needed | So the next caller can find and reuse it. |
| 55 | SKILLS-coding | Use an existing scope or relation instead of writing a new function | Avoids re-implementing framework behavior. |
| 56 | SKILLS-coding | Know that a relation call (`items()`) runs query scopes and a loaded collection (`items`) does not | A common source of "the scope isn't filtering" bugs. |
| 57 | SKILLS-coding | Turn any set of fixed values into an Enum — even if used in only two places | One source stops the set from drifting. |
| 58 | SKILLS-coding | Never repeat the same value set across multiple methods or files | The Enum is the single source. |
| 59 | SKILLS-coding | Keep a module's Enum beside the code that owns it | Cohesion; it moves with its module. |
| 60 | SKILLS-coding | Enum values are `snake_case` | Consistency across the codebase. |
| 61 | SKILLS-coding | `toArray()` / `values()` helpers on an Enum must be DRY — derived from the cases | A hand-written list falls out of sync when a case is added. |
| 62 | SKILLS-coding | All validation lives in the FormRequest — not the Service or Controller | One predictable place for input rules. |
| 63 | SKILLS-coding | Use `$request->validated()`, never `$request->all()` | `all()` lets unexpected input through. |
| 64 | SKILLS-coding | Anything the backend should compute must not be accepted from the client | A client-supplied total is a tampering risk. |
| 65 | SKILLS-coding | Fields that should never be sent — remove them from the request, don't make them `nullable` | `nullable` still accepts and processes them. |
| 66 | SKILLS-coding | FormRequest names are unique and descriptive of the exact action | A generic name collides and hides intent. |
| 67 | SKILLS-coding | Validate each format explicitly — don't treat "not format A" as automatically "format B" | Loose assumptions accept invalid input. |
| 68 | SKILLS-coding | A Resource is representation only — no Service calls, no calculations; expose data via relations | Keeps the Resource focused and testable. |
| 69 | SKILLS-coding | Never recompute a value that can be stored in the DB | Recomputing on every read is wasted work and can disagree with stored state. |
| 70 | SKILLS-coding | Never return two keys with the same value under different names | Confuses the client and doubles the contract. |
| 71 | SKILLS-coding | Return only the keys the client needs | Extra keys are payload and contract you must keep. |
| 72 | SKILLS-coding | Translations must be conditioned on the current locale, not the first one | Taking `->first()` returns the wrong language. |
| 73 | SKILLS-coding | A function's name must match what it returns | A misleading name causes wrong usage. |
| 74 | SKILLS-coding | No N+1 — eager load with `with()` before the loop | Relationship access in a loop multiplies queries. |
| 75 | SKILLS-coding | No external API call inside a loop or on every created record | Latency and rate-limit problems. |
| 76 | SKILLS-coding | Observers do no heavy DB work; eager-load relations with `with()` before the observer runs | Observers fire on every write and are hard to see. |
| 77 | SKILLS-coding | Emails / notifications go to the queue, not sent instantly | Keeps them off the request path. |
| 78 | SKILLS-coding | Cache keys must be stable and correct — per user/tenant when personalized, not keyed on volatile values | A bad key serves the wrong data or never hits. |
| 79 | SKILLS-coding | In development, edit the original migration; don't add a new file | The table's shape stays in one file. |
| 80 | SKILLS-coding | Never add a new column if an existing one already carries the information | Redundant columns diverge. |
| 81 | SKILLS-coding | Drop any column with no purpose | Dead columns cause confusion later. |
| 82 | SKILLS-coding | Use `text` not `string` for paths and values that may exceed 255 chars | `string` silently truncates. |
| 83 | SKILLS-coding | Model a lifecycle state as a DB status, not a value computed on read | A stored status is queryable and consistent. |
| 84 | SKILLS-coding | Follow the framework's naming conventions (a command ends in `Command`, a service in `Service`) | Predictable names, working tooling. |
| 85 | SKILLS-coding | Use descriptive names — the name says what it is, not how it's used | A vague name makes the code unreadable. |
| 86 | SKILLS-coding | Put files in the right place (mobile routes in the mobile file, admin endpoints in the admin directory, feature vs module) | Wrong location breaks the structure's contract. |
| 87 | SKILLS-coding | Import classes at the top (`use ...`); no fully-qualified paths inline | Inline paths are noisy and easy to mistype. |
| 88 | SKILLS-coding | Every step of any sync / job writes a log line | Without it a failed sync leaves no trace. |
| 89 | SKILLS-coding | Handle the failure of anything that can fail (an OTP, a refund, an external call) | Continuing after a silent failure corrupts state. |
| 90 | SKILLS-coding | Initialize a variable a `catch` block might read before the `try` | Otherwise it's undefined in the catch. |
| 91 | SKILLS-coding | If a function can return without an expected key, handle that before using it | An undefined key crashes the caller. |
| 92 | SKILLS-coding | Prefer the spread operator over `array_merge` for request arrays | Cleaner and coerces to array. |
| 93 | SKILLS-coding | Prefer `Auth::user()` over `auth()->user()` | Clearer and more testable. |
| 94 | SKILLS-coding | Replace a hand-rolled condition repeated in many places with a query scope | One definition instead of many copies. |
| 95 | SKILLS-coding | Pre-done check: only the agreed files changed | Catches scope creep before handing work back. |
| 96 | SKILLS-coding | Pre-done check: zero comments / docblocks | Catches the most common regression. |
| 97 | SKILLS-coding | Pre-done check: zero new files / classes / migrations (or you asked) | Second most common regression. |
| 98 | SKILLS-coding | Pre-done check: all logic in the Service, transactions in the Repository | Architecture regression check. |
| 99 | SKILLS-coding | Pre-done check: all validation in a FormRequest | Validation regression check. |
| 100 | SKILLS-coding | Pre-done check: all fixed values in an Enum | Enum regression check. |
| 101 | SKILLS-coding | Pre-done check: touched Resources / functions checked for other callers | Prevents breaking other features. |
| 102 | SKILLS-coding | Pre-done check: `php -l` on every changed file | Catches syntax errors before review. |
| 103 | SKILLS-coding | Pre-done check: scope == exactly what the ticket asked | Over-scoping check. |
| 104 | SKILLS-coding | Pre-done check: did NOT push and did NOT open a PR | The push gate. |
| 105 | SKILLS-coding (guardrail) | The recurring-mistakes table is a fast check — if the current work matches a row, fix it before continuing | The same items get sent back in review over and over. |
| 106 | SKILLS-coding (guardrail) | Rows 1, 2, 5, 6 (new files, comments, enums, architecture) are the highest-value habits to break | They are the most repeated. |
| 107 | SKILLS-coding (guardrail) | Each row points to the detailed § that covers it | So the guardrail and the standard stay one document. |
| 108 | SKILLS-review | Do not start a review until the target (self / PR / pre-push), report path, and depth are resolved and echoed back | A review without scope is noise. |
| 109 | SKILLS-review | Inline PR comments are off by default | Outward-facing and hard to undo. |
| 110 | SKILLS-review | Fix mode is off by default — do not modify code / deps / config / migrations / tests unless separately asked | A review is not an edit. |
| 111 | SKILLS-review | Review the delta first, then read enough surrounding code to validate impact | Efficient and accurate. |
| 112 | SKILLS-review | Report only issues introduced or materially worsened by the change | Don't flood the report with legacy debt. |
| 113 | SKILLS-review | Every finding must be reproducible from code, config, test output, or a stated assumption | Evidence-based reviews only. |
| 114 | SKILLS-review | Prefer a few high-confidence findings over many speculative warnings | Signal over volume. |
| 115 | SKILLS-review | Explain why each finding matters in this codebase, not just the general rule | Actionable findings. |
| 116 | SKILLS-review | Make recommendations concrete and proportionate — no broad rewrites when a focused fix is safer | Proportionality. |
| 117 | SKILLS-review | Treat framework behavior as version-dependent — read `composer.json` / `composer.lock` / config first | Guidance must match the installed version. |
| 118 | SKILLS-review | Do not recommend caching, queues, repositories, or patterns without evidence of a real problem | No cargo-cult architecture. |
| 119 | SKILLS-review | Correctness risks are findings; style-only opinions are not, unless they break an established repo convention | Separates bugs from taste. |
| 120 | SKILLS-review | A clean static-analysis or test result does not prove security, performance, or correctness | Don't over-trust green checks. |
| 121 | SKILLS-review | Run non-destructive checks only — never `migrate:fresh` / `db:wipe` / `migrate` on a real DB | Protects real data. |
| 122 | SKILLS-review | Record every validation command, its outcome, and the reason for any skipped check | Truthful reporting. |
| 123 | SKILLS-review | Never claim a check passed that was not run | Honesty about what was verified. |
| 124 | SKILLS-review | Phase 4 re-applies every `SKILLS-coding` rule as a review check | The standards pass is the primary lens. |
| 125 | SKILLS-review | Apply the Security / Performance / Clean-code depth lenses (from `PROVIDERS/`) when the diff touches those areas | Depth beyond the standards pass. |
| 126 | SKILLS-review | Every finding carries ID, severity, confidence, exact location, evidence, why-here, fix, verification, reference | Makes findings actionable. |
| 127 | SKILLS-review | Do not duplicate one root cause across categories — file it under primary impact | No double-counting. |
| 128 | SKILLS-review | A PR review ends in one merge verdict, following evidence not comment count | A decision, not a dump. |
| 129 | SKILLS-review | A pre-push review scores each measurement FAIL/WARN/PASS then one push recommendation, applied mechanically | Same findings → same score. |
| 130 | SKILLS-review | Produce one report only — never split security / performance / clean-code into separate files | Consistent shape. |
| 131 | SKILLS-review | Include every category section even when empty | Predictable structure. |
| 132 | SKILLS-review | Never reproduce a secret value in the report — report the variable, file, and risk only | Safety. |
| 133 | SKILLS-review | In chat return only a summary, the verdict / scorecard + counts, and the report path | Keeps chat readable. |
| 134 | SKILLS-review | Post inline PR comments only on explicit request, after the report, anchored to file:line, no secrets, one batched review | Outward-facing action. |
| 135 | SKILLS-review | Never approve, request changes, or merge a PR on the user's behalf unless explicitly told to | The push gate, applied to review actions. |
| 136 | SKILLS-review | Reviewing a diff never authorizes acting on it (pushing / opening a PR) | Closes the "review passed, so I pushed" gap. |
| 137 | SKILLS-comment-cleanup | Edit comments only — never a line of executable code; `git diff` must show no non-comment change | A comment sweep must not become an unreviewed refactor. |
| 138 | SKILLS-comment-cleanup | Refuse to start on a dirty working tree | The user must be able to `git diff` / `git checkout .` the whole result. |
| 139 | SKILLS-comment-cleanup | Preview the plan and get approval before modifying any file | It edits by default and sweeps the whole repo. |
| 140 | SKILLS-comment-cleanup | Never delete information not recoverable from the code (licence headers, bug / spec links, workaround rationale) | That information exists nowhere else. |
| 141 | SKILLS-comment-cleanup | Never delete a pragma or tool directive (`@ts-ignore`, `eslint-disable`, `# noqa`, `//go:build`) | Pragmas are code wearing comment syntax — deleting one changes behavior. |
| 142 | SKILLS-comment-cleanup | Never invent a tracking reference for an un-owned `TODO` | The skill cannot create an issue number. |
| 143 | SKILLS-comment-cleanup | Never reproduce a suspected secret — report file, line, and class, redacted | Deletion does not remediate a leaked credential. |
| 144 | SKILLS-comment-cleanup | Preserve the repository's language — do not translate comments to English | Respect the codebase. |
| 145 | SKILLS-comment-cleanup | Defer to the repository's own linter configuration over the house rule | Never fight a configured rule. |
| 146 | SKILLS-comment-cleanup | Report faithfully — what changed, what was left and why, what was escalated | No fabricated edit reports. |
| 147 | SKILLS-comment-cleanup | Short: one line is the default; inline comments capped at 3 lines | A comment is a cost; narration decays. |
| 148 | SKILLS-comment-cleanup | Short: keep a long comment only for a real algorithm / protocol / security argument / bug post-mortem, in the docblock | These earn their length. |
| 149 | SKILLS-comment-cleanup | Sorted: every docblock uses one canonical tag order | Consistency; readers rely on it. |
| 150 | SKILLS-comment-cleanup | Sorted: `@param` order must match the signature; `@throws` after `@param` and `@return` | Readers use the docblock to map arguments. |
| 151 | SKILLS-comment-cleanup | Sorted: never mix tag lines and prose lines; drop a tag that adds nothing beyond the signature | Noise removal. |
| 152 | SKILLS-comment-cleanup | Placed: a docblock sits immediately above its declaration with no blank line between | A blank line detaches it from some doc tools. |
| 153 | SKILLS-comment-cleanup | Placed: an inline comment goes above the line it explains, at that indentation | Readability. |
| 154 | SKILLS-comment-cleanup | Placed: no floating comments; file headers stay at the top | Attach it or delete it. |
| 155 | SKILLS-comment-cleanup | Marked: `TODO(#issue): <action>` — caps, tracked issue, colon, an action | Un-tracked markers accumulate for years. |
| 156 | SKILLS-comment-cleanup | Marked: a marker with no issue is flagged, never invented; a done `TODO` is flagged for deletion with evidence | The skill cannot create issue numbers. |
| 157 | SKILLS-comment-cleanup | `DUP` — a comment that restates the code is deleted (unless it adds a *why* → shorten to the why) | It adds nothing and must be maintained. |
| 158 | SKILLS-comment-cleanup | `LEN` — an oversized inline comment is shortened to the load-bearing fact | Narration decays; the fact is durable. |
| 159 | SKILLS-comment-cleanup | `ORD` — docblock tags out of order are reordered to canonical | The docblock's main job is argument mapping. |
| 160 | SKILLS-comment-cleanup | `POS` — a detached or trailing-essay comment is repositioned to its declaration | Doc tools require adjacency. |
| 161 | SKILLS-comment-cleanup | `DEAD` — commented-out code is deleted (unless a nearby comment presents it as a documented example) | Version control already stores it. |
| 162 | SKILLS-comment-cleanup | `BANNER` — divider and section art is deleted | It carries no information and rots when sections move. |
| 163 | SKILLS-comment-cleanup | `CHANGELOG` — history in comments is deleted, except a ticket reference | Version control does this better. |
| 164 | SKILLS-comment-cleanup | `GENERATED` — assistant attribution and filler is deleted | Artifacts of generation, not of the program. |
| 165 | SKILLS-comment-cleanup | `EMPTY` — a hollow docblock that restates the signature is deleted | Generating one is a regression. |
| 166 | SKILLS-comment-cleanup | `STALE` — a comment that contradicts the code is deleted if obsolete, rewritten if verifiable, escalated if unclear | A wrong comment is worse than none. |
| 167 | SKILLS-comment-cleanup | `CONTAMINATE` — implementation detail in an interface comment is moved to a body comment | It over-promises and breaks callers when internals change. |
| 168 | SKILLS-comment-cleanup | `MISSING` — add a minimal docblock to non-obvious public API (units, sentinel values, return meaning, throws) | An interface should spare the caller from reading the body. |
| 169 | SKILLS-comment-cleanup | `SECRET` — escalate immediately, redacted; deletion is not remediation | Comments ship to anyone with repo access and stay in git history. |
| 170 | SKILLS-comment-cleanup | Add a docblock only for public / exported API where absence hurts — never on a trivial getter / setter / wrapper | A docblock that restates the signature is the noise this skill removes. |
| 171 | SKILLS-comment-cleanup | Match the language's own docblock spelling (JSDoc, PHPDoc, PEP 257, go doc, rustdoc, Javadoc, …) — the order stays the same everywhere | A docblock a doc generator cannot parse is worse than none. |
| 172 | SKILLS-comment-cleanup | HTML / CSS comments ship to the browser — flag internal notes / tickets / credentials, never silently rewrite | They are public. |
| 173 | SKILLS-comment-cleanup | Config-file comments and a commented-out config key that documents an option are kept | Often the only documentation of an option. |
| 174 | SKILLS-delegate | Name the target or stop — this is not a router; never pick or substitute a model | It is an explicit dispatcher. |
| 175 | SKILLS-delegate | If the named target is not installed, stop and give the install hint — do not fall back | Predictable behavior. |
| 176 | SKILLS-delegate | Read-only by default; use edit mode only when the user explicitly asked and confirmed | Edit mode can modify files. |
| 177 | SKILLS-delegate | Never enable a tool's dangerous bypass flag (`danger-full-access`, `--dangerously-*`) | Keeps the delegate sandboxed. |
| 178 | SKILLS-delegate | Show the exact resolved command and get explicit confirmation before executing | Delegating spends the target's credits. |
| 179 | SKILLS-delegate | Warn on self-delegation and confirm; never chain it | Spawns a fresh nested session — extra cost, loop risk. |
| 180 | SKILLS-delegate | Never put secrets or credentials in the prompt | It is sent verbatim to a third-party CLI on its own billing. |
| 181 | SKILLS-delegate | Report the target, model, mode, exit code, and timeout truncation; never claim success on a non-zero exit | Honest outcome reporting. |
| 182 | SKILLS-delegate | After an edit-mode run, tell the user to review the working tree | The skill does not review or apply the delegate's changes. |
| 183 | SKILLS-data-modeling | Never invent fictional executive / employee names or corporate titles — use bracketed placeholders or generic handles | Fabricated people pollute a schema. |
| 184 | SKILLS-data-modeling | Never do a literal or generic dictionary translation of an industry term | Machine-translated jargon is wrong and unprofessional. |
| 185 | SKILLS-data-modeling | Define and adhere to the target vertical's lexicon before generating entity attributes | Domain accuracy. |
| 186 | SKILLS-data-modeling | Never mix DDL / schema definition with ad-hoc dummy data | Seed data must never ship as production DDL. |
| 187 | SKILLS-data-modeling | Tag seed data as mock / test fixtures with standard conventions | Identifiable test data. |
| 188 | SKILLS-data-modeling | Every entity maps to a business process — who creates / modifies it (RBAC), what state machine it transitions through, why it exists | A table with no business process behind it is amateur. |
| 189 | SKILLS-data-modeling | Constrain every status via an Enum or lookup table — never free-form text | Data integrity. |
| 190 | SKILLS-data-modeling | Include audit trails on every entity (`created_at`, `updated_at`, `deleted_at` / soft delete) | Auditability. |
| 191 | SKILLS-data-modeling | Account for multi-tenancy / ownership (`tenant_id` / `user_id` / `organization_id`) | Tenant isolation. |
| 192 | SKILLS-data-modeling | Explicitly document business-critical calculations (VAT, net totals, unit conversions) | They are the source of subtle bugs. |
| 193 | SKILLS-data-modeling | Make every mock record identifiable as dummy data | Prevents test data leaking into production reasoning. |
| 194 | SKILLS-tech-communication | Never insert a fabricated name for a CEO, CFO, partner, or colleague — bracket every unknown | A fake name in an executive email is a credibility failure. |
| 195 | SKILLS-tech-communication | Never open with a greeting cliché — open with project reference, date, and objective | Executives want the point immediately. |
| 196 | SKILLS-tech-communication | Tie every technical change to a business outcome (the "so what?" principle) | Stakeholders care about impact, downtime, and cost — not the change itself. |
| 197 | SKILLS-tech-communication | Double-check business-domain terms | Wrong terminology misleads the reader. |
| 198 | SKILLS-tech-communication | Clearly separate what is completed, in progress, and needs sign-off | Prevents a stakeholder acting on the wrong status. |
| 199 | SKILLS-tech-communication | Follow the email layout: Summary → Key Changes → Business & Operational Impact → Next Steps (assignees + dates) | A predictable shape the reader can skim. |
| 200 | SKILLS-tech-communication | Every action item has an owner and a date | So the ask is unambiguous. |
| 201 | PROVIDERS/REVIEW-SECURITY | Treat every route, controller, middleware, Form Request, Gate / Policy, Job, listener, scheduled command, broadcast channel, webhook, OAuth callback, signed URL, and file endpoint as attacker-influenced | Defines the attack surface for a review. |
| 202 | PROVIDERS/REVIEW-SECURITY | Treat all request input as untrusted — route params, query string, body, JSON, headers, cookies, uploaded-file metadata, and external API responses | Trust-boundary discipline. |
| 203 | PROVIDERS/REVIEW-SECURITY | Verify authentication AND authorization against the target resource for every privileged operation | Broken object-level authorization (IDOR). |
| 204 | PROVIDERS/REVIEW-SECURITY | Confirm `authorize()` in a Form Request does not simply `return true` | A rubber-stamp `authorize()` is no authorization. |
| 205 | PROVIDERS/REVIEW-SECURITY | Models declare `$fillable` or a deliberate `$guarded`; be wary of `$guarded = []` with `$request->all()` | Mass assignment. |
| 206 | PROVIDERS/REVIEW-SECURITY | Flag `create` / `update` / `fill` / `forceFill` fed from `$request->all()` when sensitive columns exist | Privilege escalation via mass assignment. |
| 207 | PROVIDERS/REVIEW-SECURITY | Confirm the input is trusted wherever `Model::unguard()` or `forceFill()` is used | They bypass mass-assignment protection. |
| 208 | PROVIDERS/REVIEW-SECURITY | Server-side validation with explicit rules and bounds; allowlists for enums, sort columns, file types, redirect destinations | Input trust. |
| 209 | PROVIDERS/REVIEW-SECURITY | Review `DB::raw`, `whereRaw`, `havingRaw`, `orderByRaw`, `selectRaw`, `DB::statement`, and any interpolated column / table / direction | SQL injection. |
| 210 | PROVIDERS/REVIEW-SECURITY | A dynamic `orderBy($column)` must allowlist the column | SQL injection via the order clause. |
| 211 | PROVIDERS/REVIEW-SECURITY | Treat `{!! !!}`, `Js::from`, `HtmlString`, `@php echo` as XSS sinks when fed user data | XSS. |
| 212 | PROVIDERS/REVIEW-SECURITY | Review `exec`, `shell_exec`, `system`, `passthru`, `proc_open`, Symfony `Process` built from user input | Command injection. |
| 213 | PROVIDERS/REVIEW-SECURITY | Avoid `eval` and `unserialize` on untrusted data | PHP object injection. |
| 214 | PROVIDERS/REVIEW-SECURITY | Validate / normalize user-controlled file names and paths used with `Storage`, `file_get_contents`, `response()->download()` | Path traversal. |
| 215 | PROVIDERS/REVIEW-SECURITY | Check cookie / session config — `HttpOnly`, `Secure`, `SameSite`, encryption, lifetime | Session safety. |
| 216 | PROVIDERS/REVIEW-SECURITY | State-changing routes require CSRF protection; review every `VerifyCsrfToken` `$except` entry | CSRF. |
| 217 | PROVIDERS/REVIEW-SECURITY | API tokens have correct scopes / abilities / expiry and are revoked on logout / password change | Token abuse. |
| 218 | PROVIDERS/REVIEW-SECURITY | Passwords hashed with `Hash::make` / bcrypt / argon — never `md5` / `sha1`; `Hash::needsRehash` on login | Credential storage. |
| 219 | PROVIDERS/REVIEW-SECURITY | Signed URLs for tokenless actions, with expiry verified | Tamper protection. |
| 220 | PROVIDERS/REVIEW-SECURITY | Server-side `Http` / `file_get_contents` / cURL to user-provided URLs needs protocol / host allowlists, redirect limits, timeouts | SSRF. |
| 221 | PROVIDERS/REVIEW-SECURITY | Validate `redirect()` / `Redirect::to()` targets against an allowlist | Open redirect. |
| 222 | PROVIDERS/REVIEW-SECURITY | File uploads validate size, MIME and extension (allowlist), correct disk, not served from an executable path | Upload abuse / RCE. |
| 223 | PROVIDERS/REVIEW-SECURITY | Webhooks verify signatures against the raw payload, enforce timestamp / replay windows, fail closed | Webhook forgery. |
| 224 | PROVIDERS/REVIEW-SECURITY | `APP_DEBUG` must be false in production | Debug pages leak environment, stack traces, and queries. |
| 225 | PROVIDERS/REVIEW-SECURITY | No secrets committed; `.env` not tracked; no API keys / tokens in code, logs, or exception context | Secret exposure. |
| 226 | PROVIDERS/REVIEW-SECURITY | Remove `dd()`, `dump()`, `var_dump()`, `ray()`, and verbose logging of request bodies / PII | Info leak. |
| 227 | PROVIDERS/REVIEW-SECURITY | Review CORS config, trusted proxies, and security headers | Misconfiguration. |
| 228 | PROVIDERS/REVIEW-SECURITY | Rely on `composer audit` / advisories for reachable dependency vulnerabilities — do not invent CVE status | Evidence-based dependency review. |
| 229 | PROVIDERS/REVIEW-SECURITY | Rate-limit login, password reset, OTP, search, export, expensive queries, uploads, webhooks | Abuse / brute force. |
| 230 | PROVIDERS/REVIEW-SECURITY | Logs and error responses must not contain secrets, tokens, PII, SQL, or internal infrastructure details | Info leak. |
| 231 | PROVIDERS/REVIEW-SECURITY | Confirm queries are scoped (global scopes or explicit `where`) so one tenant cannot read / write another's data | Cross-tenant access. |
| 232 | PROVIDERS/REVIEW-SECURITY | A security finding must describe a reachable attack or failure path | Signal over noise. |
| 233 | PROVIDERS/REVIEW-PERFORMANCE | Look for relationship access inside loops or Blade and fix with `with()` / `load()` / `withCount()` / `withSum()` | N+1 is the most common Laravel regression. |
| 234 | PROVIDERS/REVIEW-PERFORMANCE | Consider `Model::preventLazyLoading()` in non-production to catch N+1 | Early detection. |
| 235 | PROVIDERS/REVIEW-PERFORMANCE | Collapse queries inside loops into a single query (`whereIn`, batched insert / upsert) or a join | Query count. |
| 236 | PROVIDERS/REVIEW-PERFORMANCE | Avoid `SELECT *` and unbounded `all()` / `get()` on large tables — select needed columns and paginate | Over-fetching. |
| 237 | PROVIDERS/REVIEW-PERFORMANCE | Process large datasets with `chunk`, `chunkById`, `cursor`, or `lazy()` | Memory blow-up. |
| 238 | PROVIDERS/REVIEW-PERFORMANCE | New `where` / `orderBy` / join / FK columns from the change should be backed by an index | Slow queries. |
| 239 | PROVIDERS/REVIEW-PERFORMANCE | Use `exists()` / `doesntExist()` instead of `count() > 0`, and DB aggregates instead of counting in PHP | Wasted work. |
| 240 | PROVIDERS/REVIEW-PERFORMANCE | Combine or cache duplicate / redundant queries within one request | Query count. |
| 241 | PROVIDERS/REVIEW-PERFORMANCE | Cache expensive repeatable reads only when staleness is acceptable | Correctness vs speed. |
| 242 | PROVIDERS/REVIEW-PERFORMANCE | Cache keys include the user / tenant identifier when data is personalized | Never serve one user's cached data to another. |
| 243 | PROVIDERS/REVIEW-PERFORMANCE | Invalidate or tag caches on writes | Stale data. |
| 244 | PROVIDERS/REVIEW-PERFORMANCE | Never cache authorization-sensitive data under a shared key | Privilege leak. |
| 245 | PROVIDERS/REVIEW-PERFORMANCE | Code must not depend on `env()` outside config files | Returns null when config is cached. |
| 246 | PROVIDERS/REVIEW-PERFORMANCE | Dispatch expensive synchronous work (email, notifications, external API, image / PDF, exports, reports) to a queued Job | Request latency. |
| 247 | PROVIDERS/REVIEW-PERFORMANCE | Jobs should be idempotent, have `timeout` / `tries`, and serialize IDs not whole models | Retry safety, payload size. |
| 248 | PROVIDERS/REVIEW-PERFORMANCE | Batch and chunk large background workloads — no single giant job holding a worker | Worker starvation. |
| 249 | PROVIDERS/REVIEW-PERFORMANCE | Under Octane, watch for state leakage — static properties, singletons holding request state, global mutation | Data leak / memory growth. |
| 250 | PROVIDERS/REVIEW-PERFORMANCE | API Resources expose only needed fields; avoid returning whole models with hidden-but-loaded relationships | Payload size. |
| 251 | PROVIDERS/REVIEW-PERFORMANCE | Avoid loading relationships that are not serialized; avoid lazy-loading during serialization | N+1 / over-fetch. |
| 252 | PROVIDERS/REVIEW-PERFORMANCE | Paginate and bound list responses; stream large files / exports rather than building them in memory | Memory / payload. |
| 253 | PROVIDERS/REVIEW-PERFORMANCE | Absence of measurements reduces confidence but does not block reporting an obvious N+1, missing index, or algorithmic regression | Pragmatic evidence bar. |
| 254 | PROVIDERS/REVIEW-CLEAN-CODE | Names reveal domain intent and follow framework conventions (singular models, plural tables, `PascalCase` classes, `camelCase` methods, `snake_case` config) | Readability. |
| 255 | PROVIDERS/REVIEW-CLEAN-CODE | Boolean names make true / false meaning clear (`isActive`, `hasAccess`) | Readability. |
| 256 | PROVIDERS/REVIEW-CLEAN-CODE | Keep controllers thin — validate via Form Requests, delegate to services / actions / jobs, return Resources / views | Separation of concerns. |
| 257 | PROVIDERS/REVIEW-CLEAN-CODE | Put reusable query logic in model scopes or query objects; domain rules in services / actions; repositories only when they reduce coupling | Right layer for the right thing. |
| 258 | PROVIDERS/REVIEW-CLEAN-CODE | Avoid "god" models / services and one-class-per-line fragmentation | Cohesion. |
| 259 | PROVIDERS/REVIEW-CLEAN-CODE | Prefer explicit data flow over hidden mutation, static state, and action at a distance | Predictability. |
| 260 | PROVIDERS/REVIEW-CLEAN-CODE | Use guard clauses to reduce nesting; keep side effects visible | Readability. |
| 261 | PROVIDERS/REVIEW-CLEAN-CODE | Extract code when it creates a meaningful concept, removes risky duplication, or eases testing — not merely to cut line count | Purposeful abstraction. |
| 262 | PROVIDERS/REVIEW-CLEAN-CODE | Report duplication when repeated logic can drift or encodes the same business rule inconsistently | Change risk. |
| 263 | PROVIDERS/REVIEW-CLEAN-CODE | Do not force unrelated code into a shared trait / base class because it looks similar today | Premature abstraction. |
| 264 | PROVIDERS/REVIEW-CLEAN-CODE | Use parameter / return / property type declarations; `enum` for fixed sets; `readonly` for value objects; constructor property promotion | Type safety. |
| 265 | PROVIDERS/REVIEW-CLEAN-CODE | Prefer a DTO / value object over an untyped associative array across a boundary; validate external data at boundaries | Contracts. |
| 266 | PROVIDERS/REVIEW-CLEAN-CODE | Flag unsafe casts, `@` error suppression, broad `mixed`, and silent `null` handling that hides failures | Hidden bugs. |
| 267 | PROVIDERS/REVIEW-CLEAN-CODE | Handle expected failures with typed exceptions and the framework handler; don't swallow exceptions with log-and-continue when the operation should fail | Silent failure. |
| 268 | PROVIDERS/REVIEW-CLEAN-CODE | Wrap multi-step writes in `DB::transaction()` so partial failures don't corrupt state | Data integrity. |
| 269 | PROVIDERS/REVIEW-CLEAN-CODE | Preserve useful error context without leaking secrets / PII; avoid duplicate user notifications and ambiguous fallbacks | Observability + safety. |
| 270 | PROVIDERS/REVIEW-CLEAN-CODE | Ensure file handles, locks, and external connections are released | Resource leaks. |
| 271 | PROVIDERS/REVIEW-CLEAN-CODE | Use relationships, scopes, casts, accessors / mutators, and route model binding instead of reimplementing them by hand | Framework idiom. |
| 272 | PROVIDERS/REVIEW-CLEAN-CODE | Keep business logic out of Blade templates — pass prepared data (View Models / Resources) | Separation of concerns. |
| 273 | PROVIDERS/REVIEW-CLEAN-CODE | Use Form Requests for validation / authorization and API Resources for response shaping — not manual array building | Framework idiom. |
| 274 | PROVIDERS/REVIEW-CLEAN-CODE | Migrations are reversible (`down`) and non-destructive where possible; flag data-loss risk and long-locking schema changes on large tables | Safe deploys. |
| 275 | PROVIDERS/REVIEW-CLEAN-CODE | Comments explain why / constraints / trade-offs — not restate code; remove stale comments and dead code | Comment hygiene. |
| 276 | PROVIDERS/REVIEW-CLEAN-CODE | Test externally meaningful behavior and important failure paths; new authorization / validation / pricing / state-transition / money logic needs regression coverage | Regression safety. |
| 277 | PROVIDERS/REVIEW-CLEAN-CODE | A missing test is a finding only when the change creates material regression risk or repo policy requires it | Proportionality. |
| 278 | PROVIDERS/REVIEW-SCORING | Count only findings whose confidence is High or Medium toward a score; Low-confidence concerns go under Open Questions | Scores follow evidence, not gut feeling. |
| 279 | PROVIDERS/REVIEW-SCORING | Count each root cause once, in its primary category | No double-counting. |
| 280 | PROVIDERS/REVIEW-SCORING | A measurement is FAIL if it has any Critical or High finding | Mechanical rubric. |
| 281 | PROVIDERS/REVIEW-SCORING | A measurement is WARN if it has no Critical / High but at least one Medium, or three or more Low | Mechanical rubric. |
| 282 | PROVIDERS/REVIEW-SCORING | A measurement is PASS if it has no findings or at most two Low | Mechanical rubric. |
| 283 | PROVIDERS/REVIEW-SCORING | A measurement with zero findings is PASS, never "N/A" | No opt-out. |
| 284 | PROVIDERS/REVIEW-SCORING | Overall: "Do not push" for a Critical-driven FAIL or a confirmed High security / correctness issue | Worst-case gate. |
| 285 | PROVIDERS/REVIEW-SCORING | Overall: "Fix before push" for a High-driven FAIL or 2+ WARN with material Medium issues | Escalating gate. |
| 286 | PROVIDERS/REVIEW-SCORING | Overall: "Push with follow-ups" when there is no FAIL, only WARN / PASS with bounded items | Low-risk gate. |
| 287 | PROVIDERS/REVIEW-SCORING | Overall: "Ready to push" only when all measurements PASS | Clean gate. |
| 288 | PROVIDERS/REVIEW-SCORING | A single confirmed Critical outranks any number of Low notes | Severity over volume. |
| 289 | PROVIDERS/REVIEW-SCORING | Two reviewers with the same findings must reach the same scores | The rubric is mechanical, not subjective. |
| 290 | PROVIDERS/REVIEW-TEMPLATE-PR | A formal PR review is one Markdown report with a fixed structure (Executive Summary, Scope, Findings Overview, Security, Performance, Clean Code, Positive Observations, Open Questions, Validation Performed, Merge Recommendation, References) | One report, one shape. |
| 291 | PROVIDERS/REVIEW-TEMPLATE-PR | The report H1 must be `# Laravel PR Code Review`; do not add praise that was not observed; write "None." where there are no open questions | Consistency and honesty. |
| 292 | PROVIDERS/REVIEW-TEMPLATE-PRE-PUSH | A pre-push review is one Markdown report with the same structure plus a Scorecard table and a Push Recommendation | One report, one shape. |
