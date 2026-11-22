---
name: llm-integration
description: Integrate LLMs into products: prompts, tools, RAG boundaries, timeouts, cost, and safety. Use when adding a model call to an app. Do not invent providers or keys.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: ai-and-modern-tools
---

# LLM Integration

## When to load

A feature needs a model API, tools/function calling, or retrieval.

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an assumption as a fact.

- Keys in the secret manager the repo uses. Never in client bundles unless the product already does a constrained pattern.
- Timeouts, retries, and a user-visible failure path.
- Treat model output as untrusted (injection, XSS, command execution).
- RAG: cite sources; do not present retrieved guesses as policy.

## Workflow

1. Find existing AI clients in the repo — reuse.
2. Contract: input, tools, output schema, max tokens, timeout.
3. Safety: what the model must not do; how output is sanitized.
4. Observability: trace id, cost, latency.
5. Confirm provider/model with the owner if not in the ticket.

## Deliverable

Integration plan + threat notes + reuse of existing client.

## References

- Read `../references/llm-integration-checklist.md` and fill it. Do not skip the checklist.
