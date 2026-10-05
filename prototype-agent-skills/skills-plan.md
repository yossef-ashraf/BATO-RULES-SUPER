# Master Skills Plan & Architectural Taxonomy
**Workspace:** `prototype-agent-skills`  
**Version:** 4.0.0 Unified Knowledge Architecture  
**Generated:** 2026-10-03  

---

## 1. Executive Summary

`prototype-agent-skills` represents a comprehensive repository of engineering capabilities, agentic skills, architectural paradigms, design assets, and pedagogical mentoring frameworks. 

With the latest addition of **Senior Mentor (`senior-mentor`)**, the workspace has evolved from a static skills library into an active **Socratic & Architecture Pairing Engine**, capable not only of executing code but also teaching, reviewing against production lenses, conducting interactive system designs, and guiding developers through complex engineering decisions.

---

## 2. Global Skills Hierarchy & Taxonomy

The ecosystem is organized into **7 Core Pillars**:

```
                         PROTOTYPE AGENT SKILLS (ROOT)
                                      │
  ┌─────────────────┬─────────────────┼─────────────────┬─────────────────┐
  ▼                 ▼                 ▼                 ▼                 ▼
[Senior Mentor] [Dev Skills Pack] [Mobile Base] [Enterprise Pack] [Frontend 21-Dev]
(13 Skills +     (40 Skills across (26 Skills       (12 Skills &   (15 Interactive
 Pedagogy/Lib)    8 Categories)     Flutter/Figma)   Templates)     UI Packages)
        │
  ┌─────┴─────────────────────────────┐
  ▼                                   ▼
[Upstream Repositories]      [Root Design Skills]
(System Design, Superpowers, (Brand, Tokens,
 Anthropic, Matt Pocock)      Canvas, Poster)
```

---

## 3. Pillar-by-Pillar Skill Inventory

### Pillar 1: Senior Mentor & Architecture Pairing (`senior-mentor/`)
A senior engineer inside the coding agent that teaches, questions, and guides instead of passively generating unvetted code.

| Skill / Mode | Command / Trigger | Focus & Operational Method |
| :--- | :--- | :--- |
| **`mentor`** | `/mentor` | Master router; reads learner state, determines topic & gear, routes to specialized mode. |
| **`design-partner`** | `/mentor design`, "architect this" | Pre-code architectural pairing: evaluates constraints, 2–3 costed tradeoffs, 1-way vs 2-way doors. |
| **`system-design`** | `/mentor system-design <system>` | Socratic system design walkthrough: back-of-the-envelope math, APIs, schemas, bottlenecks, failure modes. |
| **`production-review`** | `/mentor review`, "is this prod ready" | 8-point production lens audit: concurrency, throughput, bounds, timeouts/retries, idempotency, data safety. |
| **`explain-the-diff`** | `/mentor explain`, "why did you do this"| Anti-dependency skill: explains generated code, alternative rejected approaches, and edge cases. |
| **`pair-debug`** | `/mentor debug`, "help me debug" | Socratic debugging: guides learner to formulate hypotheses and isolate root causes via logs/tests. |
| **`code-along`** | `/mentor code-along <task>` | Driver/Navigator coding: graduated hint ladder (hint 1 to 3) without giving away answers immediately. |
| **`crash-course`** | `/mentor crash-course <topic>` | Fast build-along: predict, live construction, break it under stress, fix it, learner extension task. |
| **`lesson`** | `/mentor <topic>`, `/mentor deep` | Level-aware micro-lesson curriculum in 3 gears (Sprint, Normal, Deep). |
| **`assess`** | `/mentor assess`, "what's my level" | Baseline diagnostic across L1 (Intern) to L7 (Principal) levels. |
| **`quiz`** | `/mentor quiz [topic]` | Spaced-repetition MCQ quizzes with root-cause tracing of misconceptions. |
| **`progress`** | `/mentor status`, `/mentor map` | Visualizes learner concept graph, levels, weak spots, and decision ledger. |
| **`resources`** | `/mentor resources <topic>` | Curated canon reading list mapped to exact chapters, whitepapers, and specs. |

**Foundational Library (`senior-mentor/library/`):**
- `pedagogy.md`: Socratic dialogue, hint ladder, cognitive load management.
- `production-lens.md`: Strict production readiness criteria.
- `levels.md`: L1 through L7 engineering capability rubric.
- `diagrams.md`: ASCII and Mermaid architectural diagram specifications.
- `formats.md`: Decision records (ADRs), concept graphs, and state persistence schemas.
- `canon.md`: The definitive software engineering reading list.

---

### Pillar 2: Core Engineering & Dev Skills Pack (`dev-skills-pack/`)
Production-grade engineering playbooks split into 8 specialized domains.

