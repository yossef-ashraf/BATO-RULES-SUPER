# Design Tokens & Mathematical Scale Reference

---

## 1. Spatial Math Tokens (8pt Grid)
```css
:root {
  --space-1: 0.25rem; /* 4px  - Micro gap */
  --space-2: 0.5rem;  /* 8px  - Compact gap */
  --space-3: 0.75rem; /* 12px - Component padding */
  --space-4: 1.0rem;  /* 16px - Standard gutter */
  --space-6: 1.5rem;  /* 24px - Card internal padding */
  --space-8: 2.0rem;  /* 32px - Section gap */
  --space-12: 3.0rem; /* 48px - Section padding */
  --space-16: 4.0rem; /* 64px - Major hero spacing */
  --space-24: 6.0rem; /* 96px - Page boundary */
}
```

---

## 2. Modular Typography Tokens (1.250 Major Third)
```css
:root {
  --font-xs: 0.75rem;   /* 12px - Overlines, badges */
  --font-sm: 0.875rem;  /* 14px - Secondary captions, form hints */
  --font-base: 1.0rem;  /* 16px - Body text */
  --font-lg: 1.25rem;   /* 20px - Subheadings, card titles */
  --font-xl: 1.563rem;  /* 25px - H3 headers */
  --font-2xl: 1.953rem; /* 31px - H2 headers */
  --font-3xl: 2.441rem; /* 39px - H1 section titles */
  --font-4xl: 3.052rem; /* 49px - Hero display titles */
}
```

---

## 3. Border Radii Tokens
```css
:root {
  --radius-none: 0px;       /* Carbon / Base Web Brutalist */
  --radius-sm: 4px;         /* Stripe sharp micro-radius */
  --radius-md: 8px;         /* Standard card corner */
  --radius-lg: 16px;        /* Modern floating surface */
  --radius-xl: 24px;        /* Apple HIG Squircle panel */
  --radius-full: 9999px;    /* Material 3 pills & badges */
}
```
