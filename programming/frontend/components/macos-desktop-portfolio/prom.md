---
name: macos-desktop-portfolio
description: React/shadcn UI component prompt: macOS Desktop Portfolio Template. Use when the user needs this component or a similar UI pattern.
type: component
category: programming/frontend/components/macos-desktop-portfolio
---

# macOS Desktop Portfolio Template

Reference template: [21st.dev/@alanagoyal/templates/macos-desktop-portfolio](https://21st.dev/@alanagoyal/templates/macos-desktop-portfolio)

## Component Architecture & Layout
- **Desktop Shell:** Full-viewport (`100dvh`) container with top menu bar, draggable/focusable window frames, and bottom magnification dock.
- **Window Controls:** Traffic-light window actions (close, minimize, expand), keyboard focus ring, and z-index stacking on active window click.
- **Responsive Fallback:** Collapse multi-window desktop layout into a stacked tab/sheet navigation on viewports under `768px`.
- **Accessibility:** Ensure every dock icon and window control has an `aria-label` and supports keyboard navigation (`Tab`, `Escape` to close active window).
