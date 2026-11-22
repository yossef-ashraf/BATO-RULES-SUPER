---
name: clean-code
description: Write and refactor code so names, structure, and control flow are obvious; keep diffs small and intent-revealing. Use when implementing, refactoring, or reviewing readability. Flutter widget-tree rules stay in clean-code-and-refactoring / widget-efficiency / coding-standards.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: Programming
---

# Clean Code

## When to load

Any implementation or refactor where readability, naming, duplication, or method size is in play.

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an assumption as a fact.

- Names describe meaning in the domain of this repo — not generic `data`, `info`, `temp`.
- One function, one reason to change. Inline a method used once unless it is a named concept.
- Delete duplication that is *the same rule*, not coincidental similarity.
- Do not edit unrelated code “while you are here.”
- Zero comments that restate the code. If the standard is zero comments, follow `SKILLS-comment-cleanup`.

## Workflow

1. Match surrounding style (the file you are in is the style guide).
2. Make the change correct first, then tighten names and structure.
3. Remove dead branches and unused parameters you introduced.
4. Stop when further cleanup would expand scope.

## Deliverable

A small, readable diff. No drive-by refactors.

## References

- Read `../references/clean-code-rubric.md` and fill it. Do not skip the checklist.