#### 1. Databases (`01-databases/`)
- `indexing-strategy.md`: B-Tree, GIN, GiST, partial indexes, covering indexes, EXPLAIN ANALYZE tuning.
- `safe-database-migrations.md`: Zero-downtime migrations, lock timeouts, ghost tables, rollback plans.
- `schema-design-normalization.md`: 3NF vs denormalization, surrogate vs natural keys, temporal data.
- `sql-query-optimization.md`: Eliminating N+1, subquery unnesting, CTE costs, index hint avoidance.
- `transactions-and-concurrency.md`: ACID isolation levels, phantom reads, row-level locks, deadlock prevention.

#### 2. Backend Engineering (`02-backend/`)
- `api-validation-error-handling.md`: Strict RFC-7807 error responses, fail-fast validation pipelines.
- `authentication-authorization.md`: OAuth2, OIDC, JWT revocation, RBAC/ABAC enforcement.
- `background-jobs-queues.md`: Worker pools, idempotency, backoff algorithms, dead-letter queues.
- `caching-strategies.md`: Cache-aside, write-through, stampede prevention (mutex/probabilistic), TTL sizing.
- `rest-api-design.md`: Resource modeling, idempotent HTTP methods, semantic status codes, cursor pagination.

#### 3. Frontend Engineering (`03-frontend/`)
- `frontend-state-management.md`: Local vs server vs global state, store normalization, offline hydration.
- `react-component-patterns.md`: Compound components, slot patterns, controlled/uncontrolled state.
- `responsive-css-layout.md`: CSS Grid, Flexbox, Container Queries, fluid clamp scaling.
- `web-accessibility-a11y.md`: WCAG 2.1 AA/AAA, ARIA roles, focus management, screen-reader workflows.
- `web-performance-core-web-vitals.md`: LCP, INP, CLS optimization, bundle splitting, asset preloading.

#### 4. Content & Web Platforms (`04-content-cms/`)
- `cms-media-localization.md`: Asset transformations, responsive srcset, multilingual routing.
- `editorial-workflow-roles.md`: Staging/draft pipelines, granular editorial RBAC, audit logs.
- `headless-cms-content-modeling.md`: Content types, polymorphic blocks, preview webhooks.
- `seo-content-optimization.md`: Structured schema.org data, canonical tags, AI search crawlability.
- `wordpress-theme-plugin-development.md`: Modern block themes, custom Gutenberg blocks, REST API integrations.

#### 5. Product & UI/UX Design (`05-design/`)
- `color-and-typography.md`: Harmonious palette generation, contrast ratios (WCAG 4.5:1), typographic scale.
- `design-systems-tokens.md`: Semantic tokens, mode switching (dark/light), component token mapping.
- `design-to-dev-handoff.md`: Redlines, spacing grids, interaction state matrices, component specs.
- `ux-heuristics-review.md`: Nielsen's 10 usability heuristics, cognitive walkthroughs, error recovery.
- `wireframing-user-flows.md`: Low-fidelity wireframes, branch user flows, critical path discovery.

#### 6. System Architecture (`06-architecture/`)
- `architecture-decision-records.md`: ADR structure (Context, Decision, Consequences, Status).
- `design-patterns-selection.md`: Pragmatic GoF pattern selection (Strategy, Factory, Observer, Decorator).
- `monolith-vs-microservices.md`: Service boundary decomposition, distributed transactions, Conway's law.
- `scalability-system-design.md`: Horizontal scaling, read/write partitioning, load balancing, CDN caching.
- `solid-clean-architecture.md`: Single Responsibility, Open/Closed, Liskov, Interface Segregation, Dependency Inversion.

#### 7. Testing & Quality Assurance (`07-testing/`)
- `e2e-testing-playwright.md`: Headless browser testing, resilient locators, auto-waiting, visual regression.
- `integration-api-testing.md`: HTTP assertions, contract verification, test container lifecycle.
- `mocking-test-data.md`: Deterministic fixtures, spies, stubs, production data sanitization.
- `performance-load-testing.md`: k6/JMeter stress tests, latency percentiles (p95, p99), saturation thresholds.
- `unit-testing-tdd.md`: Red-Green-Refactor cycle, boundary testing, high mutation coverage.

#### 8. Common Bug Prevention Blueprints (`08-common-bugs/`)
- `bug-injection-sql-xss.md`: Prepared statements, context-aware HTML escaping, parameter binding.
- `bug-memory-resource-leaks.md`: Stream closure, unhandled listeners, circular references, connection pools.
- `bug-null-undefined-errors.md`: Optional chaining, null-object patterns, strict compile flags.
- `bug-off-by-one-boundary-errors.md`: Loop bounds, zero-indexed slicing, exclusive vs inclusive ranges.
- `bug-race-conditions.md`: Mutex locking, atomic increments, optimistic concurrency tokens.

