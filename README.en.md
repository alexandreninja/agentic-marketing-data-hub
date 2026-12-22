[Português](README.md) · [English](README.en.md) · [📊 Dashboard walkthrough](docs/tour.en.md) · [English dashboard files](docs/guide.en.md#reproduction) · [Code and tests](#reuse-the-dashboard)

[![Sebrae Rio paid media management platform. Annual dashboard for spend, campaigns and conversions.](docs/visual/cover.en.png)](docs/tour.en.md)

# How much does a registration cost?

Imagine setting the budget for next year’s event. Your team ran ads on Google, Instagram and TikTok. Someone saw two of those ads and submitted one registration form. **How many times should that person appear in your report?**

At Sebrae Rio, I built a dashboard that groups campaigns by the project they promote. A team can start with an event’s budget, drill down to an ad and check which registrations show evidence of paid traffic.

> [!NOTE]
> I delivered the project to Sebrae Rio in December 2026. The public version uses **simulated data**. All figures illustrate the method and do not describe institutional performance.

| If you want to… | Start here |
| --- | --- |
| 🎯 Understand the project and my contribution | [What I built](#what-i-built) |
| 📈 Interpret the numbers before allocating a budget | [Cost per lead](#cost-per-lead) |
| 🧩 Review the architecture and the role of AI | [Check the calculation](#check-the-calculation) |
| 🛠️ Adapt the dashboard to your organization | [Reuse the dashboard](#reuse-the-dashboard) |

## What I built

I brought Meta Ads, Google Ads and TikTok Ads together in a single view organized by **initiative**. An initiative can be an event, a course or a call for proposals. The team can see total spend on a project before comparing channels.

I defined how registration records match campaigns, organized data access and built the interface for exploring metrics, ads and creative assets. A manager can trace a number back to its source during a meeting.

**From spend to registrations in three steps** · [Read at your own pace](docs/tour.en.md)

[![15-second walkthrough. Start with 2026, filter by Registrations and find 452 distinct leads under Results.](docs/visual/tour.en.gif)](docs/tour.en.md)

1. Open the [English dashboard](docs/guide.en.md#reproduction) and check the 24 campaigns in **Overview**. The [live dashboard](https://alexandreninja.github.io/agentic-marketing-data-hub/portfolio/) currently uses Portuguese labels.
2. Open **Filters**, set **Objective** to **Registrations** and select **Apply filters**.
3. Open **Results**. Compare **Ad results** with **Distinct leads**.

[① Overview](docs/tour.en.md#spend) · [② Filters](docs/tour.en.md#objective) · [③ Results](docs/tour.en.md#results) · [Mobile view](review/screenshots/portal-mobile-en.png)

## Cost per lead

For registration campaigns, ad platforms reported **13,796 results**. The dashboard matched conversion records and found **452 distinct leads** with evidence of paid traffic. Here, a lead is a person who registered interest in an initiative.

![R$65,599.13 in spend equals R$4.75 per ad result or R$145.13 per distinct lead.](docs/visual/measurement.en.png)

To compare ad delivery across campaigns with the same objective, use **R$4.75 per result**. To estimate what it cost to acquire an identified contact, use **R$145.13 per distinct lead**. Both calculations use the same spend. They count different things. For the next event, I would start with cost per contact and check attendance before setting the budget.

> [!TIP]
> Remember the person who saw two ads? The dashboard counts them once for that event. If they register for another event, they count once for that second initiative as well.

<details>
<summary><strong>Why do the three channels add up to 1,780 when the dashboard shows 748?</strong></summary>

Clear the registration filter. For the full year, Meta Ads has 601 person–initiative pairs, Google Ads has 589 and TikTok Ads has 590. The same pair can appear in several channels. The union of the three sets contains 748 distinct pairs.

![Channel counts total 1,780. The combined view shows 748 distinct person–initiative pairs.](docs/visual/evolution.en.png)

[Reproduce the counts and check coverage](docs/guide.en.md#metrics)

</details>

## Check the calculation

The system I delivered processes data in three stages. The first preserves source records, the second checks which records match and the third calculates the metrics the dashboard requests.

![Data flow in the delivered platform and the public version with simulated data.](docs/visual/architecture.en.png)

**Where does AI fit?** An agent can investigate a cost change, suggest a filter and propose a test. The [calculation engine](data/model.mjs) applies the rules. An [independent SQL query](data/metrics.sql) checks the answer. The dashboard also works offline.

<details>
<summary><strong>For AI engineers · test a question with a known answer</strong></summary>

![An agent proposes a hypothesis. Code recalculates the metric for the selected data.](docs/visual/engineering.en.png)

Ask how many distinct leads appear in Meta Ads for the full year. The [local adapter](connectors/dispatch.mjs) accepts structured queries. Run this from the repository root with Node.js 22.12 or later.

```sh
node --input-type=module -e "import { dispatch } from './connectors/dispatch.mjs'; const r = dispatch('marketing_indicators', { platform: 'Meta Ads' }); console.log(JSON.parse(r.content[0].text).data.total.leads)"
```

Expect **601**. Compare it with the dashboard filtered to the same channel. The query uses local synthetic data. An institutional MCP integration remains a proposal.

[Tool contracts](connectors/tools.json) · [API](docs/API.en.md) · [Architecture decisions](MASTER_SPEC.en.md) · [Tests](tests/model.test.mjs)

</details>

## Reuse the dashboard

I extracted the reusable parts into the **Agentic Marketing Data Hub**. You can customize the interface, connect a new source and test that your metrics retain their meaning.

[![The standalone Agentic Marketing Data Hub with metrics and monthly trends.](docs/visual/editions.en.png)](docs/guide.en.md#tutoring)

[Adaptation guide](docs/guide.en.md#tutoring) · [Run and test](docs/guide.en.md#reproduction) · [GitHub workflow](.github/workflows/verify.yml) · [Visual library](docs/visual/README.en.md)

> [!IMPORTANT]
> The [MIT license](LICENSE-DEVELOPER.txt) covers the original code in the reusable package. Use your own visual identity. The Sebrae brand, institutional interface, photograph and screenshots have [separate terms](ASSET_NOTICE.en.md).

**Related projects** · [Google Analytics MCP](https://github.com/alexandreninja/google-analytics-mcp-cloud-run-guide) · [Google Ads MCP](https://github.com/alexandreninja/google-ads-mcp-cloud-run-guide)

---

<img src="portal/avatar.png" width="72" height="72" align="left" alt="">

**Alexandre Carvalho Ribeiro Costa**<br>
Marketing Analytics • Digital Analytics • MarTech • AI & Automation<br>
[GitHub](https://github.com/alexandreninja) · [LinkedIn](https://www.linkedin.com/in/alexandrecarvalhoribeirocosta/)
