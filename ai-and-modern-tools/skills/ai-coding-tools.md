---
name: ai-coding-tools
description: Choose and operate AI coding tools (Cursor, Codex, Claude Code, Gemini CLI, Aider) with the right mode: ask vs edit, context, and cost. Use when picking a tool or configuring an agent session. Delegation to another CLI uses SKILLS-delegate.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: ai-and-modern-tools
---

# AI Coding Tools

## When to load

Selecting a coding agent, comparing tools, or setting session rules.

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an assumption as a fact.

- The user names the tool for paid delegation — do not silently switch models (`SKILLS-delegate`).
- Default to read-only until edits are requested.
- Load this bundle’s relevant skills instead of generic internet style.
- Nested self-delegation is expensive; warn.

## Workflow

1. Task type: ask, implement, review, automate.
2. Pick the tool the user named; if none, recommend without executing another vendor.
3. Load stack skills; set file allowlist.
4. Verify output with tests/review.

## Deliverable

Tool + mode + skills to load + verification plan.

## References

- Read `../references/ai-coding-tools-matrix.md` and fill it. Do not skip the checklist.

- `delegate/README.md` (delegate pack) for headless CLI dispatch
