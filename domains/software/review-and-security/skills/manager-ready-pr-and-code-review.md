---
name: manager-ready-pr-and-code-review
description: Strict pre-PR self-review, bug-hunting checklist, Git/Conventional Commits discipline, and high-trust PR communication aligned with Quality, Delivery, Reliability, and Collaboration standards.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: domains/software/review-and-security
---

# Manager-Ready Code Review, Bug Hunt & PR Workflow

Built around the 4 pillars engineering managers evaluate every sprint: **Quality**, **Delivery**, **Reliability**, and **Collaboration**.

Run this skill **before opening any Pull Request** (or when reviewing a teammate's PR).

---

## 1. The 6-Axis Strict Review Scorecard

Inspect `git diff` line by line against all 6 axes. Fix every **P0/P1** issue before requesting review:

### Axis 1 — Readability (60-Second Comprehension)
- Can a teammate who never saw this ticket understand every file in under 60 seconds without asking you on Slack?
- Are variable, function, and prop names domain-accurate (`calculateCartSubtotal`, `isCheckoutEligible`) instead of generic (`handleData`, `processItem`, `temp`, `flag`)?
- Are complex conditions extracted into named booleans (`const canCancelOrder = isPending && !hasShipment;`)?
- Are there **zero** commented-out code blocks, `console.log` statements, or narrating comments explaining *what* obvious code does?

### Axis 2 — Low Complexity & Zero Over-Engineering
- Is this the **simplest** solution that solves the actual requirement?
- Flag any abstraction used in only 1 place, unused generic type parameter, unnecessary wrapper component, or speculative "future-proofing" flag.
- Flag functions longer than ~40 lines with deeply nested `if/else` (prefer early returns / guard clauses).

### Axis 3 — Predictable Components & Clean Boundaries
- Does each component/service have **one clear responsibility** and narrow, predictable props/inputs?
- Are feature imports unidirectional (`app/` → `features/<name>` → `shared/`) with zero circular dependencies?
- In Next.js: are `'use client'` boundaries minimal and pushed to leaf components?

### Axis 4 — Defensive Bug Hunt (Where Real Bugs Hide)
Actively try to **break your own diff** by checking these 10 high-frequency bug classes:
1. **Null / Undefined / Empty states:** What renders or runs when arrays are `[]`, objects are `null`, or strings are `""`?
2. **Falsy zero bug:** Did you write `if (count)` or `discount && ...` where `0` is a valid value? (Use `count !== undefined` / `discount != null`).
3. **Race conditions & double-clicks:** Can clicking Submit twice fire duplicate POST requests? Can slow earlier fetches overwrite newer state?
4. **Error handling:** What happens on HTTP `400`, `401`, `403`, `404`, `422`, `500`, or offline network? Is there a user-visible recovery path?
5. **Stale closures / missing effect dependencies:** Does any `useEffect` / `useCallback` capture stale props/state or trigger infinite loops?
6. **Date, timezone & currency math:** Are dates stored/compared in UTC? Are money calculations protected against floating-point drift?
7. **Auth & permission enforcement:** Are UI-hidden actions ALSO enforced on the server/API?
8. **Type-narrowing lies:** Any `as SomeType`, `!` non-null assertion, or `any` hiding a runtime crash?
9. **Mobile / RTL / Long text overflow:** Does a 90-character Arabic or English title break the card/table layout?
10. **Regression blast radius:** Did touching a shared component or utility break any other caller? (Search all callers across the repo!).

### Axis 5 — Maintainability & PR Scope Discipline
- **Small, focused PRs:** Aim for one logical change per PR (ideally < 350 lines changed, excluding lockfiles/generated code).
- **Zero drive-by formatting diffs:** Never reformat unrelated files in a feature PR—it hides the real diff from reviewers.
- **No silent contract breaks:** If an API response, URL route, or shared component prop changed, verify all consumers are updated or backward-compatible.

### Axis 6 — Git Workflow & High-Trust PR Communication
- **Branch naming:** `feat/<ticket>-<short-slug>`, `fix/<ticket>-<short-slug>`, `refactor/<short-slug>`.
- **Conventional Commits:**
  - `feat(checkout): add promo code validation and error banner`
  - `fix(carts): prevent duplicate submit when network retries`
  - `refactor(orders): extract price summary into pure helper`
  - `test(checkout): add Playwright E2E flow for guest cart recovery`
- **Rebase / resolve conflicts cleanly** before requesting review—never push broken merge markers or untested conflict resolutions.

---

## 2. Output Format for Review Findings

Report findings in a scannable severity table, then fix P0/P1 before approving:

| Severity | File & Line | Axis | Issue | Simplest Fix |
|---|---|---|---|---|
| **P0 (Blocker / Bug)** | `path:line` | Defensive / Security | Exact failure scenario | Concrete fix |
| **P1 (Maintainability)** | `path:line` | Complexity / Typing | Why it hurts clarity | Simpler replacement |
| **P2 (Polish)** | `path:line` | Naming / Style | Optional cleanup | Suggestion |

---

## 3. Manager-Ready PR Description Template

Every PR description must answer **What**, **Why**, **How to Test**, and **Visual Proof** concisely:

```markdown
## What Changed
- Concise bullet list of the actual behavior change (not a file-by-file dump).

## Why
- Link to ticket/issue + 1-sentence business or technical context.

## Key Design Decisions & Simplicity Notes
- Why this approach was chosen (and any trade-offs or follow-ups intentionally deferred).

## How It Was Verified
- [ ] Type check (`tsc --noEmit`) — passed
- [ ] Lint & format (`eslint`, `prettier`) — passed
- [ ] Unit / Integration tests (`vitest`) — X passed (including edge cases: ...)
- [ ] E2E / Manual check (`playwright` or browser steps) — verified desktop + mobile

## Screenshots / Recording (UI Changes)
- Before / After (Default, Loading, Empty, Error, Mobile 375px)
```
