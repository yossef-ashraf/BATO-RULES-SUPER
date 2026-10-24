# Prototype Agent Skills — Staging & Migration Workspace

This directory serves as the staging area for prototyping and evaluating new agent skills before they are normalized and promoted into [`../`](../skill.md).

## Status of Previous Packs (100% Migrated to `bato-rules-super` (Root))

All previously staged skill packs, upstream references, and UI components have been deduplicated, converted to lowercase `kebab-case`, enriched with YAML frontmatter, and merged into `bato-rules-super` (Root):

1. **`dev-skills-pack` (8 Engineering Packs)** -> Merged into `programming/{backend,frontend,web,core-and-devops}/` and `design/`.
2. **`saeed-skills` (27 Flutter & Architecture Skills)** -> Merged into `programming/mobile/skills/` and `design/skills/`.
3. **`senior-mentor` (Socratic Mentoring & Curricula)** -> Merged into `ai-and-modern-tools/{skills,providers}/` and `programming/core-and-devops/skills/`.
4. **`21-dev` (20 Interactive Frontend Components)** -> Merged into `programming/frontend/components/`.
5. **`yossef-skills` (Core Laravel/Next.js/SEO Governance)** -> Merged into `programming/{backend,web,core-and-devops}/` and `communication-and-emails/`.
6. **Upstream Reference Libraries (MCP, Office XML, Native Mobile, 37 GPU Shaders, UI/UX Pro Max)** -> Extracted and normalized into their respective domain `skills/` and `providers/` folders.

See [`skills-plan.md`](skills-plan.md) for the complete architectural mapping and routing tree.
