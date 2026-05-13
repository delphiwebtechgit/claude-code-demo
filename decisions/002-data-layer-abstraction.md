---
id: "002"
title: Service Layer Abstraction for Data Access
date: 2026-05-11
status: Accepted
---

## Context

Phase 1 has no backend. Phase 2 will add one. Without a seam, every component would need to be rewritten when the data source changes from local JSON files to an API.

## Decision

All data access is centralised in `src/services/api.js`. Components access data only through custom hooks (`src/hooks/`). No component ever imports from `src/data/` directly.

```
Component → hook (useProjects) → api.getProjects() → JSON file (Phase 1)
                                                    → fetch('/api/projects') (Phase 2)
```

## Reasons

- Phase 2 migration is a single-file change (`api.js` only) — all hooks and components remain unchanged
- Hooks own loading/error state consistently across the app
- `structuredClone()` in Phase 1 prevents accidental mutation of the JSON module cache

## Consequences

- Minor indirection overhead (negligible for a portfolio)
- Developers must not import from `src/data/` directly in components — this rule is documented here
