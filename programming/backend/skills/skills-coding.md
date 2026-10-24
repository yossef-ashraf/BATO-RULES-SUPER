---
name: SKILLS-coding
description: How to write and change backend Laravel / PHP code so it passes review the first time. Covers the layered architecture, enums, validation, resources, performance, migrations, naming, error handling, the pre-done checklist, and a fast recurring-mistakes guardrail. Use whenever implementing or modifying code.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "2.0.0"
  category: Implementation Standards
---

# SKILLS-coding

> **البروتوكول الإلزامي لمرحلة البرمجة والتحقق:**
> 1. **TDD أولاً:** اكتب التيست الفاشل أولاً قبل كتابة الكود التنفيذي (`test-driven-development`).
> 2. **التنفيذ المعياري:** التزم بالـ Layered Architecture، وصفر كومنتات، والفاليديشن في FormRequest.
> 3. **التشخيص المنهجي للأخطاء:** عند حدوث أي خطأ، طبّق منهجية الـ 4 خطوات (`systematic-debugging`) قبل الحل.
> 4. **التحقق بالأدلة (Verification Before Completion):** ممنوع إعلان الانتهاء دون تشغيل أوامر الاختبار وتقديم دليل ملموس.
> 5. **المراجعة (Code Review):** شغّل `SKILLS-comment-cleanup` ثم `SKILLS-review` (self-review ثم pre-push).
> **بوابة الـ PR والـ Push:** ممنوع فتح PR أو عمل Push دون سؤال مباشر + نعم صريحة مرتين.

## Fast guardrail — the recurring mistakes

Check this table at any point. If the current work matches a row, fix it before continuing —
it will be sent back in review otherwise. Every row is covered in detail in §0–§9 below.

> **Hard gate before anything else:** never `git push` or open/merge a PR on your own. Ask a
> direct yes/no question, get an explicit **yes**, ask again, get a second **yes**. "Done" or
> "looks good" is not approval.

| # | Recurring mistake | What goes wrong | Correct approach | Detail |
|---|-------------------|-----------------|------------------|:---:|
| 1 | Creating a new file / class / model / Interface / Job / API | One already exists that does the same job | Search for and reuse the existing one, or ask | §0, §1 |
| 2 | Comments and docblocks in the code | Extra prose to maintain that drifts out of sync | Zero comments | §0 |
| 3 | Incomplete logic / missing edge cases / wrong step order | Bugs found in QA; the task bounces back | Enumerate every case before coding; handle all of them | see `SKILLS-analysis` |
| 4 | Validation in the Service, or `$request->all()` | Bad input gets through | All in a FormRequest + `validated()` | §3 |
| 5 | Repeating fixed values instead of an Enum | The same set drifts across call sites | One Enum, beside the code that owns it, `snake_case`, DRY | §2 |
| 6 | Breaking the layered architecture | Logic in Repo/Model, Model in Service, transaction in Service | Logic in Service · Repo for DB only · transaction in Repo | §1 |
| 7 | New migration / table split across files | The table's shape is scattered while still in development | Edit the original; one table = one migration file | §6 |
| 8 | Complex, unreadable code, long method chains | Hard to maintain and debug | Simplify; inline single-use methods | §0 |
| 9 | Names not following conventions | Files/classes/functions misnamed | Framework conventions + descriptive names | §7 |
| 10 | Resource with calculations / extra fields / changing a shared response | Breaks other callers; the client gets data it doesn't need | Resource = representation only · check callers · ask before changing shared | §0, §4 |
| 11 | N+1 / external API in a loop / heavy Observer / instant email | Slowness, rate-limit issues | `with()` · queue · keep Observers light | §5 |
| 12 | Missing error handling and logging | API crashes; a sync/job leaves no trace | Log every step; handle every failure | §8 |
| 13 | Work based on assumptions / rules with no source | Wrong feature built confidently | Ask, don't invent | see `skill.md` golden rule |
| 14 | Wrong path / module (mobile vs web, module vs app, admin vs feature) | File in the wrong place | Ask where it belongs | §7 |
| 15 | Over-scoping — changes bigger than the task | Unrelated churn in the diff | Scope == the ticket exactly; stop and ask if it grows | §10, `SKILLS-analysis` |
| 16 | Editing code unrelated to the task (even if buggy) | Unrequested changes land in the PR | Leave it; just flag it | §0 |
| 17 | New column / param where an existing one works | A parallel path is added instead of reusing one | Use the existing one | §0, §6 |
| 18 | `array_merge` / `auth()->user()` / `->translations->first()` | Weaker than the available option | spread `[...]` · `Auth::user()` · condition on locale | §9, §4 |

Rows 1, 2, 5, 6 are the highest-value habits to break.

## 0. Absolute don'ts (do not do without explicit permission)

