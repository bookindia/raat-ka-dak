---
inclusion: always
---

# Structure Steering — Raat Ka Dak

## Repository layout

```
raat-ka-dak/            ← repo root, served by GitHub Pages
├── index.html          ← single HTML entry point
├── css/
│   └── styles.css      ← all styles; no other CSS files
├── js/
│   └── app.js          ← all JS behaviour; no other JS files
├── data/
│   └── listings.json   ← 12 listing objects; schema in design.md
├── assets/
│   └── img/            ← one image per listing, named <listing-id>.jpg
├── tests/
│   ├── listings.test.js
│   └── a11y.test.js
├── .kiro/
│   ├── specs/raat-ka-dak/
│   │   ├── requirements.md
│   │   ├── design.md
│   │   └── tasks.md
│   ├── steering/
│   │   ├── product.md
│   │   ├── tech.md
│   │   └── structure.md
│   └── hooks/
│       ├── validate-listings.kiro.hook
│       └── a11y-check.kiro.hook
└── README.md
```

## Rules

- **One CSS file, one JS file.** Do not split into multiple modules or partials. The constraint is deliberate: GitHub Pages, no build step, simplicity.
- **No inline styles** in `index.html` except where a CSS custom property must be set dynamically by JS (e.g. `--mouse-x`). Use class names and CSS instead.
- **No inline `<script>` blocks** in `index.html` other than a `<script src="js/app.js" defer>` tag.
- **`data/` is data-only.** Do not add logic or markup there.
- **`assets/img/` is images-only.** File names must match the `id` field of the corresponding listing object (e.g. `jhansi-dak-1882.jpg`).
- **Tests do not ship to users.** The `tests/` directory is not linked from `index.html`.
- **`.kiro/` is tooling-only.** No `.kiro/` content is referenced from the site.

## Naming conventions

- Listing `id`: kebab-case, pattern `<town>-<type-abbreviation>-<year>`, e.g. `shimla-circuit-1888`.
- CSS class names: kebab-case, BEM-lite (`block__element--modifier`).
- JS function names: camelCase verbs (`renderCard`, `openModal`, `buildEnquiryLinks`).
- Image files: match listing `id` exactly, `.jpg` extension.
