---
name: agent-config-compiler
description: Write agent instructions, skills and memories once as layered templates and compile them into each agent's native files (.claude/, AGENTS.md, .agents/skills/). Use when maintaining rules for several coding agents, de-duplicating CLAUDE.md/AGENTS.md/cursor rules, or setting up a sous-style config pipeline.
source: sous-io/sous (Apache-2.0) — note: Linux/macOS only, Windows unsupported
---

# Agent Config Compiler

One source of truth, many generated outputs. This is the same idea BATO uses (`AGENTS.md` canonical, thin adapters per tool) taken to a build step.

## Layout
```
.sous/
  sous.config.*          config (discovered by walking up from cwd)
  memories/              always-on facts → .claude/rules/SOUS-MEMORIES.md
  skills/<name>/SKILL.md skills → .claude/skills/ and .agents/skills/
  includes/              shared fragments
  .env                   committed team defaults (never secrets)
  .env.local             gitignored secrets / machine values
```

## Rules
- **Edit sources, never outputs.** Generated folders (`.claude/skills/`, `AGENTS.override.md`, …) are build output and gitignored.
- Files with `.tpl.` in the name are rendered as LiquidJS templates (`.tpl.` dropped from the output name); other files are copied verbatim.
- A line `@path/to/file.md` inlines another file.
- Env precedence: shell env → `.env.local` → `.env`.
- Commands: `sous init` · `sous build [--watch]` · `sous prune` · `sous clear` · `sous config validate` · `sous mcp` (every command as an MCP tool).

## Skill authoring checklist (applies with or without sous)
- One folder per skill with `SKILL.md`: frontmatter `name` + a `description` that states **when** to use it (trigger phrases).
- Body: steps, hard rules, checklist, output format. Long material goes to `references/`, loaded only when needed.
- Keep agent-specific differences in templates/variables, not in forked copies.
- After changing a source, rebuild and diff the outputs before committing.
