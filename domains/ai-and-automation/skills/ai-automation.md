---
name: ai-automation
description: Design AI automations (batch summarization, routing, extraction) with human gates, evals, and failure queues. Use when automating a repetitive knowledge task. Not for unsupervised production money movement.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: ai-and-modern-tools
---

# AI Automation

## When to load

A repetitive text/code ops task should be automated with an LLM in the loop.

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an assumption as a fact.

- Human gate for irreversible actions (send email, push, delete, pay).
- Log inputs/outputs for eval; strip secrets.
- Define fallback when the model is unsure.
- Do not automate a process nobody can describe in steps.

## Workflow

1. Write the manual SOP first.
2. Mark which steps are LLM vs deterministic code.
3. Schema the output (JSON/table).
4. Eval set of 10 real examples before scaling.
5. Add a retry/quarantine path.

## Deliverable

SOP, split of LLM vs code, schema, eval notes, human gates.

## References

- Read `../references/ai-automation-sop.md` and fill it. Do not skip the checklist.
