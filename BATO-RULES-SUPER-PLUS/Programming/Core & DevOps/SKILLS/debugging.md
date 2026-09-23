---
name: debugging
description: Debug with evidence: reproduce, isolate, trace the real code path, fix the root cause, lock with a regression test. Use when investigating bugs, production incidents, or “it works on my machine.” Flutter-specific logging stays in logging-and-debugging.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: Programming
---

# Debugging

## When to load

A defect, incident, flaky test, or unexplained behavior.

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an assumption as a fact.

- Reproduce with concrete inputs before proposing a fix.
- Explain with the code path and data, not a theory about “maybe caching.”
- One “before” case and the same case “after.”
- Check whether the failing site is shared (base class, resource, helper) and who else calls it.
- Do not spray logs into production code; use what the repo already has.

## Workflow

1. Symptom → expected vs actual (numbers, status codes, screenshots/logs).
2. Bisect: last known good, recent diffs, feature flags, env.
3. Trace: entry point → the line that changes behavior.
4. Fix the cause, not the symptom (no catch-and-ignore).
5. Add or cite a regression test if the repo has a harness.

## Deliverable

Repro, root cause (file:line), blast radius, fix, verification.

## References

- Read `../PROVIDERS/DEBUGGING-REPORT.md` and fill it. Do not skip the checklist.
