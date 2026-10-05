---
name: background-jobs-queues
description: Build reliable asynchronous processing with job queues and message brokers (BullMQ, Celery, Sidekiq, RabbitMQ, Kafka, SQS). Use when the user needs emails, reports, webhooks, retries, scheduled tasks, cron jobs, or to offload slow work from HTTP requests.
---

# Background Jobs & Queues

## When to use
Anything slower than ~500ms, dependent on third parties, or needing retries: emails, PDF/report generation, image processing, webhooks, imports, notifications.

## Design rules
1. **Respond fast**: enqueue, return `202 Accepted` with a job/status URL.
2. **Idempotent jobs**: delivery is at-least-once; running twice must be safe (idempotency key / check state first).
3. **Small payloads**: pass IDs, not whole objects; load fresh data in the worker.
4. **Retries**: exponential backoff + jitter, max attempts, then **dead-letter queue** with alerting.
5. **Timeouts** on every job; separate queues for slow vs fast work and priorities.
6. **Outbox pattern**: write the event to an outbox table in the same DB transaction, then publish, to avoid "DB saved but message lost".
7. **Graceful shutdown**: finish or requeue in-flight jobs on deploy.

## Scheduling
Use the queue's scheduler or a single leader-elected cron (avoid running cron on every instance). Make scheduled jobs overlap-safe with locks.

## Choosing a broker
- Simple tasks: Redis-based (BullMQ/Sidekiq/Celery).
- Routing/reliability: RabbitMQ.
- Event streams/replay: Kafka.
- Managed/serverless: SQS/PubSub.

## Observe
Metrics: queue depth, age of oldest job, failure rate, processing time. Alert on growing backlog and DLQ items.
