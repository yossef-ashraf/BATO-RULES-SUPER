# Design Accessibility & Inclusive Ergonomics

---

## 1. Color Contrast Requirements
- **Normal Body Text**: Minimum 4.5:1 contrast against background.
- **Large Headlines (>=24px)**: Minimum 3.0:1 contrast against background.
- **UI Components & Borders**: Minimum 3.0:1 contrast against adjacent background.

---

## 2. Motion Accessibility
- Always wrap animations in a reduced motion query:
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```
