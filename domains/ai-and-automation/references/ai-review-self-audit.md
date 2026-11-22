---
name: ai-review-self-audit
description: Reference/checklist/template: AI Code Review Self-Audit Checklist. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: domains/ai-and-automation/references
---

# AI Code Review Self-Audit Checklist

Before publishing any automated or AI-assisted code review, verify every item:

- [ ] **Concrete Hunk Citation:** Every finding cites an exact file path and line range from the current diff.
- [ ] **No Speculative Hallucinations:** Zero generic warnings ("models/developers sometimes forget X") without direct proof in the changed code.
- [ ] **Calibrated Severity:** Blockers are reserved for real bugs, security vulnerabilities, data loss, or contract breaks.
- [ ] **Deduplicated Root Causes:** Repeated instances of the same pattern are grouped into a single actionable finding.
- [ ] **Defects vs. Questions Separated:** Ambiguous product questions are asked separately from proven code defects.
