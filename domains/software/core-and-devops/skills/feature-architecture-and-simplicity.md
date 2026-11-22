---
name: feature-architecture-and-simplicity
description: Feature-based software architecture, simplicity-first engineering ("Don't write more code, write better code"), strict anti-over-engineering gates, scalable API integration, and defensive programming for Next.js, React, TypeScript, and backend-integrated apps.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: domains/software/core-and-devops
---

# Feature Architecture, Simplicity & Defensive Engineering

Guiding principle: **Don't write more code. Write better code.**
Choose the **simplest architecture** that satisfies today's real requirements cleanly and lets any teammate modify a feature in months without breaking unrelated parts of the app.

---

## 1. Feature-Based Folder Architecture

Organize code by **business feature**, not giant flat technical folders (`components/` with 200 files, `hooks/` with 80 hooks):

```text
src/
├── app/                         # Next.js routing shell ONLY (thin pages, layouts, route handlers)
├── features/
│   └── checkout/                # Self-contained vertical slice
│       ├── api/                 # Typed API client calls & React Query hooks for this feature
│       ├── components/          # UI components used only inside checkout
│       ├── hooks/               # Feature-specific hooks (only when justified)
│       ├── schemas/             # Runtime validation schemas (Zod) & DTO mappers
│       ├── types.ts             # Domain types for checkout
│       └── index.ts             # Explicit public API of this feature
└── shared/                      # Truly cross-feature code (used by 2+ features)
    ├── components/ui/           # Design system primitives (Button, Input, Dialog, Badge)
    ├── lib/                     # HTTP client, date/currency formatters, logger
    └── types/                   # Shared primitives (Pagination, ApiError)
```

### Strict Unidirectional Dependency Rule
```text
app/  ──▶  features/<name>/index.ts  ──▶  shared/
```
- **NEVER** import deep internal files of Feature B from Feature A (`features/orders/components/InternalRow`). If two features share logic, promote only the shared contract to `shared/` or expose it explicitly via `index.ts`.
- **NEVER** let `shared/` import from `features/` or `app/`.
- Keep `app/**/page.tsx` thin: parse params, call feature loaders/components, handle `notFound()` / `redirect()`, nothing else.

---

## 2. The Simplicity & Anti-Over-Engineering Gate

Managers and senior reviewers reject unnecessary cleverness faster than anything else. Before creating ANY abstraction (wrapper, factory, base class, generic hook, context provider), it must pass all 4 checks:

| Gate Question | If NO → What to Do |
|---|---|
| **Rule of Three:** Is this logic genuinely duplicated in 3+ places (or isolating a volatile external API/DB boundary)? | Keep it inline and explicit. Duplication is cheaper than the wrong abstraction. |
| **60-Second Readability:** Can a new developer trace the request/click → state → UI without jumping through 6 files? | Flatten unnecessary pass-through layers and one-line wrapper helpers. |
| **Single Responsibility:** Does this function/module do ONE clear thing and fit comfortably on one screen (~20–40 lines per function)? | Split by clear domain step (`validateCart`, `mapOrderDto`, `submitOrder`), not arbitrary line-count chopping. |
| **Deletability:** Can this feature be deleted by removing one folder without leaving dead tendrils across the codebase? | Decouple feature code out of global files and back into `features/<name>/`. |

### Practical SOLID Without Over-Engineering
- **S (Single Responsibility):** Separate UI rendering, API transport, and domain transformations.
- **O (Open/Closed):** Extend behavior via composition (`children`, strategy maps, config objects) instead of editing giant `if/else` chains.
- **D (Dependency Inversion):** Pass callbacks/clients cleanly so business logic is testable with Vitest without booting the whole app.

---

## 3. Scalable API Integration Layer

Never scatter raw `fetch('/api/...')` calls and ad-hoc error parsing across JSX components.

```ts
// ✅ Single typed transport + schema boundary + normalized error
export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
    public readonly details?: unknown,
  ) {
    super(message);
  }
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit & { parse: (raw: unknown) => T },
): Promise<T> {
  const res = await fetch(path, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers },
  });

  const body = await res.json().catch(() => null);
  if (!res.ok) {
    throw new ApiError(
      res.status,
      body?.code ?? 'REQUEST_FAILED',
      body?.message ?? `Request failed (${res.status})`,
      body?.errors,
    );
  }
  return options.parse(body);
}
```

### API Layer Rules
1. **Normalize API payloads at the boundary:** Map backend `snake_case` DTOs to clean UI domain objects once inside `features/<name>/api/`, never sprinkle `user?.first_name ?? user?.firstName` across 12 components.
2. **Typed Error Contract:** Distinguish network offline, `401/403` auth, `404` not found, `422` validation field errors, and `5xx` server errors so the UI shows actionable recovery messages.
3. **Cancel stale requests:** Pass `AbortSignal` (automatic in React Query `queryFn: ({ signal }) => ...`) so fast typing or rapid tab switching never paints stale data over fresh results.

---

## 4. Defensive Programming Checklist (Eliminate Production Surprises)

Before finishing any feature, explicitly guard against:
- **Null / Undefined / Empty arrays:** `items.length === 0`, missing optional nested fields (`order.shippingAddress?.city ?? '—'`).
- **Numeric & Money edge cases:** `0` is falsy (`if (price != null)`, NEVER `if (price)`!), negative quantities, floating-point currency math (use integers/cents or backend-authoritative totals).
- **Double submission & race conditions:** Disable submit button while mutation is pending; enforce idempotency keys on payment/order mutations.
- **Silent failures:** Never write empty `catch {}` blocks. Either handle with a safe fallback + user message, or rethrow with context.
- **Environment & config validation:** Fail fast at startup if required env vars are missing—never crash halfway through a user checkout.
