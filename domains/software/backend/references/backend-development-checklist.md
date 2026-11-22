---
name: backend-development-checklist
description: Reference/checklist/template: Backend development checklist. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: domains/software/backend/references
---

# Backend development checklist

- [ ] Ticket restated; file list agreed
- [ ] Existing service/repo/job/API reused or permission asked to create
- [ ] Validation at the HTTP/command boundary
- [ ] Authn/authz on every privileged path
- [ ] Transactions at the persistence boundary
- [ ] Jobs/retries are idempotent
- [ ] Errors mapped to stable API/error shapes
- [ ] No secrets in logs; correlation id present
- [ ] No comments unless the repo allows them
- [ ] Out-of-scope bugs flagged, not fixed
