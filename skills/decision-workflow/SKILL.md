---
name: decision-workflow
description: Preserve the Decision Log record model and keep workspace views derived from one source of truth.
---

# Decision workflow

## Record model

The current demo record contains an ID, title, rationale, decision date, and status (`active` or `inactive`). The workspace keeps records in React state; the current demo does not persist them across refreshes.

## Working rules

- Validate and normalize input before saving; keep validation errors specific and visible.
- Use stable IDs to edit or change one record without replacing unrelated records.
- Derive folders, filtered lists, totals, and monthly activity from the same record collection.
- Keep search and list filters scoped to the records view; analytics summarize the full collection.
- Keep status transitions reversible and update all views from the changed record.
- Use explicit empty states that tell the user how to add or find a decision.
- Do not claim cloud storage, shared team data, authentication, or audit history unless implemented.

## Done when

Create, edit, search, filter, open, and status-change flows agree about each record and have clear empty/error states.
