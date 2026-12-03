---
inclusion: always
---

# Tech Steering — Raat Ka Dak

## Stack constraints (non-negotiable)

- **Vanilla HTML / CSS / JS only.** No React, Vue, Svelte, or any JS framework.
- **No build step.** No webpack, Vite, Rollup, or transpiler. The repo root is served directly.
- **No backend.** No Node server, no serverless functions, no API calls to any service we operate.
- **No dependencies at runtime.** No npm packages shipped to the browser. Google Fonts is the only external request at page load.
- **Hosted on GitHub Pages** (free tier). All paths must be relative or root-relative; no server-side routing.

## Preferred patterns

- Use `fetch()` to load `data/listings.json` once on `DOMContentLoaded`; cache in a module-level variable.
- Use CSS custom properties (`--var`) for all theme tokens (colours, spacing, font sizes).
- Use `<template>` elements or `innerHTML` with sanitised values for card/modal rendering. Never pass raw user input to `innerHTML`.
- Use `addEventListener` with named handler functions so handlers can be removed (important for modal focus trap teardown).
- Use `URLSearchParams` / `location.hash` for shareable filter state; no `history.pushState` needed.

## Accessibility non-negotiables

- `prefers-reduced-motion`: every `@keyframes` animation and JS-driven transition must be gated.
- Focus management: modal open traps focus; modal close returns focus to the triggering element.
- All interactive custom elements (lantern toggle, fear-level slider) carry correct ARIA attributes.

## Testing

- `tests/listings.test.js`: pure Node, no test runner. `node tests/listings.test.js` must exit 0.
- `tests/a11y.test.js`: optional Playwright + axe-core smoke test. Not required for the hackathon submission but scaffolded.

## Image rules

- All images must be public-domain, CC0, CC-BY, or CC-BY-SA.
- Store locally in `assets/img/` to avoid external image dependencies.
- Credits and license must be shown visibly on the card or in the modal.
- Maximum image dimensions: 1200 × 900 px; keep file size under 300 KB per image.
