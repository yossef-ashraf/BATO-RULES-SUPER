---
name: use-case-spec
description: Write Business Analyst (BA) Use Case specifications (UC_XXXX) with metadata table, numbered micro-step user stories (As a <Actor> NN | I want to | So that I can/Conditions), and companion variant-visibility matrices (Yes/No/conditional rules) in Markdown or matching .docx format. Use when creating a screen, tab, or feature use case — NOT for high-level PRDs (to-spec.md), engineering tickets (to-tickets.md), or discovery interviews (requirements-gathering.md).
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: communication-and-emails
---

# Use Case Specification (`UC_XXXX`)

## When to load

- Creating a screen, tab, page, or workflow Use Case (`UC_XXXX`) for Web, App, or Admin Panel.
- Breaking down a feature into itemized, QA-ready user-story steps (`As a <Actor> 01`, `02`, ...) with exact conditions, formulas, confirmation prompts, and navigation branches.
- Documenting how multiple types, states, or roles toggle buttons and data fields on a shared screen via a companion Visibility / Behavior Matrix.
- Generating a Word (`.docx`) specification matching the standard BA Use Case table layout.

**Do not use instead of:**
- [`requirements-gathering.md`](requirements-gathering.md) or [`grill-me.md`](grill-me.md) — when requirements are still unelicited and need structured discovery first.
- [`to-spec.md`](to-spec.md) — when the goal is a prose PRD / technical spec for an issue tracker.
- [`to-tickets.md`](to-tickets.md) — when breaking an approved spec into developer vertical-slice tickets.

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an unconfirmed business rule, formula, button label, OTP gate, or role permission as a fact.

- **Exact 4-column table schema:** Keep every metadata row from `UC_XXXX` down to `Comments` in canonical order (never drop or rename rows).
- **One atomic item per numbered row:** Never merge multiple filters, search keys, field groups, or click-confirm-execute steps into one `User Stories` row.
- **Quote exact UI copy:** Wrap button labels, section headers, and confirmation questions in quotes (`“Are you sure you want to ...”`).
- **Selective Column 3:** Leave `So that I can/Conditions` empty when `I want to` is self-explanatory (`See header`); fill it whenever there is a trigger rule, formula, cancel/success branch, side effect, ranking logic, placement note, scope tag, or link to another UC/mockup.
- **Flag gaps openly:** If business rules or edge cases are missing and the user wants a draft immediately, mark `[TBD — needs confirmation]` in `So that I can/Conditions` and list every open question under `Comments`.

## Workflow

1. **Read the template before drafting:** Load [use-case-template.md](../references/use-case-template.md) for the exact table structure, micro-story patterns, companion matrix format, and `.docx` layout specs.
2. **Collect or confirm scope inputs:**
   - Lock `UC_<ID>` (use `UC_XXXX` placeholder if no project ID exists), Feature/Screen Title, `Priority` (`High` / `Medium` / `Low`), `Actors`, and platform `Status` (`App` and `Web` — mark `N/A` if single-platform, or leave blank in early drafts).
   - Write `Description` in 1–3 sentences stating who uses the screen/tab, what it manages, and the exact inclusion/trigger rule.
   - Fill `Precondition` (auth, role, or prior system state) and `Page Mockup (When/if done)` (URL or blank placeholder).
   - If key business rules (actors, formulas, destructive-action confirmations, OTP/verification, platform differences) are ambiguous, ask targeted questions first rather than guessing.
3. **Decompose `User Stories` in screen-flow order (`01`, `02`, ...):**
   Prefix every row in `As a` with `<Singular Actor> <2-digit index>` (e.g., `Admin Panel User 01`, `Customer 01`) and follow this 5-layer sequence:
   1. **Entry / Core View (`01`):** Initial list or context-driven view (e.g., sorted/filtered by selected category or pending state).
   2. **Filters & Search:** One row per filter (e.g., date range); one row per entity + identifier search combination (e.g., individual seller by Customer ID/Phone vs Dealer by Dealer ID/Phone vs buyer by Customer ID/Phone).
   3. **Displayed Data, Sections & Calculations:** One row per logical data group, section, card, or computed field. Put exact formulas (`Remaining amount = total amount - deposited amount`), prioritization rules, placement (`In the top of the page`), scope tags (`Vehicles only`), and links to child UCs/screenshots in `So that I can/Conditions`.
   4. **Interactive Actions & Multi-Step Flows:** Split every button/action into consecutive micro-steps:
      - `See <Button>` → `Click on <Button>` (condition/side effect in Col 3)
      - *(If confirmation)* `See a question “<Exact question>”` / `Answer with Yes Or No` (Col 3: `If no, the user goes back`) → `Click on Yes` (Col 3: resulting state if immediate)
      - *(If input/upload/OTP)* `See “<Prompt>”` → `Upload / Enter <Input>` → `See <Next CTA>` → `Click on <Next CTA>` (Col 3: e.g., `An OTP should be sent to the user’s email.`) → `See “<Code sent message>”` / `Be directed to insert the code` → `Insert the code & click done.` (Col 3: validation condition + final state transition).
   5. **Shared Chrome & Global Controls (for full pages):** Separate rows for `See nav bar`, `See header`, `See footer`, and global switchers (`Be able to switch categories`, `Be able to switch languages`).
4. **Add a Companion Variant Visibility Matrix when needed:**
   - If multiple types, statuses, roles, or modes share one screen and toggle UI controls/data fields, do **not** overload `User Stories` with combinatorial prose.
   - Add a separate Variant Visibility Matrix (`Variant × UI Button/Data Field`) with `Yes` / `No` / shared conditional rule cells as defined in [use-case-template.md](../references/use-case-template.md).
5. **Close with `Postcondition` & `Comments`, then deliver in the requested format:**
   - **Markdown (default):** Output the complete 4-column Use Case table (and Companion Matrix if applicable) directly in chat or a `.md` file, and offer `.docx` export if not already requested.
   - **Word (`.docx`):** When the user asks for a `.docx` file or matching Word deliverable, read [docx.md](../../documents-and-office/skills/docx.md) and [docx-js.md](../../documents-and-office/references/docx-js.md), then generate the `.docx` matching the exact OOXML/layout specification in [use-case-template.md](../references/use-case-template.md). Note that `docx-js` requires the `docx` npm package (`npm install -g docx` if missing); verify the generated `.docx` file opens/unpacks cleanly without XML errors.

## Pre-delivery checklist

- [ ] All metadata rows present in canonical order (`UC_XXXX` through `Comments`).
- [ ] `Status` splits `App` and `Web` cleanly.
- [ ] Every `User Stories` row is numbered (`01`, `02`, ...) and covers one atomic UI element, search mode, field, or interaction step.
- [ ] Interactive/destructive flows include confirmation prompts, negative (`No` / cancel) branches, and final state transitions in `So that I can/Conditions`.
- [ ] Scope restrictions or newly highlighted rules are visually called out (soft highlight `#fce5cd` in `.docx`, bold/callout tag in Markdown).
- [ ] Companion Variant Matrix included whenever multiple types/statuses/roles change visible controls.
- [ ] Zero invented rules — unconfirmed items are asked or listed in `Comments`.
