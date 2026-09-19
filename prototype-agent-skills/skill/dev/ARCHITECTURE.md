# Universal Engineering Architecture & Senior Mental Models

> **Engineering Tier**: Google Staff / Principal Software Engineer Standards (10+ Years Experience)  
> **Core Axiom**: *Code is read 10x more than it is written; architectural boundaries are where 95% of security and performance failures occur; visual polish without structural gravity is ephemeral.*

---

## 1. The 4-Layer Separation of Concerns

Every software system evaluated by this skill suite is decomposed into four discrete layers:

```
+-----------------------------------------------------------------------------+
| Layer 1: Experience & Design Layer (UI / Vibe / Tokens / Motion)           |
|   - Typography Scale, Spatial Math, Micro-Interactions, A11y, Ergonomics    |
+-----------------------------------------------------------------------------+
| Layer 2: Frontend Runtime Layer (DOM / VDOM / Hydration / Client State)     |
|   - Reactivity, Render Pipelines, Bundle Budgets, Core Web Vitals, CSP      |
+-----------------------------------------------------------------------------+
| Layer 3: Backend Runtime & Data Layer (API / ACID / Concurrency / Storage)  |
|   - Authz/Authn, DB Transactions, N+1 Prevention, Queue Worker Isolation    |
+-----------------------------------------------------------------------------+
| Layer 4: Shared Tooling & Governance Layer (AST / Pre-Push / Lints / GEO)   |
|   - Static Analysis, Zero-Leak Protection, Generative Answer Engine Indexing|
+-----------------------------------------------------------------------------+
```

---

## 2. Senior Diagnostic Mental Models

### A. The Boundary Invariant Rule
- **Never trust client assertions at the server boundary.** All data crossing network, process, or serialization boundaries must undergo explicit schema validation, type casting, and authorization checks.
- **Never expose server internals at the client boundary.** API resources, DTOs, and view models must be strictly whitelisted to prevent accidental leaking of PII, hashed credentials, internal tenant IDs, or raw database column names.

### B. The Performance Budget Mental Model
- **Frontend Budget**:
  - Initial JS Bundle: < 150 KB (gzipped) for initial interactive route.
  - Largest Contentful Paint (LCP): <= 1.8s on simulated 4G mobile.
  - Interaction to Next Paint (INP): <= 200ms across all event handlers.
  - Cumulative Layout Shift (CLS): <= 0.05.
- **Backend Budget**:
  - Database queries per HTTP request: O(1) relative to collection size (strict zero N+1 query policy).
  - p95 API response time: <= 80ms for read endpoints; <= 200ms for write/transactional endpoints.
  - Memory footprint: O(1) streaming memory for batch processing and exports (via DB cursors/chunking).

### C. The Zero-Regression Principle
A code review or refactor must never fix an edge case by compromising architectural coherence. If an abstraction leaks implementation details, it must be rejected in favor of explicit, cohesive domain models.

---

## 3. Cognitive Socratic Inquiry Protocol

When an agent or engineer acts upon a task, it must interrogate the request through the **5-Dimensional Inquiry Matrix**:

1. **Context & Scale**: Is this a high-concurrency enterprise system (IBM Carbon/Fluent) or a hyper-crafted consumer product (Apple HIG/Stripe)?
2. **Failure Modes**: What happens when the network drops, the database locks, or the client sends malformed JSON?
3. **Reversibility**: Is this decision a one-way door (database schema migration, API breaking change) or a two-way door (UI color token tweak)?
4. **Cognitive Load**: Does this code require the next developer to hold more than 5 concepts in working memory simultaneously?
5. **Aesthetics & Tactility**: Does the interface respond instantly with proper inertia, spring damping, and visual hierarchy, or does it feel sterile and robotic?
