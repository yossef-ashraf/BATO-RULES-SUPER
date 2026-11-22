---
name: workflow-automation-map
description: Reference/checklist/template: Workflow Automation Architecture Map. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: domains/ai-and-automation/references
---

# Workflow Automation Architecture Map

| Stage | Trigger / Input | Execution Type (Deterministic / LLM / Human) | Side Effects | Failure & Rollback |
|---|---|---|---|---|
| 1. Intake | Webhook / Cron / CLI | Deterministic schema validation | None | Reject invalid payload (4xx) |
| 2. Processing | Validated event | LLM / Business service | Draft state only | Retry transient / dead-letter |
| 3. Gate | Draft artifact | Human approval (if high-impact) | Audit log entry | Abort on timeout/rejection |
| 4. Commit | Approved payload | Deterministic repository write | DB / API mutation | Idempotency key deduplication |

## Operational Controls
- **Idempotency Key:** Unique key preventing duplicate execution on retry.
- **Kill Switch:** Environment flag or config toggle to disable automation immediately.
- **Owner & Alerting:** Assigned team owner and failure notification channel.
