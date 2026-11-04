---
description: BATO help and router. Shows every command, or picks the right skills for the task you describe
argument-hint: [describe the task — empty = show all commands]
---

# /bato — Help & router

**Task:** $ARGUMENTS

All paths are relative to the BATO root (the folder that contains `AGENTS.md`; in a project installed with `scripts/sync-to-ide.mjs` it is `.bato/`).

- **Task is empty** → print the command table below and stop.
- **Task is given** → pick the one or two matching commands from the table, open their files in `commands/`, and follow them exactly as if the user had typed them (they start by reading [`commands/md.md`](md.md)).
- **Nothing matches** → search [`catalog.md`](../catalog.md) for keywords in the task, read the best 1–3 files, and tell the user which file you used.

| Command | Use it for |
|---|---|
| `/bato` | This help / let BATO pick for you |
| `/md` | ⚠️ Warn me about the usual mistakes (check a plan, a file, or the current diff) |
| `/backend` | Laravel/PHP, APIs, auth, databases, SQL, queues, caching, webhooks, money |
| `/frontend` | React, state, CSS layout, performance, accessibility, frontend tests |
| `/ui` | Ready-made 21st.dev components, 21st CLI search/install/generate |
| `/mobile` | Flutter, BLoC/Cubit, offline sync, native iOS/Android, React Native |
| `/web` | Next.js, SEO/GEO, headless CMS, WordPress, WooCommerce |
| `/design` | UI/UX, design system, tokens, color, typography, Figma, brand |
| `/arch` | Architecture, system design, ADRs, Archify diagrams |
| `/devops` | TDD, debugging, verification, plans, git, CI/CD, production readiness |
| `/review` | Clean-code/test/docs guards, debate PR review, babysit a PR |
| `/security` | Full security audit, injection/auth/permission checks |
| `/delegate` | Hand implementation to another AI CLI (Codex, Claude, Cursor, Aider, ...) |
| `/office` | Word, Excel, PowerPoint, PDF |
| `/comms` | Specs, tickets, emails, technical writing |
| `/ai` | Prompts, LLM integration, MCP servers, automation, mentoring |
| `/pro` | Planning, decisions, leadership, CV |
