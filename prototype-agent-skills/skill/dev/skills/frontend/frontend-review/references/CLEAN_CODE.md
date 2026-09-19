# Frontend Clean Code, Architecture & TypeScript Standards

> **Principles**: Single Responsibility, Predictable State Mutation, Strict Typing, High Cohesion.

---

## 1. Component Architecture & Layering

1. **Separation of Concerns**:
   - **Container / Route Layer**: Coordinates page params, data loaders, and high-level routing.
   - **Hook / Business Logic Layer**: Manages reactive state, validation, mutations, and side effects.
   - **Presentational UI Layer**: Pure, stateless, or minimally stateful components driven by explicit props.
2. **Component Size Limits**:
   - Components exceeding 250–300 lines should be evaluated for decomposition.
   - Extract sub-components, helper functions, and custom hooks.

---

## 2. State Management Principles

1. **Derive State Where Possible**:
   - Avoid redundant `useState` synchronized via `useEffect`. If a value can be computed from existing props/state, compute it directly during render (`const filteredList = useMemo(...)`).
2. **Avoid Global State Overuse**:
   - Keep state as local as possible. Lift state up only to the closest common ancestor.
3. **Immutability & Predictable Mutations**:
   - Never mutate state objects or arrays directly (e.g. `state.items.push(x)`). Always return new references.

---

## 3. Strict TypeScript Guidelines

- **No `any` Policy**: Prohibit `any`. Use `unknown` with type narrowing, type guards (`is`), or generic type parameters.
- **Discriminated Unions for Async State**:
  ```typescript
  type AsyncState<T> =
    | { status: 'idle'; data: null; error: null }
    | { status: 'loading'; data: null; error: null }
    | { status: 'success'; data: T; error: null }
    | { status: 'error'; data: null; error: Error };
  ```
- **Explicit Prop Types**: Export interface/type definitions for all reusable components. Avoid overusing inline type definitions in component headers.
