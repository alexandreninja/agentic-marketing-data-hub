# Agentic Marketing Data Hub

[Português](README.md) · [Open the demo hub](https://alexandreninja.github.io/agentic-marketing-data-hub/) · [Case study guide](docs/guide.en.md) · [Test evidence](review/G4.md)

![Agentic Marketing Data Hub, a paid media and conversion analytics project by Alexandre Carvalho Ribeiro Costa](docs/visual/cover.en.png)

**How do you count leads when the same person appears on three channels?** In the demo, the lead counts for Meta Ads, Google Ads and TikTok Ads add up to 1,780. Matching records across channels yields **748 distinct person–initiative pairs**. You can [reproduce the difference](docs/guide.en.md#metrics) without an account.

I’m **Alexandre Carvalho Ribeiro Costa**. I worked on metric definitions, data integration and dashboard design for the paid media management platform delivered to Sebrae Rio in December 2026. This case study traces spend to conversions using **entirely synthetic data**. The figures illustrate the method and say nothing about Sebrae’s actual performance.

## 🧭 Start here

| I want to… | Where to go |
| --- | --- |
| Understand the professional case | [Problem, decisions and deliverable](docs/guide.en.md#case-study) |
| Try the dashboard | [Choose an edition](https://alexandreninja.github.io/agentic-marketing-data-hub/) |
| Understand the metrics | [Compare cost per result and cost per lead](docs/guide.en.md#metrics) |
| Explore the architecture | [From ad to dashboard](docs/guide.en.md#architecture) |
| Reproduce the solution | [Run the project or adapt the ZIP](docs/guide.en.md#reproduction) |
| Review tests and evidence | [Visual review](review/G4.md) · [Evidence index](EVIDENCE_INDEX.json) |

## Two editions, one calculation

![Portfolio Edition in the Sebrae Rio visual identity alongside the reusable DataBuilder interface in Developer Edition](docs/visual/editions.en.png)

| Edition | What to try | Downloads |
| --- | --- | --- |
| [**Portfolio · Sebrae Rio**](https://alexandreninja.github.io/agentic-marketing-data-hub/portfolio/) | Explore an initiative in the Executive, Movimento and Atlântico layouts. | [Offline HTML](https://alexandreninja.github.io/agentic-marketing-data-hub/agentic-marketing-data-hub.html) |
| [**Developer · DataBuilder**](https://alexandreninja.github.io/agentic-marketing-data-hub/developer/) | Choose metrics, inspect ad creatives and export the monthly series. | [Offline HTML](https://alexandreninja.github.io/agentic-marketing-data-hub/databuilder.html) · [Source ZIP](https://alexandreninja.github.io/agentic-marketing-data-hub/databuilder-source.zip) |

These links open the live GitHub Pages release. See the [candidate review](review/G4.md) to evaluate changes on this branch. The dashboards are in Brazilian Portuguese.

## How much does a registration cost?

Select **Inscrições** (registrations) for 2026. The same R$65,599.13 in ad spend yields a **cost per result** of R$4.75 and a **consolidated cost per lead** of R$145.13. The first uses 13,796 results reported by ad platforms. The second uses 452 distinct person–initiative pairs with evidence of paid traffic. Choose the denominator that answers your business question.

## From source to decision

![Data flow in the case study and demo, with the same calculations in both dashboards and the local API](docs/visual/architecture.en.png)

The [generator](data/generate.mjs) creates synthetic data. A [JavaScript engine](data/model.mjs) recalculates metrics for each filter in the browser and the [local API](docs/API.md). An [independent SQL query](data/metrics.sql) checks the results. AI can assist with development and interpretation. Both dashboards work offline without a language model.

- **Interface** · HTML, CSS and SVG in Portfolio. [React](https://github.com/facebook/react), [shadcn/ui](https://ui.shadcn.com/docs), [Tailwind CSS](https://tailwindcss.com/) and [Vite](https://github.com/vitejs/vite) in DataBuilder.
- **Calculation and verification** · [Node.js](https://github.com/nodejs/node), [Python](https://github.com/python/cpython), [SQLite](https://github.com/sqlite/sqlite) and [Playwright](https://github.com/microsoft/playwright).

[Specification in Portuguese](MASTER_SPEC.md) · [Glossary](docs/guide.en.md#glossary) · [AI tutor](docs/guide.en.md#tutoring) · [References](docs/guide.en.md#references)

## Reuse and rights

The [DataBuilder ZIP](https://alexandreninja.github.io/agentic-marketing-data-hub/databuilder-source.zip) defines the scope of the original code under the [MIT license](LICENSE-DEVELOPER.txt). Retain third-party notices. Portfolio Edition is an unofficial, noncommercial demonstration. The Sebrae brand, Campuni font, institutional interface, graphics and screenshots of this edition are excluded from that license. See [asset rights](ASSET_NOTICE.md).
