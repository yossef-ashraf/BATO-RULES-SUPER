---
name: skill-creator
description: Create, audit, or improve BATO skills, command routes, and area indexes so agents can select the right guide and execute it consistently. Use when changing a skill's scope, trigger description, instructions, references, or discoverability.
metadata:
  author: Youssef Ashraf
  category: ai-and-modern-tools
---

# BATO Skill Creator

Create and maintain task-specific guidance for every agent that uses BATO. Keep the route discoverable, the procedure actionable, and each rule in one canonical place.

## Use this guide when

- Creating or revising a skill, command, area index, or skill catalog entry.
- Resolving overlapping skill scopes, unclear triggers, conflicting instructions, or repeated guidance.
- Auditing whether an agent can route a realistic user request to the intended skill.

## BATO skill layout

For native BATO areas, use these paths. Imported packs keep their upstream structure.

- `commands/bato-<area>.md` routes a task to one or more exact skill files.
- `<area>/skill.md` indexes skills for that area.
- `<area>/skills/<name>.md` contains one task-focused procedure.
- `<area>/references/` contains detailed checklists, templates, and domain facts loaded only when needed.
- `core/catalog.md` is generated; never edit it by hand.

Follow `AGENTS.md` for repository-specific placement and upstream-copy rules. Do not edit imported skill packs by hand; update them from their source as directed there.

## Authoring workflow

1. **Define the trigger contract.** Write down what the skill does, the user requests that should select it, the requests that should not, its expected inputs, and its output. Use concrete verbs and user vocabulary, including common synonyms.
2. **Search before adding.** Check `core/catalog.md`, the area index, and nearby skills. Reuse or improve an existing skill when the workflow and output are the same. Split only when the task, decision process, or deliverable is materially different.
3. **Choose one source of truth.** Put the procedure in the skill. Keep the command and area index as short routing entries. Link detailed references instead of copying their rules into multiple skills. Do not repeat repository-wide rules unless the skill must emphasize a directly relevant constraint.
4. **Write an executable procedure.** State prerequisites; give ordered steps; identify decision points, safety boundaries, and failure handling; define what evidence or validation is required; and specify the output. Distinguish mandatory rules from recommendations. Avoid vague directions such as “handle appropriately” or “use best practices.”
5. **Make metadata discriminative.** Use a stable, concise `name`. Make `description` say what the skill does and when to use it; distinguish it from the closest neighboring skill. Avoid promotional claims, long keyword dumps, and triggers so broad that unrelated tasks select the skill.
6. **Register every route.** Add a new skill to its area index and the matching `commands/bato-<area>.md` table when users should reach it directly. Update `commands/bato.md` only when command-level routing or a tie-breaker changes. Preserve the repository's rules for imported files.
7. **Check the route with examples.** Test at least one request that should select the skill and one nearby request that should select a different skill. Confirm that the exact file path is reachable and the selected instruction set does not conflict with repository guidance.
8. **Validate the repository artifacts.** Run `node scripts/build-catalog.mjs` after changing skill descriptions or index entries, then run `node scripts/build-catalog.mjs --check`, `node scripts/check-links.mjs`, and `git diff --check`. Do not install dependencies for documentation-only changes.

## Quality checklist

- One clear task and expected outcome.
- Concrete include/exclude triggers that separate the skill from adjacent routes.
- Ordered, actionable steps with explicit branches and failure behavior.
- No invented commands, APIs, files, or capabilities.
- No duplicate source of truth, stale links, unresolved placeholders, or contradictory requirements.
- Only load references that materially help complete the task.
- Keep examples representative and consistent with the actual repository and supported agents.

## Repository tools

Create or edit files with the repository's normal workflow. The upstream `init_skill.py` and `package_skill.py` helpers are not shipped here; do not tell agents to run them. Use the catalog, link, and diff checks listed above instead.
