---
name: web-interface-guidelines
description: Review UI code against the Web Interface Guidelines (accessibility, focus, forms, animation, typography, content, images, performance, navigation state, touch, theming, i18n, hydration, copy) and report terse file:line findings. Use for "review my UI", "check accessibility", "audit design/UX", "check my site against best practices".
source: vercel-labs/agent-skills — web-design-guidelines v1.1 (MIT)
argument-hint: <file-or-pattern>
---

# Web Interface Guidelines Audit

## Workflow
1. Read the files given (ask for a file or glob if none).
2. Check every rule group below.
3. Output findings grouped by file, `file:line - issue`; `✓ pass` for clean files. No preamble; explain only when the fix is non-obvious.

```
## src/Button.tsx
src/Button.tsx:42 - icon button missing aria-label
src/Button.tsx:67 - transition: all → list properties
```

## Rules
**Accessibility** — icon-only buttons have `aria-label`; form controls have `<label>`/`aria-label`; `<button>` for actions, `<a>` for navigation (never `<div onClick>`); images have `alt` (`alt=""` if decorative); decorative icons `aria-hidden`; async updates (toasts, validation) `aria-live="polite"`; semantic HTML before ARIA; hierarchical headings + skip link; heading anchors get `scroll-margin-top`.

**Focus** — visible focus on every interactive element; never `outline: none` without a replacement; prefer `:focus-visible`; `:focus-within` for compound controls; sticky bars never cover the focused element.

**Forms** — `autocomplete` + meaningful `name`; correct `type` and `inputmode`; never block paste; clickable labels; `spellcheck=false` on emails/codes/usernames; checkbox/radio and label share one hit target; submit stays enabled until the request starts, then shows progress; inline errors and focus the first error; placeholders end with `…` and show an example; warn before leaving with unsaved changes.

**Animation** — honor `prefers-reduced-motion`; animate only `transform`/`opacity`; never `transition: all`; correct `transform-origin` (SVG: transform a `<g>` with `transform-box: fill-box`); interruptible; autoplay > 5s needs pause/stop.

**Typography** — `…` not `...`; curly quotes; non-breaking spaces in `10 MB`, `⌘ K`; loading labels end with `…`; `tabular-nums` for number columns; `text-wrap: balance` on headings.

**Content** — long text handled (`truncate`, `line-clamp`, `break-words`); flex children `min-width: 0`; empty states designed; test short, average and very long content.

**Images** — explicit `width`/`height`; below-fold `loading="lazy"`; critical above-fold `fetchpriority="high"`.

**Performance** — virtualize lists > 50 items (or `content-visibility: auto`); no layout reads during render; batch DOM reads/writes; cheap controlled inputs; `preconnect` to asset domains; preload critical fonts with `font-display: swap`; muted looping video instead of GIF.

**Navigation & state** — URL reflects filters, tabs, pagination, expanded panels; links support Cmd/Ctrl/middle-click; destructive actions need confirm or undo.

**Touch** — `touch-action: manipulation`; intentional tap highlight; `overscroll-behavior: contain` in modals/drawers; gestures have click and keyboard alternatives; `autofocus` sparingly, desktop only.

**Layout** — full-bleed uses `env(safe-area-inset-*)`; fix overflow instead of hiding scrollbars; flex/grid over JS measurement.

**Theming** — `color-scheme: dark` on `<html>` for dark themes; `<meta name="theme-color">` matches the background; native `<select>` gets explicit colors.

**i18n** — `Intl.DateTimeFormat`/`Intl.NumberFormat`; detect language from `navigator.languages`/`Accept-Language`, not IP; `translate="no"` on brand names and code.

**Hydration** — inputs with `value` have `onChange` (or use `defaultValue`); guard date/time rendering against server/client mismatch.

**States** — every button/link has hover; hover/active/focus more prominent than rest.

**Copy** — active voice; numerals for counts; specific button labels ("Save API key", not "Continue"); errors include the fix; second person.

## Anti-patterns to always flag
`user-scalable=no` / `maximum-scale=1` · `onPaste` + `preventDefault` · `transition: all` · `outline-none` without replacement · click-handler navigation without `<a>` · clickable `<div>`/`<span>` · images without dimensions · huge unvirtualized `.map()` lists · unlabeled inputs · icon buttons without `aria-label` · hardcoded date/number formats · unjustified `autoFocus` · GIF where video fits · gesture-only actions.
