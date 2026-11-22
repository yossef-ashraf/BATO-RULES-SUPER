---
name: editorial-workflow-roles
description: Set up content governance in a CMS (roles, permissions, draft/review/publish workflow, scheduling, versioning, audit trail). Use when the user needs editor/reviewer/admin roles, approval flows, content calendars, scheduled publishing, or preventing accidental publishing.
---

# Editorial Workflow & Roles

## Roles (least privilege)
| Role | Can |
|---|---|
| Contributor | create/edit own drafts, submit for review |
| Editor | edit all content, request changes, schedule |
| Publisher/Approver | approve and publish |
| SEO/Media manager | edit SEO fields, manage assets |
| Admin | users, schema, settings, integrations |

Separate **content permissions** from **schema/config permissions**; schema changes belong to developers via code review.

## Workflow states
`Draft -> In Review -> Approved -> Scheduled/Published -> Archived`. Each transition has an owner, notification, and (optionally) a checklist: spelling, links, alt text, SEO fields, legal sign-off.

## Features to enable
- Versioning with diff and rollback.
- Preview links (draft preview environment) shared securely.
- Scheduled publish/unpublish with timezone clarity.
- Audit log: who changed/published what and when.
- Required-field validation before publish.
- Webhooks to rebuild static sites / purge CDN on publish.

## Governance
Style guide, naming and slug conventions, taxonomy owner, content lifecycle (review dates, expiry), redirect policy for removed pages.

## Environments
Staging CMS for schema changes; migrate schema via code/exports, not manual clicking in production.
