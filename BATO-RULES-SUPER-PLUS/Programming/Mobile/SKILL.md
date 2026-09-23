---
name: bato-programming-mobile
description: Mobile application engineering category of BATO Rules Super Plus covering Flutter_Base architecture, The Strict Six Rules, BLoC/Cubit state management, native iOS (Swift/SwiftUI), native Android (Kotlin/Compose), React Native, shaders, performance, and platform management.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "3.3.0"
  category: Programming/Mobile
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
- `ios-application-dev.md` — Native iOS development (Swift, SwiftUI, UIKit, Concurrency, App Store Guidelines).
- `android-native-dev.md` — Native Android development (Kotlin, Jetpack Compose, Coroutines, Architecture Components).
- `react-native-dev.md` — React Native & Expo cross-platform mobile development.
- `shader-dev.md` — Custom GPU shaders (GLSL, Flutter shaders, high-performance visual effects).

### Flutter Feature Development & Review
- `feature-development.md` — Full phase checklist (Figma MCP + Postman MCP → verify).
- `feature-prompt.md` — Structured prompt template for feature creation.
- `post-feature-review.md` — Automated review of completed mobile features.
- `coding-standards.md` — Master design tokens, naming conventions, and architecture.

### State Management & Architecture
- `bloc-patterns.md` — AsyncCubit, local CRUD updates, PaginatedCubit.
- `bloc-provider-scoping.md` — Scope management for Cubits and Blocs.
- `di-and-architecture.md` — Dependency injection and clean layering.

### UI Flows & Navigation
- `multi-screen-flow.md` — Multi-screen coordination and data passing.
- `navigation-patterns.md` — Type-safe routing and deep links.
- `scaffold-patterns.md` — Consistent app bars, safe areas, and bottom bars.

### API & Data Pipelines
- `api-design.md` — Figma screen to Postman API collection mapping.
- `api-pipeline.md` — Postman → Model → Entity → DataSource → Repository → Cubit → UI.
- `form-api-pipeline.md` — FormMixin, ViewController, validation, loading states.
- `search-field-debounce.md` — Debounced search inputs using RxDart.

### Quality, Performance & Platform
- `clean-code-and-refactoring.md` — Component refactoring and tree flattening.
- `widget-efficiency.md` — Minimal rebuild scopes and const optimizations.
- `performance-and-memory.md` — Image caching, isolate offloading, leak prevention.
- `error-handling-and-resilience.md` — Offline modes and resilient error states.
- `logging-and-debugging.md` — Safe structured logging without PII.
- `notifications.md` — FCM push notifications and background delivery.
- `pubspec-manager.md` — Dependency resolution and native platform configuration.

---

## Providers & Checklists

- `PROVIDERS/FLUTTER-FEATURE-CHECKLIST.md` — Verification checklist before shipping.
- `PROVIDERS/BLOC-STATE-MANAGEMENT-TEMPLATE.md` — Clean Cubit/State implementation template.
- `PROVIDERS/MOBILE-PERFORMANCE-RUBRIC.md` — 60fps, isolate, and memory checklists.
