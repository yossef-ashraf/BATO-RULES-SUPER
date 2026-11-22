---
name: devops-cicd-checklist
description: Reference/checklist/template: CI/CD checklist. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: domains/software/core-and-devops/references
---

# CI/CD checklist

- [ ] Existing workflow identified
- [ ] Failure log quoted (job + step)
- [ ] No secrets in repo files
- [ ] Versions pinned / actions hashed if the repo does that
- [ ] Tests still gate merge if they already did
- [ ] Rollback named
- [ ] Production deploy not added without owner yes