---

### Pillar 3: Mobile & Flutter Base Framework (`saeed-skills/`)
Clean Architecture for Mobile applications based on the Flutter_Base foundation:
- **Core Flutter Architecture:** `feature-development`, `feature-prompt`, `post-feature-review`, `coding-standards`, `di-and-architecture`, `clean-code-and-refactoring`.
- **State Management & Pipelines:** `bloc-patterns`, `bloc-provider-scoping`, `api-design`, `api-pipeline`, `form-api-pipeline`, `search-field-debounce`.
- **UI & Figma Integration:** `flutter-patterns`, `multi-screen-flow`, `navigation-patterns`, `scaffold-patterns`, `figma-to-flutter`, `figma-widget-mapping`, `figma-mcp-mapping`, `figma-task-extractor`, `design-tokens`.
- **System & Resilience:** `accessibility`, `error-handling-and-resilience`, `logging-and-debugging`, `performance-and-memory`, `pubspec-manager`, `notifications`, `widget-efficiency`, `rtl-arabic`.

---

### Pillar 4: Enterprise Architecture & Review Frameworks (`yossef-skills/`)
- `enterprise-data-architect-skill.md`: High-throughput enterprise data modeling, schema governance, retention.
- `executive-tech-email-skill.md`: Clear, concise executive-level engineering communication and briefs.
- `pr-review-report-template.md`: Comprehensive PR review report format covering security, performance, and architecture.
- `code.md`, `comments.md`, `tasks.md`, `report.md`, `security.md`, `base.md`: Specialized governance guidelines.

---

### Pillar 5: Production Frontend Component Gallery (`21-dev/`)
15 complete, interactive UI packages built with React, TypeScript, and Tailwind CSS:
1. `action-toolbar`: Floating interactive command/action toolbar.
2. `animated-card-status-list`: Fluid state-updating card collection.
3. `ascii-art-effect`: Canvas-based real-time ASCII renderer.
4. `beams-background`: Hardware-accelerated beam mesh background.
5. `bento-card`: Modern asymmetric grid card components.
6. `checkbox`: High-contrast, micro-animated accessible checkboxes.
7. `fraud-card`: Fintech risk and anomaly visualization card.
8. `gradient-stop`: Multi-point animated CSS gradient transitions.
9. `macos-desktop-portfolio`: Draggable, windowed desktop workspace experience.
10. `multi-step-form`: Controlled wizard form with validation and progress tracking.
11. `project-detail-view`: Deep telemetry and project inspector dashboard.
12. `reorder-list`: Smooth layout-animated drag-and-drop lists.
13. `timeline`: Interactive horizontal and vertical event timeline.
14. `todo-card`: High-performance task card with gesture feedback.
15. `trello-kanban-board`: Full-featured multi-column Kanban board with card movements.

---

### Pillar 6: Upstream Knowledge Ecosystem (`skills/`)
Foundational upstream repositories:
- `system-design-primer`: Donne Martin's distributed systems knowledge base and solutions.
- `superpowers-skills`: Advanced agent execution workflows (TDD, Systematic Debugging, Worktrees, Verification).
- `awesome-claude-skills-master`: Web artifacts builder, canvas design, theme factory, slack GIFs, composio integrations.
- `anthropic-official-skills`: Official Anthropic developer and engineering skills.
- `mattpocock-engineering-skills`: TypeScript and web development best practices.
- `minimax-ai-skills`: Multi-platform agent plugins and prompt templates.
- `skills-cli-ecosystem`: CLI tooling for skill discovery and agent installation.

---

### Pillar 7: Standalone Design & Media Skills (Root `.md`)
- `senior-frontend-design.md`: Production-grade UI craft, RTL Arabic support, typography, tokens.
- `color-palette-tuning.md`: High-precision palette adjustment and accessible contrasts.
- `brand-theme-guidelines.md`: Identity cohesion, tone, and brand system definition.
- `logo-creation.md`: Scalable vector graphics (SVG) and bilingual logo standards.
- `poster-canvas-design.md`: Canvas composition, grid layouts, and visual hierarchy.

---

## 4. Integration Roadmap for BATO Governance

1. **Socratic Pairing Integration:**  
   Incorporate `senior-mentor`'s `design-partner` and `production-review` into the BATO 7-Phase Universal Pipeline before writing production code.
2. **Component Catalog Reuse:**  
   Reference the 15 UI packages in `21-dev` when generating web interfaces via `web-artifacts-builder`.
3. **Common Bug Blueprints:**  
   Enforce the 5 blueprints from `08-common-bugs` as automated pre-push checks in `bato-lint.mjs`.
