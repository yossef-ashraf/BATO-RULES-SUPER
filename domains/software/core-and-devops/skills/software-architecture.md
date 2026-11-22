---
name: software-architecture
description: Design and evaluate software architecture: boundaries, modularity, coupling, cohesion, layering, and trade-offs. Use when choosing an architecture, splitting modules, reviewing system structure, or deciding how a feature should sit in the codebase.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: Programming
---

# Software Architecture

## When to load

A feature needs a home, a module is being split or merged, coupling is rising, or someone asks “where should this live?” / “what architecture should we use?”

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an assumption as a fact.

- Prefer the architecture **already in the repo**. Read `AGENTS.md` / `CLAUDE.md` / folder layout first. Repo convention wins.
- Do not introduce a new style (hexagonal, CQRS, microservices, event-sourcing) unless the task owner asked and the scale justifies it.
- Draw boundaries around **change frequency and ownership**, not around nouns.
- Every architectural choice has a cost. State the trade-off in one sentence.
- Do not add layers that have no callers yet.

## Workflow

1. Map the current structure (modules, layers, public APIs, data stores, sync vs async).
2. Name the quality attributes that matter for *this* change: correctness, latency, operability, team speed, cost.
3. Propose at most two options. For each: what stays, what moves, what becomes a public contract.
4. Confirm with the task owner before creating new modules, services, or shared kernels.
5. Implement the smallest structure that preserves the existing layered rules of the stack.

## Deliverable

- Current-state map (files/modules that own the concept)
- Options (max 2) + the recommended one and why
- Public contracts / invariants that must not break
- Open questions

## References

- Read `../references/software-architecture-checklist.md` and fill it. Do not skip the checklist.