| Don't | Do |
|-------|-----|
| Write any comment or docblock in the code | Clean, self-explanatory code with clear names. Zero comments. |
| Create a new file / class / model / Interface / Job / Command / Trait / Resource | Find and use the existing one. If truly missing, ask first. |
| Add a new migration to change a table still in development | Edit the table's original migration file. All columns of a table in ONE migration. |
| Add a new cron / job / API when one exists that does something close | Extend the existing one. |
| Change the response shape of a shared Resource | Ask. Maybe a separate Resource. First check it is not used by other callers. |
| Repeat a fixed string / status value in more than one place | Use an Enum (see §2). |
| Write complex code, long method chains, or a method called only once | Keep it simple. Inline single-use methods. Match the style of the surrounding code. |
| Wrap code in a pointless `try/catch` or swallow an exception | If you don't know how the exception is handled, ask. |
| Edit code outside the task (even if it has a bug) | Leave it; just flag the bug. |
| Run `git push`, `gh pr create`/`merge`, or open/update/merge a PR | Never on your own. Ask directly (yes/no), get an explicit **yes**, ask again, get a second **yes**. Any "no"/silence/off-topic answer = stop. "Done" or "looks good" is not approval. |

## 1. Layered architecture

- **All business logic lives in the Service class.** Not in the Repository, Controller, Model, or Resource.
- **The Repository / Queries class is for DB access only** — create / update / delete / get.
- **`DB::transaction` goes inside the Repository**, not the Service.
- **Never use a Model directly (`Model::where(...)`) inside a Service** — go through the model's Repository.
- Keep the number of Controllers / Services bounded. Do not create Controller + Service + Repository per report or per tiny feature — ask about the right structure.
- Put reusable logic where it belongs — in the class that owns the concept, not wherever it was first needed.
- Use an existing **scope** or **relation** instead of writing a new function.
  - `$model->items()` is a relation (query scopes apply). `$model->items` is a loaded collection (scopes do NOT apply).

## 2. Enums and fixed values

- Any set of fixed values (statuses, types, channels, names) → an **Enum**, even if used in only two places.
- Do not repeat the same value set across multiple methods or files — one Enum is the single source.
- Keep a module's Enum beside the code that owns it, not in a distant shared namespace.
- Enum values are `snake_case`.
- `toArray()` / `values()` helpers on the Enum must be DRY — derived from the cases, not a hand-written list.

## 3. Validation

- **All validation in the FormRequest.** Not in the Service or Controller.
- Use `$request->validated()` — never `$request->all()`.
- Anything the backend should compute (a total, a subtotal, a derived amount) must not be accepted from the client.
- Fields that should never be sent → remove them from the request, do not make them `nullable`.
- FormRequest names are unique and descriptive of the exact action, not a generic verb.
- Validate explicitly. Do not treat "not one known format" as automatically "the other format" — validate each format.

## 4. Resource / Response

- A Resource is for representation only — no `Service` calls, no calculations inside it. Expose data via relations.
- Do not recompute a value that can be stored in the DB.
- Do not return two keys with the same value under different names.
- Return only the keys the client needs.
- Translations: do not blindly take the first translation — condition on the current locale.
- A function's name must match what it returns.

## 5. Performance

- No N+1 — eager load with `with()` before the loop.
- No external API call inside a loop or on every created record.
- **Observers**: no heavy DB work inside them. Eager load relations with `with()` before the observer runs.
- Emails / notifications → **queue**, not instant.
- Cache keys must be stable and correct — include the user/tenant when data is personalized; do not key on volatile values.

## 6. Migrations & database

- Still in development → edit the original migration; do not add a new file.
- All columns of a table in one file.
- Do not add a new column if an existing one already carries the information.
- Drop any column with no purpose.
- Use `text` instead of `string` for paths and values that may exceed 255 chars.
- Model a lifecycle state as a DB status, not a value computed on read.

## 7. Naming & location

- Follow the framework's naming conventions — a command class ends in `Command`, a service in `Service`, traits are named the framework way.
- Descriptive names for functions and variables — the name says what it is, not how it's used.
- Correct location: mobile routes in the mobile routes file, admin endpoints in the admin directory, a feature in the app vs a module as the structure requires — ask if unclear.
- Import classes at the top (`use ...`); do not use fully-qualified paths inline.

## 8. Error handling & logging

- Every step of any sync / job → a log line.
- If something can fail (sending an OTP, a refund, an external call) → handle the failure; do not continue as if nothing happened.
- Do not leave a variable possibly undefined in the `catch` — initialize it before the `try`.
- If a function can return without an expected key, handle that before using it.

## 9. Prefer the stronger built-in

- `array_merge` for merging request arrays → the spread operator.
- `auth()->user()` → `Auth::user()` for clarity and testability.
- A hand-rolled condition repeated in many places → a query scope.

## 10. Before you say "done"

- [ ] Only the agreed files changed?
- [ ] Zero comments / docblocks?
- [ ] Zero new files / classes / migrations (or asked about them)?
- [ ] All logic in the Service, transactions in the Repository?
- [ ] All validation in a FormRequest?
- [ ] All fixed values in an Enum?
- [ ] Checked that touched Resources / functions are not used elsewhere and won't break?
- [ ] `php -l` on every changed file?
- [ ] Scope == exactly what the ticket asked, nothing more?
- [ ] Did NOT push and did NOT open a PR (that needs a direct question + two explicit yeses)?
