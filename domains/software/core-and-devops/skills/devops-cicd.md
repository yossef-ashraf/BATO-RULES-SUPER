---
name: devops-cicd
description: Work with pipelines, environments, build/test/deploy stages, secrets, and rollback — without inventing a platform. Use when editing GitHub Actions, GitLab CI, Dockerfiles, deploy scripts, or diagnosing a red pipeline.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: Programming
---

# DevOps & CI/CD

## When to load

CI is red, a deploy is being changed, environments/secrets/containers are in scope.

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an assumption as a fact.

- Match the existing pipeline. Do not add a second CI system.
- Secrets stay in the secret store the repo already uses — never in YAML or images.
- A pipeline must be deterministic: pin versions, cache safely, fail on test failure.
- Deploy changes need an owner yes. Production deploys are never “while we are here.”
- Prefer adding a job to the existing workflow over a new workflow file.

## Workflow

1. Read the existing workflow files and deployment docs.
2. Reproduce the CI failure locally if possible; otherwise quote the failing job log.
3. Change the smallest stage that fixes the issue.
4. Confirm required secrets/env vars are documented, not hardcoded.
5. State rollback (previous image/tag/commit).

## Deliverable

What failed, the exact workflow change, secrets required, rollback.

## References

- Read `../references/devops-cicd-checklist.md` and fill it. Do not skip the checklist.
