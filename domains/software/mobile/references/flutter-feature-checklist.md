---
name: flutter-feature-checklist
description: Reference/checklist/template: Flutter Feature Implementation Checklist. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: domains/software/mobile/references
---

# Flutter Feature Implementation Checklist

## The Strict Six Rules Verification
- [ ] 1. **Zero comments:** Comments only explain non-obvious "why", zero "what" comments.
- [ ] 2. **No hardcoded values in View:** All text via `LocaleKeys.*.tr()`, colors via `AppColors`, sizes via `AppSize`/`AppPadding`, icons via `AppAssets`.
- [ ] 3. **The View is clean:** No helper methods inside the View except `build()`, `initState()`, `dispose()`.
- [ ] 4. **Performance first:** No `setState`. Used `ValueNotifier` or `BlocSelector` / `AsyncBlocBuilder`.
- [ ] 5. **Stateless where possible:** Stateful only for AnimationControllers, FocusNodes, or lifecycle control.
- [ ] 6. **No `Widget _buildX()` methods:** Extracted to standalone private widget classes in `presentation/widgets/`.

## Architecture & Pipeline
- [ ] Model extends Entity or converts cleanly via `toEntity()`.
- [ ] RemoteDataSource → Repository Implementation → UseCase → Cubit → UI flow respected.
- [ ] Cubits provided at the narrowest possible scope (`bloc-provider-scoping`).
- [ ] Responsive padding and sizes scaled appropriately.
- [ ] Arabic / RTL verified (no hardcoded Left/Right alignments, used `Directionality`).
