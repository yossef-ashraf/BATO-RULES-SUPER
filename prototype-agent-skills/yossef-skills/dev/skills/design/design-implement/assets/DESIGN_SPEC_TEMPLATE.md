# Design Specification: [Component / Feature Name]

## 1. Architectural Overview & Archetype
- **Design Archetype**: `[Apple HIG | Stripe Elements | IBM Carbon | Polaris | Uber Base Web | Material 3]`
- **Target Vibe**: `[e.g. Obsidian Luxury / Minimalist High-Density / Fluid Dynamic]`
- **Core User Flow**: `[Brief description]`

---

## 2. Design Token System
- **Spatial Grid**: Strict 4pt/8pt scale.
- **Typography Scale**:
  - Primary Font: `[e.g. Inter / Geist / SF Pro / Outfit]`
  - Modular Scale: `1.250 (Major Third)`
- **Color Palette**:
  - `--bg-primary`: `[#HEX]`
  - `--bg-surface`: `[#HEX]`
  - `--text-primary`: `[#HEX]`
  - `--accent`: `[#HEX]`
- **Elevation & Lighting**: `[Specular 1px highlight / Glassmorphism / Flat Tonal]`

---

## 3. Component Inventory & Anatomy
| Component | Type | Responsibility | Props / State |
| :--- | :--- | :--- | :--- |
| `HeroCard` | Organism | Main value proposition & CTA | `title`, `subtitle`, `onAction` |
| `SpecularButton` | Atom | Tactile primary interactive button | `variant`, `isLoading`, `children` |

---

## 4. Interaction & Motion Physics
- **Hover Transitions**: `150ms cubic-bezier(0.16, 1, 0.3, 1)`
- **Scroll Orchestration**: `GSAP ScrollTrigger / Lenis smooth scroll`
- **Reduced Motion Fallback**: Instant opacity crossfade.
