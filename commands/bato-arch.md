---
description: Architecture, system design, interactive codebase maps (Floorplan), and diagrams (Archify)
argument-hint: [what you want to do]
---

# /bato-arch — Architecture & diagrams

**Task:** $ARGUMENTS

All paths are relative to the BATO root (the folder that contains `AGENTS.md`; in a project installed with `scripts/sync-to-ide.mjs` it is `.bato/`).

1. Read [`commands/bato-md.md`](bato-md.md) and keep the **All tasks** traps in mind. Warn the user *before* you break one.
2. Pick only the rows below that match the task and read those files. Do not load the whole folder.
3. If the task above is empty, show this table to the user and ask what they want to do.
4. Before saying "done", run the checks named in the files you used.

| If the task is about... | Read |
|---|---|
| Feature-based folder architecture, simplicity gate, scalable API & defensive coding | `domains/software/core-and-devops/skills/feature-architecture-and-simplicity.md` |
| UML diagrams (Use Case, Activity, Component, Class), ERD, API Floorplan, or Playbooks | `domains/software/core-and-devops/skills/uml-and-system-diagrams.md` + `domains/software/core-and-devops/references/diagram-examples-and-patterns.md` |
| Map or explain an existing codebase with an interactive architecture map | `domains/software/core-and-devops/skills/floorplan/SKILL.md` |
| Draw a diagram (architecture, sequence, ERD, workflow, lifecycle, timeline) as HTML | `domains/software/core-and-devops/skills/archify/SKILL.md` |
| Software or module design before coding; architecture boundaries and layering | `domains/software/core-and-devops/skills/software-architecture.md` + `domains/software/core-and-devops/skills/solid-clean-architecture.md` |
| System design, scaling, capacity | `domains/software/core-and-devops/skills/system-design.md` |
| Monolith vs microservices | `domains/software/core-and-devops/skills/monolith-vs-microservices.md` |
| Design patterns | `domains/software/core-and-devops/skills/design-patterns.md` |
| Record a decision (ADR) | `domains/software/core-and-devops/skills/architecture-decision-records.md` |
| Worked case studies | `domains/software/core-and-devops/references/system-design-solutions/` |
