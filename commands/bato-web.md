---
description: Load fullstack web (Next.js, SEO, CMS, WordPress) skills for the task
argument-hint: [what you want to do]
---

# /bato-web — Web: Next.js, SEO, CMS, WordPress

**Task:** $ARGUMENTS

All paths are relative to the BATO root (the folder that contains `AGENTS.md`; in a project installed with `scripts/sync-to-ide.mjs` it is `.bato/`).

1. Read [`commands/bato-md.md`](bato-md.md) and keep the **All tasks** traps in mind. Warn the user *before* you break one.
2. Pick only the rows below that match the task and read those files. Do not load the whole folder.
3. If the task above is empty, show this table to the user and ask what they want to do.
4. Before saying "done", run the checks named in the files you used.

| If the task is about... | Read |
|---|---|
| Fullstack web, SSR/SSG, caching headers | `programming/web/skills/web-development.md` |
| Next.js PR review | `programming/web/skills/nextjs-pr-review.md` |
| Technical SEO / AI crawlers (GEO) | `programming/web/skills/technical-seo-geo-audit.md` + `programming/web/skills/seo-content-optimization.md` |
| Headless CMS, content model, editorial flow | `programming/web/skills/headless-cms-content-modeling.md` + `programming/web/skills/editorial-workflow-roles.md` |
| WordPress theme / plugin | `programming/web/skills/wordpress-theme-plugin-development.md` + `programming/review-and-security/skills/wp-guard/SKILL.md` |
| WooCommerce | `programming/review-and-security/skills/woo-guard/SKILL.md` |
| Anything else web | `programming/web/skill.md` |
