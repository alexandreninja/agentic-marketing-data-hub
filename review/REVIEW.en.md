# Historical G3 review

[Português](REVIEW.md) · [English](REVIEW.en.md)

Pages is live. The [G4 review](G4.en.md) covers the following candidate. See the [current review](RECYCLE.en.md) for the subsequent redesign.

## Continuity across Portfolio and Developer

Checkpoint `eeba5110287e2455a37a7cd0fd7c2753e11ebd96` remains the reference for the portfolio edition. This revision reused its theme, layouts, animations, interface and engine. A persistent notice identifies the unofficial, non-commercial demonstration. Screenshots and tests cover Executive, Movimento and Atlântico, three themes, filters, creatives and customization.

DataBuilder uses React, Tailwind, Inter, five shadcn/ui components and a custom visualization. The official MCP confirmed `dashboard-01`, the components and examples using Windows trusted certificates. The implementation preserves the composition of this review’s visual references, including teal navigation, an indicator strip, trend and distribution areas, and a table. The interface uses the data and objectives of the approved snapshot. The chart plots calculated values and makes each month’s values accessible.

- [Entry point for both editions](screenshots/before/editions-portal.png)
- [DataBuilder light theme](screenshots/before/databuilder-light.png)
- [DataBuilder dark theme](screenshots/before/databuilder-dark.png)
- [DataBuilder mobile](screenshots/before/databuilder-mobile.png)

All eight Portfolio Edition browser checks passed. The integrated test added five Chromium checks. It compared spend, impressions, leads, consolidated CPL, result and CPR in the DOM of both editions and the API across four selections, including a missing denominator. The test also visited both local routes, downloaded the ZIP, applied dependent filters, opened creatives and UTMs, persisted a profile, switched themes, exported a CSV and opened the DataBuilder HTML with networking disabled. It recorded zero page errors and zero external requests. The interface was inspected in the integrated browser, with automated regression checks in Playwright. DataBuilder desktop screenshots measure 1440 × 1000 and the mobile capture 390 × 844. The review also checked a width of 320 px.

The nine code tests covered the approved snapshot digest, identical data across four HTML files, seven comparisons between Developer Edition and the API, SQLite replay across five selections, and asset isolation in the DataBuilder HTML and ZIP. The audit covered the tree, Git lineage, manifest, HTML files and ZIP contents. The sections below retain the base review.

The ZIP was extracted into a dedicated temporary folder. Installation from the lockfile, the interface build and six engine and API tests succeeded. The generic edition ran using the packaged files. The candidate’s Docker Compose configuration was updated for the lockfile. Docker execution remained pending because Docker was unavailable in the review environment.

## Verified scope

The snapshot from seed 814713 contains 24 campaigns, 48 ads and 1,980 ad-by-day observations. The generator supplied the relationships, UTMs, conversions, overlaps and duplicates. The default selection consolidates 748 distinct fictional person–initiative pairs, including 701 linked and 47 additional pairs. Each filter triggers a recalculation.

Six Node tests passed. One compared the JavaScript engine with an independent SQLite calculation across five selections, including a period with no facts, a channel without link-click coverage and an objective without conversions. Tests covered key integrity, zero versus missing values, cross-platform deduplication, precedence of an explicit reference and contract validation.

Chrome 159 ran eight flow checks. The self-contained HTML opened through `file://` with networking disabled. The test also served the build at the expected Pages subpath, checked the download and queried the local API. It recorded zero page errors and zero external requests. Desktop captures measured 1440 × 960, with a mobile capture at 390 × 844 and a width check at 320 px.

- [Executive](screenshots/executive.png)
- [Movimento](screenshots/movimento.png)
- [Atlântico](screenshots/atlantico.png)
- [Atlântico on mobile](screenshots/atlantico-mobile.png)

## Sanitization

History starts in the portfolio repository. The build inventory and audit are reproducible. The manifest records inspected paths, audited lineage, artifact sizes and digests. The review inspected the generator source, absence of institutional data inputs, font notices, authorized brand and font binary, and screenshot contents.

| Surface | Treatment |
| --- | --- |
| Data, fixtures, IDs and results | Local generator and identical embedded snapshot across builds. Creatives generated from the synthetic catalogue |
| URLs, authentication, keys and configuration | Explicit Executive file selection. Institutional client, login, endpoints and original deployment configuration excluded |
| Fonts, graphics and marks | Portfolio authorization recorded in the [asset notice](../ASSET_NOTICE.en.md). The two open font families retain their license texts |
| Screenshots and metadata | PNGs generated during this review, checked for scope and tested for metadata |
| History and evidence | Independent history. Institutional checkpoints and receipts preserved in private custody |

## Reproduction

```sh
npm ci
npm run build
npm test
python scripts/replay_sql.py
npm run audit
npx playwright install chromium
node tests/browser.mjs
node tests/browser-editions.mjs
```

Set `BROWSER_PATH` to use a compatible installed Chrome. Docker Compose is included in the package. Docker was unavailable in the Windows review environment. The Google Cloud manifests are parameterized references and were not deployed. The browser review used Chromium.
