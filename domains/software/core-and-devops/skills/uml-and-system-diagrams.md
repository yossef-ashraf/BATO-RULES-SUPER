---
name: uml-and-system-diagrams
description: How to design, read, and generate UML diagrams (Use Case, Activity, Component, Class), ERDs, API/Database Architectural Floorplans, Interactive Codebase Floorplans, and Operational Playbooks.
---

# UML, ERD & Architectural Diagrams

This skill explains **when to use**, **how to read**, and **how to build** the core software engineering diagrams and system maps—and which generator in BATO (`archify`, `floorplan`, or Mermaid/HTML) produces each one.

---

## 1. Which Diagram Should You Use?

| Goal | Diagram Type | Tool / Output in BATO |
|---|---|---|
| Show **who** uses the system and **what actions** they perform | **UML Use Case Diagram** | Mermaid / HTML-SVG / Excalidraw |
| Show **step-by-step workflow**, branches, and parallel flows | **UML Activity Diagram** | `archify` (`workflow`) or Mermaid |
| Show **modules, services, interfaces**, and how they wire together | **UML Component Diagram** | `archify` (`architecture`) or Mermaid |
| Show **domain classes, attributes, methods**, and OOP relationships | **UML Class Diagram** | `archify` (`class`) or Mermaid |
| Show **database tables, columns, data types, PK/FK** | **ERD (Entity-Relationship Diagram)** | `archify` (`erd`) or DBML/Mermaid |
| Show **API endpoints as rooms, auth as doors, DB as warehouse** | **API & DB Architectural Floorplan** | Custom HTML/RTL Blueprint |
| Map an **entire existing codebase** (files, routes, imports, lines) | **Interactive Codebase Floorplan** | `floorplan` (`floorplan/index.html`) |
| Document **editable fields, rules, and API response contracts** | **Operational Playbook / Field Card** | Markdown / HTML / PDF |

---

## 2. The 4 Core UML Diagrams (How They Work & How to Build Them)

### A. Use Case Diagram (مخطط حالات الاستخدام)
* **What it shows:** The functional scope of a system from the user's perspective—who interacts with it and what goals they achieve.
* **Building blocks:**
  * **Actors** (stick figures / external roles, e.g., *Customer*, *Admin*, *Payment Gateway*): live *outside* the system box.
  * **System Boundary** (rectangle): encloses everything the software itself is responsible for.
  * **Use Cases** (ovals): verb-noun phrases representing a complete goal (e.g., *Place Order*, *Create Cart*, *Export Abandoned Checkouts*).
  * **Relationships:**
    * **Association** (solid line): connects an Actor to a Use Case.
    * **`<<include>>`** (dashed arrow): a base use case *always* runs another use case (e.g., *Checkout* `<<include>>` *Verify Stock*).
    * **`<<extend>>`** (dashed arrow): an *optional/conditional* behavior (e.g., *Apply Coupon* `<<extend>>` *Checkout*).
* **How to build it:**
  1. List all human roles and external systems (Actors).
  2. Draw the System Boundary rectangle.
  3. List every user goal as an oval inside the boundary.
  4. Connect actors to their goals, then factor out shared mandatory steps with `<<include>>` and optional steps with `<<extend>>`.

