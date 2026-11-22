---
name: frontend-architecture-checklist
description: Reference/checklist/template: Frontend Architecture Checklist. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: domains/software/frontend/references
---

# Frontend Architecture Checklist

- [ ] Component boundaries strictly separated: Presentational vs Container/Hook
- [ ] No prop drilling exceeding 2 levels (used composition, slots, or scoped state)
- [ ] Ephemeral state is localized; global store used only for shared/session data
- [ ] Server cache state handled via dedicated tool (TanStack Query, SWR, RTK Query)
- [ ] All 4 async UI states represented: Idle, Loading, Error, Success
- [ ] Modals, dialogs, and overlays use focus traps and ESC dismissibility
- [ ] Forms validate on blur/submit with clear accessible error aria-descriptions
- [ ] Dynamic imports used for heavy sub-trees, charts, and modal contents
- [ ] Clean teardown for all timers, subscriptions, and event handlers
