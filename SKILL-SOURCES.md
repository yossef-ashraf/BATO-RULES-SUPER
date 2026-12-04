# Skill Sources — المهارات المأخوذة من مصادر خارجية

Every skill, reference and rule set imported into BATO Rules Super from an external source, with where it lives now.
**Status:** 🆕 added in this import · ✅ already in the repo (mapped, not duplicated) · 🔗 reference only.

## Summary by source

| # | Source | License | What we took | Status |
|---|---|---|---|---|
| 1 | [elayadesign/ai-design-skills](https://github.com/elayadesign/ai-design-skills) | MIT | `landing-page-design`, `figma-designer` | 🆕 |
| 2 | [kalil0321/reverse-api-engineer](https://github.com/kalil0321/reverse-api-engineer) | MIT | `reverse-api-engineer` workflow (HAR → typed client) | 🆕 |
| 3 | [vercel-labs/agent-skills — web-design-guidelines](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md) | MIT | Web Interface Guidelines audit (15 rule groups + anti-patterns) | 🆕 |
| 4 | [leonxlnx/taste-skill](https://github.com/leonxlnx/taste-skill) | MIT | `design-taste-frontend` v2.5 (house rules, classify → plan → deal → gate) | 🆕 |
| 5 | [impeccable.style](https://impeccable.style/) | not stated | 24-command design vocabulary + 68 AI-design tells catalog | 🆕 |
| 6 | [voltagent/awesome-design-md](https://github.com/voltagent/awesome-design-md) | MIT | DESIGN.md format (9 sections + token tables) | 🆕 |
| 7 | [mahanaicoach/google-maps-scraper-kit](https://github.com/mahanaicoach/google-maps-scraper-kit) (listed twice in the request) | AGPL-3.0 | `google-maps-scraper` workflow + data-handling rules | 🆕 |
| 8 | [tt-a1i/archify](https://github.com/tt-a1i/archify) | Apache-2.0 / MIT | `archify` (10 diagram types, explainer, code analysis) | ✅ already imported |
| 9 | [garrytan/gbrain](https://github.com/garrytan/gbrain) | MIT | `brain-ops` + resolver rules (cited Markdown memory) | 🆕 |
| 10 | [sous-io/sous](https://github.com/sous-io/sous) | Apache-2.0 | Agent-config compiler conventions + skill authoring checklist | 🆕 |
| 11 | [7ekmaz/senior-mentor](https://github.com/7ekmaz/senior-mentor) | MIT | All 13 mentor skills + 7 method references | ✅ already imported |
| 12 | [devpik.com tools](https://www.devpik.com/#tools) | — | 60 dev utilities → reference table with local equivalents | 🔗 |
| 13 | [DevPik YouTube channel](https://www.youtube.com/channel/UCYEemrDNdDq2lHAf6_mNBYQ) | — | Open-source agent-tools radar (Context Mode, Orca, gstack, OpenCode…) | 🔗 |

## Every skill, one row each

| # | Skill / rule set | Original name (source) | BATO file | Domain → Command | Status |
|---|---|---|---|---|---|
| 1 | Landing Page Conversion | `landing-page-design` (elayadesign) | [domains/design/skills/landing-page-conversion.md](domains/design/skills/landing-page-conversion.md) | Design → `/bato-design` | 🆕 |
| 2 | Figma Variables Designer | `figma-designer` (elayadesign) | [domains/design/skills/figma-variables-designer.md](domains/design/skills/figma-variables-designer.md) | Design → `/bato-design` | 🆕 |
| 3 | Design Taste / Anti-Slop | `design-taste-frontend` (taste-skill) | [domains/design/skills/design-taste-anti-slop.md](domains/design/skills/design-taste-anti-slop.md) | Design → `/bato-design` | 🆕 |
| 4 | AI Slop Detector & Design Vocabulary | Impeccable commands + slop catalog | [domains/design/skills/ai-slop-detector.md](domains/design/skills/ai-slop-detector.md) | Design → `/bato-design` | 🆕 |
| 5 | DESIGN.md Spec | awesome-design-md format | [domains/design/skills/design-md-spec.md](domains/design/skills/design-md-spec.md) | Design → `/bato-design` | 🆕 |
| 6 | Web Interface Guidelines Audit | `web-design-guidelines` (Vercel) | [domains/software/frontend/skills/web-interface-guidelines.md](domains/software/frontend/skills/web-interface-guidelines.md) | Software/Frontend → `/bato-frontend` | 🆕 |
| 7 | Reverse API Engineering | `reverse-api-engineer` | [domains/software/backend/skills/reverse-api-engineering.md](domains/software/backend/skills/reverse-api-engineering.md) | Software/Backend → `/bato-backend` | 🆕 |
| 8 | Maps Lead Scraping | `google-maps-scraper` | [domains/ai-and-automation/skills/maps-lead-scraping.md](domains/ai-and-automation/skills/maps-lead-scraping.md) | AI & Automation → `/bato-ai` | 🆕 |
| 9 | Cited Memory Brain | `brain-ops` + `RESOLVER.md` (gbrain) | [domains/ai-and-automation/skills/cited-memory-brain.md](domains/ai-and-automation/skills/cited-memory-brain.md) | AI & Automation → `/bato-ai` | 🆕 |
| 10 | Agent Config Compiler | sous core recipe | [domains/ai-and-automation/skills/agent-config-compiler.md](domains/ai-and-automation/skills/agent-config-compiler.md) | AI & Automation → `/bato-ai` | 🆕 |
| 11 | Developer Utility Tools | devpik.com catalog | [domains/software/core-and-devops/references/developer-utility-tools.md](domains/software/core-and-devops/references/developer-utility-tools.md) | Core & DevOps → `/bato-devops` | 🔗 |
| 12 | Open-Source Agent Tools Radar | DevPik YouTube | [domains/ai-and-automation/references/open-source-agent-tools-radar.md](domains/ai-and-automation/references/open-source-agent-tools-radar.md) | AI & Automation → `/bato-ai` | 🔗 |
| 13 | Archify diagrams | `archify` | [domains/software/core-and-devops/skills/archify/SKILL.md](domains/software/core-and-devops/skills/archify/SKILL.md) | Core & DevOps → `/bato-arch` | ✅ |
| 14 | Mentor (router) | `mentor` | [domains/ai-and-automation/skills/mentor.md](domains/ai-and-automation/skills/mentor.md) | AI & Automation → `/bato-ai` | ✅ |
| 15 | Design Partner | `design-partner` | [domains/ai-and-automation/skills/design-partner.md](domains/ai-and-automation/skills/design-partner.md) | AI & Automation → `/bato-ai` | ✅ |
| 16 | Explain the Diff | `explain-the-diff` | [domains/ai-and-automation/skills/explain-the-diff.md](domains/ai-and-automation/skills/explain-the-diff.md) | AI & Automation → `/bato-ai` | ✅ |
| 17 | Assess (L1–L7) | `assess` | [domains/ai-and-automation/skills/assess.md](domains/ai-and-automation/skills/assess.md) | AI & Automation → `/bato-ai` | ✅ |
| 18 | Lesson | `lesson` | [domains/ai-and-automation/skills/lesson.md](domains/ai-and-automation/skills/lesson.md) | AI & Automation → `/bato-ai` | ✅ |
| 19 | Crash Course | `crash-course` | [domains/ai-and-automation/skills/crash-course.md](domains/ai-and-automation/skills/crash-course.md) | AI & Automation → `/bato-ai` | ✅ |
| 20 | Code-Along | `code-along` | [domains/ai-and-automation/skills/code-along.md](domains/ai-and-automation/skills/code-along.md) | AI & Automation → `/bato-ai` | ✅ |
| 21 | Quiz | `quiz` | [domains/ai-and-automation/skills/quiz.md](domains/ai-and-automation/skills/quiz.md) | AI & Automation → `/bato-ai` | ✅ |
| 22 | Progress | `progress` | [domains/ai-and-automation/skills/progress.md](domains/ai-and-automation/skills/progress.md) | AI & Automation → `/bato-ai` | ✅ |
| 23 | Resources | `resources` | [domains/ai-and-automation/skills/resources.md](domains/ai-and-automation/skills/resources.md) | AI & Automation → `/bato-ai` | ✅ |
| 24 | Socratic System Design | `system-design` | [domains/software/core-and-devops/skills/socratic-system-design.md](domains/software/core-and-devops/skills/socratic-system-design.md) | Core & DevOps → `/bato-arch` | ✅ |
| 25 | Pair Debugging | `pair-debug` | [domains/software/core-and-devops/skills/pair-debugging.md](domains/software/core-and-devops/skills/pair-debugging.md) | Core & DevOps → `/bato-devops` | ✅ |
| 26 | Production Readiness Review | `production-review` | [domains/software/core-and-devops/skills/production-readiness-review.md](domains/software/core-and-devops/skills/production-readiness-review.md) | Core & DevOps → `/bato-devops` | ✅ |

## Notes
- **Not imported on purpose:** taste-skill's `assets/` and `scripts/` (its gate runs a `Stop` hook — review before installing), Impeccable's per-rule fix pages, gbrain's ~100 secondary skills (only the core read/write discipline was taken). Fetch them later if needed.
- **Conflicts resolved:** elayadesign bans Inter and uses semibold headings; taste-skill deals fonts per trade and bans violet. BATO keeps the rule of the skill you loaded and lets `DESIGN.md` override both.
- **Licenses:** the maps scraper kit is AGPL-3.0 (commercial license separate) — check before shipping it inside a product.
- To update an imported skill, re-read its source and edit the BATO file; keep the `source:` line in its frontmatter.
