---
name: frontend-development
description: World-class frontend engineering standards covering component-driven architecture, unidirectional data flow, state management, render lifecycle, hydration, accessibility, and asset delivery across modern web stacks (React, Next.js, Vue, Svelte, Web Components). Use when writing, refactoring, or reviewing client-side UI code.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: domains/software/frontend
---

# Frontend Development

Engineering standards for building scalable, high-performance, and resilient frontend applications.

## When to load

Use whenever designing, developing, refactoring, or reviewing client-side user interfaces, web applications, or single-page applications (SPAs/MPAs).

## Golden rules

**If you are not sure — ask. Do not invent.** UI business rules, interaction states, and error handling must be explicitly verified.

1. **Unidirectional Data Flow:** Data flows down via props/inputs, events flow up via callbacks/dispatches. Never mutate props or shared state directly.
2. **Clean Component Boundaries:** Keep presentation separate from stateful logic and data fetching (Container/Presenter or Custom Hooks pattern).
3. **Strict State Colocation:** Keep state as close to where it is used as possible. Avoid dumping local ephemeral UI state into global stores.
4. **Predictable Side Effects:** Isolate async operations and side effects into dedicated hooks, services, or middleware. Always clean up listeners, timers, and abortable fetches on unmount.
5. **Accessibility by Default:** Use semantic HTML (`<main>`, `<nav>`, `<button>`, `<dialog>`) before ARIA attributes. Every interactive element must be keyboard navigable and labeled.
6. **Zero Layout Shifts (CLS):** Reserve explicit aspect ratios and dimensions for images, fonts, and async content blocks.

## Core Architectural Workflow

1. **Component Decomposition:** Break UI down into atomic, cohesive units:
   - *Design Tokens / Primitives:* Buttons, inputs, typography, badges.
   - *Composites / Molecules:* Form fields, search bars, list items.
   - *Organisms / Features:* Data tables, checkout panels, navigation headers.
   - *Views / Screens:* Page-level layouts connecting feature organisms to routing.
2. **State Classification:**
   - *Server Cache State:* React Query / SWR / Apollo (caching, deduplication, revalidation).
   - *Global App State:* Zustand / Redux / Pinia (authenticated user, session, permissions, global preferences).
   - *URL State:* Search parameters, routing path (filters, pagination, tabs — bookmarkable).
   - *Local Ephemeral State:* `useState` / `useReducer` / Signals (dropdown open/close, form draft).
3. **Data Fetching & Boundary Management:**
   - Wrap dynamic boundaries in Suspense and ErrorBoundaries.
   - Handle 4 states explicitly: **Idle, Loading, Success, Error**. Never show an infinite spinner or empty blank white screen on failure.
4. **Performance & Rendering Lifecycle:**
   - Prevent unnecessary re-renders: memoize expensive calculations (`useMemo`) and stable callbacks (`useCallback`) only where measurement proves benefit.
   - Virtualize long lists (>100 items) using virtual scrollers.
   - Code-split routes and heavy dialogs using dynamic imports (`lazy` / dynamic imports).

## Deliverables & Review Gate

Before shipping any frontend task:
- [ ] No hardcoded layout tokens; adheres to the project's design system tokens.
- [ ] No memory leaks; all subscriptions, event listeners, and abort controllers are cleaned up on unmount.
- [ ] Responsive across mobile, tablet, and desktop viewports.
- [ ] Screen reader tested with proper aria labels, roles, and focus traps on modals.
- [ ] Completed checklist: `../references/frontend-architecture-checklist.md`.
