# Universal AI Engineering & Design Skill Suite (Layer-First Standard)

> **Author**: Youssef Ashraf & Google DeepMind / Codex Engineering Standards  
> **Target Framework**: Universal Agent Skills Open Standard (Codex, Claude Code, Gemini CLI, Cursor, ChatGPT)  
> **Philosophy**: Layer-First Architecture, Tool-Agnostic Intelligence, Design-System DNA, Strict Zero-Leak Security.

---

## 1. Executive Summary & Paradigm Shift

Traditional AI prompts and skills are fragile because they tightly couple **framework syntax** (e.g., Laravel 11, Next.js 15, WordPress) with **core engineering evaluation**. 

This suite refactors the entire skill topology into **architectural layers** equipped with auto-detection lenses, design system skeletons, and cognitive inquiry protocols. Each skill is 100% portable across any LLM or coding agent.

```
dev/
├── README.md                              — System Manifesto, Global Matrix & Execution Protocols
├── ARCHITECTURE.md                        — Staff-Engineer Mental Models, Decision Trees & Diagnostics
└── skills/
    ├── frontend/                          — Client-side runtime, DOM/VDOM, a11y, CWV, hydration
    │   ├── frontend-review/               — Universal Frontend PR & Code Auditor (React/Vue/Svelte/Next/etc)
    │   └── technical-seo-geo-audit/       — Technical SEO & Generative Engine Optimization (GEO)
    ├── backend/                           — Server runtimes, DB query optimization, API contract, authz
    │   └── backend-review/                — Universal Backend PR Auditor (PHP/Node/Python/Go/Rust/Ruby)
    ├── design/                            ← The Vibe Engineering & Design System Engine
    │   └── design-implement/              — From abstract idea/mockup to living, accessible UI
    └── shared/                            — Cross-cutting autonomous pipelines
        ├── pre-push-review/               — Local gatekeeper prior to git push (Zero-Leak Policy)
        ├── comment-cleanup/               — In-place documentation & comment refactorer
        ├── delegate/                      — Multi-CLI cross-delegation router (Claude/Codex/Cursor/Gemini)
        ├── project-report/                — Comprehensive repository topography & AST mapper
        └── task-intake/                   — Cognitive triage, question formulation & skill router
```

---

## 2. Global Skills Matrix

| Layer | Skill Name | Primary Scope | Inspection Vectors | Key Deliverables |
| :--- | :--- | :--- | :--- | :--- |
| **Frontend** | `frontend-review` | React, Vue, Svelte, Angular, Solid, Vanilla, Next.js, Nuxt, Astro | Security (XSS, CSP, secret bundles), CWV (LCP/INP/CLS), Hydration, A11y (WCAG 2.2 AA), Clean Code | `PR_REVIEW.md` with line-by-line diff verdicts |
| **Frontend** | `technical-seo-geo-audit` | DOM SSR, Schema.org JSON-LD, Robots, Canonical, AI Crawlers (Perplexity, SGE, Claude) | Discoverability, Generative Answer Engine parsing, Core Web Vitals, Structured Data completeness | `SEO_GEO_AUDIT_REPORT.md` with action plan |
| **Backend** | `backend-review` | Laravel, Node/Express/Nest, Django/FastAPI, Go Gin/Fiber, Spring, Ruby on Rails | Authz/Authn, SQLi/Mass Assignment/SSRF, N+1 & DB Indexes, REST/GraphQL Contracts, Layering & ACID | `PR_REVIEW.md` with reproducible failure trees |
| **Design** | `design-implement` | Mockups, Wireframes, Figma specs, Vibe references → Production Tailwind/CSS UI | Material 3, Apple HIG, Carbon, Polaris, Stripe, Base Web, GSAP/Lenis Motion, Physics, Color Tokens | `DESIGN_SPEC.md`, Production UI Code, `DESIGN_REVIEW.md` |
| **Shared** | `pre-push-review` | Uncommitted local working tree or staged git diff | Blocker triage, Secret detection, Lint/Test gate, Code hygiene score (0–100) | `PRE_PUSH_REPORT.md` (Pass / Warn / Fail) |
| **Shared** | `comment-cleanup` | Stale comments, commented-out dead code, redundant inline chatter | TSDoc, PHPDoc, GoDoc, JSDoc standardization; removal of noise while preserving intent | Cleaned source code in-place |
| **Shared** | `delegate` | Cross-tool orchestration | Task routing to specialized CLIs (Codex, Cursor, Gemini, Claude, Aider) with pristine context | Delegated process status & output summary |
| **Shared** | `project-report` | Full codebase analysis | Directory tree, file taxonomy, AST component dependency map, architecture summary | `PROJECT_REPORT.md` with component inventory |
| **Shared** | `task-intake` | Inbound task analysis & Socratic clarification | Task alignment verification, requirement disambiguation, multi-choice probing | `TASK_SOLUTION.md` and routed skill execution |

