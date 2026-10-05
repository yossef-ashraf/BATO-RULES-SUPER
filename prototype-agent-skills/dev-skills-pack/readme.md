# Dev Skills Pack (40 Skills)

8 categories x 5 skills. Each skill is a folder containing `SKILL.md` (YAML frontmatter + instructions) in the standard Claude Skills format.

| Folder | Category | Skills |
|---|---|---|
| 01-databases | Databases | sql-query-optimization, schema-design-normalization, indexing-strategy, safe-database-migrations, transactions-and-concurrency |
| 02-backend | Backend | rest-api-design, authentication-authorization, api-validation-error-handling, caching-strategies, background-jobs-queues |
| 03-frontend | Frontend | react-component-patterns, frontend-state-management, web-performance-core-web-vitals, web-accessibility-a11y, responsive-css-layout |
| 04-content-cms | Content & CMS | headless-cms-content-modeling, wordpress-theme-plugin-development, seo-content-optimization, editorial-workflow-roles, cms-media-localization |
| 05-design | Design | design-systems-tokens, color-and-typography, ux-heuristics-review, wireframing-user-flows, design-to-dev-handoff |
| 06-architecture | Software Design & Architecture | solid-clean-architecture, monolith-vs-microservices, design-patterns-selection, scalability-system-design, architecture-decision-records |
| 07-testing | Testing | unit-testing-tdd, integration-api-testing, e2e-testing-playwright, mocking-test-data, performance-load-testing |
| 08-common-bugs | Top 5 Common Bugs | bug-null-undefined-errors, bug-race-conditions, bug-injection-sql-xss, bug-memory-resource-leaks, bug-off-by-one-boundary-errors |

## Install
Copy any skill folder (the one that contains SKILL.md) into your skills directory, e.g. `~/.claude/skills/` for Claude Code, or zip a single skill folder and upload it in Claude Settings > Capabilities > Skills.
