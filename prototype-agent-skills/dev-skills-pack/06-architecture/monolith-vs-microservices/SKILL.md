---
name: monolith-vs-microservices
description: Decide between monolith, modular monolith, microservices, and serverless, and design service boundaries and communication. Use when the user asks which architecture to choose, how to split a system, service boundaries, sync vs async communication, sagas, or scaling a growing codebase.
---

# Monolith vs Microservices

## Default recommendation
Start with a **modular monolith**: one deployable, strict module boundaries, separate schemas per module. Extract services only when there is a concrete reason.

## Extract a service when
- Independent scaling needs (e.g. video processing vs CRUD).
- Different release cadence or team ownership (Conway's law).
- Different tech/runtime or security isolation requirements.
- Fault isolation for critical paths.

## Costs of microservices
Network failures, distributed transactions, observability needs, versioning, DevOps overhead, harder local dev and testing. Needs: CI/CD, containers/Kubernetes, tracing, service discovery.

## Boundaries (Domain-Driven Design)
Define **bounded contexts** by business capability (Orders, Billing, Catalog), not by technical layer. Each service **owns its data**; no shared database tables.

## Communication
- Sync (REST/gRPC) for queries needing an immediate answer; add timeouts, retries, circuit breakers.
- Async events (Kafka/RabbitMQ) for decoupling; design idempotent consumers; schema versioning.
- **Saga** (choreography/orchestration) for cross-service workflows with compensating actions; outbox pattern for reliable publishing.
- API gateway/BFF for clients; avoid chatty service-to-service calls.

## Migration path
Strangler fig: route a slice of traffic to the new service, keep legacy until parity, then remove.

## Decision output
Pros/cons table for the team size, load, and domain; recommended option; migration steps; risks.
