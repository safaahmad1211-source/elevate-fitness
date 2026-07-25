# Architecture decision records

Use this folder for short ADRs when a durable choice is made.

Suggested topics (not yet decided here):

- Root Git monorepo migration (pending approval)
- npm as sole frontend package manager (recommended; Bun lock deletion pending approval)
- Cookie-based Sanctum SPA auth vs bearer localStorage tokens
- Retirement of Supabase client remnants
- Fate of legacy `Database/*.sql` dumps

## Template

```markdown
# Title

Date:
Status: Proposed | Accepted | Superseded

## Context

## Decision

## Consequences
```
