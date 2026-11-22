---
name: prompt-template
description: Reference/checklist/template: Production Prompt Specification Template. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: domains/ai-and-automation/references
---

# Production Prompt Specification Template

## 1. System Role & Objective
- **Role:** Domain specialist persona and operational boundaries.
- **Goal:** Single measurable outcome the prompt must produce.

## 2. Hard Constraints (Non-Negotiables)
- Do not invent business rules, unverified facts, or missing schema fields.
- Cite exact file paths, identifiers, or input excerpts for every claim.
- Follow strict output formatting without conversational filler.

## 3. Context & Output Contract
- **Provided Context:** Relevant file paths, schemas, and quoted constraints.
- **Output Format:** Exact JSON schema or Markdown section structure.
- **Assumptions Log:** Explicitly list any unresolved ambiguities rather than guessing.
- **Verification Check:** Self-check criteria before emitting the final response.
