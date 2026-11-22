---
name: vitest-and-frontend-quality-gate
description: Practical Unit & Integration testing with Vitest and React Testing Library, systematic edge-case matrix, ESLint & Prettier quality gates, and clean pairing with Playwright E2E tests.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: domains/software/testing
---

# Vitest, Edge Cases & Frontend Code Quality Gate

Test **behavior that protects users and business logic** — never brittle implementation details. Combine fast **Vitest** unit/integration tests with targeted **Playwright** E2E tests and automated **ESLint + Prettier + TypeScript** checks.

---

## 1. Where to Put Each Test (The Practical Testing Pyramid)

| Layer | Tool | What Belongs Here | What Does NOT Belong Here |
|---|---|---|---|
| **Unit** | `Vitest` | Pure domain functions (pricing, discounts, date math, DTO normalizers, validators, permissions) | Testing CSS classes, React internal state, or library wrappers |
| **Component / Integration** | `Vitest` + React Testing Library + MSW | Form validation & submit flows, loading/empty/error UI states, filter + URL/API state wiring | Full cross-page browser journeys or real DB calls |
| **E2E** | `Playwright` (see [`playwright-skill`](playwright-skill/SKILL.md)) | Critical money/auth user journeys (login, checkout, CRUD happy + failure path, a11y smoke) | Exhaustive permutations of every tiny form validation error |

---

## 2. Writing High-Signal Vitest Tests

### Rules
1. **AAA Structure (Arrange → Act → Assert)** with clear, behavior-driven test names (`it('returns 0 subtotal when cart is empty')` — never `it('works')`).
2. **Query the DOM like a real user** (in priority order):
   - `getByRole('button', { name: /checkout/i })`
   - `getByLabelText(/email/i)`
   - `getByText(...)`
   - `getByTestId(...)` ONLY as a last resort when no accessible role/label exists.
3. **Never mock what you don't have to.** Prefer pure functions and HTTP-level interception (MSW) over mocking 6 internal modules.
4. **Zero silent-always-pass tests:** Every async assertion MUST be `await`ed (`await expect(findByText(...)).resolves.toBeVisible()`). Never wrap assertions inside conditional `if` blocks.

### Example: Clean Vitest + RTL Integration Test

```tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CouponForm } from './CouponForm';

describe('CouponForm', () => {
  it('shows server validation error and re-enables submit when coupon is expired', async () => {
    const user = userEvent.setup();
    const onApply = vi.fn().mockRejectedValue(new Error('Coupon has expired'));

    render(<CouponForm onApply={onApply} />);

    await user.type(screen.getByLabelText(/promo code/i), 'OLD50');
    await user.click(screen.getByRole('button', { name: /apply/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Coupon has expired');
    expect(screen.getByRole('button', { name: /apply/i })).toBeEnabled();
  });
});
```

---

## 3. Mandatory Edge-Case Matrix (Check Before Finishing Any Feature)

Before calling tests complete, verify which of these edge cases apply to the code you changed:

- **Empty / Zero / Boundary:** `[]`, `""`, `0`, `1`, max length (`255+` chars), negative numbers.
- **Nullish / Partial payloads:** Missing optional fields from API, `null` vs `undefined`.
- **Network & API failures:** `400/422` field validation errors, `401` expired session, `404` missing record, `500` server error, timeout/abort.
- **Concurrency & User Impatience:** Rapid double-click on submit button, typing fast in a debounced search box (stale response arrives after newer response).
- **Locale & Formatting:** Arabic/RTL text, decimal currencies, leap/timezone boundaries.

---

## 4. Automated Code Quality Gate (ESLint + Prettier + TypeScript)

Run and pass **all 4 checks locally** before every commit/PR:

```bash
# 1. Type safety (zero errors)
npx tsc --noEmit

# 2. Lint (zero errors, no disabled rules without reason)
npm run lint

# 3. Formatting consistency (Prettier)
npx prettier --check .

# 4. Tests (Vitest + affected Playwright E2E)
npx vitest run
```

**Discipline Rules:**
- Never add `// eslint-disable-next-line` or `@ts-ignore` to silence a real bug—fix the root cause.
- If a rule genuinely conflicts with a valid case, use `@ts-expect-error` with an explicit reason so TypeScript notifies you once the issue is resolved.
- Pair with [`../../review-and-security/skills/test-guard/SKILL.md`](../../review-and-security/skills/test-guard/SKILL.md) and [`e2e-skills/README.md`](e2e-skills/README.md) to eliminate flaky or low-value tests.
