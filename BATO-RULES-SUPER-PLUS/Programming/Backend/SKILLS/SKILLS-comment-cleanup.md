---
name: SKILLS-comment-cleanup
description: Sweeps a codebase and rewrites its code comments in place to one standard — short (1-line default, 3-line cap), sorted (canonical docblock tag order), correctly placed (attached to the declaration), and consistently marked (TODO with a tracked issue). Deletes comments that restate the code, banner art, commented-out blocks, changelog-in-comments, and assistant filler; adds a docblock only to non-obvious public API. Use when asked to clean up, shorten, sort, standardize, or fix code comments and docblocks. Edits comments only, never executable code, and always previews the plan before touching a file.
license: MIT
metadata:
  author: Ezzat Malak
  vendored_by: Youssef Ashraf
  version: "1.0.0"
  category: Code Hygiene
  note: self-contained — the original skill's helper scripts (scan-comments.py, detect-stack.sh) are not bundled; inventory comments by reading and grep.
---

# SKILLS-comment-cleanup

Sweep a codebase's **comments** to one standard: **short**, **sorted**, **placed**, **marked**.
This skill **edits by default** — it is not a report generator. Because it edits and sweeps the
whole repo by default, every run passes a preview gate first, and it never touches a line of
executable code.

The standard is in [§ The comment standard](#the-comment-standard). Per-language docblock
spellings are in [§ Per-language conventions](#per-language-conventions). The catalogue every
finding maps to is [§ Antipattern catalogue](#antipattern-catalogue).

Inventory comments by reading the changed files and with `grep` for comment syntax
(`//`, `/*`, `#`, `--`, `<!--`, `"""`), classifying each against the rule IDs below.

## Non-negotiable output

- **Comments only. Never executable code.** Not a rename, not a reorder, not a "while I was in
  there" fix. When a comment is only bad because the code is unclear, **report it and move on**
  — that is an `ESCALATE`, not an edit. `git diff` at the end must contain no change to a
  non-comment line.
- **Refuse to start on a dirty working tree.** Run `git status --porcelain`. If not empty, stop
  and say so — the user must be able to `git diff` the whole result and `git checkout .` to
  undo it. Proceed only if they explicitly accept mixing the sweep into existing changes.
- **Preview before editing.** No file is modified before the user approves the plan (Phase 4).
  Never skip this, even for a single file.
- **Never delete information that is not recoverable from the code** — a licence header, a
  bug/spec link, a workaround rationale, or a **pragma** (`@ts-ignore`, `eslint-disable`,
  `# noqa`, `//nolint`, `//go:build`, `# frozen_string_literal`, …). Pragmas are code wearing a
  comment's syntax; deleting one changes behavior.
- **Never invent a tracking reference.** An un-owned `TODO` is reported, not rewritten into a
  fake issue number.
- **Never reproduce a suspected secret.** Report the file, line, and class of credential,
  redacted. Deletion does not remediate it — the value must be rotated and git history handled.
- **Preserve the repository's language.** Do not translate existing comments into English.
- **The repository's own configuration wins.** If a linter already encodes a comment rule,
  follow it over the house rule and say which one you deferred to.
- **Report faithfully.** State what changed, what was left alone and why, and what was escalated.

## Phase 0: Resolve inputs

Determine these first, then echo them back:

1. **Scope.** Default: the whole repository. Honor explicit paths/globs. Always exclude
   generated, vendored, minified, and lockfile paths.
2. **Stance.** Default **minimalist**: assume most comments should not exist; keep the *why*;
   require a docblock only on non-obvious public API. Alternative on request: **conventional**
   (document every exported symbol).
3. **Line cap.** Default 3 for inline comments.
4. **Apply or preview only.** Default: apply, after the Phase 4 gate.
5. **Clean tree.** Run `git status --porcelain` and apply the rule above.

## Phase 1: Detect the stack and the local rules

1. Identify the languages and tooling in the repo.
2. Read repo guidance when present: `AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`, `README.md`.
3. **Find any comment rule the project already enforces**, and defer to it:
   - JS/TS — `eslint` `jsdoc/*`, `require-jsdoc`, `spaced-comment`, `no-inline-comments`; `.prettierrc` print width.
   - PHP — `phpcs.xml` / `.php-cs-fixer.php` (`Squiz.Commenting.*`, `phpdoc_*` fixers).
   - Python — `ruff` `D` rules, `pydocstyle` convention (`google` / `numpy` / `pep257`).
   - Go — `golangci-lint` `godot`, `revive` `exported`.
   - Rust — `#![warn(missing_docs)]`, `clippy::missing_docs_in_private_items`.
   If the house standard and the project's config disagree, the config wins and you say so.
4. Note the **dominant existing convention** so rewritten comments do not look foreign.

## Phase 2: Inventory

Walk the in-scope files and classify each comment against these rule IDs. Every line is a
**candidate, not a verdict** — the heuristics cannot read intent.

| ID | Means | Default |
|---|---|---|
| `DUP` | restates the code beside it | `DELETE` |
| `LEN` | inline comment over the cap | `SHORTEN` |
| `ORD` | docblock tags out of canonical order | `REORDER` |
| `POS` | detached from its declaration, or a trailing essay | `REPOSITION` |
| `TODO` | marker with no tracked issue | `ESCALATE` |
| `DEAD` | commented-out code | `DELETE` |
| `BANNER` | divider or section art | `DELETE` (labelled dividers: `SHORTEN`) |
| `CHANGELOG` | version history that belongs in git | `DELETE` |
| `GENERATED` | assistant attribution or filler | `DELETE` |
| `EMPTY` | docblock adding nothing beyond the signature | `DELETE` |
| `SECRET` | possible credential in a comment | `ESCALATE`, redacted |

Three antipatterns are found only by reading: `STALE` (comment contradicts the code),
`CONTAMINATE` (implementation detail in an interface comment), `MISSING` (undocumented
non-obvious public API).

## Phase 3: Classify

Open each flagged file and assign a disposition per candidate against
[§ Antipattern catalogue](#antipattern-catalogue): `DELETE` · `SHORTEN` · `REORDER` ·
`REPOSITION` · `ADD` · `KEEP` · `ESCALATE`.

Confirm the guess against the actual code. Downgrade to `KEEP` freely and record the reason.
Bias hard toward `KEEP` for: config-file comments, test files (a comment naming the scenario
earns its place), and anything referencing an external system you cannot verify.

## Phase 4: Preview gate

**No file is modified before this passes.** Present:

1. Files to be touched and the count per rule ID.
2. The net effect — comments deleted, shortened, reordered, repositioned, added.
3. Two or three representative **before/after** pairs, including the most aggressive edit planned.
4. Everything being escalated (`TODO`, `STALE`, `SECRET`, unclear code).
5. Anything skipped and why (generated, vendored, linter-governed).

For a scope over ~20 files, write this to `COMMENT_CLEANUP_PLAN.md` and give the path. Then get
explicit confirmation. If the user narrows scope or drops a rule — re-plan, don't proceed partially.

## Phase 5: Apply

Work in **batches of related files**. After each batch:

1. Re-read what you changed and confirm every hunk is comment-only.
2. Keep the file's existing docblock dialect and alignment — normalize order and length, don't
   convert JSDoc to TSDoc or reflow aligned PHPDoc columns.
3. Never leave a file mid-standard. If a docblock cannot be fixed without touching the
   signature, `ESCALATE` it and leave it untouched.

## Phase 6: Verify

After each batch and again at the end:

```bash
git diff --stat
git diff -U0 | grep -E '^[+-]' | grep -vE '^(\+\+\+|---)'
```

1. **Read every changed line.** Each must be either (a) wholly a comment or blank line, or
   (b) a line whose **code portion is byte-identical**, differing only in a trailing comment
   removed or rewritten. Anything else — a renamed variable, a moved statement — violates rule
   one. Revert it immediately.
2. Re-scan and confirm counts moved in the expected direction and no new rule fired.
3. Run whatever the project already provides and is cheap: linter, type checker, focused tests
   for touched files. A docblock edit can break a build (malformed C# XML docs, unparseable
   rustdoc fence, a Go build constraint that lost its spacing). Don't claim a check passed you
   didn't run.
4. If the project generates docs (`typedoc`, `phpDocumentor`, `sphinx`, `cargo doc`, `godoc`),
   build it when cheap and confirm it still succeeds.

## Phase 7: Summarize

In chat, report concisely: files changed and counts by disposition; what was **escalated** and
needs a human (un-owned `TODO`s, comments that contradict their code, suspected secrets
redacted, code that is only unclear); what was deliberately kept and which linter config you
deferred to; the verification commands you ran and their results. Remind the user the whole
sweep is one reviewable diff: `git diff` to inspect, `git checkout .` to undo.

---

# The comment standard

The house rules this skill enforces. Deliberately few. A rule that would destroy information,
fight the repo's own linter, or break a doc generator loses.

## The premise

Most comments should not exist. A comment is a **cost** — unverified prose that drifts out of
sync with the code beside it, and a wrong comment is worse than no comment. Write one only when
the code cannot carry the information itself.

> Comments should describe things that are not obvious from the code. — John Ousterhout, *A Philosophy of Software Design*

> If the code requires comments to explain itself, the code should be simplified instead. — Google, *What to look for in a code review*

The second quote is a boundary, not a licence: when a comment is bad **because the code is
unclear**, this skill reports it and stops.

## Rule 1 — Short

- **One line is the default.** A comment that needs a paragraph is usually documenting a
  *declaration*, so it belongs in that declaration's docblock, not floating mid-function.
- **Inline comments are capped at 3 lines.** Over the cap, compress to the single load-bearing
  sentence or move the explanation into the docblock above the enclosing function/class.
- Compress by deleting what the code already says, not by truncating mid-thought.
- A long comment is legitimate when it encodes something genuinely large: a protocol, an
  algorithm's invariants, a state machine, a security argument, a bug post-mortem. Keep those —
  put them in the docblock and say why they are long.

## Rule 2 — Sorted

Every docblock uses one canonical order:

```text
summary (one line)
blank
description / remarks (optional, only if non-obvious)
blank
@param      — one per parameter, in signature order
@return
@throws
@deprecated
@see / @link / @example
modifier tags (@public, @internal, …) — last, on one line
```

- `@param` order **must** match the signature. A mismatch is a defect, not a nit.
- `@throws` always comes **after** `@param` and `@return`.
- Never mix tag lines and prose lines. Once the first block tag appears, the prose section is over.
- Do not add a tag that carries no information beyond the signature.

## Rule 3 — Placed

- A docblock sits **immediately above its declaration, with no blank line between**. In Go this
  is load-bearing — a blank line detaches the comment and `go doc` drops it.
- An inline comment goes **above the line it explains**, at that line's indentation. Not
  trailing, not below.
- A trailing end-of-line comment is fine only as a short label on a value:
  `retries = 3  // observed p99`. Never an explanation.
- No floating comments — attach it or delete it.
- File headers (licence, copyright, purpose, shebang) stay at the top, above imports. Never
  relocate or reword them.

## Rule 4 — Marked

```text
// TODO(#1234): switch to the batched endpoint once v2 ships.
// FIXME(#1290): two workers can claim the same job under load.
```

- `TODO` / `FIXME` / `HACK` in caps, then the tracked issue in parentheses, then a colon, then
  an **action** — what should happen, not what is wrong.
- A marker with no issue reference is **flagged, never invented.**
- Do not rewrite an existing `TODO(alice)` into `TODO(#?)` — flag it.
- A `TODO` describing work that is already done is dead. Flag it for deletion with the evidence.

## What is always kept

- Licence, copyright, and attribution headers.
- **Pragmas and tool directives** — `@ts-ignore`, `eslint-disable`, `# noqa`, `# type: ignore`,
  `//nolint`, `# pylint: disable`, `@SuppressWarnings`, `//go:build`, `#pragma`,
  `# shellcheck disable`. These are **code**. Deleting one is a functional change.
- Links to a bug, PR, RFC, spec section, CVE, or vendor doc.
- The rationale for a workaround, a magic constant, or an unidiomatic construction — especially
  "why not the obvious thing".
- Anything explaining a browser/runtime/hardware quirk or a compatibility shim.
- Non-English comments. Preserve the repository's language.

## What is deleted on sight

- **Restates the code.** `// increment i` above `i++`.
- **Banner and divider art.** `// ==========`, boxed ASCII section headers.
- **Changelog in comments.** `// Modified by X on 2024-03-11`, `// v2: added caching`.
- **Commented-out code.** (Keep a block a nearby comment explicitly presents as an example.)
- **Empty or placeholder docblocks.** `/** */`, `/** TODO */`, `@param $x` with no description.
- **Attribution to the generator.** `// Generated by …`, `// AI-generated`, `// Copilot suggested`.
- **Section labels that duplicate structure.** `// --- imports ---` above the imports.

## Interface vs. implementation

- **Interface comment** (the docblock): what a caller needs — contract, units, nullability,
  side effects, thrown errors, concurrency safety. A caller must never need to read the body.
- **Implementation comment** (inside the body): why the internals work the way they do.

Implementation detail leaking into a docblock is a defect. Move it into the body.

## When a docblock is added

Only for **public / exported** API, and only where absence actually hurts — a non-obvious
contract/precondition/invariant; units/ranges/format the type does not express; nullability or
an empty-vs-missing distinction; side effects; errors thrown and when; concurrency or ordering
guarantees; a surprising default or a deprecation. Do **not** add one to a trivial getter,
setter, or pass-through wrapper.

---

# Per-language conventions

The four house rules are the same everywhere. What changes per language is the **spelling** of a
docblock and which tool consumes it. **The repository always wins** if it configures a rule.

## JavaScript / TypeScript — JSDoc, TSDoc

- Tag order: summary → `@remarks` → `@param` → `@returns` → `@throws` → `@deprecated` →
  `@see`/`@example` → modifier tags last.
- TSDoc spells it `@returns`; JSDoc accepts both — follow the file.
- In TypeScript, **do not repeat types the signature declares** (`@param {string} name` is
  redundant). Strip brace types, keep the description.
- JSX comments are `{/* … */}` inside markup, `//` in the script body.
- **Never touch** `// @ts-ignore`, `// @ts-expect-error`, `/* eslint-disable */`,
  `// prettier-ignore`, `'use client'`/`'use server'`.

## PHP — PHPDoc

- `@param` must match argument order; every `@throws` after all `@param` and `@return`.
- Preserve the file's existing tag-column alignment rather than reflowing it.
- With PHP 8 native types, a `@param` that only restates the type is noise — keep it only when
  it adds a description or a narrowed generic (`@param array<int, User> $users`).
- **Never touch** `/** @var */`, `@phpstan-*`, `@psalm-*`, `@template`, or `#[…]` attributes.

## Python — PEP 257

- One-line docstring for the obvious case, closing quotes on the same line. Multi-line = summary,
  blank line, detail, closing quotes on their own line.
- Imperative mood — `"""Charge the card."""`, not `"""Charges the card."""`.
- `Args:` entries carry descriptions, not types, when annotations are present.
- Section order (Google style): `Args` → `Returns`/`Yields` → `Raises` → `Examples`. NumPy style
  is equally valid — detect and stay in it.
- **Never touch** `# noqa`, `# type: ignore`, `# pylint: disable`, `# fmt: off/on`,
  `# pragma: no cover`, `# -*- coding: -*-`, the shebang.

## Go — go doc

- **No blank line between the comment and the declaration** — a blank line detaches it and it
  disappears from `go doc`.
- Start with a complete sentence naming the symbol: `// Copy copies …`.
- Boolean functions use "reports whether".
- No `@param`/`@return` tags — prose only.
- `Deprecated:` as its own paragraph — preserve the exact spelling.
- **Never touch** `//go:build`, `// +build`, `//go:generate`, `//go:embed`, `//nolint`. The
  missing space after `//` in build constraints is required — do not "fix" it.

## Rust — rustdoc

- `///` documents the following item; `//!` is crate/module-level only.
- Summary is one sentence, third-person present indicative.
- Section order: `# Examples` (always plural) → `# Errors` → `# Panics` → `# Safety`.
- Doc-test code fences are **executable** — never edit code inside a rustdoc fence.
- **Never touch** `#[doc(hidden)]`, `#![allow(…)]`, `// SAFETY:` blocks.

## Java — Javadoc

- Order: description → `@param` (argument order) → `@return` → `@throws` → `@deprecated` → `@see`.
- First sentence ends at the first period + space and becomes the summary.

## C# — XML doc comments

- `<summary>` → `<param name>` (signature order) → `<returns>` → `<exception cref>` →
  `<remarks>` → `<example>` → `<see cref/>`.
- Malformed XML breaks the build under `GenerateDocumentationFile` — validate nesting after edits.

## Ruby — YARD / RDoc

- YARD order: summary → `@param` → `@return` → `@raise` → `@example` → `@deprecated`.
- **Never touch** `# frozen_string_literal: true`, `# rubocop:disable`, `# :nodoc:`.

## Kotlin / Swift / C / C++ / Shell / SQL

- Kotlin KDoc: `@param` → `@return` → `@throws` → `@sample` → `@see`.
- Swift: `- Parameters:` (nested) → `- Returns:` → `- Throws:` → `- Note:`.
- C/C++ Doxygen: `@brief` → `@param[in,out]` → `@return` → `@throws` → `@note`/`@warning`.
  **Never touch** `#pragma`, `// NOLINT`, `// clang-format off/on`, `// namespace X` closers.
- Shell: `#!` first, always. **Never touch** `# shellcheck disable=…`.
- SQL: comment the *why* of an index hint / lock level / denormalized join, never the SELECT
  list. Treat `/*+ hints */` as code.

## HTML / CSS / YAML / TOML

- `<!-- -->` in HTML is **shipped to the browser** — flag internal notes/tickets/credentials for
  deletion, never silently rewrite. Conditional comments (`<!--[if IE]>`) are code.
- CSS: `/*! */` is a preserved bang comment (usually a licence) — keep it.
- YAML/TOML: `#` only. Config comments are often the only documentation of an option — bias hard
  toward keeping them. Never strip a commented-out config key that documents an available option.

---

# Antipattern catalogue

Each entry: what it looks like, why it costs, and the **disposition**.

| Disposition | Meaning |
|---|---|
| `DELETE` | Remove the comment entirely. |
| `SHORTEN` | Keep the load-bearing sentence, drop the rest. |
| `REORDER` | Same content, canonical tag order. |
| `REPOSITION` | Same content, moved to the correct place (usually: attach to its declaration). |
| `ADD` | Write a docblock that does not exist. Public API only, and only where absence hurts. |
| `KEEP` | Flagged, correct on inspection. Record why. |
| `ESCALATE` | The comment is a symptom; the **code** is the problem. Report it. Change nothing. |

## `DUP` — Comment repeats the code
The comment adds nothing a reader of the line does not already have, and it now has to be
maintained. **Disposition:** `DELETE`. **Exception:** it restates the *what* but adds a *why*
clause → `SHORTEN` to the why.

## `LEN` — Oversized inline comment
Narration decays; the fact is the only durable part. **Disposition:** `SHORTEN` to the fact, or
`REPOSITION` into the docblock if it describes the whole function. **Exception:** an algorithm's
invariants, a protocol, a state-machine table, a security argument, a bug post-mortem → `KEEP`.

## `ORD` — Docblock tags out of order
Prose stranded between tags, `@throws` before `@param`, `@param` order not matching the
signature. **Disposition:** `REORDER`. **Watch for:** a `@param` for an argument that no longer
exists → a `STALE` finding hiding inside an `ORD` finding.

## `POS` — Wrong placement
A blank line detaching a doc comment; a comment floating three statements above its subject; a
multi-line explanation trailing off a line. **Disposition:** `REPOSITION`. **Exception:** a
file-header block separated by design → `KEEP`.

## `TODO` — Unstructured marker
No owner, no tracking, no stated action. **Disposition:** `ESCALATE` — report each with its
location and a suggested rewrite. **Never invent an issue number.** Delete only when the work is
provably already done, with the evidence.

## `DEAD` — Commented-out code
Git already has it, with author, date, message. **Disposition:** `DELETE`. **Exception:** a
block a neighbouring comment explicitly presents as an example / config option / documented
alternative → `KEEP`. Match by token density, not prose.

## `BANNER` — Divider and section art
Carries no information and rots when sections move. **Disposition:** `DELETE`; add an `ESCALATE`
note if the file needs dividers to be readable. **Exception:** `// namespace x` closers in C++,
`#region` in C#, `// MARK: -` in Swift → `KEEP`.

## `CHANGELOG` — History in comments
Version control does this better. **Disposition:** `DELETE` — **except** a ticket reference; keep
the link, drop the date and narration.

## `STALE` — Comment contradicts the code
Not regex-detectable. A wrong comment is strictly worse than no comment. **Disposition:**
`DELETE` when the fact is obsolete; rewrite to the truth when you can verify it from the code;
`ESCALATE` when you cannot tell which of the comment and the code is wrong (that is a possible
bug).

## `CONTAMINATE` — Implementation detail in an interface comment
It over-promises: callers depend on internals that will change. **Disposition:** `REPOSITION` —
contract stays in the docblock, internals move to a body comment. A genuine caller-visible
guarantee stays, stated as a guarantee not a mechanism.

## `GENERATED` — Assistant attribution and filler
`// Generated by …`, `// Here's the implementation:`, `// Note: this is a simple example`.
**Disposition:** `DELETE`.

## `EMPTY` — Hollow docblock
A docblock that restates the signature. **Disposition:** `DELETE` the hollow block; only `ADD` a
real one if the declaration meets the bar in [§ When a docblock is added](#when-a-docblock-is-added).

## `MISSING` — Undocumented non-obvious public API
Not reliably scanner-detectable. **Disposition:** `ADD`, minimally — the units, the sentinel
values, the return meaning, the throws. **Do not add** to trivial getters/setters/wrappers.

## `SECRET` — Sensitive content in a comment
HTML/CSS comments ship to the browser; source comments ship to anyone with repo access and stay
in git history after deletion. **Disposition:** `ESCALATE` immediately, redacted — file, line,
class of secret, **never the value**. Deleting the comment does not remediate it; the credential
must be rotated and the history handled. Say so.

## Primary references

- Google, *What to look for in a code review* — <https://google.github.io/eng-practices/review/reviewer/looking-for.html>
- John Ousterhout, *A Philosophy of Software Design* — *Comment Repeats Code*; *Implementation Documentation Contaminates Interface*.
- Stack Overflow, *Best practices for writing code comments* — <https://stackoverflow.blog/2021/12/23/best-practices-for-writing-code-comments/>
- Google style guides — the `TODO` grammar. <https://google.github.io/styleguide/>
- Robert C. Martin, *Clean Code*, ch. 4 — the taxonomy of good and bad comments.
