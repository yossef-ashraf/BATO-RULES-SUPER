---
name: SKILLS-analysis
description: How to analyze a ticket and the existing codebase BEFORE writing any code, and how to analyze feedback / log data. Use whenever a task starts, a plan is requested, or a bug is being investigated. Enforces "search for what already exists, confirm scope, never assume business rules."
license: MIT
metadata:
  author: Youssef Ashraf
  version: "2.0.0"
  category: Analysis & Planning
---

# SKILLS-analysis

Understand the problem and the ground truth before proposing a single line of code.

## 1. Pre-flight — do this before writing code, and report back first

1. **Read the ticket word by word.** Restate, in your own words, exactly what is being asked.
   Quote the acceptance criteria. If the ticket title and description disagree, stop and ask.
2. **List the files you will touch** — and do not go outside that list without asking.
3. **Search for what already exists** that does the same job:
   - an existing Service / Repository / Queries class for the area
   - an existing scope or relation instead of a new function
   - an existing Enum, config value, cron / command, or migration for the target table
   - an existing API or parameter — do not add a parallel one
   If something exists, use it. If it looks missing, say so and ask before creating anything.
4. **State the expected scope.** If, while analyzing, the change grows bigger than the ticket
   asks for, stop and confirm before continuing.
5. **Name the business assumptions.** Every rule / condition / edge case you are relying on
   that is NOT written in the ticket or the code — list it explicitly and get it confirmed.
   Never present an invented rule as a fact.

## 2. Investigating a bug

- Reproduce with concrete inputs first. Produce one "before" case and the same case "after".
- Explain with numbers and code paths, not theory. Point at the exact lines that change the
  behavior; do not describe a mechanism you have not traced in the code.
- Identify every failing case, not just the first one.
- Check whether the fix location is shared (a Resource, a base class, a trait, a helper) and
  whether other callers break.

## 3. Analyzing feedback / logs / exported data

When asked to analyze review comments, chat logs, or similar datasets:

- Work only from the local data. State the source files and record counts.
- Separate substantive technical feedback from noise (mentions, "done", approvals, bot output).
  Report the honest count, not the inflated one.
- Do not treat automated bot comments as equivalent to human reviewer feedback.
- Keyword bucketing is approximate — say so, and keep the raw data available for re-checking.
- One comment can belong to more than one category; do not double-count it into a total.

## 4. Deliverable format for a plan

- Ticket understanding (restated) + acceptance criteria
- Business glossary / assumptions to confirm
- Exact file list to be changed
- Step-by-step approach, no code yet
- Open questions — ask these before implementation
