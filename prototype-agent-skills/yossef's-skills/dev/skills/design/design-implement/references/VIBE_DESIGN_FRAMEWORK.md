# The Vibe Design Engineering Framework

> **Concept**: The "Vibe" is the emotional resonance, tactile feedback, and atmospheric soul of a user interface. It transforms a functional wireframe into a magnetic experience.

---

## 1. The Core Equation: Skeleton vs. Skin

```
+-------------------------------------------------------------------------------+
| SKELETON (The Mathematical Invariant)                                         |
| - 4pt/8pt Spacing Grid                                                        |
| - Modular Typography Scale                                                    |
| - Headless Semantic Accessibility (ARIA / Keyboard)                           |
| - Solid Responsive Layout Math (Flex / Grid / Container Queries)              |
+-------------------------------------------------------------------------------+
                                      +
+-------------------------------------------------------------------------------+
| SKIN / VIBE (The Atmospheric Layer)                                           |
| - Ambient Radial Lighting & Cursor Physics                                    |
| - Specular Edge Reflections (1px Hairlines)                                   |
| - Organic Fluidity (GSAP Timelines, Canvas 2D Sinusoidal Waves, Lenis Inertia)|
| - Spring Motion Curves (Stiffness: 400, Damping: 28)                          |
| - Micro-Textures (Tiling Noise PNG @ 2.5% Opacity with Drift)                 |
+-------------------------------------------------------------------------------+
                                      =
                        WORLD-CLASS LIVING INTERFACE
```

---

## 2. Atmospheric Lighting & Depth Techniques

### A. Specular 1px Inner Border (Dark Luxury / Apple Vibe)
```css
.card-specular {
  background: rgba(18, 18, 20, 0.75);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 
    inset 0 1px 0 0 rgba(255, 255, 255, 0.12), /* Top specular highlight */
    0 10px 30px -10px rgba(0, 0, 0, 0.5);       /* Deep ambient drop shadow */
}
```

### B. Mouse-Responsive Radial Glow
```tsx
// Track normalized mouse coordinates and update CSS variables
function useMousePosition(elementRef) {
  useEffect(() => {
    const handleMove = (e) => {
      const rect = elementRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      elementRef.current.style.setProperty('--mouse-x', `${x}%`);
      elementRef.current.style.setProperty('--mouse-y', `${y}%`);
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);
}
```

---

## 3. Kinetic Animation & Motion Principles

1. **Spring Physics**:
   - For UI controls (modals, tooltips, dropdowns): `type: "spring", stiffness: 400, damping: 28`.
   - Never use linear transitions for interactive UI.
2. **Staggered Orchestration**:
   - When revealing grids or card lists, stagger elements by `0.06s–0.08s` rather than animating simultaneously.
3. **Inertial Smooth Scrolling (Lenis + GSAP)**:
   - Couple Lenis smooth scrolling with GSAP ScrollTrigger to prevent stutter and provide organic inertia.
4. **Canvas 2D Wave Renderers**:
   - For luxury/editorial hero sections, utilize lightweight Canvas 2D sinusoidal kerning algorithms (`y = sin(time + x * frequency) * amplitude`) to create living typography.
