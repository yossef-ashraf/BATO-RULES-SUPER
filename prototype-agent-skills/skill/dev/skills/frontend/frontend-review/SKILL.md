---
name: frontend-review
description: Comprehensive, framework-agnostic code review for modern frontend applications (React, Next.js, Vue, Nuxt, Svelte, SvelteKit, Angular, Solid, Astro, Vanilla JS/TS). Evaluates client security (XSS, CSP, secret leaks), Core Web Vitals & performance (bundle size, hydration, waterfalls), accessibility (WCAG 2.2 AA), and clean architecture. Generates an evidence-backed PR_REVIEW.md report with line-by-line diff verdicts.
license: MIT
metadata:
  author: Youssef Ashraf & Google DeepMind / Codex Standards
  version: "2.0.0"
---

# Universal Frontend PR & Code Review

Perform a deep, evidence-based review of frontend code diffs and pull requests across any modern web stack, writing all findings to `PR_REVIEW.md`.

## Phase 0: Input & Mode Resolution

Determine these parameters before starting the review:
1. **Target**: Pull request number/URL, branch comparison (`main...HEAD`), commit range, or working tree.
2. **Report Output**: Default `PR_REVIEW.md` at the repository root.
3. **Review Depth**:
   - **Quick**: Low-risk UI tweaks (<150 lines). Security + high-impact visual/logic bugs only.
   - **Standard**: Default. Security, CWV performance, accessibility, clean architecture, and safe static checks.
   - **Deep**: Enterprise/Pre-release diffs. Full AST component tracing, hydration reconciliation analysis, bundle bloat simulation, and WCAG 2.2 audit.

---

## Phase 1: Stack Auto-Discovery

Examine package manifests and configuration files to identify the active framework and build pipeline:
- **Manifests**: `package.json`, `pnpm-lock.yaml`, `package-lock.json`, `bun.lockb`
- **Framework Detection**:
  - React / Next.js (App Router vs Pages Router, React 18/19 Server Components)
  - Vue / Nuxt (Vue 3 Composition API, Nuxt 3 SSR)
  - Svelte / SvelteKit (Svelte 5 Runes, SSR load functions)
  - Angular (Signals, Standalone Components, Zoneless)
  - Astro (Islands architecture, client:* directives)
- **CSS / Styling**: Tailwind CSS (v3/v4), CSS Modules, Styled Components, Vanilla Extract, Sass.
- **State & Data Fetching**: TanStack Query, RTK Query, Zustand, Jotai, Pinia, SWR, Server Actions.

---

## Phase 2: Critical Path & Hydration Tracing

1. **Client / Server Boundary**: In Next.js/Nuxt/SvelteKit, verify `"use client"` boundaries. Ensure server-only packages (`fs`, `pg`, `server-only`, private API keys) are never bundled into the client build.
2. **Hydration Mismatches**: Inspect for non-deterministic client-side rendering during hydration (`window`, `localStorage`, `Date.now()`, `Math.random()` rendered directly without `useEffect` or `mounted` guard).
3. **Waterfall Network Chains**: Detect serial client-side fetches inside nested components (`useEffect` inside `useEffect`). Ensure queries are hoisted, parallelized via `Promise.all`, or fetched at the server route level.

---

## Phase 3: Non-Destructive Validation

Run available non-destructive checks:
1. Type checking: `npx tsc --noEmit` or `vue-tsc --noEmit` or `svelte-check`
2. Linting: `npm run lint` or `npx eslint .`
3. Unit / Component tests: `npm test` or `npx vitest run`
4. Dependency vulnerability audit: `npm audit --audit-level=high`

---

## Phase 4: Security Audit Lens (See references/SECURITY.md)

- **DOM-Based XSS**: Inspect `dangerouslySetInnerHTML`, `v-html`, `{@html}`, direct `innerHTML` assignments. Verify HTML sanitization (DOMPurify).
- **Bundle Secret Leaks**: Verify that environment variables without public prefixes (`NEXT_PUBLIC_`, `VITE_`, `PUBLIC_`) are never referenced in client code.
- **Client-Side Authz Fallacy**: Ensure UI authorization (e.g. hiding an admin button) is backed by server-side verification; never rely solely on client-side routing guards.
- **Open Redirects & PostMessage**: Validate URL search params passed to `window.location` or router pushes; verify `origin` checks in `window.addEventListener('message')`.

---

## Phase 5: Performance & Web Vitals (See references/PERFORMANCE.md)

- **LCP (Largest Contentful Paint)**: Verify critical hero images use priority loading (`priority`, `fetchpriority="high"`, modern WebP/AVIF formats, proper `sizes` attributes).
- **INP (Interaction to Next Paint)**: Identify long-running CPU tasks in event handlers. Verify heavy calculations use Web Workers, `useTransition`, or debouncing/throttling.
- **CLS (Cumulative Layout Shift)**: Ensure all images, videos, and dynamic embeds have explicit aspect ratios or height/width reservations.
- **Bundle Optimization**: Detect heavy dependencies (e.g. importing full `lodash` instead of `lodash-es`, full `moment.js` instead of `date-fns` or temporal API). Verify dynamic imports (`React.lazy`, `next/dynamic`) for heavy modals, charts, and rich-text editors.

---

## Phase 6: Accessibility Lens (See references/ACCESSIBILITY.md)

- **Semantic HTML**: Reject `div`/`span` click handlers lacking keyboard listeners (`onKeyDown`), `role="button"`, and `tabIndex={0}`.
- **Keyboard Navigation**: Ensure modals trap focus, menus close on `Escape`, and focus rings are visible.
- **Screen Reader Announcements**: Verify `aria-live` for dynamic alerts and `aria-expanded`/`aria-haspopup` for dropdowns.
- **Color Contrast**: Verify minimum 4.5:1 contrast for normal text and 3:1 for large text / graphical UI controls.

---

## Phase 7: Clean Code & Architecture (See references/CLEAN_CODE.md)

- **Component Single Responsibility**: Flag giant components (>300 lines) combining data fetching, business logic, complex state, and presentation.
- **Custom Hook Encapsulation**: Verify complex `useEffect` and state machines are extracted into testable custom hooks.
- **TypeScript Rigor**: Reject `any` types, unchecked type assertions (`as unknown as T`), and missing discriminated union handling.

---

## Phase 8: Report Synthesis

Write all findings into `PR_REVIEW.md` strictly following [assets/PR_REVIEW_REPORT_TEMPLATE.md](assets/PR_REVIEW_REPORT_TEMPLATE.md).
