---
description: Interactive BATO router. Select a category, specialty, and every required skill; ask for the web layer when relevant.
argument-hint: [task or "list commands"]
---

# /bato — Help & router

**Task:** $ARGUMENTS

All paths are relative to the BATO root (the folder that contains `AGENTS.md`; in a project installed with `scripts/sync-to-ide.mjs` it is `.bato/`).

- **User asks to list/show commands** → print the command table below and stop.
- **Otherwise** → start the intake below, even when the task text is empty or already provided.

## Intake

Ask one question at a time. Use the host's structured question UI when available; otherwise ask in chat and wait for the answer.

1. Ask: **“Which area is this task in?”** Offer: Web; Mobile; Backend/API/database; Frontend/UI implementation; UI/UX or visual design; Software architecture/system design; AI/skills/agents; DevOps/testing; Code or PR review; Security; Documents/office files; Writing/communication; Professional skills (planning, leadership, career); Not sure—choose for me.
2. If the answer is **Web**, ask: **“Which part of the web work?”** Offer: Backend/API/database; Frontend/UI; Full-stack/whole web (both); Not sure—inspect the task and repository.
3. If the user gave no task description, ask what they want to accomplish after collecting the area (and web layer, when applicable). Do not ask for details already present in the request.
4. For a broad task with multiple plausible specialties, read the selected category's `skill.md` and offer the relevant specialty headings as choices, including **Not sure—choose for me**. Ask only when the answer would change which skills must be loaded; if the request clearly identifies its specialties, infer them without another question.
5. If the user selects **Not sure**, infer from the request and repository rather than asking them to name a technical skill. Inspect manifests, the category index, existing structure, and the task's entry points; state the routing choice briefly.

## Select skills

1. Respect an explicitly named command when the user invokes `/bato-<name>` directly. The intake applies to `/bato`, not direct specialist commands.
2. Read the selected area's index and map every distinct task requirement to its specialty. Load all skill files whose scope directly applies, including skills from multiple specialties when the request spans them; do not stop at one narrow skill when separate requirements need different guidance.
3. Route web work by layer and deliverable:
   - Web backend/API/data → `/bato-backend`; use `/bato-web` too only for a relevant Next.js, CMS, WordPress, WooCommerce, or SEO task.
   - Web frontend implementation → `/bato-frontend`; use `/bato-web` too only when its framework/platform guidance applies.
   - Full-stack/whole web → inspect the repository and combine the relevant frontend and backend skills; include `/bato-web` only when its specific web stack guidance applies.
   - UI/UX flows and visual design → `/bato-design`; implementing the resulting interface → `/bato-frontend`; 21st.dev component search/build → `/bato-ui`.
4. Route other categories directly:
   - Backend/API/database → `/bato-backend`; frontend implementation → `/bato-frontend`; mobile → `/bato-mobile`.
   - UI/UX or visual design → `/bato-design`; 21st.dev component search/build → `/bato-ui`.
   - Software architecture/system design → `/bato-arch`; DevOps/testing → `/bato-devops`.
   - Code/PR review → `/bato-review`; security audit → `/bato-security`; AI/skills/agents → `/bato-ai`.
   - Documents/office files → `/bato-office`; writing/communication → `/bato-comms`; professional skills → `/bato-pro`.
5. Load references only when a selected skill points to them or the task needs their checklist, template, or detailed facts. Never load an entire category or unrelated files “just in case.”
6. Use a second command only when it contributes a distinct required skill set or deliverable; select all such required skill files, not extra commands for breadth alone.
7. If no command fits, search `catalog.md` with the task's nouns and verbs, inspect enough descriptions to cover the requirements (usually 1–3), and select the matching skills. State the selected files. Ask a follow-up only when an unresolved decision materially changes the work.

Examples:

| Request | Route |
|---|---|
| “The checkout page is slow and its SQL is heavy” | Ask Web → Full-stack/whole web; then `/bato-frontend` + `/bato-backend` |
| “Audit this API for authorization flaws” | `/bato-security` |
| “Create or improve a BATO skill and make it discoverable” | `/bato-ai` → `ai-and-modern-tools/skills/skill-creator.md` |
| “Make a dashboard look better” | Ask Web → Frontend/UI; route `/bato-frontend`; add `/bato-design` if the task is UX/visual design |
| “Add an authenticated endpoint with a safe schema migration” | Backend → API, identity, and migration specialties; load every directly relevant skill file |

| Command | Use it for |
|---|---|
| `/bato` | Interactive area intake and skill routing; list commands on request |
| `/bato-md` | ⚠️ Warn me about the usual mistakes (check a plan, a file, or the current diff) |
| `/bato-backend` | Laravel/PHP, APIs, auth, databases, SQL, queues, caching, webhooks, money |
| `/bato-frontend` | React, state, CSS layout, performance, accessibility, frontend tests |
| `/bato-ui` | Ready-made 21st.dev components, 21st CLI search/install/generate |
| `/bato-mobile` | Flutter, BLoC/Cubit, offline sync, native iOS/Android, React Native |
| `/bato-web` | Next.js, SEO/GEO, headless CMS, WordPress, WooCommerce |
| `/bato-design` | UI/UX, design system, tokens, color, typography, Figma, brand |
| `/bato-arch` | Architecture, system design, ADRs, Floorplan codebase maps, Archify diagrams |
| `/bato-devops` | TDD, debugging, verification, plans, git, CI/CD, production readiness |
| `/bato-review` | Clean-code/test/docs guards, debate PR review, babysit a PR |
| `/bato-security` | Full security audit, injection/auth/permission checks |
| `/bato-delegate` | Hand implementation to another AI CLI (Codex, Claude, Cursor, Aider, ...) |
| `/bato-office` | Word, Excel, PowerPoint, PDF |
| `/bato-comms` | Specs, tickets, emails, technical writing |
| `/bato-ai` | Prompts, LLM integration, MCP servers, skill authoring and routing, automation, mentoring |
| `/bato-pro` | Planning, decisions, leadership, CV |
