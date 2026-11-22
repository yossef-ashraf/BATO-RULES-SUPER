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

- Read `../references/system-design-template.md` and fill it. Do not skip the checklist.


## Merged guidance (formerly `scalability-system-design`)


### Approach (use every time)
1. **Clarify** functional requirements and scope.
2. **Non-functional**: users, QPS, read/write ratio, data size, latency, availability (SLO), consistency needs.
3. **Estimate**: e.g. 10M DAU x 10 req/day = ~1,150 req/s average, ~3x peak; storage = items x size x retention.
4. **High-level design**: clients -> CDN -> load balancer -> stateless app servers -> cache -> DB / queue / object storage.
5. **Deep dive** bottlenecks, then **trade-offs**.

### Building blocks
- **Stateless services** + horizontal scaling behind a load balancer (round robin/least connections, health checks).
- **DB scaling**: indexes -> read replicas -> caching -> partitioning/sharding (choose shard key to avoid hotspots) -> separate OLTP/OLAP.
- **CAP/PACELC**: during partitions choose consistency or availability; otherwise latency vs consistency. Use strong consistency for money, eventual for feeds/counters.
- **Caching & CDN** for read-heavy; **queues** to absorb spikes and decouple.
- **Rate limiting**, backpressure, bulkheads, circuit breakers, graceful degradation.
- **Resilience**: multi-AZ, replication, backups with tested restore, RTO/RPO targets, chaos testing.
- **Observability**: metrics (RED/USE), logs, traces, alerts on SLOs.

### Common designs quick hints
URL shortener (base62 + KV store + cache), news feed (fan-out on write vs read), chat (WebSockets + pub/sub + message store), file storage (object storage + metadata DB + chunking).

### Output
Diagram (Mermaid), numbers, chosen tech with reasons, bottlenecks and how to scale 10x.
