---
name: debugging-report
description: Reference/checklist/template: Root-Cause Debugging Report. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: domains/software/core-and-devops/references
---

# Root-Cause Debugging Report

- **Symptom:** Exact error message, failing test, or unexpected behavior observed.
- **Reproduction Steps & Inputs:** Minimal deterministic command or payload that triggers the failure.
- **Expected vs. Actual Behavior:** Contracted output vs. observed output.

## Investigation & Root Cause
- **Evidence Collected:** Stack trace, SQL query log, state snapshot, or bisect commit.
- **Faulty Code Path:** `path/to/file.ext:line` — exact invariant that was violated.
- **Blast Radius:** Other callers, endpoints, or background jobs sharing this code path.

## Fix & Verification
- **Fix Summary:** Minimal change addressing the root cause (not a symptom suppression).
- **Regression Test Added:** Test case that failed before the fix and passes now.
- **Verification Command & Output:** Exact CLI command executed to prove resolution.
