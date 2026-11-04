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

- Read `../references/testing-cases-template.md` and fill it. Do not skip the checklist.


## Merged guidance (formerly `unit-testing-tdd`)


### TDD loop
**Red** (write a failing test) -> **Green** (simplest code to pass) -> **Refactor** (clean with tests green). Small steps.

### Qualities (FIRST)
Fast, Isolated, Repeatable, Self-validating, Timely. No network, DB, clock, or randomness without control.

### Structure: Arrange-Act-Assert
```ts
it('applies 10% discount for VIP customers', () => {
  const cart = new Cart([{ price: 100, qty: 2 }]);          // Arrange
  const total = cart.total({ vip: true });                  // Act
  expect(total).toBe(180);                                  // Assert
});
```
- Name by behavior: `should_reject_expired_coupon`, not `test1`.
- One logical assertion/behavior per test.
- Test **behavior and public API**, not private implementation, to survive refactors.

### What to cover
Happy path, boundaries (0, 1, max, max+1, empty, null), invalid input, error paths, state transitions, time zones/dates, rounding of money, Unicode/Arabic strings.
Use **parameterized tests** (`test.each`, `@pytest.mark.parametrize`) for tables of cases.

### Avoid
Testing framework/library code, over-mocking, shared mutable state between tests, order dependence, sleeping, assertions on logs, giant setup (use builders/factories).

### Coverage
Use coverage to find untested code, not as the goal; aim 80%+ on business logic, add **mutation testing** (Stryker, mutmut, PIT) to check test quality.

### Output
Test file in the project's framework with descriptive names, edge cases, and a short list of cases deliberately left out.
