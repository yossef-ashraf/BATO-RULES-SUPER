---
name: documentation
description: Create and maintain product/engineering docs that stay true to the codebase: README, ADRs, API docs, onboarding. Use when adding or fixing documentation. Docs follow the repo; they do not invent features.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: communication-and-emails
---

# Documentation

## When to load

README, API docs, onboarding, changelogs, or “document this.”

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an assumption as a fact.

- Document what exists. Do not document a hoped-for API.
- Put docs where the repo already puts them.
- A command in a README must be runnable; verify it.
- Delete or mark stale sections instead of leaving contradictions.

## Workflow

1. Find existing docs and the owner’s expected location.
2. Inventory what changed in code vs what the docs say.
3. Patch the smallest set of pages.
4. Run any documented commands.
5. Note leftovers that still need a human.

## Deliverable

Updated docs + list of commands you actually ran.

## References

- Read `../references/documentation-checklist.md` and fill it. Do not skip the checklist.
