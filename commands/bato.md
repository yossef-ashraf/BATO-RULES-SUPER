---
description: BATO help and router. Shows every command, or picks the right skills for the task you describe
argument-hint: [describe the task — empty = show all commands]
---

# /bato — Help & router

**Task:** $ARGUMENTS

All paths are relative to the BATO root (the folder that contains `AGENTS.md`; in a project installed with `scripts/sync-to-ide.mjs` it is `.bato/`).

- **Task is empty** → print the command table below and stop.
- **Task is given** → pick the one or two matching commands from the table, open their files in `commands/`, and follow them exactly as if the user had typed them (they start by reading [`commands/bato-md.md`](bato-md.md)).
- **Nothing matches** → search [`catalog.md`](../catalog.md) for keywords in the task, read the best 1–3 files, and tell the user which file you used.

| Command | Use it for |
|---|---|
| `/bato` | This help / let BATO pick for you |
| `/bato-md` | ⚠️ Warn me about the usual mistakes (check a plan, a file, or the current diff) |
| `/bato-backend` | Laravel/PHP, APIs, auth, databases, SQL, queues, caching, webhooks, money |
| `/bato-frontend` | React, state, CSS layout, performance, accessibility, frontend tests |
| `/bato-ui` | Ready-made 21st.dev components, 21st CLI search/install/generate |
| `/bato-mobile` | Flutter, BLoC/Cubit, offline sync, native iOS/Android, React Native |
| `/bato-web` | Next.js, SEO/GEO, headless CMS, WordPress, WooCommerce |
| `/bato-design` | UI/UX, design system, tokens, color, typography, Figma, brand |
| `/bato-arch` | Architecture, system design, ADRs, Archify diagrams |
| `/bato-devops` | TDD, debugging, verification, plans, git, CI/CD, production readiness |
| `/bato-review` | Clean-code/test/docs guards, debate PR review, babysit a PR |
| `/bato-security` | Full security audit, injection/auth/permission checks |
| `/bato-delegate` | Hand implementation to another AI CLI (Codex, Claude, Cursor, Aider, ...) |
| `/bato-office` | Word, Excel, PowerPoint, PDF |
| `/bato-comms` | Specs, tickets, emails, technical writing |
| `/bato-ai` | Prompts, LLM integration, MCP servers, automation, mentoring |
| `/bato-pro` | Planning, decisions, leadership, CV |
