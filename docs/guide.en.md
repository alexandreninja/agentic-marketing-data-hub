# Sebrae Rio Paid Media Management Platform · 2026 Management Dashboard

[Português](guide.md) · [English](guide.en.md)

[Home](../README.en.md) · [Metrics](#metrics) · [Architecture](#architecture) · [Reproduction](#reproduction) · [Glossary](#glossary) · [Tutoring](#tutoring)

## Case study

Suppose a growth team needs to explain the cost of recruiting participants for an event. A video campaign generated views, a traffic campaign drove visits and a registration campaign recorded results on the ad platform. Which number should guide the budget for the next event?

Three management decisions shaped the dashboard delivered on **December 19, 2026**.

| Decision | What a manager can do |
| --- | --- |
| Group campaigns across platforms by initiative | Review a project’s total spend, then investigate each channel’s contribution. |
| Keep the unit of measurement for each objective | Compare costs across campaigns pursuing the same kind of result. |
| Reconcile conversion records using source evidence | Check how many person–initiative pairs have a direct link and how many qualify through paid traffic tags. |

The deliverable was a management dashboard covering metrics, campaigns, creatives and methodology. The [three-screen guide](tour.en.md) shows how to compare the results. [Agentic Marketing Data Hub](#reproduction) lets developers explore and adapt the generic solution. The [case brief](../CASE_BRIEF.en.md) defines the scope. All examples below use simulated 2026 data. Choose English in the candidate. The published site may show the original Portuguese labels.

## Metrics

![Platform results and conversion records use different units and require separate denominators](visual/measurement.en.png)

### How many leads came from all three channels?

1. In Hub’s **Overview**, start with the full year. If filters are active, choose the clear-filters action. Check that **Unique leads** shows 748.
2. Under **Platform**, choose one channel at a time. Meta Ads shows 601, Google Ads 589 and TikTok Ads 590.
3. Return to all platforms. The counts add up to 1,780 because the same pair can appear in several channels. The dashboard combines the sets and counts each pair once. The same person participating in two initiatives counts twice.

![Channel counts add up to 1,780 leads. Across all channels the dashboard counts 748 distinct pairs](visual/evolution.en.png)

**For an initiative report**, use the total recalculated for that selection. To investigate a channel, select that channel alone. Months can overlap too, so adding the monthly lead counts in the CSV may produce a different annual figure.

### Which costs can you compare?

Under the indicator customization menu, add ad results and **CPR** to the defaults. CPR is unavailable across mixed objectives. Choose the registrations objective under **Objective**. Keep all channels and the full year selected.

| Measure | Registrations in 2026 | Question answered |
| --- | --- | --- |
| Cost per result (CPR) | R$65,599.13 ÷ 13,796 = **R$4.75** | What did each platform result cost for this objective? |
| Consolidated cost per lead (CPL consolidado) | R$65,599.13 ÷ 452 = **R$145.13** | What did each distinct person–initiative pair with evidence of paid traffic cost? |
| Linked cost per lead (CPL vinculado) | R$50,621.67 ÷ 430 = **R$117.72** | What did each directly linked pair cost when counting only spend from observations with an accepted link? |

To display linked CPL, swap out one metric in the customization menu. Across all objectives, consolidated CPL uses only registration and lead generation spend. Each eligible observation’s spend counts once, even when multiple events point to it.

**Before reallocating budget**, check each campaign’s objective and data coverage. A lower linked CPL may reflect which records carry a direct reference. These links alone do not establish that advertising caused a conversion.

### What does a dash mean?

For campaign `camp-2` on February 18, 2026, two observations add up to R$78.89 in spend and 16 ad results. There are **zero** reconciled leads. CPL is **unavailable** because the divisor is zero. On January 1, 2026, the dataset has no observations at all. The API represents unavailable values as `null`.

Coverage matters too. Only Meta Ads provides link clicks in this simulation. Link CPC and CTR require complete coverage across the selection. Native clicks follow each platform’s definition. Reach and frequency require a single observation.

## Architecture

### The 2026 delivery

![Bronze retains the original data, Silver reconciles records and Gold provides aggregates for each selection](visual/medallion.en.png)

The [specification](../MASTER_SPEC.en.md) describes the original system. Bronze retains ad and conversion extracts. Silver organizes facts and resolves links. Gold supplies aggregates to the Cloud Run API that serves the dashboard on Salesforce CloudPages. Cloud Storage holds creatives and Firestore maintains session state. The [templates](../infra/README.en.md) are for reference. The demo runs independently of these services.

### What runs in this repository

![Media, conversion and behavior sources by domain](visual/stack.en.png)

| Stage | Where to verify |
| --- | --- |
| Generate | [Seed 814713](../data/generate.mjs) produces 24 campaigns, 48 ads and 1,980 observations. Each fact represents one ad on one observed day. The catalog assigns each objective explicitly. |
| Reconcile | The [SQLite schema](../data/schema.sql) requires the fact and initiative to match. An explicit campaign reference takes precedence. A conflicting reference invalidates the link. If absent, an exact match on UTM source, medium and campaign can establish paid traffic. |
| Measure | The [engine](../data/model.mjs) combines pairs for registration and lead generation objectives. Of the 748 annual pairs, 701 have an accepted direct reference. Another 47 qualify through UTM tags and fall outside the directly linked set. The [SQL query](../data/metrics.sql) independently repeats the calculation. |
| Present | The [Portfolio adapter](../frontend/demo.js) and [Hub adapter](../developer/analytics.mjs) use the same local engine. The [HTTP API](API.en.md) makes results available to other consumers. GitHub Pages serves the static files. |

### AI-assisted development

![An agent can suggest ways to investigate while code calculates reproducible metrics](visual/engineering.en.png)

When asked why costs changed, an assistant can suggest filters to investigate. The engine supplies the figures. The [tool schemas](../connectors/tools.json) and [read-only adapter](../connectors/dispatch.mjs) demonstrate how an MCP client could request metrics and coverage. The demo includes local calls and runs without an active MCP server.

To check the tool’s response, run this command at the repository root with Node.js. Compare the expected output of **601** leads with the Meta Ads filter in the dashboard.

```sh
node --input-type=module -e "import { dispatch } from './connectors/dispatch.mjs'; const reply = dispatch('marketing_indicators', { platform: 'Meta Ads' }); console.log(JSON.parse(reply.content[0].text).data.total.leads)"
```

<details>
<summary>Coordinating agents, preserving context and reviewing a change</summary>

![Independent assignments, integration and human review](visual/agents.en.png)

Separate tasks that can be verified independently, such as documentation and interface work. For each task, record file ownership, the input contract and the expected evidence. During integration, compare both editions with the API before visual approval.

![The specification, project state and evidence let contributors recover decisions between sessions](visual/context.en.png)

When resuming, read the [project state](../PROJECT_STATE.en.md), [specification](../MASTER_SPEC.en.md) and [evidence index](../EVIDENCE_INDEX.json). For a CPL change, for instance, identify the denominator in the contract, locate the calculation and compare the test before proposing a change. Institutional records remain in private custody.

![The working branch goes through verification and approval before publication](visual/git.en.png)

The [verification workflow](../.github/workflows/verify.yml) builds the candidate. The [manual release workflow](../.github/workflows/pages.yml) checks the approved commit identifier on `main`. See the [publication policy](../PUBLICATION_POLICY.en.md).

</details>

<details>
<summary>What is under consideration for 2027?</summary>

![The 2026 architecture alongside proposed directions for 2027](visual/roadmap.en.png)

The 2027 direction is a proposal. A first test of an AI-assisted integration could compare the tool’s results and coverage gaps with the local API using identical filters and the same contract version.

</details>

## Reproduction

To review this branch, open the [candidate workflow](https://github.com/alexandreninja/agentic-marketing-data-hub/actions/workflows/verify.yml?query=branch%3Acodex%2Fportfolio-experience), select a successful run for the exact commit and download **portfolio-and-developer-candidate** under **Artifacts**. Sign in to GitHub if prompted. Extract the download, keeping its directory structure. The artifact contains the contents of `dist/`. If the artifact has expired or your revision is newer than the run, build the candidate locally using the commands below.

| Experience | Português (default) | English |
| --- | --- | --- |
| Portal | `index.html` | `index.en.html` |
| Case with return navigation | `case.html` | `case.en.html` |
| Self-contained case dashboard | `agentic-marketing-data-hub.html` | `dashboard.en.html` |
| Served Hub | `developer/` | `developer/?lang=en` |
| Self-contained Hub | `databuilder.html` | `hub.en.html` |

Open a self-contained file directly for offline use. To navigate all static routes, run `python -m http.server 8080 --bind 127.0.0.1` from the extracted folder and visit the [local portal](http://127.0.0.1:8080/). This static server does not implement the analytics API. The source build below includes the API. The reusable source archive inside the candidate is `databuilder-source.zip`.

**To verify the repository**, use Node.js 22.12 or later, npm, Git and Python 3 with SQLite. Run these commands at the root of a clone with your chosen revision checked out.

```sh
npm ci
npm run build
npm test
python scripts/replay_sql.py
npm run audit
npm start
```

The build creates `dist/`. Tests compare [JavaScript and SQLite](../tests/model.test.mjs) and check [equivalence across editions](../tests/editions.test.mjs). In the annual replay, look for `leads = 748` and `cpr = null`. The audit checks artifact integrity and asset separation, among other things. While the server runs, open the [local hub](http://127.0.0.1:8787/agentic-marketing-data-hub/).

### Check the zero example through the API

In another terminal, use the same date for both ends of the range.

```sh
curl "http://127.0.0.1:8787/api/v1/indicators?campaign=camp-2&start=2026-02-18&end=2026-02-18"
```

Check `contract = marketing_demo_v1`, the seed and the filters in `scope`. Under `data.total`, expect `spend = 7889` in Brazilian real cents, `result = 16`, `leads = 0` and `cplConsolidated = null`. The [API contract](API.en.md) also describes `coverage` for restrictions and `facets` for available filter options. Stop the server with **Ctrl+C**.

### Check the interface

```sh
npx playwright install chromium
node tests/browser.mjs
node tests/browser-editions.mjs
```

These tests write screenshots and results to `review/`. Set `BROWSER_PATH` to use a compatible browser already installed. See the [review](../review/RECYCLE.en.md) for results and test limitations.

### Adapt Hub on its own

Extract `databuilder-source.zip` from the downloaded candidate, then open its README. In the extracted folder, run `npm ci`, `npm run build`, `npm test` and `npm start`. Open [Hub locally](http://127.0.0.1:8787/developer/?lang=en). The package has its own README, commands and [license scope](../LICENSE-DEVELOPER.txt). [Institutional assets](../ASSET_NOTICE.en.md) remain separate.

## Glossary

| Term | Meaning in the dashboard |
| --- | --- |
| Initiative | A business project that can span campaigns on multiple platforms. |
| Selection (recorte) | The observations left after applying the date range and filters. |
| UTM | A link parameter that records details such as source, medium and campaign. Open a creative to inspect the values. |
| CPR and CPL | Cost per platform result and cost per reconciled lead, respectively. |
| CPC and CTR | Cost per click and clicks as a percentage of impressions. Check which kind of click was measured. |
| Seed | The starting number used to regenerate the same synthetic dataset. |
| API and MCP | The API defines how to query data. The Model Context Protocol lets clients discover and call tools. |

## Tutoring

If you are still investigating why two systems disagree, try the [discovery prompt](../README.en.md#before-downloading-the-zip) before choosing a technology or downloading code.

Share only the public files with an AI assistant. Try this prompt.

> Read this guide, `data/model.mjs` and `tests/model.test.mjs`. Tell me if you cannot access a file. Walk me through the registrations example one filter at a time. Ask me to identify the numerator, denominator and unit before showing the answer. Check the result against the synthetic API or show me how to verify it myself. Finish with the example of zero versus unavailable values. Distinguish verified facts from hypotheses and never request credentials or real data.

### From the demo to your first adapter

![Two channels claim one sale. Compare rules and options before proposing a test.](visual/adapt.en.png)

Start with the question your new source must answer. Monthly campaign totals can support spend analysis. Counting distinct leads across channels requires evidence at the person–initiative level.

1. **Establish a baseline.** Extract the ZIP and follow its [package README](../developer/REUSE.en.md). Record the full-year result with the default seed, then filter Meta Ads. Expect 748 and 601 leads respectively.
2. **Map the contract.** Create a small synthetic fixture for your source. Map its fields to the campaigns, ads, observations and conversions in `data/generate.mjs`. Document units, identifiers, missing values and the measures the source can support.
3. **Connect both consumers.** Vite embeds a snapshot in the HTML. The Node server generates the dataset for the API. Feed both the same normalized content and review the date range, channel list and declared coverage. Retain the original fixture for regression tests. Edit the styles, components and charts in `developer/` to customize the interface.
4. **Ask for evidence.** Try an empty period, a zero denominator and a person who appears in two channels. Apply the same filters in the offline HTML and API. Compare fields covered by the SQL replay and record the revision, commands and any discrepancies.

> Tutor me through adapting one source. Help me frame the business question and design an entirely fictional fixture. Trace each field into the model and identify metrics that lose coverage. Implement a small transformation and show me the test results. Reconcile this source before adding another. Distinguish verified outcomes from work that still needs implementation.

ChatGPT, Codex, Claude, Gemini or another agent with access to the files can guide this workflow. The offline dashboard and local API run independently of these services.

## References

The [Google Analytics MCP guide](https://github.com/alexandreninja/google-analytics-mcp-cloud-run-guide) and [Google Ads MCP guide](https://github.com/alexandreninja/google-ads-mcp-cloud-run-guide) cover remote tools on Cloud Run. These are optional readings. The dashboard runs locally.

[Back to the overview](../README.en.md) · [Evaluate the English demo](#reproduction)
