# The Elite Designer Inquiry Methodology

> **Purpose**: How a world-class Staff Designer & Engineer interrogates requirements before writing a single line of layout code.

---

## 1. The 8 Socratic Probing Dimensions

When presented with any design task, interrogate the problem across these 8 dimensions:

### 1. The Emotional Intent (The Vibe)
- What should the user feel within the first 500 milliseconds?
  - *Calm & Effortless?* -> Spacious padding, soft neutral tones, minimal noise.
  - *Elite & Prestigious?* -> Deep obsidian backgrounds, gold/champagne accents, specular highlights.
  - *High-Velocity & Technical?* -> Monospaced metrics, crisp sharp borders, high data density.

### 2. Information Hierarchy & The Visual Hero
- What is the ONE single primary action or takeaway on this screen?
- Is everything else ruthlessly subordinate to this primary element?

### 3. Edge States & Boundary Reality
- What does this look like with 0 items? (Empty state illustration / action prompt).
- What does this look like with 1 item? (Does the grid collapse awkwardly?).
- What does this look like with 10,000 items? (Pagination, infinite scroll, virtualized list).
- What does this look like when the user's name is 65 characters long? (Ellipsis vs wrap).
- What does this look like during network loading? (Shimmer skeleton vs spinner).
- What does this look like on a 500 Server Error? (Actionable retry button).

### 4. Spatial Geometry & Mathematical Rhythm
- Are all paddings, margins, and gaps strict multiples of 4px / 8px?
- Does typography maintain a consistent modular ratio across heading levels?

### 5. Tactile Feedback & Interaction Physics
- What happens on `:hover`, `:active`, `:focus-visible`, and `:disabled`?
- Is there micro-haptic visual feedback (subtle scale, border illumination)?

### 6. Responsive Ergonomics & Touch Geometry
- On mobile devices, is the primary action within the natural thumb zone (bottom 40% of screen)?
- Are touch targets at least 48x48px with proper spacing to prevent mis-taps?

### 7. Accessibility (A11y) Non-Negotiables
- Is color contrast >= 4.5:1 for all text?
- Can the entire workflow be completed solely using the `Tab`, `Enter`, `Space`, and `Arrow` keys?
- Does screen reader narration convey current status and state changes?

### 8. Performance Budget & Frame Rate
- Will this layout maintain 60–120 FPS on a mid-tier mobile device?
- Are CSS transitions GPU-accelerated (`transform`, `opacity`) rather than layout-triggering (`width`, `height`, `top`)?
