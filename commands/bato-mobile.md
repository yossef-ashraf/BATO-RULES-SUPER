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
| New Flutter feature (end to end) | `domains/software/mobile/skills/feature-development.md` + `domains/software/mobile/skills/feature-prompt.md` |
| BLoC / Cubit, providers scoping | `domains/software/mobile/skills/bloc-patterns.md` + `domains/software/mobile/skills/bloc-provider-scoping.md` |
| Clean code, Strict Six rules | `domains/software/mobile/skills/clean-code-and-refactoring.md` + `domains/software/mobile/skills/coding-standards.md` |
| Flutter_Base widget or screen patterns | `domains/software/mobile/skills/flutter-patterns.md` + `domains/software/mobile/skills/widget-efficiency.md` |
| API calls, forms → API | `domains/software/mobile/skills/api-pipeline.md` + `domains/software/mobile/skills/form-api-pipeline.md` |
| Navigation, multi-screen flows | `domains/software/mobile/skills/navigation-patterns.md` + `domains/software/mobile/skills/multi-screen-flow.md` |
| Offline-first / sync | `domains/software/mobile/references/offline-sync-architecture.md` |
| Errors, logging, debugging | `domains/software/mobile/skills/error-handling-and-resilience.md` + `domains/software/mobile/skills/logging-and-debugging.md` |
| Performance, widget rebuilds | `domains/software/mobile/skills/performance-and-memory.md` + `domains/software/mobile/skills/widget-efficiency.md` |
| Arabic / RTL | `domains/design/skills/rtl-arabic.md` |
| Figma → Flutter | `domains/design/skills/figma-to-flutter.md` + `domains/design/skills/figma-widget-mapping.md` |
| Native iOS / Android / React Native | `domains/software/mobile/skills/ios-application-dev.md` / `domains/software/mobile/skills/android-native-dev.md` / `domains/software/mobile/skills/react-native-dev.md` |
| Review after finishing a feature | `domains/software/mobile/skills/post-feature-review.md` |
| Anything else mobile | `domains/software/mobile/skill.md` |
