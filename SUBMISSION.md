# Raat Ka Dak - Kiroween 2026 submission draft

**Category:** Resurrection
**Live app:** https://bookindia.github.io/raat-ka-dak/
**Code:** https://github.com/bookindia/raat-ka-dak (MIT, `/.kiro` at repo root, not gitignored)
**Demo video (< 3 min):** RaatKaDak_Kiroween2026_demo.mp4 (2:09) - YouTube link to be added after upload
**Team / Representative:** BookIndia Tourism (Devpost: ashok758)
**Bonus prizes to tick:** Best Startup Project (needs founder confirmation, LinkedIn and startup website: https://bookindia.ai); Bonus Blog Prize and Social Blitz only if a post is published before the deadline.

## Inspiration
For two centuries, India was stitched together by dak bungalows: rest houses a day's march apart where runners and officials changed horses, ate a plain meal and slept under a deep verandah. The telegraph, the railway and the highway made them redundant. Today many of them still stand as PWD circuit houses and forest rest houses, but they are almost impossible to find or enquire about online - no booking platform lists them. Halloween is the perfect excuse to resurrect them: an empty verandah, a flickering lamp and a story told by the chowkidar.

## What it does
Raat Ka Dak ("Night Mail") is a haunted-heritage stay finder for 12 real dak bungalows, circuit houses and forest lodges across 8 Indian states.
- Browse and filter by state, property type and a fear-level (skulls) slider.
- Every stay has a credited photograph (Creative Commons / public domain), practical travel tips, a Google Maps link and a booking note.
- "Light the lantern" reveals an original folklore tale. The UI says plainly that folklore is verandah storytelling, not verified history, and that coordinates are approximate.
- A "Story of the Dak" section explains why these buildings were forgotten.
- Enquiry form builds a prefilled email (to BookIndia) or WhatsApp message in the visitor's own app. No payments, no server, no stored data.
- Spooky UI: maroon and gold palette, fog, a flickering lantern cursor, accessible focus states, `prefers-reduced-motion` support, mobile responsive.

## How we built it (and how Kiro was used)
Everything below is logged honestly in `KIRO_USAGE.md` and `kiro-logs/` in the repo.
- **Kiro CLI (3.8.1, Free plan)** run on a Linux server, 10.92 of 50 free credits used in three runs.
- **Spec-driven development:** Kiro generated `requirements.md` (8 EARS requirements), `design.md` (data schema, components, 12 correctness properties) and `tasks.md` (12 tasks). When the real data forced changes (e.g. unverifiable build years became an `era` string) we fed the deltas back and Kiro synced the specs, hooks and steering before implementing.
- **Steering docs:** `product.md`, `tech.md`, `structure.md` (always included) kept the stack to plain HTML/CSS/JS, no build step, no external requests.
- **Agent hooks:** `validate-listings` (runs when `data/listings.json` is saved) and `a11y-check` (on CSS/HTML edits) encode our data and accessibility rules.
- **Property-based correctness checks:** the design's properties P1-P12 became `tests/listings.test.js`.
- **Review pass:** a third Kiro run audited contrast (found and fixed one muted-text pair at 4.44:1, now 4.56:1), focus and reduced-motion coverage, and added a requirement-to-code verification table to `tasks.md`.
- **Honest limits:** Kiro generated the specs, steering, hooks, app code, tests and review. Humans chose the idea, researched the 12 places and photos, wrote the listing data and folklore, tightened over-claims, deployed to GitHub Pages and recorded the demo. We did not use MCP, Powers, Crew or the IDE, and the hooks were exercised by prompting Kiro CLI rather than firing inside the IDE.

## Challenges we ran into
- Finding real, openly licensed photographs of genuine rest houses; many searches returned the wrong building, so every image was checked by eye and credited.
- Avoiding invented history: build years and folklore for real government buildings can mislead, so we label folklore as storytelling, mark coordinates approximate, and flag two listings that are historic photographs whose present status must be confirmed locally.
- Budget: a free plan with 50 credits forced us to spend Kiro on specs, scaffolding and review, and keep the rest lean.

## Accomplishments
A complete, accessible, zero-dependency product with real content, open licenses, and a transparent audit trail of how Kiro was used.

## What we learned
Spec-first plus steering made a cheap, small model budget go a long way; keeping specs in sync with reality (and telling Kiro about the deltas) mattered more than any single prompt.

## What's next
Verify allotment contacts for each property, add more states, let owners and local officers submit verified details, and connect enquiries to BookIndia's team workflow.

## Built with
HTML, CSS, JavaScript, Kiro CLI, GitHub Pages, Wikimedia Commons images.

## Judge access
No login required.
