---
id: "004"
title: Three-Phase Architecture
date: 2026-05-11
status: Accepted
---

## Context

Adding a backend and database on day one over-engineers a portfolio. But designing Phase 1 without future phases in mind causes painful rewrites later.

## Decision

Three distinct phases with explicit, narrow change sets:

- **Phase 1** — React frontend + JSON data files + Docker + ngrok
- **Phase 2** — Add Node.js/Express backend (`backend/` directory)
- **Phase 3** — Add PostgreSQL + GitHub API integration + CI/CD

## Phase Transition Table

| Concern          | Phase 1        | Phase 2             | Phase 3         |
|------------------|----------------|---------------------|-----------------|
| Data source      | JSON files     | Express API         | DB + GitHub API |
| `api.js`         | JSON import    | fetch('/api/...')   | unchanged       |
| docker-compose   | 2 services     | 3 services          | 4 services      |
| nginx.conf       | static only    | + /api proxy        | unchanged       |
| Components/Hooks | —              | unchanged           | unchanged       |
| Contact form     | mailto link    | POST /api/contact   | unchanged       |

## Consequences

- Phase transitions require minimal code changes by design
- The `backend/` directory does not exist until Phase 2 starts
- New ADR entries will be added in decisions/ as each phase begins
