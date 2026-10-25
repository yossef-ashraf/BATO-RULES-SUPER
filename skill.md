---
name: bato-rules
description: Engineering governance bundle for AI agents. Use at the start of software, design, document, communication, or professional-work tasks to route to the smallest relevant rule set, apply safety gates, and verify work before completion.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "3.4.0"
  category: Engineering Standards
---

# BATO Rules — AI Gateway

## Purpose

Use this file as the only entry point. Do not load the whole bundle by default. First identify the task domain, then load one category index and only the specific skill files required for the current task.

## Mandatory load order

1. Read this file.
2. Choose one category index:
   - Programming: `programming/skill.md`
   - Documents and Office: `documents-and-office/skill.md`
   - Communication and Emails: `communication-and-emails/skill.md`
   - Design: `design/skill.md`
   - AI and Modern Tools: `ai-and-modern-tools/skill.md`
   - Professional Skills: `professional-skills/skill.md`
3. Read the selected category `skill.md`.
4. Read only the matching skill file(s).
5. Read a provider/checklist only when the selected skill references it or the task is security-, finance-, data-, or release-sensitive.

## Rule precedence

When rules conflict, apply this order:

1. User request and explicit project instructions.
2. Safety, privacy, security, legal, and data-integrity constraints.
3. Existing project conventions and tests.
4. The selected domain skill.
5. This gateway's defaults.

If two BATO files conflict, do not silently choose. Report the conflict and follow the higher-precedence source above.

## Universal quality gates

- Do not invent business rules; ask only when the missing choice changes the result.
- Inspect existing code and files before changing them.
- Write or update a focused test for behavior changes when the project has tests.
- Run the relevant tests, linter, build, or validation command before claiming completion.
- Never expose secrets, credentials, personal data, or private paths in generated output.
- Do not push, merge, publish, delete data, or change access/billing/security settings without the required user authorization.
- Keep comments when they explain a non-obvious invariant, security reason, public API contract, or operational hazard. Remove comments that merely restate code.

## Routing map

| Task | Start here |
|---|---|
| Backend/API/database | `programming/backend/skill.md` |
| Frontend/web UI | `programming/frontend/skill.md` or `programming/web/skill.md` |
| Flutter/native/React Native | `programming/mobile/skill.md` |
| Architecture/testing/DevOps/Git | `programming/core-and-devops/skill.md` |
| DOCX/XLSX/PPTX/PDF | `documents-and-office/skill.md` |
| Email/specs/requirements | `communication-and-emails/skill.md` |
| UX/design/brand/Figma | `design/skill.md` |
| Prompting/LLM/MCP/automation | `ai-and-modern-tools/skill.md` |
| Planning/leadership/decision making | `professional-skills/skill.md` |

## Bundle navigation

- Full inventory: `catalog.md`
- Missing or intentionally unbundled files: `missing-files.md`
- Core shared policy: `core-rules.md`
- Original pre-cleanup root gateway: `archive/root-skill-v3.3.0.md`
- CLI linter: `bato-lint.mjs`
- IDE synchronizer: `sync-to-ide.mjs`

## Missing references policy

Never fabricate a missing reference. If a selected skill links to a file listed in `missing-files.md`, say that the reference is unavailable, continue with the available rule text, and flag the limitation in the final report.
