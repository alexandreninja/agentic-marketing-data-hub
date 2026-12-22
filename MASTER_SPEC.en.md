# Shared specification

[Português](MASTER_SPEC.md) · [English](MASTER_SPEC.en.md)

## 2026 architecture

```mermaid
flowchart LR
  Ads["Meta Ads, Google Ads and TikTok Ads"] --> Bronze
  CRM["Conversions and source evidence"] --> Bronze
  Bronze["Bronze · snapshots and provenance"] --> Silver["Silver · reconciled facts"]
  Silver --> Gold["Gold · aggregates for the selection"]
  Gold --> API["Versioned API · Cloud Run"]
  API --> UI["Dashboard · Salesforce CloudPages"]
  Assets["Cloud Storage · creatives"] --> API
  Sessions["Firestore · session state"] --> API
```

The institutional delivery uses deterministic SQL and Python and keeps source details in custody. Gold serves aggregates compatible with each selection. The frontend interprets units, coverage and unavailable values. The demonstration uses its own dataset and contract to apply the same principles.

## Demonstration implementation

| Component | Implementation |
| --- | --- |
| Generator and analytics | Node.js with a shared engine in the browser and server |
| Executive, Movimento and Atlântico | HTML, CSS, Web Animations API, SVG and preferences in local storage |
| Agentic Marketing Data Hub | React, shadcn/ui components, Tailwind CSS, Inter, accessible charts and local preferences |
| GitHub Pages and offline HTML | Static portal and case frame in Portuguese and English. Self-contained dashboard downloads |
| Reusable artifact | Hub ZIP with generic interface, shared source, lockfile, tests, examples and licenses |
| API and export | Local read-only HTTP API and a synthetic monthly investment CSV in the dashboard |
| SQL | Independent SQLite replay from the same snapshot |
| BigQuery, Cloud Run, Firestore, Cloud Storage and MCP | Reference templates and a local connector fixture. Deployment requires configuration |

The dashboard opens after a user action and requires no credentials. Local query stages simulate backend progress. Use `?scenario=slow` to test cancellation and offline resumption. The demonstration badge opens the methodology across all layouts.

## Continuity across interfaces

- The direct Portuguese Portfolio route serves the frontend based on checkpoint `eeba511`. Its purpose notice, rights information and navigation accompany the demonstration. The external frame adds the case title and a return path without modifying the approved Portuguese offline file.
- In the candidate, open `index.html` or `index.en.html` for the portal and `case.html` or `case.en.html` for the frame. The Portuguese standalone case is `agentic-marketing-data-hub.html` and its English counterpart is `dashboard.en.html`.
- The Hub at `developer/` supports English with `?lang=en`. Its adapter builds grouped views, monthly series, dependent filters and creatives around `makeModel` and the same catalogue. The engine, generator, SQL schemas and read endpoints are shared. The Portuguese and English offline Hub files are `databuilder.html` and `hub.en.html`.
- The standalone HTML files include data, code and fonts. The historical SHA-256 for the snapshot from seed 814713 is `76c1a60a4bdea865ad523e33163d6e738d25d30fa3e3900bc691427e4b7e83a9`. Audits and browser tests compare served and offline outputs and raw values with the HTTP contract.
- The Hub began with the `dashboard-01` hierarchy. It includes quarter shortcuts, indicator sparklines, reuse guidance, visual channel comparisons, keyboard month inspection and empty-state recovery. Button, Card, Table, Dialog, Checkbox and Empty use sources or adaptations from `new-york-v4` with local imports and the MIT notice. The Hub implements its own SVG charts and navigation.
- At build time the portal computes all seven nonempty subsets of three channels with `makeModel`. Group sums and deduplicated unions use the annual facts. An empty selection prompts the visitor to choose a channel. The portal includes actual demo screenshots. The ZIP excludes case frames and screenshots. The opening and artwork highlight the dashboard. Authorship opens the story. Only the portal footer features the original WebP, with links to this profile from both READMEs. See the [review evidence](review/RECYCLE.en.md).

## Grain and business rules

- A fictional initiative coordinates campaigns from different platforms. Each campaign has a synthetic ID, account, native objective, category and funding source. Each ad has its own creative variant and UTMs.
- A fact is one ad on an observed day. Monetary amounts remain integer BRL cents until final division. Campaign identification comes from the catalogue. Analytical classification uses an explicit objective enum.
- A conversion requires a compatible initiative and fact. An explicit campaign reference takes precedence. If absent, an exact UTM match can confirm paid media. A conflicting explicit reference invalidates the link for that event.
- Total leads count distinct synthetic person–initiative pairs in the selection. Linked pairs have at least one accepted campaign reference. Additional pairs belong to the paid union and are outside the linked set. Recalculate totals and groups for each selection.
- CPR divides spend by comparable ad results for one objective. Linked CPL divides spend for facts with an accepted link by the number of linked pairs. Consolidated CPL divides registration and acquisition spend by distinct paid pairs. Missing or zero denominators make a ratio unavailable.
- Link CPC and CTR require complete link-click coverage. Reach and frequency require a single observation. The dataset simulates media events, conversion records, gaps and overlaps under distinct rules.

## Context and orchestration

In the 2026 platform, contracts, architecture decision records, status notes and handoffs carried decisions between sessions. Record the version, decision and access boundary for each evidence reference. This allows work to resume without reopening prior approvals. The public index links reproducible evidence. Institutional receipts remain in private custody.

Stage-Gate organizes human decisions. Spec-driven development connects each requirement to a contract, implementation, test or evidence item. Agents can retrieve context, structure comparisons and explain indicators. The deterministic engine supplies operands and results to human and automated consumers.
