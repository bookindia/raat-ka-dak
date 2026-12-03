# Tasks — Raat Ka Dak

Each task references the requirement(s) it satisfies. Complete in order; later tasks build on earlier ones.

---

- [x] **TASK-01 · Repo scaffold** _(REQ-1, REQ-8)_  
  Create the directory structure: `css/`, `js/`, `data/`, `assets/img/`, `tests/`, `README.md`. Add a `.gitignore` (ignore OS files, no `node_modules` unless a test runner is added). Commit as the initial scaffold.

- [x] **TASK-02 · Listings data** _(REQ-1)_  
  Populate `data/listings.json` with exactly 12 listing objects covering ≥ 6 states, all three `type` values, all five `fear_level` values represented, and public-domain / CC images sourced with credits. Each listing uses `era` (a descriptive string) instead of a `built_year` integer — never invent a build date that cannot be verified. Include `image.license_detail` for each image. Validate manually against the schema in `design.md` before committing.

- [x] **TASK-03 · HTML skeleton** _(REQ-6, REQ-7, REQ-8)_  
  Write `index.html`: `<!doctype html>`, `lang="en"`, viewport meta, charset, stylesheet `<link>`, semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section id="story">`, `<footer>`), skip-link, modal placeholder `<div id="modal" role="dialog" aria-modal="true" hidden>`, fog `<div id="fog">`, lantern overlay `<div id="lantern-overlay">`. No inline styles. No external font requests — use the system serif stack.

- [x] **TASK-04 · CSS theme & layout** _(REQ-5, REQ-6, REQ-7)_  
  Implement `css/styles.css`: CSS custom properties for the colour palette (`--color-bg: #2a0a10`, `--color-accent: #d4a64a`, `--color-text: #efe3c8`), system serif font stack, responsive card grid (1 / 2 / 3+ columns), filter bar stacking, fog `@keyframes` animation, focus-visible outline, `@media (prefers-reduced-motion: reduce)` block that removes all animations and transitions. Verify contrast ratios for body text (≥ 4.5:1) and large text (≥ 3:1) before committing.

- [x] **TASK-05 · Listings render & filter** _(REQ-1, REQ-2)_  
  In `js/app.js`: `fetch('data/listings.json')` on `DOMContentLoaded`, populate state/type dropdowns from data, render all cards via `renderCard()`, wire filter controls to re-render, persist active filters to URL hash (`#state=&type=&fear=`), show empty-state message when no cards match.

- [x] **TASK-06 · Detail modal** _(REQ-3)_  
  Implement `openModal(listing)` and `closeModal()`: populate all modal fields (including `era` in place of `built_year`), bind Escape key and backdrop click to close, trap focus (`querySelectorAll` focusable, cycle with Tab/Shift-Tab), restore focus to triggering card on close. Set `aria-labelledby` to the modal title element's `id`. Note in the UI that coordinates are approximate.

- [x] **TASK-07 · Lantern toggle** _(REQ-3, REQ-5, REQ-6)_  
  Implement `initLanternToggle()` inside the modal: button with `aria-pressed="false"`, on activation set `aria-pressed="true"`, reveal `<p class="folklore">` with a CSS fade-in (skipped under `prefers-reduced-motion`). The folklore paragraph is prefixed with the label "Folklore — told on the verandah, not verified history". Toggle is re-initialised each time the modal opens.

- [x] **TASK-08 · Enquiry buttons & form** _(REQ-4)_  
  Implement `buildEnquiryLinks(listing)` returning the mailto URL and the `wa.me` URL with prefilled text. Render two buttons inside each card and inside the modal. Implement an enquiry `<form>` on the page (name, phone, email, dates, guests, chosen listing, note) that builds a prefilled `mailto:Support@bookindiatourism.com` and a `wa.me` link on submit. Display "No payment. No data is stored." near the form. No `<form>` posts to any server endpoint. Add `rel="noopener noreferrer"` to both links.

- [x] **TASK-09 · Spooky UI effects** _(REQ-5, REQ-7)_  
  Implement `initCursorLantern()`: on `mousemove` update CSS custom properties `--mouse-x` / `--mouse-y` on `#lantern-overlay`; the overlay uses `radial-gradient` at those coordinates. Guard with `window.matchMedia('(hover: none)').matches` to skip on touch devices. Fog animation already in CSS; confirm it pauses under `prefers-reduced-motion`.

- [x] **TASK-10 · Story of the Dak section** _(REQ-8)_  
  Write the `<section id="story">` static HTML content (150–400 words): telegraph-era origin, colonial use, post-independence neglect, BookIndia Tourism's discoverability mission. Add anchor `#story` to the nav. No external images in this section.

- [x] **TASK-11 · Property-based tests** _(REQ-1)_  
  Write `tests/listings.test.js` implementing properties P1–P12 from `design.md`. Run with `node tests/listings.test.js` (no test-runner dependency required; use `assert` from Node stdlib). P10 checks that `era` is a non-empty string (not `built_year`). All 12 properties must pass before the data file is considered complete.

