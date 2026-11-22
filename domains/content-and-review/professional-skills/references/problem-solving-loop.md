---
name: problem-solving-loop
description: Reference/checklist/template: Systematic Problem-Solving Loop. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: domains/content-and-review/professional-skills/references
---

# Systematic Problem-Solving Loop

## 1. Problem Definition
- **One-Sentence Problem Statement:** Exact gap between expected and actual behavior.

## 2. Fact vs. Inference Separation
- **Verified Facts:** Directly observed logs, reproduction outputs, and code paths.
- **Labeled Inferences:** Hypotheses derived from facts that still require testing.

## 3. Hypothesis Testing (Falsification First)
| Hypothesis | Fast Disproof Test | Result |
|---|---|---|
| H1: [Most likely cause] | [Log check / unit test / query] | Confirmed / Ruled out |
| H2: [Secondary cause] | [Isolation test] | Confirmed / Ruled out |

## 4. Resolution & Verification
- **Selected Fix & Rollback Plan:** Minimal reversible change.
- **Verification Evidence:** Regression test + command output proving the problem is resolved.
