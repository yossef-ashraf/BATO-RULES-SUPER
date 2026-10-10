# Task Reviewer Prompt

This file is a self-contained workflow template for the BATO execution pipeline.

## Inputs

- Task brief and acceptance criteria
- Relevant changed files
- Existing tests and project conventions
- Security, privacy, performance, and data-integrity constraints

## Procedure

1. Restate the expected behavior and list uncertainties.
2. Inspect the relevant code before proposing changes.
3. Make the smallest reversible change.
4. Add or update focused tests.
5. Run the relevant checks and read the complete output.
6. Report findings with file paths, line numbers, impact, and evidence.

## Output

- Summary
- Findings ordered by severity
- Tests/checks run and results
- Remaining risks or missing context

Compatibility reference generated because the original template was absent from the supplied archive. Source link: `programming/core-and-devops/skills/subagent-driven-development.md`.