- [ ] **TASK-12 · Accessibility audit & README** _(REQ-6, REQ-7)_  
  Run axe-core or Lighthouse against the built site (can use `npx serve . && npx axe http://localhost:3000`); fix any critical/serious violations. Write `README.md`: project summary, hackathon context, local preview instructions (`npx serve .`), image license table, and contact information. The footer lists image credits for all 12 photos and carries a disclaimer about folklore.

---

## Verification

_Appended 2026-12-03 by running the a11y-check and validate-listings hooks manually._

| Requirement | Satisfied by | Notes |
|---|---|---|
| **REQ-1 · Curated Listings Data** | `data/listings.json` (12 objects) + `tests/listings.test.js` P1–P12 | All 12 schema tests pass: unique IDs, all required fields, correct types, fear levels 1–5, lat/lng in India bounding box, google_maps_url prefix, image.license values, era as non-empty string, ≥ 6 states, no duplicate coordinates. |
| **REQ-2 · Filtering** | `js/app.js` — `initFilters()`, `filterListings()`, `writeFiltersToHash()`, `readFiltersFromHash()` | State and type dropdowns populated from data; fear-level range slider (1–5); re-render on change via `applyFilters()`; empty-state message; filter state persisted in URL hash. |
| **REQ-3 · Listing Detail Modal** | `js/app.js` — `openModal()`, `closeModal()`, `trapFocus()`, `initModal()` | Modal displays all required fields including era, travel tips, map link with "(coordinates are approximate)" note, lantern toggle, enquiry buttons. Closeable via close button, Escape, and backdrop click. Focus trap implemented; focus returns to triggering card on close. `role="dialog"`, `aria-modal="true"`, `aria-labelledby="modal-title"`. |
| **REQ-4 · Enquiry (No Server)** | `js/app.js` — `buildEnquiryLinks()`, `initEnquiryForm()` | Email button generates `mailto:Support@bookindiatourism.com` with prefilled subject/body. WhatsApp button generates `https://wa.me/` link. Enquiry form (name, phone, email, dates, guests, listing, note) builds prefilled mailto/wa.me on submit. "No payment. No data is stored." notice visible. No server endpoint. `rel="noopener noreferrer"` on both links. |
| **REQ-5 · Spooky UI & Theme** | `css/styles.css` + `js/app.js` — `initCursorLantern()` | Palette: `--color-bg: #2a0a10`, `--color-accent: #d4a64a`, `--color-text: #efe3c8`. System serif stack; no external font requests. Fog `@keyframes fog-drift` on hero. Cursor lantern via `radial-gradient` on `#lantern-overlay`, gated on `(hover: none)`. All motion gated by `prefers-reduced-motion`. Skull icons are Unicode (`💀`). |
| **REQ-6 · Accessibility** | `css/styles.css` + `index.html` + `js/app.js` | All interactive elements keyboard-reachable. `:focus-visible` outline 2 px `--color-accent` on all focusables; no `outline:none` suppressors. All `<img>` tags carry `alt`. Contrast verified: body text ≥ 14.35:1, gold accent ≥ 7.27:1, muted text ≥ 4.56:1 on all backgrounds (WCAG AA; `--color-muted` corrected from `#9e8060` to `#a08262`). Fear slider exposes `aria-label`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`. Lantern toggle carries `aria-pressed`. 25/25 programmatic a11y checks pass. |
| **REQ-7 · Responsive & Mobile** | `css/styles.css` responsive breakpoints + `js/app.js` `initCursorLantern()` | Cards: 1 column ≤ 480 px, 2-column auto-fill at 481–768 px, 3+ columns above 768 px (`minmax(300px,1fr)`). Filter bar stacks at ≤ 480 px. Buttons/cards `min-height: 44px`. Lantern effect disabled via `(hover: none)` guard. No `overflow-x` sources; `overflow-x: hidden` on body. |
| **REQ-8 · Story of the Dak Section** | `index.html` — `<section id="story">` | Section exists with `id="story"` and `aria-labelledby="story-heading"`. Heading "The Story of the Dak". Content covers telegraph-era origin, colonial use, post-independence neglect, BookIndia's discoverability mission (~370 words, within 150–400 word range). Reachable from nav via `<a href="#story">`. No external images; all decoration via CSS. |

### Gaps and honest notes

- **REQ-7 touch-target audit**: CSS `min-height: 44 px` is set on `.btn` and filter controls, but card action buttons use `font-size: 0.8rem` with reduced padding (`0.4em 0.9em`). The `min-height: 44px` override on `.listing-card__actions .btn` preserves the minimum, but actual rendered hit areas should be verified visually on a device.
- **REQ-6 automated Lighthouse/axe run**: TASK-12 (axe-core/Lighthouse audit) is marked incomplete; no browser-rendered automated check has been run. The 25-point programmatic audit above covers the static markup and CSS. A full Playwright + axe-core run against a served instance is the recommended next step.
- **TASK-12** remains open (see above).
