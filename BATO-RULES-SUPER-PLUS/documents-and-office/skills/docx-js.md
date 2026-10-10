# DOCX JavaScript Compatibility Guide

Use for DOCX generation/editing workflows.

## Workflow

- Define document sections, styles, tables, headers, footers, and page breaks explicitly.
- Keep content separate from layout decisions.
- Set widths, margins, fonts, and alignment deliberately.
- Generate the DOCX, unzip it, inspect the XML, then reopen it with a parser.
- Test long text, Arabic/RTL text, page breaks, empty tables, and missing images.

## Completion evidence

Report the generated path, validation command, and any rendering limitation.

This is a compatibility reference bundled so links remain self-contained.
