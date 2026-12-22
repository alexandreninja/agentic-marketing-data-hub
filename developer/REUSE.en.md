# Agentic Marketing Data Hub

[Português](REUSE.md) · [English](REUSE.en.md)

> [!WARNING]
> **All data is fictional.** Spend, campaigns, conversions and metrics are synthetic. Use this example to study and test the methodology. The HTML embeds the entire dataset, which anyone with the file can read offline.

If two sources count the same sale, which record should guide your decision? Before choosing a technology, describe a fictional example to your agent. Ask it to compare the rules behind each source and assess whether to use the whole Hub, adapt one component or take another approach. Review and approve the proposal before implementation.

To test the baseline, download **Reusable code** from the Hub’s **Reuse** menu and extract the ZIP into an empty folder. Run the commands there. The package contains the generic dashboard, source code and instructions. You can work with or without an AI assistant.

## Study

What happens when one person registers twice? Compare the overview with a single channel. The model recalculates the union of person–initiative pairs for every selection. Adding up channels can count a pair twice.

Use Node.js 22.12 or newer, npm and Python 3 with SQLite. Installation requires access to the npm registry or a complete cache. Set `PYTHON` for tests if your local command differs from `python`.

```sh
npm ci
npm run build
npm test
python scripts/replay_sql.py
npm start
```

Open the [local dashboard](http://127.0.0.1:8787/developer/?lang=en) and check `data.total.leads` in the [indicators API](http://127.0.0.1:8787/api/v1/indicators). Compare the full year with `leads` in SQLite. Stop the server with Ctrl+C and open `dist/developer/index.html` offline.

The generator in `data/generate.mjs` produces the catalog, ads, daily observations per ad and conversions. The dashboard and API share `data/model.mjs`. The replay reads the HTML dataset and runs `data/schema.sql` and `data/metrics.sql` in memory. SQL covers a subset of the metrics. Agreement tests how the example rules were implemented. Your team decides whether those rules answer your business question.

## Adapt

Try a fictional registration form. In `developer/source.mjs`, change only `includeRegistrations` from `false` to `true`. Repeat the commands starting at `npm run build`. This setting affects the HTML and local API. Restart the server after each change.

| Synthetic selection | Baseline | With the form |
| --- | ---: | ---: |
| Full year 2026 | 748 | 750 |
| Linked pairs in the year | 701 | 702 |
| Additional pairs in the year | 47 | 48 |
| [Meta Ads on January 3](http://127.0.0.1:8787/api/v1/indicators?start=2026-01-03&end=2026-01-03&platform=Meta%20Ads) | 8 | 10 |
| Google Ads in the year | 589 | 589 |

In `developer/registrations.mjs`, two submissions from A produce one linked pair. B qualifies through exact UTMs. C’s explicit reference contradicts the ad’s campaign, excluding the record even though its UTMs match. See `tests/reuse.test.mjs` and reproduce the daily selection with `python scripts/replay_sql.py 2026-01-03 2026-01-03 "Meta Ads"`. To restore the baseline, set the switch back to `false`, rebuild and restart the server.

To write an adapter, preserve the baseline and map a fictional sample first. Here, ad and day form `factId`, attendee and event populate `person` and `initiativeId`, and `referral` maps to `campaignRef`. Keep UTM source, medium and campaign separate. Document missing keys, collisions and coverage. Normalize inputs before calling the engine.

## Build

Start with the decision the dashboard should inform. Specify authorized sources, who counts as a lead or customer and when. Choose which contracts to preserve and where to change technology or version a contract. Use the [agent instructions](TUTOR.en.md) to record the proposal and approval.

- Consult `docs/API.en.md` and `connectors/` to integrate the read-only routes. The `infra/` examples require your own configuration.
- Run `npm run dev` to edit the dashboard. Apply your identity in `developer/style.css` and review `main.jsx`, `visuals.jsx` and `locale.mjs` under `developer/`. Review dates, filters and metrics in `developer/analytics.mjs` and `scripts/server.mjs`.
- Before using your own data or publishing, validate permissions, access, retention and distribution. Keep credentials and personal records out of HTML and conversations. Require human review of the rules and results.

## Prompt for your agent

> Use the Agentic Marketing Data Hub methodology from https://github.com/alexandreninja/agentic-marketing-data-hub. Work exclusively with this extracted generic package. Read README.en.md and AGENTS.en.md, reproduce the baseline and explain the contracts. Establish my objectives, sources, metrics, conversions, security requirements and infrastructure. Compare reuse with other technology choices and submit a proposal for approval before substantial changes. Validate with synthetic data and deterministic calculations independent of AI. Deliver a specification, tests and a checkpoint for resuming the work.

## License and ownership

The MIT license in `LICENSE.txt` covers the original Hub interface, generic engine, generator and contracts distributed in the ZIP. Keep the copyright and permission notices. Third-party components retain their licenses, including shadcn/ui (MIT) and Inter (SIL OFL). Preserve `THIRD-PARTY.txt`. The Hub license grants no rights to the institutional portfolio, its screens, trademarks, photograph, graphics, proprietary fonts, data or infrastructure.
