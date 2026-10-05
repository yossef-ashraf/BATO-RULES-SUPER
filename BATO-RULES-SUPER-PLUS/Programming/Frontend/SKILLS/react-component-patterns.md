---
name: react-component-patterns
description: Write clean, maintainable React components and hooks (composition, custom hooks, effects, keys, memoization, folder structure). Use when the user builds or refactors React/Next.js UI, asks about hooks, useEffect bugs, re-renders, component design, or props drilling.
---

# React Component Patterns

## Component design
- Small, single-responsibility components; split when a file has more than one reason to change.
- **Composition over inheritance/config props**: use `children`, slots, compound components (`<Tabs><Tabs.List/>...`).
- Separate logic from presentation: custom hooks (`useCart`) hold logic; components render.
- Props: typed (TypeScript), minimal, no boolean-prop explosions (use variants).

## Hooks rules
- Call hooks at top level only. Include all dependencies in arrays (lint rule `exhaustive-deps`).
- **You might not need an effect**: derive values during render; handle events in handlers; don't sync state with state.
- Fetching: use TanStack Query/SWR or framework loaders, not raw `useEffect` + `useState`.
- Clean up subscriptions/timers/listeners in the effect cleanup.

## Lists & keys
Use stable unique ids as `key`; never array index for reorderable lists.

## Performance
- Measure with React DevTools Profiler first.
- `React.memo`, `useMemo`, `useCallback` only for proven hot spots.
- Virtualize long lists (TanStack Virtual); lazy-load routes (`React.lazy`).
- Avoid creating components inside components.

## Structure
Feature folders: `features/cart/{components,hooks,api,tests}`; shared UI in `components/ui`.

## Checklist
- [ ] No state duplication
- [ ] Loading, error, empty states handled
- [ ] Accessible markup (see accessibility skill)
