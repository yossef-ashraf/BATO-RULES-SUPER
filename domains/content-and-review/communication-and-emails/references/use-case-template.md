---
name: use-case-template
description: Reference/checklist/template: BA Use Case Specification (UC_XXXX), Micro-Story Decomposition Patterns, Variant Visibility Matrix, and exact DOCX layout blueprint. Load only when use-case-spec.md or a task explicitly references it.
type: reference
category: communication-and-emails/references
---

# Use Case Specification Template & Layout Blueprint

Canonical template derived from BA Use Case specifications (`UC_XXXX` table + `User Stories` breakdown) and Companion Variant Visibility Matrices.

---

## 1. Use Case Specification Table (Markdown Format)

Use this exact row order and column structure. When rendering in Markdown (which does not support native `rowspan`/`colspan`), keep the left label column explicit on metadata rows and repeat `User Stories` / blank label cells cleanly beneath the `User Stories` header row.

```markdown
## UC_XXXX — <Feature / Screen Title>

| Field | Details | | |
|---|---|---|---|
| **UC_XXXX** | **<Feature / Screen Title>** | | |
| **Date Created** | DD/MM/YY | | |
| **Date last Updated** | DD/MM/YY | | |
| **Updated By** | <Role or Author, e.g., Business Analyst> | | |
| **Priority** | <High / Medium / Low> | | |
| **Actors** | <Plural Actor Group(s), e.g., Admin Panel Users / Customers> | | |
| **Status** | **App** | **Web** | |
| | <App status or N/A or blank> | <Web status or N/A or blank> | |
| **Description** | <1–3 crisp sentences: who uses this screen/tab, what it manages, and what rule determines when items appear here.> | | |
| **Precondition** | <Auth, role, or upstream system state required before entering this use case.> | | |
| **Page Mockup (When/if done)** | <Figma / screenshot link or TBD> | | |
| **User Stories** | **As a** | **I want to** | **So that I can/Conditions** |
| | <Actor> 01 | <Atomic entry / core view> | <Trigger / context / link if non-obvious> |
| | <Actor> 02 | <Atomic filter / search / field / action step> | <Formula / branch / rule if applicable> |
| **Postcondition** | <Final system state after successful completion of the flow.> | | |
| **Comments** | <Open questions, unconfirmed rules, review notes.> | | |
```

### Column 3 (`So that I can/Conditions`) Rules
Leave Column 3 **blank** for self-evident UI elements (`See header`, `See the seller Details`). Populate it only when adding real behavioral precision:
- **Trigger / availability rule:** `This will happen when the sale is canceled`
- **Calculation formula:** `Remaining amount = total amount - deposited amount.`
- **Negative / cancel branch:** `If no, the user goes back`
- **Positive / completion outcome:** `If clicked the product is re-published.` / `If the OTP is correct, the transaction is completed and the product is marked as sold.`
- **Async / backend side effect:** `An OTP should be sent to the user’s email.`
- **Ranking / matching logic:** `Products with similar brands to the previously viewed products are prioritized.`
- **Placement / scope tag:** `In the top of the page` / **`[Scope: Vehicles only]`** (highlight `#fce5cd` in `.docx`)
- **Cross-reference:** `Based on the use case [here](https://docs.google.com/...).` / `Please see the example in the screenshots [here](https://docs.google.com/...).`

---

## 2. Micro-Story Decomposition Patterns

Break `User Stories` down in this exact sequence instead of grouping multiple capabilities into one row:

1. **Entry & Context View (`01`)**
   - List/operational screen: `See the list <entity> <state>` (e.g., `See the list auctions pending payment`).
   - Context-driven page: `View the <page> based on the selected <context>` (link to context UC in Col 3).
2. **Filters & Search (1 row per filter or search target)**
   - Date/status filter: `Be able to filter the results based on Date ranges`
   - Separate search rows per entity type and identifier:
     - `Be able to search for <items> related to <Actor A> by using <ID> or <Phone number>`
     - `Be able to search for <items> related to a specific <Actor B> by using <Dealer ID> or <Phone number>`
3. **Displayed Data Groups, Sections & Formulas (1 row each)**
   - Detail groups: `See the seller Details`, `See the buyer Details`, `See the product details`
   - Money/computed values: `See the deposited amount` → `See the amount that should be collected` (Col 3 holds exact formula)
   - Discovery/landing cards: `See “<Exact UI Title>”` (Col 3 states destination filter, prioritization, or child UC link)
4. **Interactive Actions & Multi-Step Flows (State-Machine Chain)**
   - **Confirmation action (e.g., Cancel / Re-publish / Delete):**
     1. `See <Action> Button`
     2. `Click on <Action> button` *(Col 3: when/condition)*
     3. `See a question “Are you sure you want to <action>”` / `Answer with Yes Or No` *(Col 3: `If no, the user goes back`)*
     4. `Click on Yes` *(Col 3: `If clicked the <entity> is <new state>.`)*
   - **Multi-step upload + OTP verification flow:**
     1. `See <Action Button>` → `Click on <Action Button>`
     2. `See a question “Are you sure you want <action>”` / `Answer with Yes Or No` *(Col 3: `If no, the user goes back`)* → `Click on Yes`
     3. `See “<Upload instruction>”` → `Upload the <documents>`
     4. `See <Confirm Button>` → `Click on <Confirm Button>` *(Col 3: `An OTP should be sent to the user’s email.`)*
     5. `See “<Email sent message>”` / `Be directed to insert the code`
     6. `Insert the code & click done.` *(Col 3: `If the OTP is correct, the transaction is completed and the <entity> is marked as <final state>.`)*
