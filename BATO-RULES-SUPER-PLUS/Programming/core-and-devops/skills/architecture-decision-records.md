---
name: architecture-decision-records
description: Document architecture decisions with ADRs, C4 diagrams, and technical design docs/RFCs. Use when the user needs to justify a technology choice, write a design document, record trade-offs, create architecture diagrams, or onboard a team with architecture documentation.
---

# Architecture Decision Records & Documentation

## ADR template (store in `docs/adr/0001-title.md`, immutable once accepted)
```markdown
# ADR-0007: Use PostgreSQL for the orders service
Status: Proposed | Accepted | Superseded by ADR-00XX
Date: 2026-01-15
## Context
Problem, constraints, forces (team skills, load, budget, deadlines).
## Options considered
1. PostgreSQL - pros/cons
2. MongoDB - pros/cons
## Decision
We choose PostgreSQL because ...
## Consequences
Positive, negative, risks, follow-ups, how we'll revisit.
```
Write one ADR per significant, hard-to-reverse decision (database, framework, auth approach, communication style).

## Design doc / RFC sections
Goals & non-goals, background, proposed design, API/data model, alternatives, security & privacy, testing & rollout plan, observability, risks, open questions, timeline.

## C4 model diagrams
1. **Context**: system and external actors.
2. **Container**: apps, DBs, queues and their protocols.
3. **Component**: modules inside a container.
4. **Code**: only when needed.
Keep diagrams as code (Mermaid, PlantUML, Structurizr) in the repo.

## Good practice
- Evaluate options with weighted criteria (cost, risk, team skill, scalability).
- Prefer reversible decisions; delay irreversible ones until needed.
- Review with the team asynchronously; record dissent.
- Link ADRs from README; supersede rather than edit.

## Output
Ready-to-commit ADR/Design doc in Markdown plus a Mermaid C4 container diagram.
