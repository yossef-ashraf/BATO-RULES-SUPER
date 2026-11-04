---
name: git-version-control
description: Use git safely: small commits, honest messages, no force-push to shared default branches, no secrets, and the BATO PR/push gate. Use when committing, branching, rebasing, or preparing a PR. Never push or open a PR without two explicit yeses.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: Programming
---

# Git & Version Control

## When to load

Commits, branches, history cleanup, merge conflicts, or PR preparation.

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an assumption as a fact.

- **PR / push gate:** never `git push`, `gh pr create`, `gh pr merge` on your own. Ask yes/no, get **yes**, ask again, get a second **yes**. Silence / “looks good” / “done” ≠ approval.
- Never `git config`. Never `--no-verify` unless the owner explicitly asked.
- Never force-push `main`/`master`. Warn before any force-push.
- Do not commit `.env`, keys, or credentials.
- Do not use interactive git (`-i`).

## Workflow

1. `git status` + `git diff` + recent log style before any commit.
2. Stage only files for this ticket.
3. Message: why, not what; match the repo’s log style.
4. If asked to commit, follow the user’s git protocol. If asked to push/PR, stop at the double-yes gate.

## Deliverable

Clean working tree note, or a commit that matches repo style. No push unless double-yes.

## References

- Read `../references/git-version-control-checklist.md` and fill it. Do not skip the checklist.
