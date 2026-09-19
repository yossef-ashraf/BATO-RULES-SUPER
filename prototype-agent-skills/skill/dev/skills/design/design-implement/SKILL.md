---
name: design-implement
description: Elite, tool-agnostic Design Engineering skill for transforming abstract ideas, wireframes, mockups, or design system tokens into breathtaking, high-performance, fully accessible production UI (React, Tailwind CSS, Framer Motion/GSAP, Canvas 2D). Integrates Material 3, Apple HIG, Stripe Elements, IBM Carbon, Polaris, and Uber Base Web archetypes with the Vibe Design Framework (Skeleton vs Skin). Produces DESIGN_SPEC.md, production components, and DESIGN_REVIEW.md.
license: MIT
metadata:
  author: Youssef Ashraf & Google DeepMind / Codex Standards
  version: "2.0.0"
---

# Universal Design Engineering & Vibe Implementation

Transform any visual concept, screenshot, wireframe, or brand brief into world-class, production-grade user interfaces with unmatched aesthetic polish, mathematical spatial rhythm, and robust architectural integrity.

---

## Phase 0: The Socratic Design Intake (Designer Inquiry)

Before writing any code or tokens, invoke the **Designer Inquiry Protocol** (see `references/DESIGNER_INQUIRY_METHODOLOGY.md`):
1. **Core Problem & User Mental Model**: What emotional and functional task is the user accomplishing?
2. **Design System Archetype Selection**:
   - **Hyper-Crafted / Sleek / Luxury** -> Apple HIG + Stripe Elements
   - **Tech / Monochrome / Brutalist** -> Uber Base Web
   - **Enterprise / Dense Analytics / Fintech** -> IBM Carbon + Microsoft Fluent 2
   - **E-Commerce / Conversion Funnels** -> Shopify Polaris + Stripe Elements
   - **Fluid / Dynamic / Cross-Platform** -> Google Material 3
3. **Responsive Breakpoints & Touch Ergonomics**: Desktop (1440px+), Tablet (768–1024px), Mobile (<640px with 48px touch targets).
4. **Motion Personality & Physics**: Natural spring physics, staggered entrance sequences, or subtle micro-transitions?
5. **Dark/Light Mode Contrast & Atmosphere**: Specular borders, subtle glass refraction, or high-contrast opaque elevation?

---

## Phase 1: The Design Token Specification

Synthesize design tokens into a structured `DESIGN_SPEC.md` based on [assets/DESIGN_SPEC_TEMPLATE.md](assets/DESIGN_SPEC_TEMPLATE.md):
- **Spatial Scale**: Strict 4pt/8pt sub-grid system (`4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`, `64px`, `96px`).
- **Typography Matrix**: Modular scale (1.250 Major Third or 1.333 Perfect Fourth) with balanced line-heights and letter-spacing (`tracking-tight` for display headings, `tracking-normal` for body).
- **Color Geometry**: Semantic tokens (`--bg-primary`, `--bg-surface`, `--text-primary`, `--text-muted`, `--border-subtle`, `--accent-glow`).
- **Elevation & Lighting**: Ambient shadow vs directional specular highlight (1px inside ring `rgba(255, 255, 255, 0.08)` for dark luxury surfaces).

---

## Phase 2: Component Architecture & Skeleton

1. **Headless Accessibility Primitive**: Build atop accessible headless foundations (Radix UI, React Aria, Ark UI, shadcn/ui).
2. **Atomic Decomposition**:
   - **Atoms**: Typography, Buttons, Badges, Input fields, Specular Cards, Icons.
   - **Molecules**: Form groups, Search bars, Filter chips, Stat cards.
   - **Organisms**: Navbars, Hero sections, Interactive grids, Data tables, Modals.
   - **Templates / Layouts**: Responsive shell, sidebar, smooth scroll container.

---

## Phase 3: The "Vibe Engineering" Layer (Atmospheric Polish)

Inject life and soul into the interface without degrading performance (see `references/VIBE_DESIGN_FRAMEWORK.md`):
- **Micro-Interactions**: Hover scale (`scale(1.02)`), active press (`scale(0.98)`), spring-driven tab pill indicators.
- **Lighting & Depth**: Cursor-following ambient radial glows (`--mx`, `--my`), subtle backdrop blur (`backdrop-blur-md`), specular top edges.
- **Organic Motion**: GSAP timelines, Lenis inertial smooth scroll, ScrollTrigger batch reveals, Canvas 2D wave text renderers, subtle noise texture overlays (2.5% opacity).
- **Reduced Motion Guard**: Always respect `@media (prefers-reduced-motion: reduce)` with instant fallback transitions.

---

## Phase 4: Implementation Verification & Visual Review

Audit the resulting code against [references/VISUAL_REVIEW.md](references/VISUAL_REVIEW.md) and [references/ACCESSIBILITY.md](references/ACCESSIBILITY.md):
- [ ] Visual Hierarchy & Optical Balance: Does the eye naturally flow to the primary CTA?
- [ ] Fluid Resizing: Does layout survive from 320px mobile to 3840px 4K without text collisions?
- [ ] 60 FPS Performance: No layout thrashing or unnecessary re-renders during animations.
- [ ] Accessibility: WCAG 2.2 AA color contrast, full keyboard focus rings, screen reader labels.

Output the final review to `DESIGN_REVIEW.md` using [assets/DESIGN_REVIEW_TEMPLATE.md](assets/DESIGN_REVIEW_TEMPLATE.md).
