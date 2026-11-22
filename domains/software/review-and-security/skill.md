---
name: bato-programming-review-and-security
description: Review and security category of BATO Rules Super. Guard passes to run after writing code (clean-code, tests, docs, WordPress, WooCommerce), multi-model debate PR review, PR babysitting until merge, and the Cloudflare security audit. Slash commands /bato-review and /bato-security.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: domains/software/review-and-security
---

# Programming — Review & Security

Use these **after** code is written (or on a PR) to catch what AI agents usually get wrong.

## Guard passes (run on your own after writing code)

| Skill | Use when |
|---|---|
| [`clean-code-guard`](skills/clean-code-guard/SKILL.md) | Any production code was written/changed: Clean Code, SOLID, DRY/KISS/YAGNI and LLM failure modes. |
| [`test-guard`](skills/test-guard/SKILL.md) | Test code was written/changed (Jest, PHPUnit, pytest, LLM apps). |
| [`docs-guard`](skills/docs-guard/SKILL.md) | README, docstrings, API docs or changelog were written/changed. |
| [`wp-guard`](skills/wp-guard/SKILL.md) | WordPress plugin/theme/block code. |
| [`woo-guard`](skills/woo-guard/SKILL.md) | WooCommerce orders, products, checkout, HPOS, payments. |

## PR review

| Skill | Use when |
|---|---|
| [`manager-ready-pr-and-code-review`](skills/manager-ready-pr-and-code-review.md) | Pre-PR self-review, 6-axis quality/simplicity scorecard, 10-class bug hunt, Conventional Commits & manager-ready PR communication. |
| [`debate-review`](skills/debate-review/SKILL.md) | Deep PR/diff review where two models debate findings before posting (GitHub, GitLab, Azure, local diff). |
| [`babysit-pr`](skills/babysit-pr/SKILL.md) | Keep a PR moving: read review threads, fix, reply, re-check CI until it is mergeable. |
| [`../backend/skills/code-review.md`](../backend/skills/code-review.md) | Laravel/PHP review with the BATO scorecard ([`../backend/references/review-template-pr.md`](../backend/references/review-template-pr.md)). |
| [`../web/skills/nextjs-pr-review.md`](../web/skills/nextjs-pr-review.md) | Next.js PR review. |

## Security

| Skill | Use when |
|---|---|
| [`security-audit`](skills/security-audit/SKILL.md) | Full security audit of a codebase (Cloudflare method): recon, hunting by attack class, validated findings report. |
| [`../core-and-devops/references/bug-injection-sql-xss.md`](../core-and-devops/references/bug-injection-sql-xss.md) | Quick SQLi / XSS / command-injection prevention checklist. |
| [`../backend/references/review-security.md`](../backend/references/review-security.md) | Backend security review checklist. |
| [`../backend/skills/authentication-authorization.md`](../backend/skills/authentication-authorization.md) | Auth, sessions, tokens, permissions. |

## Sources

Imported unchanged from [amElnagdy/guard-skills](https://github.com/amElnagdy/guard-skills) (MIT), [amElnagdy/review-skills](https://github.com/amElnagdy/review-skills) (MIT) and [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) (MIT). Each skill folder keeps its `LICENSE`.
