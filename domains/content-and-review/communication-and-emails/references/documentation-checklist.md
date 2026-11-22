---
name: documentation-checklist
description: Reference/checklist/template: Engineering Documentation Quality Checklist. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: domains/content-and-review/communication-and-emails/references
---

# Engineering Documentation Quality Checklist

- [ ] **Placement & Naming:** Location and filename match repository conventions (`kebab-case.md`).
- [ ] **Current Truth Only:** Describes actual implemented behavior, not aspirational or deprecated designs.
- [ ] **Verified Commands:** Every CLI command, env var, and file path has been tested against the current workspace.
- [ ] **Explicit Placeholders:** Unknown values or secrets use clear placeholders (`<YOUR_API_KEY>`) and never real credentials.
- [ ] **Link Integrity:** Every relative Markdown link and anchor resolves without 404s.
- [ ] **Operational Clarity:** Includes prerequisites, expected output, and troubleshooting for common failure modes.
