# How Kiro was used (honest log)

Kiro CLI 3.8.1 (V3 engine, `auto` model, Kiro Free plan, 50 credits) was run non-interactively on a Linux server.
Credits: 0 -> 1.60 -> 7.83 -> 10.92 of 50 (read from `kiro-cli chat "/usage"` after each run). **Total used: 10.92 credits.**
Raw prompts and Kiro's final replies are in [`kiro-logs/`](kiro-logs/).

## What Kiro generated

| Run | Prompt | Kiro produced | Credits |
|---|---|---|---|
| 1 | `kiro-logs/prompt1-specs-steering-hooks.txt` | `.kiro/specs/raat-ka-dak/{requirements,design,tasks}.md` (8 EARS requirements, schema, 12 property-based correctness properties, 12 tasks); `.kiro/steering/{product,tech,structure}.md` (always-included); two agent hooks `validate-listings` and `a11y-check` | 1.60 |
| 2 | `kiro-logs/prompt2-spec-sync-and-build.txt` | Synced all specs/hooks to the real data, then wrote `index.html`, `css/styles.css`, `js/app.js`, `tests/listings.test.js` (P1-P12 property checks), `README.md`; ran the tests | 6.23 |
| 3 | `kiro-logs/prompt3-review-and-verification.txt` | Contrast audit (one muted-text pair fixed 4.44 -> 4.56:1), focus/reduced-motion review, requirement-to-code verification appended to `tasks.md`, ran tests | 3.09 |

## What humans (BookIndia) did, not Kiro

- Chose the idea, category and scope (Resurrection: India's forgotten dak bungalows / circuit houses / forest lodges).
- Researched and selected the 12 real places and the 12 Creative Commons / public-domain photos from Wikimedia Commons, and recorded credits.
- Wrote `data/listings.json` (listing data, original folklore text, tips). Folklore is invented storytelling and labelled as such in the UI.
- Deliberate spec deviations (fed back to Kiro in run 2 so the specs match reality): the draft `built_year` integer became an `era` string, because most build years cannot be verified.
- Review fixes after Kiro's build: toned down over-claims in the hero and story text, added a favicon, LICENSE (MIT), `.nojekyll`.
- Deployment to GitHub Pages and the demo video.

## Kiro features used

- **Specs** (requirements -> design -> tasks) driving the implementation prompts.
- **Steering** docs (`.kiro/steering/*`, `inclusion: always`) for product, stack and structure rules.
- **Agent hooks** (`.kiro/hooks/*.kiro.hook`, `fileEdited`) for data validation and accessibility checks. In this CLI-only build the hook checklists were executed by hand-prompting Kiro (runs 2-3); they are designed to fire automatically in Kiro IDE.
- **Property-based correctness properties** written into the design and implemented as hand-rolled checks in `tests/listings.test.js`.
- **Not used**: MCP servers, Powers, Crew, Kiro IDE, Kiro Web (needs a paid plan).

## Limitations

- Free-plan budget meant Kiro was used for specs, scaffolding and review, not for every line.
- TASK-12 (browser axe-core run) was not performed by Kiro; contrast was checked statically.
