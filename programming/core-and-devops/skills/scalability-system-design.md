---
name: scalability-system-design
description: Design scalable, highly available systems (load balancing, horizontal scaling, sharding, replication, CAP, queues, CDN, capacity estimation). Use when the user asks system design interview questions, how to handle more traffic, high availability, performance bottlenecks, or designing large-scale features.
---

# Scalability & System Design

## Approach (use every time)
1. **Clarify** functional requirements and scope.
2. **Non-functional**: users, QPS, read/write ratio, data size, latency, availability (SLO), consistency needs.
3. **Estimate**: e.g. 10M DAU x 10 req/day = ~1,150 req/s average, ~3x peak; storage = items x size x retention.
4. **High-level design**: clients -> CDN -> load balancer -> stateless app servers -> cache -> DB / queue / object storage.
5. **Deep dive** bottlenecks, then **trade-offs**.

## Building blocks
- **Stateless services** + horizontal scaling behind a load balancer (round robin/least connections, health checks).
- **DB scaling**: indexes -> read replicas -> caching -> partitioning/sharding (choose shard key to avoid hotspots) -> separate OLTP/OLAP.
- **CAP/PACELC**: during partitions choose consistency or availability; otherwise latency vs consistency. Use strong consistency for money, eventual for feeds/counters.
- **Caching & CDN** for read-heavy; **queues** to absorb spikes and decouple.
- **Rate limiting**, backpressure, bulkheads, circuit breakers, graceful degradation.
- **Resilience**: multi-AZ, replication, backups with tested restore, RTO/RPO targets, chaos testing.
- **Observability**: metrics (RED/USE), logs, traces, alerts on SLOs.

## Common designs quick hints
URL shortener (base62 + KV store + cache), news feed (fan-out on write vs read), chat (WebSockets + pub/sub + message store), file storage (object storage + metadata DB + chunking).

## Output
Diagram (Mermaid), numbers, chosen tech with reasons, bottlenecks and how to scale 10x.
