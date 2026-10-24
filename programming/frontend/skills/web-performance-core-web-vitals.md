---
name: web-performance-core-web-vitals
description: Improve website speed and Core Web Vitals (LCP, INP, CLS), bundle size, images, fonts, and loading strategy. Use when the user says the site is slow, asks about Lighthouse/PageSpeed scores, bundle size, lazy loading, image optimization, or SEO page-speed issues.
---

# Web Performance & Core Web Vitals

## Targets (75th percentile)
LCP <= 2.5s, INP <= 200ms, CLS <= 0.1. Measure with Lighthouse, PageSpeed Insights, and real-user data (CrUX, `web-vitals` library).

## LCP (loading)
- Preload the hero image/font; use `fetchpriority="high"` on the LCP image.
- Serve AVIF/WebP, responsive `srcset`/`sizes`, correct dimensions, CDN.
- Reduce server TTFB: caching, SSR/SSG, edge.
- Remove render-blocking CSS/JS; inline critical CSS.

## INP (interactivity)
- Break long tasks (>50ms) with `scheduler.yield`/`setTimeout`, move work to Web Workers.
- Debounce handlers, avoid heavy synchronous renders, virtualize long lists.
- Defer third-party scripts (`async`/`defer`, load after interaction).

## CLS (stability)
- Always set `width`/`height` or `aspect-ratio` on media and embeds.
- Reserve space for ads/banners; avoid inserting content above existing content.
- Fonts: `font-display: swap` + preload + size-adjust fallbacks.

## Bundle
- Analyze (webpack-bundle-analyzer, `vite-bundle-visualizer`); code-split by route; tree-shake; replace heavy libs (moment -> date-fns/dayjs).
- Compress with Brotli; set long-lived immutable caching for hashed assets.

## Process
Baseline -> find biggest bottleneck -> fix one thing -> re-measure. Add a performance budget to CI.
