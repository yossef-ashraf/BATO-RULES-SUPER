---
name: software-architecture-checklist
description: Reference/checklist/template: Software architecture checklist. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: domains/software/core-and-devops/references
---

# Software architecture checklist

Copy and fill.

## Context
- System / module:
- Change:
- Quality attributes (ranked):

## Current structure
- Layers / modules:
- Public APIs:
- Data stores:
- Sync vs async paths:

## Options
| Option | What it preserves | What it costs | When it fails |
|--------|-------------------|---------------|---------------|
| A | | | |
| B | | | |

## Decision
- Chosen:
- Why:
- What we will **not** do:

## Invariants
- [ ] No new unbounded shared kernel
- [ ] Dependencies point inward / toward stable contracts
- [ ] One way to do one thing (no parallel architectures)
- [ ] Failure modes named (timeouts, partial writes, retries)
- [ ] Task owner confirmed any new module / service
