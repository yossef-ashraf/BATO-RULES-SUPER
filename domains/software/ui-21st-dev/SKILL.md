---
name: 21st-dev
description: >-
  Ready-made React/shadcn/Tailwind UI components from 21st.dev plus the official
  21st.dev agent skills (search, install, generate, publish, build, explore,
  review UI). Use whenever the user wants a UI component, a section, a page,
  "something from 21st", or to install/generate/publish a component. Slash command: /bato-ui.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: 21st-dev
---

# 21st.dev — Components + Skills

Everything that comes from [21st.dev](https://21st.dev) lives here, in one place.

```
domains/software/ui-21st-dev/
├── SKILL.md              ← you are here
├── components/<name>/    ← 21 saved components: prompt.md (code + integration prompt) + preview.png
└── skills/<skill>/       ← official 21st.dev agent skills (mirror of github.com/21st-dev/skill)
```

## How to pick

1. **A saved component fits?** Match the request against the table below (or grep `description:` in `components/*/prompt.md`), open `components/<name>/preview.png`, then follow `components/<name>/prompt.md` step by step.
2. **Nothing saved fits?** Search the live catalog with [`skills/21st-cli-use/SKILL.md`](skills/21st-cli-use/SKILL.md) (`npx @21st-dev/cli search "<query>"`).
3. **Need something new?** Generate it with [`skills/21st-ai/SKILL.md`](skills/21st-ai/SKILL.md).
4. **Building a full page/section in an existing project?** Use [`skills/21st-ui-build/SKILL.md`](skills/21st-ui-build/SKILL.md). Want options first? [`skills/21st-ui-explore/SKILL.md`](skills/21st-ui-explore/SKILL.md). Reviewing UI? [`skills/21st-ui-review/SKILL.md`](skills/21st-ui-review/SKILL.md).
5. **Publishing your own component/theme?** [`skills/21st-registry/SKILL.md`](skills/21st-registry/SKILL.md) and [`skills/21st-design-sync/SKILL.md`](skills/21st-design-sync/SKILL.md).

Every component expects a shadcn project (Tailwind + TypeScript, `@/lib/utils`, `components/ui`). If the project is not set up, follow the setup part of the component's `prompt.md` first.

## Specialties & Skills

Load the skill for each distinct deliverable; use more than one for explore → build → review workflows.

| Specialty | Skill |
|---|---|
| Search, install, and reuse catalog components | [`21st-cli-use`](skills/21st-cli-use/SKILL.md) |
| Generate a new component with 21st AI | [`21st-ai`](skills/21st-ai/SKILL.md) |
| Explore multiple UI directions | [`21st-ui-explore`](skills/21st-ui-explore/SKILL.md) |
| Build a production page or section | [`21st-ui-build`](skills/21st-ui-build/SKILL.md) |
| Review and improve an existing interface | [`21st-ui-review`](skills/21st-ui-review/SKILL.md) |
| Publish components or synchronize design themes | [`21st-registry`](skills/21st-registry/SKILL.md), [`21st-design-sync`](skills/21st-design-sync/SKILL.md) |

## Saved components

| Component | Use for |
|---|---|
| [`action-toolbar`](components/action-toolbar/prompt.md) | Toolbar of toggle/dropdown action buttons with badges and counts (text-align bars, bulk actions, editor/filter toolbars). |
| [`animated-card-status-list`](components/animated-card-status-list/prompt.md) | Animated list of cards with completed/updates-found/syncing status (onboarding checklists, data-sync progress). |
| [`ascii-art-effect`](components/ascii-art-effect/prompt.md) | Interactive ASCII/matrix canvas text effect (hero sections, decorative landing visuals). |
| [`beams-background`](components/beams-background/prompt.md) | Animated light-beams background (hero and landing backgrounds). |
| [`bento-card`](components/bento-card/prompt.md) | Tabbed bento dashboard grid with stat cards (dashboard overviews, KPI summaries). |
| [`changelog`](components/changelog/prompt.md) | Release changelog with version, date and Added/Improved/Fixed tabs. |
| [`checkbox`](components/checkbox/prompt.md) | Accessible Radix checkbox with indeterminate state and animated strikethrough label. |
| [`codebase`](components/codebase/prompt.md) | Code block viewer (docs, snippets, repository previews). |
| [`contact-us`](components/contact-us/prompt.md) | Validated contact/support form. |
| [`elias-author-hero`](components/elias-author-hero/prompt.md) | Editorial author hero: giant name, cut-out portrait, book carousel, self-typing letter, ink splash (author/speaker/personal portfolio landings). |
| [`fraud-card`](components/fraud-card/prompt.md) | Fintech fraud/risk indicator card. |
| [`gradient-stop`](components/gradient-stop/prompt.md) | Gradient shimmer text/background effect (animated headings, loading highlights). |
| [`input-modal`](components/input-modal/prompt.md) | Accessible dialog with an input (rename, create, quick-input prompts). |
| [`macos-desktop-portfolio`](components/macos-desktop-portfolio/prompt.md) | macOS-style desktop with menu bar, draggable windows and dock (portfolios). |
| [`multi-step-form`](components/multi-step-form/prompt.md) | Multi-step wizard with progress bar and per-step validation (onboarding, signup). |
| [`otp-verification`](components/otp-verification/prompt.md) | 6-digit OTP card with react-hook-form + zod (2FA, email/phone verification). |
| [`project-detail-view`](components/project-detail-view/prompt.md) | Project/task detail page with assignees, tags, attachments and table. |
| [`reorder-list`](components/reorder-list/prompt.md) | Drag-and-drop reorderable list with layout animations. |
| [`timeline`](components/timeline/prompt.md) | Vertical/horizontal timeline with status icons (history, audit trails). |
| [`todo-card`](components/todo-card/prompt.md) | Todo card with live date/time, toggles, reset and confetti. |
| [`trello-kanban-board`](components/trello-kanban-board/prompt.md) | Kanban board with draggable columns and labeled task cards. |

## Adding a new component from 21st.dev

1. Create `components/<kebab-name>/`.
2. Save the 21st.dev "Copy prompt" text as `prompt.md` with this frontmatter:
   ```yaml
   ---
   name: <kebab-name>
   description: <what it is>. Use for <when to use it>.
   type: component
   category: domains/software/ui-21st-dev/components/<kebab-name>
   ---
   ```
3. Save a screenshot as `preview.png`.
4. Add one row to the table above and run `node scripts/build-catalog.mjs`.
