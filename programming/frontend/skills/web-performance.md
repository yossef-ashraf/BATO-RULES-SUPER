---
name: web-performance
description: Frontend performance engineering covering Core Web Vitals (LCP, INP, CLS), client-side bundle reduction, code splitting, asset preloading, image optimization, and DOM/memory leak mitigation. Use when optimizing page load speed, responsiveness, or diagnostic audit scores.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: programming/frontend
---

# Web Performance Engineering

Practical standards and audit workflows for achieving sub-second loads and flawless 60fps interaction on web applications.

## Core Metrics (Google Core Web Vitals)

| Metric | Target | Focus Area | Common Culprits & Fixes |
|--------|--------|------------|-------------------------|
| **LCP** (Largest Contentful Paint) | < 2.5s | Loading speed of main visual element | Unoptimized hero image (use WebP/AVIF, preload tag, `fetchpriority="high"`), slow SSR TTFB |
| **INP** (Interaction to Next Paint) | < 200ms | UI responsiveness to clicks/taps/keys | Long JS tasks blocking main thread; break tasks with `scheduler.yield()` or Web Workers |
| **CLS** (Cumulative Layout Shift) | < 0.1 | Visual stability during page load | Missing `width`/`height` on images/videos, ads/embeds injected without reserved space, FOIT font swapping |

## Optimization Guardrails

1. **Bundle Budget & Tree Shaking:**
   - Enforce route-based code-splitting using dynamic `import()`.
   - Never import entire monolithic libraries for a single helper (e.g., avoid `import _ from 'lodash'`, use `lodash-es/<fn>` or native JS equivalents).
   - Audit bundle sizes with visualizers before merging PRs.
2. **Asset Optimization:**
   - Serve next-gen image formats (AVIF, WebP) with responsive `srcset` and `sizes`.
   - Preload critical above-the-fold assets (`<link rel="preload">`), lazy-load everything below the fold (`loading="lazy"`).
   - Font optimization: use `font-display: swap` or `optional`, self-host fonts with WOFF2 compression to eliminate external blocking roundtrips.
3. **Runtime & Memory Hygiene:**
   - Virtualize long collections (react-window, virtual-scroll) to keep DOM node counts under 1,500 nodes.
   - Clean up event listeners, WebSocket connections, intervals, and worker instances in component teardown hooks.

## Reference Checklist

- Follow `../providers/FRONTEND-PERFORMANCE-CHECKLIST.md`.
