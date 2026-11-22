---
name: bloc-state-management-template
description: Reference/checklist/template: BLoC / Cubit State Management Template. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: domains/software/mobile/references
---

# BLoC / Cubit State Management Template

## State Structure

```dart
sealed class MyFeatureState {}

final class MyFeatureInitial extends MyFeatureState {}

final class MyFeatureLoading extends MyFeatureState {}

final class MyFeatureSuccess extends MyFeatureState {
  final List<ItemEntity> items;
  MyFeatureSuccess(this.items);
}

final class MyFeatureFailure extends MyFeatureState {
  final String errorMessage;
  MyFeatureFailure(this.errorMessage);
}
```

## Best Practices
1. **AsyncCubit:** Use `AsyncState<T>` for standard remote data fetching.
2. **Local CRUD updates:** Modify state list locally on mutation instead of triggering a full refetch where possible.
3. **BlocSelector:** Use `BlocSelector` whenever a sub-tree only cares about one specific property of the state to avoid rebuilding sibling widgets.
