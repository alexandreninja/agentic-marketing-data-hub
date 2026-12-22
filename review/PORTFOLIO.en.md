# From spreadsheet to platform

[Português](PORTFOLIO.md) · [English](PORTFOLIO.en.md) · [Case study](../README.en.md) · [Evidence index](../EVIDENCE_INDEX.json)

**Candidate awaiting visual and editorial review.** The [earlier candidate](https://github.com/alexandreninja/agentic-marketing-data-hub/tree/b76e449904c141e26ec7ee2a50dc5e088492638d) remains in the history of `codex/portfolio-experience`. The Verify candidate workflow identifies the revision. Pages remains at `986459c199fd7f84ba2857207f0f1fe657494a33`.

## Review path

Extract the entire `portfolio-and-developer-candidate` artifact and open `index.en.html` or `index.html`. The [guide](../docs/guide.en.md#reproduction) covers local hosting. Published links still show the previous release.

| Previous opening | Candidate opening |
| --- | --- |
| ![Institutional title and dashboard](screenshots/before/portfolio.png) | ![Full authorship, warning, challenge and demo](screenshots/editions-portal.png) |

[English desktop](screenshots/portal-en.png) · [English mobile](screenshots/portal-mobile-en.png) · [Tablet](screenshots/portal-tablet.png) · [Profile](screenshots/profile.png)

I opened with the challenge of counting registrations claimed by multiple channels. Figtree and a deep navy and teal palette frame the portfolio. The Sebrae identity stays within the case. The portal footer embeds the original WebP with a circular CSS crop. Both READMEs link to this profile when the local server is running.

1. Compare Executive, Motion and Atlantic by touch or keyboard. Enlarge a screen, press Escape and check focus restoration. The [full dashboard warning](screenshots/welcome-mobile.png) precedes entry. A regression test restores just the previous welcome paragraph and verifies the two published Portuguese file hashes.
2. Open the [person and initiative note](screenshots/reading-note.png) in chapter 3, close it and change channels. In the fictional example the channel counts add up to 1,780 while the union yields 748 pairs. Clearing all channels prompts a selection. Consolidated CPL uses the simulation’s own rules.
3. Follow chapters 4–6 to the [demo](screenshots/case-frame.png), then chapter 8 to the Hub. Only the generic ZIP supports study, adaptation and implementation. The [license scope](../ASSET_NOTICE.en.md) excludes the institutional experience and portrait.

## Engineering and review

The [shared source](../portal/story.json) supplies eight chapters in three acts and 23 terms per language. Run `node scripts/story.mjs` after editing. The [catalog](../docs/visual/README.en.md) preserves both GIFs and 38 existing illustrations, 19 of which were recomposed, and adds two synthetic spreadsheet illustrations. Verification covered 40 PNGs, 80 mobile checks and six icon sizes. Repository previews use 1280 × 640 art. Page metadata uses 1200 × 630 thumbnails.

I reused CSS, Web Animations, IntersectionObserver, ResizeObserver and pointer events. The contents follow reading progress. Layout changes take 360 ms and channel feedback takes 240 ms. Reduced motion disables these effects. I removed an experimental transition after Chrome reported cancellations between documents.

| Local check | Evidence |
| --- | --- |
| Clean baseline install, build and tests | 14/14 baseline and 19/19 candidate. Generator, engine and SQL preserved. [Contracts](../tests/editions.test.mjs) and [editorial checks](../tests/editorial.test.mjs). |
| Browser, API and SQLite | [Dashboard](browser-results.json), [cross-edition parity](browser-editions.json), [five grains](../tests/model.test.mjs) and [adaptation](../tests/reuse.test.mjs). |
| Chrome 159, keyboard and emulated touch | [Languages](languages.json), [motion](interactions.json), [offline focus restoration](reading.json) and [nine axe states](experience.json). No automated violations. Manual items remain flagged. |
| Public assets | [Local audit](sanitization.json), [archive check](../tests/archive.test.mjs) and per-file hashes in `dist/manifest.json`. CI checks history including the candidate commit. |
| Independent reproduction | [Specification](isolated/SPEC.md), [checkpoint](isolated/CHECKPOINT.md), [observations](isolated/observations.json) and [independent verifier](isolated/verify.mjs). |

An agent with no project history received only the ZIP. Both builds passed all nine tests in a fresh directory. Four fictional submissions added two pairs. Annual leads went from 748 to 750, Meta Ads on January 3 from 8 to 10 and Google Ads stayed at 589. The empty filter returned null. Annual spend stayed at 16,482,383 BRL cents. Linked spend grew because a new link brought an additional fact into scope.

## Handoff and limits

Five Astra agent assignments covered writing and localization, artwork and rendering, generic engineering, independent reproduction and independent review. Findings led to fixes in the English guide link, social image routes, translated layout names and asset notices. Authorship and business decisions remain human.

Run `npm ci`, `npm run build`, `npm test`, `python scripts/replay_sql.py`, `node scripts/story.mjs --check`, `python scripts/check_links.py` and `npm run audit`. Follow the [browser setup](RECYCLE.en.md) and also run `node tests/reading.mjs`. The [catalog](../docs/visual/README.en.md) covers artwork.

These tests cover synthetic data and the stated browser. They do not certify institutional records, customer acquisition, legal compliance, all browsers or complete accessibility. Visual, editorial and distribution decisions require human approval. No merge, Pages update, final article or final video.