### B. Activity Diagram (مخطط النشاط / سير العمل)
* **What it shows:** Dynamic control flow and business logic—how a process moves from start to finish, including conditions and parallel work.
* **Building blocks:**
  * **Initial Node** (filled black circle) and **Final Node** (bull's-eye circle).
  * **Action / Activity** (rounded rectangle): a single step (e.g., *Validate Product & Variation*).
  * **Decision / Merge** (diamond): branches based on a guard condition (`[token missing]` -> `404`, `[converted]` -> `422`).
  * **Fork / Join** (thick bar): splits into parallel threads and synchronizes them back.
  * **Swimlanes** (vertical/horizontal columns): group actions by who owns them (*Storefront*, *API*, *Queue Worker*, *Database*).
* **How to build it:**
  1. Pick one business process (e.g., *Create or Update Open Cart*).
  2. Identify the swimlanes (roles or layers).
  3. Trace the happy path from Start to End, then add Decision diamonds for every error/edge branch.
  4. Use `archify` (`workflow`) or Mermaid `flowchart TD` to render it.

### C. Component Diagram (مخطط المكونات)
* **What it shows:** High-level structural architecture—how independent modules, packages, or services are wired together through contracts.
* **Building blocks:**
  * **Component** (rectangle with component icon / `<<component>>` stereotype): a replaceable unit (e.g., *Carts Controller*, *Auth Middleware*, *MySQL Repository*, *Mail Service*).
  * **Provided Interface ("Lollipop" — circle on a stick):** what API/contract the component exposes to others.
  * **Required Interface ("Socket" — half-circle):** what contract the component needs from another component.
  * **Port** (small square on the component border): explicit interaction point.
  * **Dependency** (dashed arrow): component A depends on component B.
* **How to build it:**
  1. Group files/classes into cohesive subsystems (e.g., *Storefront API*, *Admin API*, *Cart Rules Engine*, *Database Layer*).
  2. Define the public interface each subsystem provides and what it requires.
  3. Connect matching Provided/Required interfaces and verify there are no circular dependencies.
  4. Use `archify` (`architecture`) to generate an interactive, validated component map.

### D. Class Diagram (مخطط الفئات)
* **What it shows:** Static object-oriented / domain model structure—classes, their properties, methods, and how they relate.
* **Building blocks:**
  * **Class Box** (3 compartments): Name -> Attributes (`visibility name: type`) -> Methods (`visibility name(params): returnType`).
  * **Visibility:** `+` Public, `-` Private, `#` Protected, `~` Package.
  * **Relationships & Multiplicity (`1`, `0..1`, `0..*`, `1..*`):**
    * **Association** (solid line): general link (`Customer` — `AbandonedCheckout`).
    * **Aggregation** (hollow diamond): "has-a" where parts can exist independently.
    * **Composition** (filled diamond): strong "owns-a" lifecycle (`Order` ◆— `OrderItem`; deleting the order deletes its items).
    * **Inheritance / Generalization** (hollow triangle arrow): "is-a" (`AdminUser` ─▷ `User`).
    * **Realization / Implementation** (dashed hollow triangle): class implements an interface.
* **How to build it:**
  1. Extract nouns from the domain (e.g., `Cart`, `CartItem`, `Product`, `Variation`, `GiftRule`).
  2. Add typed attributes and domain methods (e.g., `createCart()`, `updateCart()`).
  3. Connect classes with Composition/Aggregation/Association and label multiplicities.
  4. Use `archify` (`class`) or Mermaid `classDiagram`.

---

## 3. Database ERD (Entity-Relationship Diagram)

* **What it shows:** Physical database tables, primary keys (`PK`), foreign keys (`FK`), column data types (`bigint`, `varchar(255)`, `int`, `decimal(10,2)`, `timestamp`), nullability (`NN`), and cardinality (`1:1`, `1:N`, `M:N`).
* **How to build it cleanly:**
  1. Group tables by functional domain (e.g., *Catalog*: `products`, `product_variations`; *Promotions*: `promotion_types`, `gifts`, `gift_rules`; *Orders*: `orders`, `order_items`).
  2. Resolve `M:N` relationships with explicit junction tables (e.g., `product_options`, `variation_options`).
  3. Mark every `PK`, `FK` (with target `table.column`), `NN` (Not Null), and soft-delete columns (`deleted_at`).
  4. Use `archify` (`erd`) for validated, domain-banded HTML ERDs.

---

## 4. API & Database Architectural Floorplan (Building Metaphor)

A **human-readable architectural blueprint** (ideal for onboarding and Arabic/English team alignment) that maps an API module like a building floorplan:
* **Wings (الأجنحة):** Route groups separated by audience (e.g., *Storefront Wing* `/api/carts` vs. *Admin Wing* `/api/admin/carts`).
* **Doors (الأبواب):** Authentication, rate-limiting, and permission middlewares (`JWT`, `Optional Auth + 30 req/min`, `AdminMiddleware`, `view abandoned checkouts`).
* **Rooms (الأوض / الغرف):** Individual endpoints (`W-01`, `W-02`, `A-01`), each showing:
  * HTTP Method + Path + Read/Write badge
  * Step-by-step behavior & status codes (`404`, `422`)
  * Backing controller/service method (`createCart()`, `updateCart()`)
* **Corridor (الممر):** Cross-cutting invariants (e.g., *all rooms scope carts to the URL's `{country}`*).
* **Warehouse (المخزن):** Database tables, key columns, and storage rules (e.g., *prices stored as sent by frontend; statuses are `pending` or `converted` only*).

---

## 5. Interactive Codebase Floorplan (`floorplan` Skill)

Unlike a hand-drawn diagram, **`floorplan`** (`domains/software/core-and-devops/skills/floorplan/SKILL.md`) **scans an actual repository** (or plans from a PRD) to produce a self-contained `floorplan/index.html` node graph:
* **Overview & Metrics:** Total files, lines of code, and endpoints.
* **Systems Sidebar:** Groups files into human-readable subsystems (e.g., *Storefront carts*, *Admin open carts*, *Cart rules*, *Saved carts*, *Doors and country*, *Background work*, *Tests*) plus **Outside Services** (e.g., *MySQL database*).
* **Interactive Flows & Zoom:** Shows imports and HTTP call edges between frontend, backend, and database.
* **How to run:** `/bato-arch map this codebase` (uses `node <floorplan-dir>/scripts/...`).

---

## 6. Operational Playbook & Field Reference Card

For non-engineers, operators, or SEO/content teams interacting with an API or CLI:
1. **What to change:** Minimal required parameters (`type`, `id`, `en / ar`).
2. **Fields table:** Columns for *Field*, *Where it applies*, and *Validation Rule* (e.g., `metaTitle`: 10–70 chars, best under 60; `slug`: letters, numbers, `-` and `_` only).
3. **Contract / How to know it worked:** Exact success (`"isError": false`) and failure (`"isError": true`) shapes.
4. **Hard Safety Rules:** 3–5 non-negotiable rules (e.g., never change a slug without approval; never share tokens).

See [`domains/software/core-and-devops/references/diagram-examples-and-patterns.md`](../references/diagram-examples-and-patterns.md) for concrete annotated examples of all patterns.
