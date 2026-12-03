# Requirements — Raat Ka Dak

Hackathon: Kiroween 2026 · Category: Resurrection  
Product owner: BookIndia Tourism · Support: Support@bookindiatourism.com

---

## REQ-1 · Curated Listings Data

**User story:** When a traveller opens the site, they can browse 12 curated heritage rest-house listings so that they can discover forgotten dak bungalows across India.

**Acceptance criteria:**
- `data/listings.json` contains exactly 12 objects.
- Each object has all required fields: `id`, `name`, `state`, `town`, `era`, `type`, `fear_level`, `folklore`, `travel_tips`, `lat`, `lng`, `google_maps_url`, `image.file`, `image.alt`, `image.credit`, `image.license`, `image.license_detail`, `image.source_url`, `booking_note`.
- `type` is one of: `dak_bungalow`, `circuit_house`, `forest_rest_house`.
- `fear_level` is an integer 1–5.
- `lat` is in range 8.0–37.5 (India); `lng` is in range 68.0–97.5 (India).
- `google_maps_url` starts with `https://www.google.com/maps/`.
- `image.license` is one of: `public-domain`, `CC-BY`, `CC-BY-SA`, `CC0`.
- `era` is a non-empty string describing the period (not an integer year; many buildings have no verified build date — never invent one).
- All 12 listings represent real historical properties across at least 6 different Indian states.

---

## REQ-2 · Filtering

**User story:** When a traveller wants to narrow choices, they can filter listings by state, by property type, and by fear level so that they only see properties matching their preferences.

**Acceptance criteria:**
- A state dropdown lists all distinct states present in the data plus an "All states" default.
- A type dropdown lists all three property types plus an "All types" default.
- A fear-level range slider shows values 1–5, labelled with skull icons, defaulting to 1–5 (show all).
- Changing any filter immediately updates the visible listing cards without a page reload.
- When no listings match the active filters, a "No haunted stays found — try loosening your filters" message is displayed.
- Filter state persists in the URL hash so links are shareable.

---

## REQ-3 · Listing Detail Modal

**User story:** When a traveller clicks a listing card, a detail modal opens so that they can read the full folklore story and find travel information without leaving the page.

**Acceptance criteria:**
- The modal displays: property name, state/town, era, type, fear level (skull icons), image with credit/license, travel tips, Google Maps link, enquiry buttons, and the "Light the lantern" toggle.
- The "Light the lantern" toggle is off by default; activating it reveals the full `folklore` text with a fade-in animation. The revealed text is labelled "Folklore — told on the verandah, not verified history".
- The Google Maps link opens `google_maps_url` in a new tab with `rel="noopener noreferrer"`. The UI notes that coordinates are approximate.
- The modal is closeable via a visible close button, the Escape key, and clicking the backdrop.
- Focus is trapped inside the modal while it is open and returns to the triggering card on close.
- `aria-modal="true"` and `role="dialog"` are set; the modal title is referenced by `aria-labelledby`.

---

## REQ-4 · Enquiry (No Server)

**User story:** When a traveller wants to enquire about a stay, they can contact BookIndia Tourism via email or WhatsApp so that no payment or server infrastructure is needed.

**Acceptance criteria:**
- An "Email enquiry" button generates a `mailto:Support@bookindiatourism.com` link with a prefilled subject `Enquiry: <listing name>` and body containing listing name, state, and town.
- A "WhatsApp" button generates a `https://wa.me/` link with a prefilled message containing the same details.
- An enquiry form collects: name, phone, email, travel dates, number of guests, chosen listing, and an optional note. On submission it builds a prefilled `mailto:` to `Support@bookindiatourism.com` and a prefilled `wa.me` link.
- The form displays the notice "No payment. No data is stored."
- Neither button submits to any server endpoint; no user data is stored anywhere.
- Both buttons are visible inside the detail modal and on each listing card.

---

## REQ-5 · Spooky UI & Theme

**User story:** When a traveller views the site, the visual design conveys the haunted-heritage atmosphere so that the experience matches the product's storytelling purpose.

**Acceptance criteria:**
- Colour palette: primary background `#2a0a10` (deep maroon), accent `#d4a64a` (gold), text `#efe3c8` (parchment). No other background colours introduced without contrast-ratio justification.
- Body font uses a system serif stack (Georgia, "Times New Roman", serif) with no external font requests.
- A CSS fog overlay animates across the hero section using `@keyframes`.
- A flickering lantern effect follows the cursor on non-touch devices, implemented in JS with a radial-gradient on a fixed overlay element.
- All motion animations (fog, flicker, fade) respect `@media (prefers-reduced-motion: reduce)` by pausing or removing animation.
- Skull icon used for fear level is an inline SVG or Unicode character, not an external image.

---

## REQ-6 · Accessibility

**User story:** When a traveller uses a keyboard or screen reader, they can navigate and use all features so that the site is inclusive.

**Acceptance criteria:**
- All interactive elements are reachable and operable by keyboard alone (Tab / Shift-Tab / Enter / Space).
- Visible focus indicators are present on all focusable elements (outline ≥ 2 px, contrast ≥ 3:1 against adjacent background).
- All images have meaningful `alt` text; decorative images use `alt=""`.
- Colour contrast for body text meets WCAG 2.1 AA (≥ 4.5:1); large text meets 3:1.
- The fear-level slider exposes `aria-label`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`.
- The "Light the lantern" toggle uses `aria-pressed` to reflect state.
- The site passes automated checks with no critical or serious violations.

---

## REQ-7 · Responsive & Mobile

**User story:** When a traveller visits on a mobile device, the layout adapts so that all content and controls are usable on small screens.

**Acceptance criteria:**
- Listing cards reflow to a single column at viewport widths ≤ 480 px; two columns at 481–768 px; three or more columns above 768 px.
- The filter bar collapses to a stacked layout on mobile.
- Touch targets (buttons, cards, links) are ≥ 44 × 44 px.
- The lantern cursor-light effect is disabled on touch devices (`window.matchMedia('(hover: none)')`).
- No horizontal scrollbar appears at any viewport width ≥ 320 px.

---

## REQ-8 · Story of the Dak Section

**User story:** When a traveller is unfamiliar with dak bungalows, they can read a contextual section explaining their history so that the resurrection angle of the product is clear.

**Acceptance criteria:**
- A dedicated `<section id="story">` exists on the page with a heading "The Story of the Dak".
- The section covers: origin in the telegraph/postal era, colonial and pre-independence use, current state of neglect, and BookIndia Tourism's role in resurecting online discoverability.
- Section is reachable from the main navigation via an anchor link.
- Section contains no external images; decorative elements use CSS only.
- Word count is 150–400 words.
