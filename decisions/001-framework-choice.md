---
id: "001"
title: React + Vite over plain HTML/CSS/JS
date: 2026-05-11
status: Accepted
---

## Context

The portfolio needs to scale from a static site (Phase 1) to an API-connected application (Phase 2/3). Plain HTML lacks component reusability and state management.

## Decision

Use React 18 with Vite 5 as the build tool.

## Reasons

- Vite's HMR makes development fast on Windows
- React's component model allows sections to be built and tested independently
- The hooks pattern maps cleanly onto the async data-loading lifecycle (useProfile, useProjects, useSkills)
- Vite produces optimised static assets that nginx serves efficiently
- Switching data sources in Phase 2 requires no component changes

## Consequences

- Adds a build step (`npm run build`) before Docker can serve the app
- `node_modules` (~100 MB) must be excluded from the Docker image — handled by multi-stage Dockerfile
