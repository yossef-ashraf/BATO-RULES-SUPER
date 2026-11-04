---
name: requirements-gathering
description: Elicit and lock requirements: actors, flows, constraints, out-of-scope, and acceptance tests — without inventing business rules. Use at the start of a feature, when a ticket is ambiguous, or before analysis turns into code.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: communication-and-emails
---

# Requirements Gathering

## When to load

Ambiguous tickets, discovery, workshops, or “what should we build?” Pair with Programming `SKILLS-analysis` before code.

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an assumption as a fact.

- Quote the source of every requirement (ticket, owner, existing code).
- Unstated rules go on a question list — they are not requirements yet.
- Capture non-functionals (who, volume, offline, locales, roles).
- Explicitly list out of scope.

## Workflow

1. Actors and the job they hire the feature to do.
2. Happy path + every alternative/error the owner names.
3. Data needed / produced.
4. Acceptance checks (given/when/then).
5. Open questions — stop and ask; do not fill gaps.

## Deliverable

Requirements brief in the provider template, with a question list.

## References

- Read `../references/requirements-brief.md` and fill it. Do not skip the checklist.
