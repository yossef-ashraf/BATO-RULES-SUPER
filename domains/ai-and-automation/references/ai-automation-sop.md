---
name: ai-automation-sop
description: Reference/checklist/template: AI Automation Standard Operating Procedure (SOP). Load only when a selected skill references it or the task needs this checklist.
type: reference
category: domains/ai-and-automation/references
---

# AI Automation Standard Operating Procedure (SOP)

## 1. Workflow Decomposition
- **Manual Steps:** Actions requiring human judgment, sign-off, or external credentials.
- **Deterministic Steps:** Validation, schema parsing, database queries, idempotency checks, and API calls.
- **LLM Steps:** Classification, summarization, extraction, or draft generation with strict token/latency budgets.

## 2. Contract & Guardrails
- **Input Schema:** Validated fields, max payload size, and sanitization rules.
- **Output Schema:** Strict JSON/structured schema enforced at runtime.
- **Human Gates:** Required approval before irreversible writes, external messages, or billing actions.

## 3. Reliability & Evaluation
- **Eval Dataset:** Minimum 20 representative + edge-case samples verified before release.
- **Quarantine & Retry:** Exponential backoff for transient errors; dead-letter queue for schema failures.
