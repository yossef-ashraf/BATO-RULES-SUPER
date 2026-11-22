---
name: frontend-performance-checklist
description: Reference/checklist/template: Frontend Performance Checklist. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: domains/software/frontend/references
---

# Frontend Performance Checklist

- [ ] LCP: Hero image is preloaded (`fetchpriority="high"`, AVIF/WebP, explicit sizes)
- [ ] INP: Long tasks (>50ms) decomposed or shifted off the main thread
- [ ] CLS: All image, video, and iframe elements have explicit `width` and `height`
- [ ] Fonts: Loaded with `font-display: swap` or `optional` and preloaded WOFF2
- [ ] Code Splitting: Routes split by dynamic `import()`
- [ ] List Virtualization: Active for lists exceeding 100 items
- [ ] Bundling: No monolithic imports; tree-shaking verified
- [ ] Memory: Zero orphaned DOM event listeners or uncancelled async operations
