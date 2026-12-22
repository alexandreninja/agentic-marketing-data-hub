# Sebrae Rio Paid Media Management Platform · 2026 Management Dashboard

[Português](README.md) · [English](README.en.md) · [Published site, previous release](https://alexandreninja.github.io/agentic-marketing-data-hub/)

![Screenshot of the 2026 management dashboard for Sebrae Rio’s paid media platform](docs/visual/cover.en.png)

How much does a registration cost when the same person shows up across three channels? The Sebrae Rio dashboard lets managers start with an initiative’s spend, inspect its campaigns and check which conversions can be traced to paid media. The Portfolio Edition recreates that experience with entirely synthetic data.

[**Evaluate the bilingual dashboard →**](docs/guide.en.md#reproduction) · [Download the candidate from GitHub Actions](https://github.com/alexandreninja/agentic-marketing-data-hub/actions/workflows/verify.yml?query=branch%3Acodex%2Fportfolio-experience)

[![Screenshot of the Portfolio Edition’s Executive dashboard with paid media indicators and filters](docs/visual/case.en.png)](docs/guide.en.md#reproduction)

## One marketing decision, two denominators

Select the **Registrations** objective in 2026. The same R$65,599.13 in spend yields **R$4.75 per platform-reported result** and **R$145.13 per consolidated lead**. The first calculation counts 13,796 results. The second counts 452 distinct person–initiative pairs with evidence of paid media. The guide walks through both figures. [Measurement walkthrough](docs/guide.en.md#metrics)

| Explore | Where to start |
| --- | --- |
| Why the team needed an initiative-level view | [Business problem and delivery](docs/guide.en.md#case-study) |
| How campaigns, ads and conversions fit together | [Data architecture](docs/guide.en.md#architecture) · [SQL](data/metrics.sql) |
| How agents, operational memory and Git support development | [Orchestration and validation](docs/guide.en.md#ai-assisted-development) · [Evidence](EVIDENCE_INDEX.json) |

## Want to build your own marketing intelligence dashboard?

The **Agentic Marketing Data Hub** makes the dashboard’s engineering available to other teams. Its source package combines an independent interface, a deterministic calculation engine and a local read-only API. You can change the visual identity and map your data to the contract. Each external source needs its own adapter.

![Agentic Marketing Data Hub interface built from the engineering behind the case study](docs/visual/editions.en.png)

[**Open the candidate Hub**](docs/guide.en.md#reproduction) · [HTML and reusable source](https://github.com/alexandreninja/agentic-marketing-data-hub/actions/workflows/verify.yml?query=branch%3Acodex%2Fportfolio-experience) · [Adapt with an agent](docs/guide.en.md#tutoring)

The browser and API calculate the indicators with the same engine. [React](https://github.com/facebook/react), [shadcn/ui](https://ui.shadcn.com/docs) and [Vite](https://github.com/vitejs/vite) power the reusable interface. Tests compare its results with an independent [SQLite](https://github.com/sqlite/sqlite) replay. [Reproduce the tests](docs/guide.en.md#reproduction)

Pages links open the published version. To evaluate this branch, see the [visual review](review/RECYCLE.en.md) and the [image catalogue](docs/visual/README.en.md).

The MIT license covers original code distributed in the ZIP. The institutional demo is unofficial and non-commercial. Its marks, Campuni font, interface and screenshots have separate terms. [License](LICENSE-DEVELOPER.txt) · [Asset rights](ASSET_NOTICE.en.md)

Companion guides · [Google Analytics MCP](https://github.com/alexandreninja/google-analytics-mcp-cloud-run-guide) · [Google Ads MCP](https://github.com/alexandreninja/google-ads-mcp-cloud-run-guide)

---

<img src="portal/avatar.png" width="72" height="72" align="left" alt="">

**Alexandre Carvalho Ribeiro Costa**<br>
Marketing Analytics • Digital Analytics • MarTech • AI & Automation<br>
[GitHub](https://github.com/alexandreninja) · [LinkedIn](https://www.linkedin.com/in/alexandrecarvalhoribeirocosta/)
