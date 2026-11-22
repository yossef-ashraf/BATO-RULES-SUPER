---
name: mobile-performance-rubric
description: Reference/checklist/template: Mobile Performance & Release Checklists. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: domains/software/mobile/references
---

# Mobile Performance & Release Checklists

## Mobile Performance Rubric
- [ ] **Frame Rate:** Consistent 60fps/120fps with zero frame-dropping in scroll views.
- [ ] **Const Aggressively:** Every static widget has `const` modifier attached.
- [ ] **Image Caching:** Cached network images used with explicit memCacheWidth/Height to prevent memory spikes.
- [ ] **Repaint Boundaries:** Expensive animations and complex custom paints isolated in `RepaintBoundary`.
- [ ] **Background Processing:** Heavy JSON deserialization shifted off the UI thread via `compute()` or worker isolates.

## Mobile Release Checklist
- [ ] App version and build number incremented correctly in `pubspec.yaml`.
- [ ] ProGuard / R8 rules verified for Android release builds.
- [ ] iOS permissions (Info.plist) and privacy manifest filled with clear justifications.
- [ ] Push notifications certificates and FCM payload tested in release mode.
- [ ] Offline caching and network retry handling verified on airplane mode.
