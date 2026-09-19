# Visual Review & Polish Rubric

---

## 1. Visual Balance & Alignment (The 10-Second Eye Test)
- [ ] **Optical Centering**: Are icons and text aligned to their optical center rather than mathematical box center?
- [ ] **Visual Hierarchy**: Does the primary element draw attention first, followed by secondary context and tertiary metadata?
- [ ] **White Space Breathing Room**: Is content crowded, or does it have deliberate negative space?

---

## 2. Interactive & State Coverage
- [ ] **Default State**: Crisp, clean, readable.
- [ ] **Hover State**: Subtle scale or illumination indicating affordance.
- [ ] **Focus State**: High-visibility `:focus-visible` ring.
- [ ] **Active / Pressed State**: Tactile micro-depression (`scale(0.98)`).
- [ ] **Loading / Skeleton State**: Shimmer matches exact layout geometry.
- [ ] **Disabled State**: Opacity `0.5`, `cursor-not-allowed`, no hover effects.
- [ ] **Empty State**: Clear illustration, helpful explanation, primary recovery button.
- [ ] **Error State**: Non-color-dependent error message with clear remediation.
