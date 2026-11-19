---
description: Load Flutter / mobile skills for the task
argument-hint: [what you want to do]
---

# /bato-mobile — Mobile: Flutter, BLoC, native

**Task:** $ARGUMENTS

All paths are relative to the BATO root (the folder that contains `AGENTS.md`; in a project installed with `scripts/sync-to-ide.mjs` it is `.bato/`).

1. Read [`commands/bato-md.md`](bato-md.md) and keep the **All tasks** + **Mobile** traps in mind. Warn the user *before* you break one.
2. Pick only the rows below that match the task and read those files. Do not load the whole folder.
3. If the task above is empty, show this table to the user and ask what they want to do.
4. Before saying "done", run the checks named in the files you used.

| If the task is about... | Read |
|---|---|
| New Flutter feature (end to end) | `programming/mobile/skills/feature-development.md` + `programming/mobile/skills/feature-prompt.md` |
| BLoC / Cubit, providers scoping | `programming/mobile/skills/bloc-patterns.md` + `programming/mobile/skills/bloc-provider-scoping.md` |
| Clean code, Strict Six rules | `programming/mobile/skills/clean-code-and-refactoring.md` + `programming/mobile/skills/coding-standards.md` |
| Flutter_Base widget or screen patterns | `programming/mobile/skills/flutter-patterns.md` + `programming/mobile/skills/widget-efficiency.md` |
| API calls, forms → API | `programming/mobile/skills/api-pipeline.md` + `programming/mobile/skills/form-api-pipeline.md` |
| Navigation, multi-screen flows | `programming/mobile/skills/navigation-patterns.md` + `programming/mobile/skills/multi-screen-flow.md` |
| Offline-first / sync | `programming/mobile/references/offline-sync-architecture.md` |
| Errors, logging, debugging | `programming/mobile/skills/error-handling-and-resilience.md` + `programming/mobile/skills/logging-and-debugging.md` |
| Performance, widget rebuilds | `programming/mobile/skills/performance-and-memory.md` + `programming/mobile/skills/widget-efficiency.md` |
| Arabic / RTL | `design/skills/rtl-arabic.md` |
| Figma → Flutter | `design/skills/figma-to-flutter.md` + `design/skills/figma-widget-mapping.md` |
| Native iOS / Android / React Native | `programming/mobile/skills/ios-application-dev.md` / `programming/mobile/skills/android-native-dev.md` / `programming/mobile/skills/react-native-dev.md` |
| Review after finishing a feature | `programming/mobile/skills/post-feature-review.md` |
| Anything else mobile | `programming/mobile/skill.md` |
