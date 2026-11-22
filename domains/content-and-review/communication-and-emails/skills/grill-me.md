---
name: grill-me
description: Relentlessly interrogate a plan, brief, or design before implementation. Maps decisions as a frontier tree, asks only questions whose answers change the work, and records unasked decisions as explicit assumptions.
---

# Grill Me — Plan & Brief Interrogation

## 1. Design Tree Frontier Protocol

Interview the user relentlessly until you reach a shared understanding. Map the problem as a **design tree**: every decision branches into the decisions that hang off it.

Work the tree in **rounds**. The **frontier** is every decision whose prerequisites are already settled: the questions you can ask *now* without guessing at answers you haven't heard yet. Ask the whole frontier in one round: number each question and give your recommended answer. Then wait for the user's answers before the next round.

Format a round like so:

```markdown
❓ **Q1** - **<question title>**: <question body, including trade-offs or options>

➡️ **Recommended:** <your recommended answer and why>

---

❓ **Q2** - **<question title>**: <question body>

➡️ **Recommended:** <your recommended answer and why>
```

Each round the user answers reshapes the tree: settled decisions push the frontier outward and unblock questions that depended on them. Recompute the frontier and ask the next round.

Finding *facts* is your job, never the user's. Inspect the repository, existing conventions, and schemas before writing a single question. Only ask questions the codebase genuinely cannot answer.

## 2. Question Bank (What No Linter Can See)

Pick only the questions whose answers change the work (maximum 7 per round):

- **Purpose & Lead:** Who is this for, what is the one task they came to finish, and what should land first?
- **Content & Data Reality:** What does this look like with 0 items, 1 item, or 10,000 items? What is the longest input or edge-case payload?
- **Irreversible & Failure Paths:** Which actions mutate, bill, or delete data? What confirms them, and what happens on partial failure?
- **Platform & Constraints:** Target stack, narrowest viewport, RTL/localization, latency/rate-limit budgets, and security boundaries.
- **Scope & Done Criteria:** Exact deliverables, what is explicitly out of scope, and what verification proves completion.

## 3. Record Unasked Decisions as Explicit Assumptions

Every unasked choice becomes a stated assumption with its default and its cost if wrong:

```text
Assumption: <what was assumed> -> <default taken> (cost if wrong: <impact>)
```
