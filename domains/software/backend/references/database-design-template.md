---
name: database-design-template
description: Reference/checklist/template: Database design template. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: domains/software/backend/references
---

# Database design template

## Facts (ticket + existing schema only)
-

## Tables
### `table_name`
| Column | Type | Null | Default | Notes |
|--------|------|------|---------|-------|
| id | | no | | PK |
| | | | | |

Constraints / indexes:
- Unique:
- FK:
- Index (query it serves):

## Tenancy / audit
- Tenant key:
- created/updated/deleted:

## Risks
- Destructive migration?
- Backfill plan?
