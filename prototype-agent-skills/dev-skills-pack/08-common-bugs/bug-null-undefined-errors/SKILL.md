---
name: bug-null-undefined-errors
description: Prevent, detect, and test null/undefined reference errors (NullPointerException, "Cannot read properties of undefined", None errors). Use when the user hits NPE/TypeError crashes, asks how to handle missing values, optional chaining, or wants to harden code against null.
---

# Common Bug #1: Null / Undefined Errors

## Why it happens
A value is assumed to exist but isn't: failed lookups, missing JSON fields, optional DB columns, uninitialized variables, empty API responses, wrong async timing.

## Prevention
- **Type system**: TypeScript `strict` + `strictNullChecks`; Kotlin/Swift/Rust optionals; Java `Optional`, `@Nullable/@NonNull`; Python type hints + mypy.
- **Fail early**: validate inputs at boundaries; guard clauses at function start.
- Safe access: `user?.address?.city ?? 'N/A'` (JS), `Optional.ofNullable` (Java), `dict.get(key, default)` (Python).
- Return **empty collections** instead of null; use **Null Object** pattern or Result/Option types.
- Initialize variables; make fields immutable/required via constructors.
- Don't use `||` for defaults when `0`/`''`/`false` are valid; use `??`.
- Database: `NOT NULL` + defaults where logic expects a value.
- Async: handle loading state before reading data in UI.

## Detection
Lint rules (`no-unsafe-member-access`, SpotBugs, SonarQube, Pyright), code review checklist, runtime error monitoring (Sentry).

## Tests to write
```ts
it('handles missing address', () => expect(formatCity({ name: 'Ali' })).toBe('N/A'));
it('handles null response body', () => expect(parse(null)).toEqual([]));
```
Cover: null, undefined, empty string, empty array/object, missing nested field, partial API response, 404/500 from dependency.

## Fix workflow
Reproduce -> find the first place the bad value originates (not where it crashes) -> fix at source + guard at boundary -> add regression test.
