---
description: Create Word, Excel, PowerPoint or PDF files
argument-hint: [what you want to do]
---

# /bato-office — Documents: docx, xlsx, pptx, pdf

**Task:** $ARGUMENTS

All paths are relative to the BATO root (the folder that contains `AGENTS.md`; in a project installed with `scripts/sync-to-ide.mjs` it is `.bato/`).

1. Read [`commands/bato-md.md`](bato-md.md) and keep the **All tasks** traps in mind. Warn the user *before* you break one.
2. Pick only the rows below that match the task and read those files. Do not load the whole folder.
3. If the task above is empty, show this table to the user and ask what they want to do.
4. Before saying "done", run the checks named in the files you used.

| If the task is about... | Read |
|---|---|
| Word (.docx) | `domains/content-and-review/documents-and-office/skills/docx.md` |
| Use Case Word (.docx) specification | `domains/content-and-review/communication-and-emails/skills/use-case-spec.md` + `domains/content-and-review/documents-and-office/skills/docx.md` |
| Excel (.xlsx) | `domains/content-and-review/documents-and-office/skills/xlsx.md` |
| PowerPoint (.pptx) | `domains/content-and-review/documents-and-office/skills/pptx.md` |
| PDF | `domains/content-and-review/documents-and-office/skills/pdf.md` |
| Invoices / file organizing | `domains/content-and-review/documents-and-office/skills/invoice-organizer.md` + `domains/content-and-review/documents-and-office/skills/file-organizer.md` |
