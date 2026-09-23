---
name: system-design
description: Design distributed and product-scale systems: requirements, capacity, APIs, data stores, consistency, queues, and failure modes. Use for design docs, new services, high-load paths, or interview-style design — grounded in this product’s actual constraints.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: Programming
---

# System Design

## When to load

A new service, a scale problem, a design review, or “how should this system work?”

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an assumption as a fact.

- Functional + non-functional requirements first. Do not start with Kafka.
- Estimate order-of-magnitude load; do not fake precision.
- Consistency, durability, and latency are trade-offs — pick explicitly.
- Design failure: retries, poison messages, backpressure, degraded reads.
- Do not propose a fleet of new infrastructure if the current stack can hold.

## Workflow

1. Clarify users, write/read paths, and SLOs (ask if missing).
2. Sketch the simplest box diagram that satisfies the requirements.
3. Data model + API + async boundaries.
4. Scale the bottleneck only (cache, queue, split).
5. List risks and what we will measure.

## Deliverable

Requirements, diagram (text), data/API, failure modes, what not to build.

## References

- Read `../PROVIDERS/SYSTEM-DESIGN-TEMPLATE.md` and fill it. Do not skip the checklist.
