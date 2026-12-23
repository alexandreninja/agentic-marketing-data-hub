[Português](README.md) · [English](README.en.md) · [Contents](#contents) · [Glossary](#glossary)

<a name="how-much-does-a-registration-cost"></a>

# From spreadsheet to platform

**How I built a Marketing Intelligence solution for Sebrae Rio**

**Alexandre Carvalho Ribeiro Costa**<br>
Marketing Analytics • Digital Analytics • MarTech • AI & Automation

> [!WARNING]
> WARNING — ALL DATA IS FICTIONAL. I developed this public demonstration solely for my professional portfolio, for study and to illustrate how to reproduce the methodology. All spending figures, campaigns, metrics, conversion records and results shown are synthetic and do not represent Sebrae Rio’s actual performance. The architecture and user experience reflect the original project. No institutional data is shared.

If someone follows two ads and fills out one form, how many registrations count? To build the **Sebrae Rio Paid Media Management Platform · 2026 Management Dashboard**, I had to reconcile what the ad platforms reported with what Sebrae Rio recorded.

**[Open the published demo](https://alexandreninja.github.io/agentic-marketing-data-hub/case.en.html)** · [Explore the portfolio](https://alexandreninja.github.io/agentic-marketing-data-hub/index.en.html) · [Walk through three screens](docs/tour.en.md)

[![Sebrae Rio’s 2026 Management Dashboard with simulated media spend and conversions.](docs/visual/cover.en.png)](docs/tour.en.md)

## Contents

1. [It started with a spreadsheet](#it-started-with-a-spreadsheet)
2. [Three ad platforms and a different set of records](#three-ad-platforms-and-a-different-set-of-records)
3. [How much does a lead cost Sebrae Rio?](#how-much-does-a-lead-cost-sebrae-rio)
4. [From business needs to architecture](#from-business-needs-to-architecture)
5. [AI doesn’t do the math](#ai-doesnt-do-the-math)
6. [The challenge of building with agents](#the-challenge-of-building-with-agents)
7. [The platform comes to life](#the-platform-comes-to-life)
8. [Sharing what I learned](#sharing-what-i-learned)

## It started with a spreadsheet

Every week, I brought Sebrae Rio’s paid media figures together in a spreadsheet. To work out how much I’d spent promoting one event, I had to track down the campaigns behind it across several accounts and channels.

I could have connected the ad platforms to Looker Studio to monitor the campaigns. Looking at the registrations credited to those ads, I also wanted to know who was eligible to take part.

Over the years at Sebrae Rio, I’d learned how much the answer varies. Applying to a program can be the first step in a selection process. A product may require payment. For an event, I can only confirm attendance on the day. I decided to organize the analysis around each initiative.

![A fictional spreadsheet shows P01 in two channels for one initiative and again for another initiative.](docs/visual/sheet.en.png)

<details>
<summary><strong>Notes · Initiative · Qualification</strong></summary>

**Initiative** — An event, product, call for applications or customer journey with its own objective. It can span multiple ad accounts and platforms.

**Qualification** — Checking an initiative’s eligibility criteria. An identified lead has expressed interest and may still need to pass selection or confirm participation.

</details>

## Three ad platforms and a different set of records

I started with Meta Ads, Google Ads and TikTok Ads. Each told me how much I’d spent and how many results it credited to the ads. To check registrations, I needed another source.

I used conversion records in SQL Server as my reference and drew on marketing parameters in Salesforce Marketing Cloud for additional context. Google Analytics 4 could help me trace the online journey. Sebrae Rio had its own rules for confirming who ultimately received a service.

When sources disagreed, I checked what each had counted, over which period and with what evidence of origin. A duplicate form submission and a single registration credited to two channels call for different checks.

![Ad platforms report spend, conversion records identify leads and browsing behavior adds context.](docs/visual/stack.en.png)

> [!NOTE]
> Sebrae Rio’s FOCO system provides context for its service criteria, while GA4 helps explain browsing behavior. Neither role implies that the dashboard queries those systems directly.

<details>
<summary><strong>Does firing a tag once per session prevent duplicates?</strong></summary>

I used Google Tag Manager rules to reduce repeated events in a single session. If someone returns another day or through another channel, the browser may start a new session. That’s why I check identity and initiative in the conversion records. A UTM can help trace the source without identifying the person.

</details>

<details>
<summary><strong>Notes · Source of record · Attribution · UTM</strong></summary>

**Source of record** — The question determines the source. I check the ad platform for spend and the conversion record for registration.

**Attribution** — A rule for crediting a result to an interaction within a time window. Several channels can receive credit without establishing causality.

**UTM** — A link parameter that records the source, medium or campaign. It helps trace the path to a form.

</details>

## How much does a lead cost Sebrae Rio?

Imagine a business owner who sees an Instagram ad, returns through paid search and registers for the event. Even if both channels get credit, I count her once for that event. If she also applies to a program, I count a second person–initiative pair.

I apply the filters first, then count distinct pairs with evidence of paid traffic. To calculate cost per linked lead, I use only pairs with a verified campaign link and the corresponding spend. Cost per ad result answers a different question, one that depends on the campaign objective.

For lead generation campaigns, I prioritized cost per linked lead. Overall spend per lead gave me a broader view. Customer acquisition cost remained unavailable because I couldn’t verify who had become a customer.

Why not divide lead generation spend by all distinct leads? In 2026, I could trace some records to paid traffic without confirming the campaign objective. Counting them as lead generation by default could distort the result. I left consolidated CPL for that objective undetermined. I also kept shared spend unallocated across initiatives.

### Cost per lead

In the **simulation**, filter the full year to **Registrations** across all channels. The sample provides enough evidence for all three calculations. Notice what changes in each row.

| Simulated metric | Spend | What I counted | Cost |
| --- | ---: | --- | ---: |
| CPR | R$65,599.13 | 13,796 ad results | R$4.75 |
| Linked CPL | R$50,621.67 | 430 pairs with a verified campaign link | R$117.72 |
| Consolidated CPL | R$65,599.13 | 452 pairs with evidence of paid traffic | R$145.13 |

The 22 additional pairs have evidence of paid traffic without a verified campaign link. When I narrow the count to the 430 linked pairs, I also narrow the spend. The lower cost in that row alone tells me little about efficiency.

<details>
<summary><strong>Why do the channels add up to 1,780 when the total is 748?</strong></summary>

Clear the Registrations filter. For the full year, I found 601 pairs on Meta, 589 on Google and 590 on TikTok. A pair may appear in several channels, so their union contains just 748 distinct pairs. The difference cannot tell me how many people saw ads on multiple channels.

![From 1,780 channel occurrences to 748 distinct pairs for the year.](docs/visual/evolution.en.png)

[Compare the denominators](docs/visual/measurement.en.png) · [Reproduce the calculations](docs/guide.en.md#metrics)

</details>

<details>
<summary><strong>Notes · Person × initiative · CPR · CPL · CAC</strong></summary>

**Person × initiative** — The unit of deduplication. After filtering, I count a person once per eligible initiative across channels.

**CPR** — Cost per ad result. I divide spend by comparable results for a single objective, such as registrations.

**CPL** — Cost per lead. Spend and leads must cover the same scope. Linked CPL requires evidence connecting leads to a campaign.

**CAC** — Customer acquisition cost. It requires a definition of acquisition, confirmed new customers and costs corresponding to that group.

</details>

## From business needs to architecture

Try reconstructing March spending from a campaign’s name in December. Someone may have renamed or reused it, or moved the promotion to another account. To reconstruct 2026, I needed to distinguish campaign identity from details that change over time.

I organized the data in layers in BigQuery. I preserved the source records, reconciled ad data with conversions and prepared the metrics for each query. That gave me a way to trace a dashboard figure back to the rules behind it.

An API on Cloud Run served the results to the dashboard on Salesforce CloudPages. I used Cloud Storage for ad creative and Firestore for session state.

![The institutional data flow and the separate runtime for the synthetic demo.](docs/visual/architecture.en.png)

<details>
<summary><strong>What changed between the initial design and delivery?</strong></summary>

My initial idea was to bring ad, browsing and form data together. To cover 2026, I also needed to preserve the source records and recalculate metrics by period. One design rule was to keep platform, account and campaign IDs separate from time-specific names and the initiative. A current name alone cannot support historical attribution.

![Bronze records provenance, Silver reconciles facts and Gold prepares metrics.](docs/visual/medallion.en.png)

[Architecture and analytical rules](MASTER_SPEC.en.md)

</details>

<details>
<summary><strong>Notes · Backfill · Medallion · API</strong></summary>

**Backfill** — Processing data for an earlier period. Reconstructing history once and refreshing it daily are separate operations.

**Medallion** — A layered approach to data. Bronze preserves source records, Silver reconciles them and Gold serves metrics for queries.

**API** — An application programming interface defines available queries and response formats. The dashboard requests metrics for the selected filters.

</details>

## AI doesn’t do the math

An agent might suggest that costs fell because more people registered. I’d first check whether the reporting period changed or whether more records could be linked to campaigns. A plausible explanation still needs testing.

I wrote the platform’s calculation rules in SQL and Python. In the demo, the browser and the API share a JavaScript engine. I can also run the calculations independently in SQL.

Two implementations can repeat the same mistake. To decide whether I chose the right calculation, I have to go back to the business question and check who made it into the denominator.

![An agent suggests a hypothesis and the engine calculates the metric for the selected filters.](docs/visual/engineering.en.png)

### Check the calculation

In the sample, campaign `camp-2` has **zero leads** on February 18. Cost per lead is **unavailable**. If an assistant says “zero cost,” ask it to show both inputs to the division.

[Engine](data/model.mjs) · [SQL](data/metrics.sql) · [API](docs/API.en.md) · [Tool contracts](connectors/tools.json) · [Tests](tests/model.test.mjs)

<details>
<summary><strong>Notes · Determinism · MCP · Data contract</strong></summary>

**Determinism** — The same data, filters and rules produce the same calculation. A flawed rule can be just as repeatable.

**MCP** — The Model Context Protocol lets an agent discover and use authorized tools, such as a query for metrics.

**Data contract** — A specification of fields, units and valid states. An unavailable cost has a different meaning from zero cost.

</details>

## The challenge of building with agents

Between sessions, I needed to preserve decisions as specific as the difference between the lead count on screen and the subset used to calculate cost. I started recording the rule, code version and corresponding test in Git.

During one review, I split the checks among specialist agents and asked another agent to reproduce the failures independently. For example, navigating back to the overview left the interface using data from the spending screen.

After the fix, I repeated the same steps. Checks like this helped me decide when to move on and when to revisit a stage, even when the totals looked right.

<details>
<summary><strong>How can a correct sum hide an incorrect filter?</strong></summary>

During a review, I found that expanding a shared campaign brought groups from other initiatives into the selection. Total spending still matched. Testing the fix meant checking which groups the query returned. I also clarified that the visible lead count could exceed the denominator for linked CPL.

I chose environments based on the access each task required and split the work across identity and conversions, media, contracts and tests, and interface regressions. I kept verification criteria consistent across agents and models.

![Review assignments and independent verification.](docs/visual/agents.en.png)

[Project memory](docs/visual/context.en.png) · [Review and approval](docs/visual/git.en.png)

</details>

<details>
<summary><strong>Notes · Context engineering · Handoff · Multi-agent orchestration · Stage-Gate</strong></summary>

**Context engineering** — Selecting instructions, evidence and tools for a task. In long conversations a model can lose track of important details, an effect known as context rot.

**Handoff** — A record for resuming work, including the version, decision, evidence and open issues. An architecture decision record (ADR) explains why a design choice was made.

**Multi-agent orchestration** — Coordinating agents with different responsibilities. An independent reviewer tries to reproduce an issue using fresh evidence.

**Stage-Gate** — A process with explicit criteria at each stage for a human decision on whether to proceed.

</details>

## The platform comes to life

On December 19, 2026, I delivered Sebrae Rio’s Paid Media Management Platform. In the Management Dashboard, I could start with spending on an initiative and drill down to the campaigns, ads and creative behind it.

In the demo, set Objective to Registrations and open Results. Compare the ad results with the distinct lead count. Keep the filters in place and switch between Executive, Motion and Atlantic to see which layout works best for you.

### What I built

> [!TIP]
> In **Customize metrics**, add linked CPL. Open an ad creative and inspect the link parameters. Return to the [cost comparison](#cost-per-lead) with the same date range and objective.

[![A 15-second tour from Overview through the Registrations filter to 452 distinct leads in Results.](docs/visual/tour.en.gif)](docs/tour.en.md)

**[View stills](docs/tour.en.md)** · [Executive](review/screenshots/executive-en.png) · [Motion](review/screenshots/movimento-en.png) · [Atlantic](review/screenshots/atlantico-en.png)

<details>
<summary><strong>Notes · Scope · Coverage</strong></summary>

**Scope** — The records selected by the date range and filters. I recalculate distinct pairs whenever a filter changes.

**Coverage** — The portion of a selection with the required evidence. Missing data can prevent a calculation even when spend is known.

</details>

## Sharing what I learned

When I return to the question behind the spreadsheet, I can now trace spending on an event and explain which registrations count. To work out the cost per attendee, I still need to check attendance.

For 2027, I’m proposing daily updates. I first need to verify that the same rules hold as new records arrive.

If two ad platforms claim the same sale and your CRM shows one order, which number should guide your spending? When I brought data from different systems together at Sebrae Rio, I learned to check what each source counted first.

In the Agentic Marketing Data Hub, I share what I learned, the walkthrough and the generic code so you can explore your own problem with your AI agent. The Hub might meet all your needs, address one part of the problem or guide you toward a different solution.

![Agentic Marketing Data Hub. Three layers connect data streams to the metrics in the reference implementation.](review/screenshots/hub-identity.png)

### Before downloading the ZIP

Share this prompt with your agent. Use fictional examples to explain where the records differ.

<details>
<summary><strong>Explore your problem with your AI agent</strong></summary>

> Study the Agentic Marketing Data Hub at https://github.com/alexandreninja/agentic-marketing-data-hub. Read the README, the specification (MASTER_SPEC.en.md), the walkthrough (docs/tour.en.md) and the tutorial (docs/guide.en.md). Examine the generic code and tests. Explain what you learned about reconciliation and counting. Tell me if you cannot access a source.
>
> Ask what decision I need to make, which systems I use, where the data diverges and what rules, permissions and constraints apply. Use fictional examples only. Never request personal data or credentials.
>
> Compare technology options. Explain what I could reuse or adapt, what needs a different approach and why. Propose a plan with deterministic calculations, tests, acceptance criteria, traceability, access controls and retention rules. Wait for my approval before implementing anything.

</details>

### Reuse the dashboard

[![The standalone Agentic Marketing Data Hub with synthetic metrics.](docs/visual/editions.en.png)](developer/REUSE.en.md)

To test the implementation, download and extract [`databuilder-source.zip`](https://alexandreninja.github.io/agentic-marketing-data-hub/databuilder-source.zip) into an empty folder. Start with the package README and its [prompt for your agent](developer/REUSE.en.md#prompt-for-your-agent).

1. [Study](developer/REUSE.en.md#study) — check the same metric in the browser, API and SQL replay.
2. [Adapt](developer/REUSE.en.md#adapt) — add the fictional form and test a repeated registration.
3. [Build](developer/REUSE.en.md#build) — define your objectives, rules, sources, visual identity and infrastructure. Ask for a proposal before implementation.

> [!IMPORTANT]
> The [MIT license](LICENSE-DEVELOPER.txt) covers original code in the generic package. Keep third-party notices. This is an unofficial, noncommercial case study without institutional endorsement. The case interface, branding, proprietary fonts, graphics, screenshots and portrait are outside that license. See the [asset terms](ASSET_NOTICE.en.md).

<details>
<summary><strong>Notes · Model independence · Spec-driven development</strong></summary>

**Model independence** — Calculations run independently of language model providers. You choose which assistant to use to study or adapt the code.

**Spec-driven development** — Each requirement guides implementation and defines a testable condition. For example, a zero denominator should leave cost unavailable.

</details>

## Glossary

Open the notes in each chapter to read these terms in context.

- [1. Initiative · Qualification](#it-started-with-a-spreadsheet)
- [2. Source of record · Attribution · UTM](#three-ad-platforms-and-a-different-set-of-records)
- [3. Person × initiative · CPR · CPL · CAC](#how-much-does-a-lead-cost-sebrae-rio)
- [4. Backfill · Medallion · API](#from-business-needs-to-architecture)
- [5. Determinism · MCP · Data contract](#ai-doesnt-do-the-math)
- [6. Context engineering · Handoff · Multi-agent orchestration · Stage-Gate](#the-challenge-of-building-with-agents)
- [7. Scope · Coverage](#the-platform-comes-to-life)
- [8. Model independence · Spec-driven development](#sharing-what-i-learned)

[MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol) · [GitHub Spec Kit](https://github.com/github/spec-kit) · [Visual library](docs/visual/README.en.md) · [Back to contents](#contents)

---

**Alexandre Carvalho Ribeiro Costa**<br>
Marketing Analytics • Digital Analytics • MarTech • AI & Automation<br>
[GitHub](https://github.com/alexandreninja) · [LinkedIn](https://www.linkedin.com/in/alexandrecarvalhoribeirocosta/) · [Portfolio profile](https://alexandreninja.github.io/agentic-marketing-data-hub/index.en.html#author)
