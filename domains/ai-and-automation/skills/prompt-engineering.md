---
name: prompt-engineering
description: Write prompts that load constraints, examples, and success tests so models produce verifiable work. Use when crafting system prompts, skill text, evals, or one-shot task prompts.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: ai-and-modern-tools
---

# Prompt Engineering

## When to load

A prompt, skill, agent instruction, or eval case is being written or debugged.

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an assumption as a fact.

- Constraints before creativity. Put non-negotiables first.
- Show one good example of the output shape.
- Ask for uncertainty: the model must list assumptions.
- Do not stuff secrets. Do not ask the model to impersonate a real private person.

## Workflow

1. Task, audience, output format, forbidden actions.
2. Context pack (paths, ticket quotes) — not the whole repo dumped blindly.
3. Success checks the user can run.
4. Iterate on failures with a smaller prompt, not a longer one first.

## Deliverable

Prompt + eval checks + known failure modes.

## References

- Read `../references/prompt-template.md` and fill it. Do not skip the checklist.
