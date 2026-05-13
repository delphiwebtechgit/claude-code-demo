---
id: "005"
title: Custom CSS Variables over a CSS Framework
date: 2026-05-11
status: Accepted
---

## Context

Options considered: Tailwind CSS, CSS Modules, styled-components, plain CSS with custom properties.

## Decision

Use CSS custom properties (variables) defined on `:root[data-theme="dark"]` with per-component `.css` files.

## Reasons

- Zero runtime JS overhead (styled-components adds ~16 KB; Tailwind's JIT is build-time only but adds toolchain complexity)
- Theme switching later is a single attribute change on `<html data-theme="...">` — no JS required
- No PostCSS or additional build plugins needed — keeps the Dockerfile simple
- CSS custom properties are natively supported in all modern browsers
- Portfolio has one developer — no need for design-system enforcement

## Dark theme token palette

| Token                    | Value     |
|--------------------------|-----------|
| `--color-bg`             | `#0d1117` |
| `--color-surface`        | `#161b22` |
| `--color-border`         | `#30363d` |
| `--color-accent`         | `#58a6ff` |
| `--color-text-primary`   | `#e6edf3` |
| `--color-text-secondary` | `#8b949e` |

GitHub-inspired dark palette — familiar to developers.

## To add Tailwind later (optional)

```
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

All other architecture decisions remain identical.

## Consequences

- More verbose than utility classes for one-off styles
- No design-system constraints — acceptable for a single-developer portfolio
