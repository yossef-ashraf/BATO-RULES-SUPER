---
name: clean-code-frontend
description: Frontend-specific clean code, component refactoring, prop-drilling elimination, custom hook design, and separation of concerns. Use when refactoring React/Vue/Svelte components, untangling messy UI logic, or ensuring idiomatic frontend maintainability.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: domains/software/frontend
---

# Clean Code for Frontend

Refactoring and clean code principles specifically tailored for modern user interface engineering.

## When to load

Use when refactoring components, reviewing frontend pull requests, eliminating component bloat, or splitting complex views into maintainable layers.

## Core Principles

1. **Single Responsibility per Component:**
   - A component should either *display data* (presentational) or *manage how data is fetched/routed* (container), rarely both.
   - If a component exceeds 150–200 lines, it is almost certainly doing too much. Extract sub-trees into distinct private components.
2. **Eliminate Prop Drilling:**
   - When props pass through 3+ levels of intermediate components that don't need the data themselves, refactor immediately.
   - *Solutions:* Component composition (passing `children` or JSX slots), or Context/Zustand slice.
3. **Encapsulate Complex Logic in Custom Hooks:**
   - Keep components declarative. Move timers, event listeners, form orchestration, and side effects out of the JSX render function into well-named custom hooks (`useCartSync`, `useDebouncedSearch`).
4. **Avoid Derived State in State Variables:**
   - Never store values in `useState` that can be computed synchronously from existing props or state during render.
   - Storing derived state causes desynchronization bugs and redundant re-render cycles.
5. **Fail-Safe Rendering:**
   - Always safeguard optional fields with optional chaining (`user?.profile?.avatar`) or default fallbacks.
   - Never let `undefined` or `null` crash the rendering tree; provide graceful fallback skeletons or empty placeholders.

## Antipatterns to Eliminate

| Antipattern | Why it fails | Correct Approach |
|-------------|--------------|------------------|
| Giant `useEffect` with 5 dependencies | Unpredictable render loops, difficult to debug | Split into multiple focused effects or move to event handlers |
| Inline complex callbacks in JSX loops | Creates new function instances on every render | Extract to named handler or memoize if child is pure |
| Boolean prop explosion (`isUser`, `isAdmin`, `isGuest`) | Creates contradictory state combinations | Use explicit status enum or union type (`role: 'user' \| 'admin' \| 'guest'`) |
| Direct DOM manipulation (`document.getElementById`) | Bypasses virtual DOM / framework lifecycle | Use Framework refs (`useRef`) |

## Verification & Checklists

- Read and apply `../references/component-design-guidelines.md`.
