# Frontend Performance & Core Web Vitals (CWV) Reference

> **Standards**: Google Web Vitals 2026 (LCP <= 1.8s, INP <= 200ms, CLS <= 0.05).

---

## 1. Largest Contentful Paint (LCP) Optimizations

1. **Preloading Critical Media**:
   - Hero images must include `priority={true}` (Next.js) or `loading="eager"` + `fetchpriority="high"` (HTML/Vue/Svelte).
   - Preload primary web fonts in `<head>` via `<link rel="preload" as="font" type="font/woff2" crossorigin>`.
2. **Modern Image Formats & Responsive Sizes**:
   - Serve AVIF/WebP formats with explicit `sizes="(max-width: 768px) 100vw, 50vw"`.
   - Never load desktop-resolution 4K images on mobile viewports.

---

## 2. Interaction to Next Paint (INP) & Main Thread Ergonomics

1. **Long Tasks (>50ms)**:
   - Break expensive JavaScript operations into chunked tasks using `scheduler.yield()` or `requestIdleCallback()`.
2. **React 18/19 Transitions**:
   - Wrap non-urgent state updates in `startTransition(() => { setSearchResults(results); })` so typing input remains responsive (60fps).
3. **Event Listener Hygiene**:
   - Debounce or throttle continuous high-frequency events (`scroll`, `resize`, `mousemove`).
   - Use `{ passive: true }` for touch and scroll event listeners.

---

## 3. Cumulative Layout Shift (CLS) Prevention

1. **Explicit Dimensions**:
   - Set `aspect-ratio` or fixed `width` and `height` on all `<img>`, `<video>`, `<iframe>`, and skeleton placeholders.
2. **Font Display Swap**:
   - Use `font-display: swap` with matched size fallback metrics (`size-adjust`, `ascent-override`, `descent-override`) to prevent FOIT/FOUT shift.
3. **Dynamic Ad / Banner Insertion**:
   - Always reserve container min-height before dynamic banners or async widgets inject into the DOM.

---

## 4. Hydration & Waterfall Mitigation

1. **Serial Request Waterfalls**:
   - Anti-pattern: Parent component fetches user, renders child, child fetches posts, renders grandchild, grandchild fetches comments.
   - Solution: Co-locate data fetching at the page root, prefetch in route loaders, or parallelize with `Promise.all()`.
2. **Code Splitting & Dynamic Imports**:
   - Lazy load heavy modals, rich-text editors, charting libraries (e.g. Chart.js, Recharts, Three.js) using dynamic imports.
   - Separate vendor chunks in Vite/Webpack for better caching.
