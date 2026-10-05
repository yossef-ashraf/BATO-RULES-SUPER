---
name: frontend-state-management
description: Choose and structure frontend state (local, server, global, URL, form state) using React Query, Redux Toolkit, Zustand, Context, Pinia, or signals. Use when the user asks which state library to use, has props drilling, stale data, complex forms, or global state bugs.
---

# Frontend State Management

## Classify state first
| Kind | Tool |
|---|---|
| UI-local (open/closed, input) | `useState` / `useReducer` |
| Server data (lists, entities) | TanStack Query / SWR / RTK Query |
| Global client (theme, cart, auth user) | Zustand / Redux Toolkit / Pinia / Context |
| Shareable/navigational (filters, page, tab) | URL search params |
| Forms | React Hook Form / Formik + schema (Zod) |

Most apps need **server-state cache + a little local state**; a big global store is often unnecessary.

## Rules
- Keep state as close as possible to where it's used; lift only when needed.
- Single source of truth; derive the rest (selectors/`useMemo`), never duplicate.
- Normalize entities by id for large relational data.
- Server state: set `staleTime`, use query keys with params, invalidate after mutations, use optimistic updates with rollback.
- Context is for low-frequency values (theme, locale); high-frequency updates re-render all consumers.
- Persist only what's needed (e.g. localStorage for theme), never tokens in localStorage if avoidable.
- Model async states explicitly: `idle | loading | success | error`, or use a state machine (XState) for complex flows.

## Redux Toolkit quick guide
Use slices, `createAsyncThunk` or RTK Query, immutable updates via Immer, typed hooks, and selectors with `createSelector`.

## Anti-patterns
Copying props into state, storing derived data, giant global store, fetching in many components without cache.
