---
description: Specs, tickets, emails and technical writing
argument-hint: [what you want to do]
---

# /bato-comms — Communication: specs, tickets, emails

**Task:** $ARGUMENTS

All paths are relative to the BATO root (the folder that contains `AGENTS.md`; in a project installed with `scripts/sync-to-ide.mjs` it is `.bato/`).

1. Read [`commands/bato-md.md`](bato-md.md) and keep the **All tasks** traps in mind. Warn the user *before* you break one.
2. Pick only the rows below that match the task and read those files. Do not load the whole folder.
3. If the task above is empty, show this table to the user and ask what they want to do.
4. Before saying "done", run the checks named in the files you used.

| If the task is about... | Read |
|---|---|
| Write a spec / PRD | `communication-and-emails/skills/to-spec.md` |
| Spec → tickets | `communication-and-emails/skills/to-tickets.md` |
| Interview me before building (grill me) | `communication-and-emails/skills/grill-me.md` |
| Executive / incident email | `communication-and-emails/skills/executive-tech-email.md` |
| Client or professional email | `communication-and-emails/skills/client-communication.md` + `communication-and-emails/skills/professional-email-writing.md` |
| Docs, technical writing, changelog | `communication-and-emails/skills/technical-writing.md` + `communication-and-emails/skills/changelog-generator.md` |
| Anything else | `communication-and-emails/skill.md` |