---

## 3. The Design System & Vibe Engineering Matrix

When implementing or reviewing design, the skills enforce a strict separation between **Structural Skeletons** and **Vibe Skins**:

```
+-----------------------------------------------------------------------------------+
|                            THE VIBE ENGINE ARCHITECTURE                           |
+-----------------------------------------------------------------------------------+
|  1. SKELETON (The Rules of Gravity)                                               |
|     - Spatial Math: 4pt/8pt sub-grid system. Strict spacing tokens (2/4/8/12/16/24/32)|
|     - Typography Scale: Modular scale (1.250 Major Third or 1.333 Perfect Fourth) |
|     - Accessibility Baseline: WCAG 2.2 AA (4.5:1 contrast, 48px touch targets)   |
|     - Component Primitives: Accessible Headless (Radix, React Aria, Ark UI)       |
+-----------------------------------------------------------------------------------+
|  2. SYSTEM DNA (The Archetype)                                                    |
|     - Apple HIG: Frosted vibrancy, subtle 1px specular borders, SF Pro typography |
|     - Stripe Elements: Razor-sharp micro-radii (4-6px), sub-pixel indigo glows    |
|     - IBM Carbon: High-density data grids, monochrome dark slate, square terminals|
|     - Shopify Polaris: Merchant workflow clarity, high-contrast action banners    |
|     - Uber Base Web: Bold brutalist contrast, chunky black/white typography       |
|     - Google Material 3: Dynamic tonal palettes, elevation via tonal fill & tint  |
+-----------------------------------------------------------------------------------+
|  3. VIBE SKIN (The Atmospheric Layer)                                             |
|     - Micro-Interactions: Spring physics (stiffness: 400, damping: 28), stagger   |
|     - Organic Fluidity: Canvas 2D sinusoidal text waves, noise texture overlays   |
|     - Kinetic Lighting: Radial cursor-following gradient ambient illumination     |
|     - Smooth Kinetic Inertia: Lenis smooth scroll coupled with GSAP ScrollTrigger |
+-----------------------------------------------------------------------------------+
```

---

## 4. How to Execute Across Multiple AI Environments

### 1. In Codex / Gemini CLI / Claude Code
Invoke the skill directly or point the agent to the folder. The skill detects the stack automatically via directory inspection and applies the corresponding rubric.

### 2. In ChatGPT / Claude Web (System Prompt or Project Instructions)
Paste the contents of `SKILL.md` along with the referenced files in `references/` into your Custom Instructions or System Prompt. The model will adopt the persona of a Google Staff Engineer with 10+ years of production experience.

### 3. In Standalone Local Audits
Follow the phase workflow defined in each skill:
1. **Phase 0**: Input & Scope Resolution
2. **Phase 1**: Stack Auto-Discovery & Dependency AST Analysis
3. **Phase 2**: Trust Boundary & Critical Path Tracing
4. **Phase 3**: Safe Non-Destructive Validation & Lints
5. **Phase 4**: Layer-Specific Security / Correctness Audit
6. **Phase 5**: Performance, Latency & Data-flow Audit
7. **Phase 6**: Clean Code, Typing & Maintainability Review
8. **Phase 7**: Deliverable Synthesis (`PR_REVIEW.md` or `DESIGN_SPEC.md`)