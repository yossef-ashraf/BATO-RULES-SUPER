---
name: unit-testing-tdd
description: Write clear, fast, reliable unit tests and apply TDD (Jest, Vitest, pytest, JUnit, xUnit, PHPUnit). Use when the user asks to write tests, improve coverage, practice test-driven development, name tests, test edge cases, or fix flaky/brittle unit tests.
---

# Unit Testing & TDD

## TDD loop
**Red** (write a failing test) -> **Green** (simplest code to pass) -> **Refactor** (clean with tests green). Small steps.

## Qualities (FIRST)
Fast, Isolated, Repeatable, Self-validating, Timely. No network, DB, clock, or randomness without control.

## Structure: Arrange-Act-Assert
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

## What to cover
Happy path, boundaries (0, 1, max, max+1, empty, null), invalid input, error paths, state transitions, time zones/dates, rounding of money, Unicode/Arabic strings.
Use **parameterized tests** (`test.each`, `@pytest.mark.parametrize`) for tables of cases.

## Avoid
Testing framework/library code, over-mocking, shared mutable state between tests, order dependence, sleeping, assertions on logs, giant setup (use builders/factories).

## Coverage
Use coverage to find untested code, not as the goal; aim 80%+ on business logic, add **mutation testing** (Stryker, mutmut, PIT) to check test quality.

## Output
Test file in the project's framework with descriptive names, edge cases, and a short list of cases deliberately left out.
