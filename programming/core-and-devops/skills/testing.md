---
name: testing
description: Plan and write tests at the right layer: unit for domain rules, integration for boundaries, e2e only for critical user paths. Use when adding tests, fixing a bug (regression test), or reviewing coverage of a change.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: Programming
---

# Testing

## When to load

A change needs proof, a bug needs a regression lock, or tests are failing.

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an assumption as a fact.

- Test behavior the user/ticket cares about, not private implementation details.
- One assertion theme per test. Names say the scenario and the expectation.
- Do not hit live third-party APIs. Fake at the boundary.
- A failing test must fail for the reason named in the ticket.
- Do not add a suite of speculative tests “for completeness” without asking.

## Workflow

1. Detect the test runner from the repo (Pest, PHPUnit, Jest, Vitest, pytest, Flutter test).
2. Reproduce the bug or list the acceptance cases.
3. Put the test at the lowest layer that would catch the regression.
4. Run the relevant tests; do not claim green without the output.
5. If the repo has no tests and the owner did not ask, propose — do not dump a framework.

## Deliverable

Cases table + tests at the right layer + command and result.

## References

- Read `../providers/TESTING-CASES-TEMPLATE.md` and fill it. Do not skip the checklist.
