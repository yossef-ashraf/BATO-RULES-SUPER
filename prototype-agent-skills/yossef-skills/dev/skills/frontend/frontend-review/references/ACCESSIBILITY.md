# Frontend Accessibility (A11y) & WCAG 2.2 AA Reference

> **Standards**: Web Content Accessibility Guidelines (WCAG) 2.2 Level AA Compliance.

---

## 1. Semantic DOM & Native Controls

- **Interactive Elements**:
  - Use native `<button>` for actions and `<a>` for navigation.
  - If a custom element acts as a button, it MUST have:
    - `role="button"`
    - `tabIndex={0}`
    - `onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleAction(); }}`
- **Form Controls**:
  - Every `<input>`, `<textarea>`, and `<select>` must have an associated `<label htmlFor="id">` or `aria-label` / `aria-labelledby`.
  - Display error messages linked via `aria-describedby="error-id"` and `aria-invalid="true"`.

---

## 2. Focus Management & Keyboard Trapping

1. **Dialogs & Modals**:
   - When opened: Shift focus to the first interactive element or dialog container (`aria-modal="true"`, `role="dialog"`).
   - While open: Trap `Tab` and `Shift+Tab` within the modal bounds.
   - When closed: Return focus to the trigger element that opened the dialog.
   - Close on `Escape` key press.
2. **Focus Visibility**:
   - Never suppress focus outlines (`outline: none`) without providing an explicit, high-contrast `:focus-visible` styling ring.

---

## 3. ARIA State Synchronization

- **Collapsibles & Accordions**: `aria-expanded="true|false"` and `aria-controls="panel-id"`.
- **Tabs**: `role="tablist"`, `role="tab"`, `role="tabpanel"`, with keyboard arrow navigation (`ArrowRight`/`ArrowLeft`).
- **Dynamic Updates**: Use `aria-live="polite"` for non-critical status changes and `aria-live="assertive"` for critical alerts.

---

## 4. Color & Contrast

- Normal text (< 18pt or < 14pt bold): Minimum contrast ratio **4.5:1** against background.
- Large text (>= 18pt or >= 14pt bold): Minimum contrast ratio **3.0:1**.
- UI components and graphical objects: Minimum contrast ratio **3.0:1**.
- Information must never be conveyed by color alone (e.g. provide text or icons alongside red/green indicators).
