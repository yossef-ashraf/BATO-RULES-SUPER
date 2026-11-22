---
name: advanced-typescript-nextjs
description: Production TypeScript, React, and Next.js App Router engineering standards. Enforces strict typing without over-engineering, Server vs. Client Component boundaries, predictable component composition, disciplined state management (URL/Server/React Query/local), and evidence-based performance optimization.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: domains/software/frontend
---

# Advanced TypeScript, React & Next.js App Router

Core doctrine: **Don't write more code. Write better, simpler, strictly typed code that any teammate can read in 60 seconds.**

---

## 1. TypeScript Discipline (Strong Types, Zero Gymnastics)

### Rules
1. **No `any` and no silent `as` casts** at runtime boundaries. Use `unknown` + narrowing or schema validation (e.g., Zod) at API/form/URL boundaries.
2. **Model states as Discriminated Unions — never bag-of-booleans.**
3. **Prefer type inference for locals; annotate function inputs, public component props, and exported return types.**
4. **Never write clever nested conditional types** if a plain `interface` or union is clearer. Readability beats type golf.

### Anti-Pattern vs. Clean Pattern

```tsx
// ❌ Bag of booleans — allows impossible states (loading && error && data)
type FetchState<T> = {
  isLoading: boolean;
  error: string | null;
  data: T | null;
};

// ✅ Discriminated union — impossible states cannot compile
type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; message: string; retryable: boolean }
  | { status: 'success'; data: T };
```

---

## 2. Next.js App Router: Server vs. Client Boundaries

Default every file in `app/` and feature UI to a **Server Component**. Add `'use client'` ONLY when a leaf strictly needs browser APIs, event handlers, or React state/effects.

| Responsibility | Server Component | Client Component (`'use client'`) |
|---|---|---|
| Initial data fetching & DB/API reads | ✅ Default | ❌ Only for client-driven polling/mutations |
| Secrets, tokens, private API keys | ✅ Safe | ❌ Never |
| Heavy formatting/parsing libraries | ✅ Zero client JS cost | ❌ Bloats bundle |
| Interactive forms, modals, filters, drag-drop | ❌ | ✅ Push `'use client'` to the smallest leaf |

### Boundary Rules
- **Push `'use client'` down the tree:** Wrap only the interactive button/filter/form—never mark an entire `page.tsx` or layout `'use client'` just for one dropdown.
- **Composition slot pattern:** Pass Server Components as `children` into Client wrappers (`<ClientModal>{serverContent}</ClientModal>`) so server subtrees stay on the server.
- **Serialization hygiene:** Pass minimal plain props (IDs, strings, primitives, DTOs) across the Server → Client boundary—never pass raw ORM models, class instances, or entire unfiltered DB rows.

---

## 3. Predictable Component Composition

A component is predictable when another developer knows **what it does, what it accepts, and what it renders** just from its props and name.

### Rules
1. **One clear responsibility per component.** If a component fetches data, transforms it, manages 5 modals, and renders 400 lines of JSX, split by responsibility:
   - Container / Feature Entry (wiring data + actions)
   - Presentational Components (pure props → UI)
2. **Stop boolean-prop explosion.** Three booleans (`isCompact`, `isDark`, `isHeader`) create $2^3 = 8$ untested combinations. Use an explicit `variant` union or compound composition.
3. **Prefer `children` composition over mega-config props** (`headerTitle`, `headerSubtitle`, `headerIcon`, `hideHeader`).

```tsx
// ❌ Unpredictable mega-prop component
<Card title="Orders" subtitle="Last 30d" showBadge badgeColor="green" onExport={...} />

// ✅ Composable, predictable primitives
<Card>
  <CardHeader>
    <CardTitle>Orders</CardTitle>
    <Badge variant="success">Active</Badge>
  </CardHeader>
  <CardContent>{children}</CardContent>
</Card>
```

---

## 4. Custom Hooks Discipline (No Premature Hooks)

Extract a custom hook **ONLY** when at least one holds:
1. The same stateful logic is reused across **2+ components**, OR
2. Isolating complex side-effects/subscriptions makes the component dramatically easier to read.

**Red Flags:**
- Do NOT wrap a single `useState` in a custom hook (`useModalOpen` with 4 lines) unless shared widely.
- Never put business logic inside `useEffect` that should be derived during render (`const total = items.reduce(...)` — **never** `useState` + `useEffect` to sync derived values!).
- Every `useEffect` that fetches or subscribes MUST clean up (`AbortController` / unsubscribe) to prevent race conditions and state updates on stale requests.

---

## 5. State Management Hierarchy (Pick the Lowest Level That Works)

Always choose state from top to bottom — stop at the first level that fits:

1. **Derived value during render** (no state at all!) — totals, filtered lists, booleans computed from props/data.
2. **URL search params** (`useSearchParams` / Next.js `searchParams`) — filters, pagination, active tab, sort order (shareable & survives refresh!).
3. **Server state (`React Query` / TanStack Query or RSC)** — remote API data, caching, optimistic updates, pagination, retries. Never duplicate API responses into Redux/Zustand!
4. **Local `useState` / `useReducer`** — form inputs, open/close toggles, ephemeral UI state.
5. **Global Client Store (Zustand / Context)** — ONLY truly cross-tree client state (theme, active workspace, toast queue, auth session snapshot).

---

## 6. Evidence-Based Performance Optimization

1. **Measure before optimizing** (React DevTools Profiler, Next.js bundle analyzer, Web Vitals).
2. **Fix architecture before adding `useMemo`/`useCallback`:**
   - Move state down closer to the component that uses it (prevents parent re-renders!).
   - Lift static JSX via `children` so parent state updates don't re-render heavy subtrees.
   - Use `next/image` (with explicit sizes/priority on LCP), `next/font`, and `next/dynamic` for heavy below-the-fold client widgets (charts, maps, editors).
3. **Prevent N+1 waterfalls in Next.js:** Run independent server fetches in parallel with `Promise.all([...])` and wrap slow sections in `<Suspense fallback={<Skeleton />}>`.

---

## 7. Pre-Completion Verification Checklist

Before marking any TypeScript / React / Next.js task done:
- [ ] Zero `any`, zero unsafe casts, zero unused variables/imports (`tsc --noEmit` passes cleanly).
- [ ] Every `'use client'` directive is justified and pushed to the smallest leaf.
- [ ] Zero derived state synchronized via `useEffect`.
- [ ] All async operations handle loading, empty, error, and cancellation (`AbortController` / React Query).
- [ ] Every component has narrow, predictable props and readable control flow.