5. **Global Chrome & Navigation (Full-Page UCs)**
   - `See nav bar`, `See header`, `See footer`, `Be able to switch categories`, `Be able to switch languages`.

---

## 3. Companion Variant Visibility Matrix Template

Add this companion table whenever a screen or feature has multiple **types, statuses, or roles** that show or hide specific buttons, timers, prices, or actions.

```markdown
This document outlines the <Variants, e.g., Auction types> with the buttons/data that should be visible in the <Target Page, e.g., Product page>.

| <Variant Column> | <UI Element 1> | <UI Element 2> | <UI Element 3> | <Shared Conditional Element> |
|---|---|---|---|---|
| <Variant A> | Yes | Yes | No | <Shared rule applying across rows, e.g., Based on Admin Settings> |
| <Variant B> | No | Yes | No | *(same rule — merged vertically in DOCX)* |
| <Variant C> | No | No | Yes | *(same rule — merged vertically in DOCX)* |
```

---

## 4. Exact `.docx` Layout & OOXML / `docx-js` Blueprint

When generating a `.docx` file (via [docx.md](../../documents-and-office/skills/docx.md) and [docx-js.md](../../documents-and-office/references/docx-js.md)), match these exact properties from the reference `.docx` files:

### Page & Typography Defaults
- **Page size:** US Letter (`12240 × 15840` DXA = 8.5" × 11"); use `PageOrientation.PORTRAIT` for the 4-column Use Case table and `PageOrientation.LANDSCAPE` if a Companion Matrix has 7+ columns.
- **Margins:** `1440` DXA (1 inch) all sides (usable width `9360` DXA in portrait), or `864` DXA (`0.6"` = usable `10512` DXA) for dense wide tables.
- **Default font & size:** `Arial`, `11pt` (`size: 22` half-points), color `"000000"`, single line spacing (`line: 240`), `spacing: { before: 0, after: 0 }` inside table cells.
- **Secondary dense text (matrix conditional notes):** `Arial`, `10pt` (`size: 20`).

### 4-Column Use Case Table Geometry
- **Column proportions:** `19% / 12% / 34% / 35%` (for `9360` DXA usable width: `columnWidths: [1820, 1110, 3210, 3220]`; reference ratio `[2310, 1410, 4080, 4095]`).
- **Grid borders on every cell (`TableCell`):** `BorderStyle.SINGLE`, `size: 8` (`1pt`), color `"000000"` (`top`, `bottom`, `left`, `right`).
- **Cell padding (`margins` at table level):** `{ top: 100, bottom: 100, left: 100, right: 100 }` DXA; `verticalAlign: VerticalAlign.TOP`.
- **Exact horizontal (`w:gridSpan`) and vertical (`w:vMerge`) merges:**
  - **Row 0 (`UC_XXXX` + Title):** Col 0 = `UC_XXXX` (Bold, `AlignmentType.CENTER`); Col 1 spans 3 (`gridSpan = 3`, Bold, `AlignmentType.CENTER`).
  - **Metadata & single-value rows (`Date Created`, `Date last Updated`, `Updated By`, `Priority`, `Actors`, `Description`, `Precondition`, `Page Mockup (When/if done)`, `Postcondition`, `Comments`):** Col 0 = label; Col 1 spans 3 (`gridSpan = 3`), `AlignmentType.LEFT`.
  - **`Status` block (2 rows):** Col 0 (`Status`) vertically merged across both rows (`vMerge = restart` on row 1, `continue` on row 2); Col 1 = `App` / value; Col 2–3 (`gridSpan = 2`) = `Web` / value.
  - **`User Stories` block (`1 + N` rows):** Col 0 (`User Stories`) vertically merged across the sub-header row (`As a` | `I want to` | `So that I can/Conditions`) and all `N` story rows.
- **Highlight callout color:** Soft amber/peach `#FCE5CD` (`shading: { fill: "FCE5CD", type: ShadingType.CLEAR }`) on `TextRun` (never `ShadingType.SOLID`) for important behavioral inclusion rules in `Description` or scope badges like `Vehicles only` in `So that I can/Conditions`.
- **Paragraph breaks inside cells:** Always use separate `Paragraph` objects inside `TableCell.children` (for example, `Admin Panel User` + `01`, or multi-line confirmation questions) — never embed `\n` inside a `TextRun`.

### Companion Variant Visibility Matrix Geometry
- **Intro line:** 1 `Paragraph` in `Arial 11pt` above the table describing the variants and target page.
- **Header row (Row 0):** All column headers centered (`AlignmentType.CENTER`).
- **Cell color palette (`ShadingType.CLEAR`):**
  - `Yes` → `fill: "D9EAD3"` (soft green), `AlignmentType.CENTER`
  - `No` → `fill: "F4CCCC"` (soft red), `AlignmentType.CENTER`
  - Shared conditional / admin-configured notes → `fill: "FFFFFF"`, `10pt` (`size: 20`), vertically merged (`vMerge`) across the applicable variant rows.
