---
name: design-patterns
description: Apply proven object and architecture patterns only when they remove a real duplication or variation problem. Use when choosing Strategy, Factory, Adapter, Observer, Repository, and similar — never as decoration.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: Programming
---

# Design Patterns

## When to load

Multiple variants of the same behavior, an awkward dependency, or a request to “use a pattern.”

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an assumption as a fact.

- A pattern is a solution to a problem you have now. No pattern tourism.
- Prefer the patterns the codebase already uses (Repository, Strategy, Adapter, etc.).
- Do not introduce interfaces/abstract factories for a single implementation without asking.
- Name the problem first (“we have three payment providers with the same steps”), then the pattern.

## Workflow

1. State the variation or coupling problem in one sentence.
2. Show how the current code handles it (or fails to).
3. Pick the smallest existing pattern in this repo that fits.
4. Implement without extra ceremony (no unused generic layers).

## Deliverable

Problem → chosen pattern → why not the alternatives → code in the existing style.

## References

- Read `../providers/DESIGN-PATTERNS-DECISION.md` and fill it. Do not skip the checklist.
