---
name: e2e-testing-playwright
description: Create stable end-to-end browser tests with Playwright (or Cypress) including locators, fixtures, auth reuse, network mocking, visual and accessibility checks, CI. Use when the user wants E2E/UI tests, test critical user journeys, fix flaky browser tests, or set up Playwright.
---

# E2E Testing with Playwright

## What to test
Only **critical user journeys** (sign up/login, checkout, create-edit-delete core entity, search, payment), a handful of smoke tests, not every UI detail (that belongs to unit/component tests).

## Stable locators (in order of preference)
`getByRole('button', { name: 'Pay' })` -> `getByLabel` -> `getByText` -> `getByTestId`. Avoid CSS/XPath tied to layout.

## Rules for non-flaky tests
- Use **auto-waiting** and web-first assertions: `await expect(locator).toBeVisible()`. Never `waitForTimeout`.
- Independent tests, own data (create via API, not UI, for setup).
- Reuse authentication with `storageState` generated once in a setup project.
- Mock/disable third-party calls (payments, analytics) with `page.route`; keep your own API real in main flows.
- Deterministic environment: seeded DB, frozen time if needed, disabled animations.

## Example
```ts
import { test, expect } from '@playwright/test';
test('user can checkout', async ({ page }) => {
  await page.goto('/products');
  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await page.getByRole('link', { name: 'Cart' }).click();
  await page.getByRole('button', { name: 'Checkout' }).click();
  await expect(page.getByText('Order confirmed')).toBeVisible();
});
```

## Page Object / fixtures
Wrap repeated flows in page objects or custom fixtures; keep assertions in tests.

## Extras
- `@axe-core/playwright` accessibility scan; `toHaveScreenshot()` visual regression.
- Run on Chromium/Firefox/WebKit + mobile viewports; RTL project for Arabic.
- CI: `retries: 1-2`, traces on first retry, upload HTML report and videos, shard for speed.
