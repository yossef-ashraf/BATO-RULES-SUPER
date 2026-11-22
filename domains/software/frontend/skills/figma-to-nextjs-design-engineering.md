---
name: figma-to-nextjs-design-engineering
description: End-to-end Design Engineering workflow for turning Figma designs into pixel-accurate, accessible, responsive, token-driven Next.js + React + TypeScript + Tailwind CSS + shadcn/ui + Radix UI components with all 5 UX states.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: domains/software/frontend
---

# Design Engineering: Figma → Next.js + Tailwind + shadcn/ui

Bridge **UI/UX Design** and **Software Engineering** so every shipped screen matches the design system, behaves cleanly across devices, handles every UX edge state, and stays effortless to maintain.

---

## 1. Design-to-Code Workflow (5 Steps, Zero Guesswork)

### Step 1 — Audit Design Tokens Before Writing JSX
Never hardcode raw hex codes (`#E8734A`) or arbitrary pixel spacings (`mt-[13px]`) when a token belongs in the system:
1. Map Figma **Variables** (Color, Typography, Spacing, Radius, Shadow) 1:1 to CSS custom properties (`:root` / `.dark`) and Tailwind semantic tokens (`bg-surface`, `text-foreground`, `text-muted-foreground`, `border-border`, `bg-primary`).
2. Verify typography scale (`font-family`, `font-size`, `line-height`, `letter-spacing`, `font-weight`) and ensure RTL/Arabic font pairing & logical properties (`ps-*`, `pe-*`, `ms-*`, `me-*`, `text-start`) when Arabic is supported.
3. Reuse existing tokens in the repo before creating new ones.

### Step 2 — Decompose into Reusable Primitives & Variants
Inspect Figma **Components & Variants** and translate them into composable React primitives:
- Use **Radix UI** / **shadcn/ui** for complex accessible behaviors (Dialog, Dropdown, Tabs, Popover, Select, Tooltip, Toast) — never re-invent focus trapping, Escape-key handling, or ARIA keyboard loops by hand.
- Model Figma variants (`size`, `variant`, `state`) cleanly using **`class-variance-authority` (`cva`)** + `tailwind-merge` (`cn()`):

```tsx
const badgeVariants = cva(
  'inline-flex items-center rounded-full font-medium transition-colors',
  {
    variants: {
      variant: {
        neutral: 'bg-muted text-muted-foreground',
        success: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
        danger: 'bg-destructive/15 text-destructive',
      },
      size: {
        sm: 'px-2 py-0.5 text-xs',
        md: 'px-2.5 py-1 text-sm',
      },
    },
    defaultVariants: { variant: 'neutral', size: 'md' },
  },
);
```

### Step 3 — Translate Figma Auto Layout to Responsive CSS
- **Auto Layout Horizontal/Vertical** → `flex flex-row` / `flex flex-col` with explicit `gap-*` (never sibling margin hacks!).
- **Hug Contents / Fill Container / Fixed** → `w-fit` / `flex-1 min-w-0` / `w-[...]` or `max-w-*`.
- **Always add `min-w-0` on flex children containing truncatable text** (`truncate` / `line-clamp-*`) so long titles/emails/Arabic strings never blow out the grid!
- **Mobile-first responsive engineering:** Design breaks cleanly across `375px` (mobile), `768px` (tablet), `1280px` (laptop), and `1440px+` (wide desktop) with zero horizontal scroll (`overflow-x`).

### Step 4 — Engineer ALL 5 UX States (Never Ship Happy-Path-Only UI)
Figma mockups often show only the ideal filled state. A Design Engineer **always** ships all 5 states cleanly:

| State | Requirement |
|---|---|
| **1. Default / Populated** | Accurate visual hierarchy, spacing, truncation on long text, realistic data density. |
| **2. Loading** | Layout-matched `<Skeleton />` (zero CLS layout shift!) or button pending spinner with `disabled` + `aria-busy="true"`. |
| **3. Empty** | Helpful empty state explaining *why* it is empty + clear primary CTA to create the first item (or reset active filters). |
| **4. Error** | Human-readable error banner/state (never raw stack traces or blank white screens) + explicit **Retry** or recovery action. |
| **5. Interactive & A11y** | Distinct `hover`, `active`, `disabled`, and keyboard `focus-visible:ring-2` states on every interactive element. |

### Step 5 — Micro-Interactions, Accessibility & Pixel Audit
- **Motion discipline:** Keep transitions fast and purposeful (`150ms–250ms`, GPU-composited `transform`/`opacity` only) and respect `prefers-reduced-motion`.
- **Accessibility (WCAG 2.1 AA):**
  - Semantic HTML first (`<button>` for actions, `<a>`/`<Link>` for navigation, proper heading hierarchy `h1` → `h2` → `h3`).
  - Color contrast ≥ `4.5:1` for normal text, `3:1` for large text and UI controls.
  - Every icon-only button has an `aria-label`; every input has an associated `<label>` and `aria-describedby` for validation errors.
  - Full keyboard operability (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`, arrow keys in menus/tabs).
  - Minimum touch target `44×44px` on mobile controls.

---

## 2. Pixel-Perfect Verification Loop

Before handing off or opening a PR for any UI task:
1. Compare rendered UI side-by-side against Figma at **Desktop (`1440px`)**, **Laptop (`1280px`)**, and **Mobile (`375px`)**.
2. Stress-test with **extreme content**: 1-word label, 120-character title, 0 items, 50 items, missing avatar/image, slow API, failed API (`500`).
3. Navigate the entire screen using **keyboard only** (no mouse).
4. Check Console & Network tabs: zero React hydration warnings, zero missing-key warnings, zero 404 assets.

---

## 3. Related Skills to Combine

- Visual critique & design systems: [`../../../design/skills/design-systems.md`](../../../design/skills/design-systems.md) + [`../../../design/skills/design-tokens.md`](../../../design/skills/design-tokens.md)
- Figma MCP & extraction: [`../../../design/skills/figma-mcp-mapping.md`](../../../design/skills/figma-mcp-mapping.md) + [`../../../design/skills/design-to-dev-handoff.md`](../../../design/skills/design-to-dev-handoff.md)
- Arabic & RTL layout: [`../../../design/skills/rtl-arabic.md`](../../../design/skills/rtl-arabic.md)
- Ready 21st.dev components: [`../../ui-21st-dev/SKILL.md`](../../ui-21st-dev/SKILL.md)
- E2E & visual/a11y testing: [`../../testing/skill.md`](../../testing/skill.md)
