---
description: Find, install or generate a UI component (saved 21st.dev gallery + 21st CLI)
argument-hint: [what you want to do]
---

# /bato-ui — UI components from 21st.dev

**Task:** $ARGUMENTS

All paths are relative to the BATO root (the folder that contains `AGENTS.md`; in a project installed with `scripts/sync-to-ide.mjs` it is `.bato/`).

1. Read [`commands/bato-md.md`](bato-md.md) and keep the **All tasks** + **Frontend** traps in mind. Warn the user *before* you break one.
2. Pick only the rows below that match the task and read those files. Do not load the whole folder.
3. If the task above is empty, show this table to the user and ask what they want to do.
4. Before saying "done", run the checks named in the files you used.

| If the task is about... | Read |
|---|---|
| Pick a saved component (20 ready components with preview) | `domains/software/ui-21st-dev/SKILL.md` (table "Saved components") |
| Search / install from the live 21st.dev catalog | `domains/software/ui-21st-dev/skills/21st-cli-use/SKILL.md` |
| Generate a new component with 21st AI | `domains/software/ui-21st-dev/skills/21st-ai/SKILL.md` |
| Build a full page/section in this project | `domains/software/ui-21st-dev/skills/21st-ui-build/SKILL.md` |
| Show me several design directions | `domains/software/ui-21st-dev/skills/21st-ui-explore/SKILL.md` |
| Review existing UI | `domains/software/ui-21st-dev/skills/21st-ui-review/SKILL.md` |
| Publish a component / theme | `domains/software/ui-21st-dev/skills/21st-registry/SKILL.md` + `domains/software/ui-21st-dev/skills/21st-design-sync/SKILL.md` |
