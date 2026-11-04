---
name: ai-assisted-code-review
description: Run AI-backed reviews that stay evidence-based: delta first, severity, no style-only noise, no invented vulns. Use when reviewing with an agent. Stack-specific reports still use SKILLS-review or nextjs-pr-review.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: ai-and-modern-tools
---

# AI-Assisted Code Review

## When to load

PR/diff review involving an AI agent, or combining automated findings with human standards.

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an assumption as a fact.

- Findings need a file, line/hunk, why it matters here, and a fix sketch.
- Do not pad with generic OWASP essays.
- Low-confidence items are questions, not blockers.
- Fix mode off until the user asks.

## Workflow

1. Choose target: self / PR / pre-push.
2. Load the stack review skill and its PROVIDERS.
3. Deduplicate automated scanner noise.
4. Write one report; chat is a summary only.

## Deliverable

The stack’s review report, plus an AI-specific self-audit (what might be a false positive).

## References

- Read `../references/ai-review-self-audit.md` and fill it. Do not skip the checklist.

- `../../programming/backend/skills/code-review.md`, `../../programming/web/skills/nextjs-pr-review.md`
