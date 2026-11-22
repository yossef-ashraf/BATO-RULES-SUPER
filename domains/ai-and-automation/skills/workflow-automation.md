---
name: workflow-automation
description: Automate repeatable workflows with scripts, CI, queues, or iPaaS — deterministically first, LLMs only where judgment is required. Use for glue work, bots, and internal tools.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: ai-and-modern-tools
---

# Workflow Automation

## When to load

“Automate this,” cron/bots, Zapier-like flows, or internal scripts.

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an assumption as a fact.

- Deterministic beats AI for anything with a spec.
- Idempotent jobs. Safe to retry.
- Credentials in existing secret stores.
- Do not create a new platform (Airflow, Temporal, n8n) if a cron/script suffices — ask first.

## Workflow

1. Manual SOP.
2. Triggers, data, side effects.
3. Implement the smallest runner the repo already has.
4. Observability + dead-letter.
5. Document how to disable it.

## Deliverable

Trigger → steps → side effects → disable switch.

## References

- Read `../references/workflow-automation-map.md` and fill it. Do not skip the checklist.
