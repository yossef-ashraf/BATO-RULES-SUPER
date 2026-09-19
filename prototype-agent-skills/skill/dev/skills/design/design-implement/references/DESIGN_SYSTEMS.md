# Global Design Systems Reference & Archetype Taxonomy

> **Philosophy**: Master-level designers do not reinvent standard wheels; they select the optimal architectural design system for their domain, extract its structural skeleton, and overlay a bespoke aesthetic "Vibe".

---

## 1. Google Material Design 3 (M3)
- **Official Portal**: [m3.material.io](https://m3.material.io/)
- **Core Archetype**: *Dynamic, Fluid, Adaptive, Cross-Platform.*
- **Signature Elements**:
  - Dynamic color generation from a single seed color (Tonal Palettes).
  - Elevation expressed through tonal surface color tinting rather than harsh drop shadows.
  - Generous pill shapes (`rounded-full`), floating action buttons (FAB), fluid ripple feedback.
- **Best Suited For**: Cross-platform web/mobile applications, productivity tools, content-heavy apps requiring organic theme adaptability.

---

## 2. Apple Human Interface Guidelines (HIG)
- **Official Portal**: [developer.apple.com/design](https://developer.apple.com/design/)
- **Core Archetype**: *Clean, Premium, Hyper-Polished, Spatial & Vibrancy.*
- **Signature Elements**:
  - Frosted glass vibrancy (`backdrop-filter: blur(20px)` with semi-transparent surfaces).
  - Continuous curvature (Squircle / Apple corner radius smoothing).
  - 1px hairline specular borders (`rgba(255,255,255,0.1)` on dark, `rgba(0,0,0,0.06)` on light).
  - Typography hierarchy driven by SF Pro font metrics and precise optical weights.
- **Best Suited For**: Consumer luxury products, audio/creative tools, high-end SaaS applications aiming for native macOS/iOS feel.

---

## 3. Stripe Elements & Design Language
- **Official Portal**: [stripe.com/elements](https://stripe.com/elements)
- **Core Archetype**: *Developer-Centric, Ultra-Crisp, High-Conversion Financial Elegance.*
- **Signature Elements**:
  - Ultra-sharp micro-radii (4px–6px).
  - Micro-contrast typography with balanced tabular numbers (`font-variant-numeric: tabular-nums`).
  - Subtle glowing focus rings (`box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2)`).
  - Instant micro-transitions on interactive states (150ms cubic-bezier).
- **Best Suited For**: Fintech, checkout funnels, developer documentation, billing portals, high-trust transactional interfaces.

---

## 4. IBM Carbon Design System
- **Official Portal**: [carbondesignsystem.com](https://carbondesignsystem.com/)
- **Core Archetype**: *Dense, Scientific, High-Data Complexity, Enterprise Precision.*
- **Signature Elements**:
  - High-density data tables, monospaced data alignment, 2px square accents.
  - Dark slate monochrome palettes (Gray 100, Gray 90, Gray 80) with high-contrast electric blue accents.
  - Zero decorative fluff: Every pixel serves information discovery.
- **Best Suited For**: Analytics dashboards, security operations centers (SOC), cloud infrastructure management, developer telemetry.

---

## 5. Microsoft Fluent UI 2
- **Official Portal**: [fluent2.microsoft.design](https://fluent2.microsoft.design/)
- **Core Archetype**: *Enterprise Productivity, Accessibility-First, Multi-Window Ergonomics.*
- **Signature Elements**:
  - Acrylic and Mica material layers providing subtle depth.
  - Standardized command bars, ribbon navigation, and keyboard shortcut indicators.
  - Rigid WCAG AAA contrast compliance and extensive screen reader annotations.
- **Best Suited For**: Large-scale B2B SaaS, document management systems, collaborative workspace tools.

---

## 6. Shopify Polaris
- **Official Portal**: [polaris.shopify.com](https://polaris.shopify.com/)
- **Core Archetype**: *Merchant-First, Pragmatic, Action-Oriented Commerce.*
- **Signature Elements**:
  - Prominent banner alerts (Info, Success, Warning, Critical) with clear call-to-actions.
  - Standardized order/inventory timeline components and structured summary cards.
  - Clean card-based separation with clear visual hierarchy between settings and operational data.
- **Best Suited For**: E-commerce admin dashboards, logistics portals, inventory trackers, store builders.

---

## 7. Uber Base Web
- **Official Portal**: [baseweb.design](https://baseweb.design/)
- **Core Archetype**: *Bold, High-Contrast, Neo-Brutalist Minimalism.*
- **Signature Elements**:
  - Pure monochrome black & white foundations with sharp geometric typography.
  - Chunky, tactile button hit-boxes and zero-radius or minimal-radius borders.
  - Hyper-responsive execution designed for extreme legibility under harsh sunlight or on-the-go mobile usage.
- **Best Suited For**: Transportation apps, modern urban lifestyle brands, minimalist portfolio sites, tech-forward platforms.
