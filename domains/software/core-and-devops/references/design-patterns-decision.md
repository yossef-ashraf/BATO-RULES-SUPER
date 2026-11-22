---
name: design-patterns-decision
description: Reference/checklist/template: Design Pattern Decision Card. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: domains/software/core-and-devops/references
---

# Design Pattern Decision Card

- **Problem (One Sentence):** What coupling, duplication, or extensibility pain exists in the current code.
- **Current Code Path:** `path/to/file.ext` and why a direct inline implementation is insufficient.

## Candidate Evaluation (Maximum 3)
1. **Simpler Direct Refactor:** Can a pure function or existing layer solve this without a new pattern?
2. **Candidate Pattern A:** [e.g., Strategy / Adapter / Repository] — Fit, trade-offs, and indirection cost.
3. **Candidate Pattern B:** [Alternative] — Why accepted or rejected.

## Decision & Constraints
- **Chosen Approach:** Selected design and why it is the smallest abstraction that solves the problem.
- **New Types / Interfaces Required:** List any new contracts (ask first if they alter public architecture).
