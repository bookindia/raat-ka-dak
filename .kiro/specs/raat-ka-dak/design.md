# Design — Raat Ka Dak

---

## Architecture

Static single-page application. No build step, no bundler, no backend.

```
Browser
  └── index.html          (single HTML file, all JS/CSS referenced via <link>/<script>)
       ├── css/styles.css  (all styles, custom properties, animations)
       ├── js/app.js       (all behaviour: fetch listings, filter, modal, mailto, WhatsApp)
       └── data/listings.json  (data-only, fetched at runtime via fetch())
```

GitHub Pages serves the repo root. `fetch('data/listings.json')` works because the HTML and JSON are on the same origin. No CORS headers needed.

Runtime flow:
1. Page loads → `app.js` fetches `data/listings.json`.
2. Data stored in module-level `let listings = []`.
3. `renderCards(filter(listings, activeFilters))` paints the grid.
4. Filter controls dispatch a `change` event → recompute filters → re-render grid.
5. Card click → open modal, populate from listing object, bind lantern toggle.
6. Enquiry buttons build URLs client-side and set `location.href` or open `window.open`.

---

## Data Model — `data/listings.json`

Top-level value: a JSON array of listing objects.

### Listing object schema

```jsonc
{
  "id":           "string, kebab-case, unique",
  "name":         "string, non-empty",
  "state":        "string, Indian state/UT name",
  "town":         "string",
  "era":          "string, non-empty — describes the period; never an invented integer year",
  "type":         "dak_bungalow | circuit_house | forest_rest_house",
  "fear_level":   "integer, 1–5",
  "folklore":     "string, 80–500 chars — the spooky story revealed by lantern toggle",
  "travel_tips":  "string, 60–300 chars — practical advice",
  "lat":          "number, 8.0–37.5",
  "lng":          "number, 68.0–97.5",
  "google_maps_url": "string, starts with https://www.google.com/maps/",
  "image": {
    "file":          "string, path relative to repo root, e.g. assets/img/aritar.jpg",
    "alt":           "string, meaningful description for screen readers",
    "credit":        "string, photographer or institution name",
    "license":       "public-domain | CC-BY | CC-BY-SA | CC0",
    "license_detail":"string, e.g. 'CC BY 4.0' or 'Public domain'",
    "source_url":    "string, URL to original image source"
  },
  "booking_note": "string"
}
```

Validation rules (enforced by `validate-listings.kiro.hook`):
- All fields above are required; no field may be `null` or empty string.
- `id` values are unique across the array.
- `era` is a non-empty string (not an integer — many buildings lack a verified build date).
- `fear_level` integer, 1–5.
- `lat` number, 8.0–37.5; `lng` number, 68.0–97.5.
- `google_maps_url` matches regex `^https://www\.google\.com/maps/`.
- `image.license` is one of the four allowed values.
- Array length is exactly 12.

---

## Palette & Typography

| Token | Value | Usage |
|---|---|---|
| `--color-bg` | `#2a0a10` | Page and card backgrounds |
| `--color-accent` | `#d4a64a` | Headings, borders, interactive highlights |
| `--color-text` | `#efe3c8` | Body copy (parchment) |
| `--color-muted` | `#9e8060` | Secondary text, metadata |
| `--color-surface` | `#3d1018` | Raised surfaces (cards, modal) |

Font: system serif stack — `Georgia, "Times New Roman", serif`. No external font requests.

---

## Component List

| Component | File | Responsibility |
|---|---|---|
| ListingCard | js/app.js `renderCard(listing)` | Renders a `<article>` card; emits click to open modal |
| FilterBar | js/app.js `initFilters()` | State/type dropdowns + fear-level slider; triggers re-render |
| Modal | js/app.js `openModal(listing)` / `closeModal()` | Displays full listing detail; traps focus |
| LanternToggle | js/app.js `initLanternToggle(modal, listing)` | `aria-pressed` button; reveals folklore on activation; labels text as "Folklore — told on the verandah, not verified history" |
| EnquiryButtons | js/app.js `buildEnquiryLinks(listing)` | Builds mailto and WhatsApp URLs; no server call |
| EnquiryForm | index.html + js/app.js | Form collecting name, phone, email, dates, guests, listing, note; builds prefilled mailto + wa.me; shows "No payment. No data is stored." |
| FogOverlay | css/styles.css `#fog` | CSS-only animated fog `<div>` in hero |
| CursorLantern | js/app.js `initCursorLantern()` | Fixed overlay, `radial-gradient` follows `mousemove`; disabled on `hover:none` |
| StorySection | index.html `<section id="story">` | Static HTML; no dynamic data |

---

## File Layout

```
raat-ka-dak/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── data/
│   └── listings.json
├── assets/
│   └── img/
│       └── <listing-id>.jpg   (12 images, public-domain / CC licensed)
├── tests/
│   ├── listings.test.js       (property-based + schema tests, plain JS, run with Node)
│   └── a11y.test.js           (axe-core smoke test via jsdom or Playwright)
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

---

## Correctness Properties for Property-Based Testing

These are invariants that must hold for any valid `listings.json`. Implement in `tests/listings.test.js` using hand-rolled property checks over the actual data file.

| # | Property | How to verify |
|---|---|---|
| P1 | Exactly 12 listings | `listings.length === 12` |
| P2 | All IDs unique | `new Set(ids).size === 12` |
| P3 | All required fields present and non-empty | For each listing, iterate required keys; assert `typeof v === 'string' \|\| typeof v === 'number'` and `v !== ''` |
| P4 | `fear_level` ∈ {1,2,3,4,5} | `Number.isInteger(fl) && fl >= 1 && fl <= 5` |
| P5 | `lat` within India bounding box | `lat >= 8.0 && lat <= 37.5` |
| P6 | `lng` within India bounding box | `lng >= 68.0 && lng <= 97.5` |
| P7 | `google_maps_url` well-formed | Regex `^https://www\.google\.com/maps/` |
| P8 | `image.license` in allowed set | `['public-domain','CC-BY','CC-BY-SA','CC0'].includes(license)` |
| P9 | `type` in allowed set | `['dak_bungalow','circuit_house','forest_rest_house'].includes(type)` |
| P10 | `era` is a non-empty string | `typeof era === 'string' && era.length > 0` |
| P11 | At least 6 distinct states covered | `new Set(states).size >= 6` |
| P12 | No listing has identical `lat`+`lng` as another | All `lat,lng` pairs unique |
