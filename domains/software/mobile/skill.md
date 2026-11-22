---
name: bato-programming-mobile
description: Mobile application engineering category of BATO Rules Super Plus covering Flutter_Base architecture, The Strict Six Rules, BLoC/Cubit state management, native iOS (Swift/SwiftUI), native Android (Kotlin/Compose), React Native, shaders, performance, and platform management.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "3.3.0"
  category: domains/software/mobile
---

# Programming — Mobile (منظومة تطوير الموبايل الشاملة)

Comprehensive mobile engineering library for production-grade Flutter, native iOS, native Android, and cross-platform apps.

## The Strict Six Rules (Flutter_Base - Non-Negotiable)

1. **No unnecessary comments:** Comments explain "why" (trade-offs, gotchas), never "what".
2. **No hardcoded values in View:** Strings from `LocaleKeys.*.tr()`, colors from `AppColors`, sizes from `AppSize`, icons from `AppAssets`.
3. **The View is clean:** Only `build()`, `initState()`, and `dispose()` in View classes. Handlers belong in Cubit/ViewController.
4. **Performance is top priority:** Zero `setState`. Use `ValueNotifier`, `BlocSelector`, or `AsyncBlocBuilder`.
5. **Most classes should be Stateless:** `StatefulWidget` only for animations, focus nodes, or controller ownership.
6. **No `Widget _buildX()` functions:** Every sub-component is extracted to a standalone private class (`class _MyWidget extends StatelessWidget`).

---

## Skills Breakdown

### Native & Cross-Platform Mobile
- `skills/ios-application-dev.md` — Native iOS development (Swift, SwiftUI, UIKit, Concurrency, App Store Guidelines).
- `skills/android-native-dev.md` — Native Android development (Kotlin, Jetpack Compose, Coroutines, Architecture Components).
- `skills/react-native-dev.md` — React Native & Expo cross-platform mobile development.
- `skills/shader-dev.md` — Custom GPU shaders (GLSL, Flutter shaders, high-performance visual effects).

### Flutter Feature Development & Review
- `skills/feature-development.md` — Full phase checklist (Figma MCP + Postman MCP → verify).
- `skills/feature-prompt.md` — Structured prompt template for feature creation.
- `skills/post-feature-review.md` — Automated review of completed mobile features.
- `skills/coding-standards.md` — Master design tokens, naming conventions, and architecture.
- `skills/flutter-patterns.md` — Flutter_Base widget, file-structure, and screen/body patterns.

### State Management & Architecture
- `skills/bloc-patterns.md` — AsyncCubit, local CRUD updates, PaginatedCubit.
- `skills/bloc-provider-scoping.md` — Scope management for Cubits and Blocs.
- `skills/di-and-architecture.md` — Dependency injection and clean layering.

### UI Flows & Navigation
- `skills/multi-screen-flow.md` — Multi-screen coordination and data passing.
- `skills/navigation-patterns.md` — Type-safe routing and deep links.
- `skills/scaffold-patterns.md` — Consistent app bars, safe areas, and bottom bars.

### API & Data Pipelines
- `skills/api-design.md` — Figma screen to Postman API collection mapping.
- `skills/api-pipeline.md` — Postman → Model → Entity → DataSource → Repository → Cubit → UI.
- `skills/form-api-pipeline.md` — FormMixin, ViewController, validation, loading states.
- `skills/search-field-debounce.md` — Debounced search inputs using RxDart.

### Quality, Performance & Platform
- `skills/clean-code-and-refactoring.md` — Component refactoring and tree flattening.
- `skills/widget-efficiency.md` — Minimal rebuild scopes and const optimizations.
- `skills/performance-and-memory.md` — Image caching, isolate offloading, leak prevention.
- `skills/error-handling-and-resilience.md` — Offline modes and resilient error states.
- `skills/logging-and-debugging.md` — Safe structured logging without PII.
- `skills/notifications.md` — FCM push notifications and background delivery.
- `skills/pubspec-manager.md` — Dependency resolution and native platform configuration.

---

## References & Checklists

- `references/flutter-feature-checklist.md` — Verification checklist before shipping.
- `references/bloc-state-management-template.md` — Clean Cubit/State implementation template.
- `references/mobile-performance-rubric.md` — 60fps, isolate, and memory checklists.
