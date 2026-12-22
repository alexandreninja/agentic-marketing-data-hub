# Diagram and preview sharpness

[Português](FOCUS.md) · [English](FOCUS.en.md)

Compared with [138c213](https://github.com/alexandreninja/agentic-marketing-data-hub/tree/138c2139294f3ca439e42b1029114bf7cf466f07). Open each PNG at 100% to compare the captured pixels. GitHub may downsample high-density images. The pairs use the Portuguese edition.

| Asset | CSS width · DPR | Reference | Candidate |
| --- | --- | --- | --- |
| Spreadsheet | 1440 · 1 | [Before](screenshots/before/focus-sheet-desktop.png) | [After](screenshots/focus-sheet-desktop.png) |
| Spreadsheet | 1440 · 2 | [Before](screenshots/before/focus-sheet-retina.png) | [After](screenshots/focus-sheet-retina.png) |
| Engineering | 820 · 2 | [Before](screenshots/before/focus-engineering-tablet.png) | [After](screenshots/focus-engineering-tablet.png) |
| Engineering | 1440 · 1 · 125% CSS | [Before](screenshots/before/focus-engineering-zoom.png) | [After](screenshots/focus-engineering-zoom.png) |
| Spreadsheet | 390 · 1 | [Before](screenshots/before/focus-sheet-mobile.png) | [After](screenshots/focus-sheet-mobile.png) |
| Executive | 390 · 1 | [Before](screenshots/before/focus-executive-mobile.png) | [After](screenshots/focus-executive-mobile.png) |
| Executive | 390 · 2 | [Before](screenshots/before/focus-executive-phone.png) | [After](screenshots/focus-executive-phone.png) |

## Findings

The 1600 × 900 spreadsheet occupied 824.09 × 463.55 CSS pixels on desktop. At DPR 1 the browser reduced its dimensions by nearly half. At DPR 2 the same 824.09 CSS pixels required about 1648 physical pixels. On an 820 px tablet the engineering diagram measured 746.19 px across. Fractional widths come from the fluid grid. The button had `transform: none` at rest. Entry and hover translations are temporary.

All six scenes use HTML, tables, embedded typefaces and SVG paths from the [catalogue](../docs/visual/README.en.md). The browser draws type and lines at display scale, including in the enlarged view. Styles stay local to each scene. In containers up to 560 px wide, the catalogue's narrow layout stacks information. On a 390 px screen, the original 27 px body type was equivalent to 6 px at a width of 354.89 px. The new sheet uses 15 px text and grows from 200 to 617 px tall. The timeline accounts for the extra height.

Shrinking a full dashboard made the figures hard to read. Up to a viewport width of 570 px, `picture` selects 1040 px captures taken at 520 CSS pixels and DPR 2. The three layouts show their metrics and the Hub shows its monthly trend. Larger screens and the enlarged view retain the full 1440 px capture. Extra density variants would increase the offline HTML size because it embeds every `srcset` candidate.

| Self-contained file | Previous bytes | Current bytes |
| --- | ---: | ---: |
| PT | 2,947,811 | 2,720,070 |
| EN | 2,904,649 | 2,679,491 |

Only the two portal indexes changed in the build manifest. The [approved notices](NOTICES.en.md), portrait, social and export PNGs, dashboards and ZIP remain intact.

## Reproduction

Use Node 24, Python and Chrome with `BROWSER_PATH` set. After `npm ci` and `npm run build`, run `node tests/visual-render.mjs`. To reproduce the pairs, pass the folder containing the `index.html` built at 138c213. Captures use offline Chrome 159 at device scale, emulated DPR and CSS zoom of 100% or 125%. PT and EN checks cover 21 widths from 320 to 1440 px, overflow, source selection, enlargement, keyboard and focus restoration. Physical devices were outside this test.

To sync future source changes, run `node scripts/portal-figures.mjs`. To refresh mobile details from the compiled dashboards, run `node scripts/portal-previews.mjs review/screenshots`. Rebuild afterwards. Both steps are optional with the checked-in assets.

Additional checks include `npm test`, `npm run audit`, [reading](reading.json), [timeline](timeline.json), [accessibility](experience.json), [interactions](interactions.json) and [languages](languages.json).
