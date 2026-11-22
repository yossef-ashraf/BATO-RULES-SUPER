---
name: spreadsheet-formulas-contract
description: Reference/checklist/template: Spreadsheet (XLSX) Formulas & Integrity Contract. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: domains/content-and-review/documents-and-office/references
---

# Spreadsheet (XLSX) Formulas & Integrity Contract

## Formula Standards
1. **Always use UPPERCASE for formula names:** `=SUM()`, `=XLOOKUP()`, `=IFERROR()`, `=INDEX(..., MATCH(...))`.
2. **Never hardcode values inside formulas:** Reference dedicated assumption cells or lookup tables.
3. **Wrap lookups in IFERROR:** Always handle `#N/A` gracefully: `=IFERROR(XLOOKUP(...), "Not Found")`.
4. **Dates and Currencies:** Formatted explicitly (e.g. `YYYY-MM-DD` and `\$#,##0.00`). Never leave raw unformatted numbers.

## Sheet Organization
- Tab 1: **Summary / Dashboard** (Key metrics, charts, executive highlights).
- Tab 2: **Assumptions & Model Drivers** (Interest rates, tax rates, operational inputs).
- Tab 3+: **Raw Data / Calculation Schedules**.
- Explicit freeze panes on header rows and columns.
