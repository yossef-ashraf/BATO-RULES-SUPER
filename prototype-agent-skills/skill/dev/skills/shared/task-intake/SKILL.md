---
name: task-intake
description: Socratic cognitive intake and requirement disambiguation skill. Analyzes inbound user requests, tests alignment with architectural goals, probes edge cases, formulates clarifying questions when needed, and routes to the appropriate specialized skill.
license: MIT
metadata:
  author: Youssef Ashraf & Google DeepMind / Codex Standards
  version: "2.0.0"
---

# Cognitive Task Intake & Alignment Engine

Ensure every user request is thoroughly analyzed, disambiguated, and aligned with architectural goals before execution commences.

## Intake Protocol:
1. **Classification**: Is this a Design task, Frontend review, Backend review, SEO audit, or Refactor?
2. **Ambiguity Check**: Are requirements fully specified? If critical design or technical decisions are open, formulate crisp multiple-choice options.
3. **Skill Routing**: Direct the execution to the corresponding layer skill (`frontend-review`, `backend-review`, `design-implement`, etc.).
4. **Deliverable Synthesis**: Output `TASK_SOLUTION.md` following [assets/TASK_SOLUTION_TEMPLATE.md](assets/TASK_SOLUTION_TEMPLATE.md).
