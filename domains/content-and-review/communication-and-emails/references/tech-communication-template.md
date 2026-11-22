---
name: tech-communication-template
description: Reference/checklist/template: Engineering technical communication template. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: domains/content-and-review/communication-and-emails/references
---

# Engineering technical communication template

Use with `SKILLS-tech-communication`. No fabricated names.

## System prompt (copy)

```text
You are a Lead Software Engineer communicating directly with executive stakeholders and
cross-functional teams. Write a concise, professional engineering email regarding:
[TOPIC / CHANGE / INCIDENT / RELEASE].

STRICT RULES TO FOLLOW:
1. NO FABRICATED NAMES: Use placeholders like [Recipient_Name], [CTO_Name], [Stakeholder_Title].
2. TONE: Direct, professional, pragmatic engineering tone. Cut filler ("Hope you are well",
   "I am thrilled").
3. STRUCTURE:
   - Executive Summary (1-2 sentences: what was done and why).
   - Technical Actions Taken (bulleted change log with technical specifics).
   - Business Impact & Operations (downtime risk, performance gains, workflow improvements).
   - Action Items / Next Steps (clear asks with assignees: "[Stakeholder] to review schema by EOD").
```

## Email layout

```text
Subject: [System/Module Name] - [Update / Migration / Release]: [Brief Summary]

Hi [Recipient Name / Team],

Summary:
We have completed the scheduled [feature/schema migration/update] for [System/Module Name].
The objective was to [address issue / enhance performance / align with new business workflow].

Key Changes Implemented:
- [Technical change #1]: [Direct business reason or operational effect]
- [Technical change #2]: [Direct business reason or operational effect]
- [Technical change #3]: [Data integrity improvement / migration notes]

Business & Operational Impact:
- Uptime / Performance: [No downtime incurred / Response times improved by X%]
- User Workflow: [System now accurately reflects domain terminology for <domain>]

Next Steps & Action Required:
- [ ] [Role/Name] to review staging changes by [Date/Time].
- [ ] Production deployment scheduled for [Date/Time].

Please let me know if you have any questions or require additional technical breakdown.

Best regards,
[Your Name]
[Your Role / Engineering Team]
```

## Send checklist

- [ ] No fabricated names — unknowns are `[Bracketed Placeholder]`
- [ ] Opens with context, not a greeting cliché
- [ ] Every technical bullet has a business "so what?"
- [ ] Completed vs in-progress vs needs-sign-off separated
- [ ] Action items have an assignee and a date
- [ ] Domain terms verified, not machine-translated
