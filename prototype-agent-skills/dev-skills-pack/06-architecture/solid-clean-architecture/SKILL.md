---
name: solid-clean-architecture
description: Apply SOLID principles, Clean/Hexagonal architecture, layering, and dependency inversion to structure maintainable code. Use when the user asks how to organize a project, split layers, reduce coupling, refactor spaghetti code, or review architecture of a backend/frontend app.
---

# SOLID & Clean Architecture

## SOLID
- **S**ingle Responsibility: one reason to change per class/module.
- **O**pen/Closed: extend via new code (strategy, plugins), not editing stable code.
- **L**iskov: subtypes must be usable wherever the base type is expected.
- **I**nterface Segregation: small focused interfaces.
- **D**ependency Inversion: depend on abstractions; inject implementations.

## Layers (dependencies point inward)
```
Presentation (HTTP/UI) -> Application (use cases) -> Domain (entities, rules)
Infrastructure (DB, queues, APIs) implements interfaces defined by inner layers
```
- **Domain**: pure business logic, no framework/DB imports.
- **Application**: use cases/services orchestrating domain + ports (interfaces).
- **Infrastructure**: repositories, ORMs, email, payment adapters.
- **Presentation**: controllers/views map input/output only.

## Practical rules
- Controllers thin, services cohesive, repositories hide persistence.
- Use DTOs at boundaries; don't expose ORM entities in APIs.
- Dependency injection (constructor) enables testing with fakes.
- Organize by **feature/module** first, layer second, to keep related code together.
- Don't over-engineer: a CRUD app doesn't need 5 layers; add structure when complexity appears (YAGNI, KISS).

## Smells
God classes, circular dependencies, business logic in controllers/SQL, static singletons, "utils" dumping ground, `if type ==` chains.

## Deliverable
Folder structure, dependency diagram, and a refactor plan in small safe steps backed by tests.
