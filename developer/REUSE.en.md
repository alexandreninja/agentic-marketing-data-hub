# Agentic Marketing Data Hub

[Português](REUSE.md) · [English](REUSE.en.md)

An independent dashboard for exploring spend, media results and conversions by initiative. The build embeds synthetic data in its HTML. The browser and API run the same deterministic model.

## First run

From the extracted folder, use Node.js 22.12 or newer, npm and Python 3 with SQLite. The equivalence test invokes `python` or the executable identified by `PYTHON`.

```sh
npm ci
npm run build
npm test
python scripts/replay_sql.py
npm start
```

Open the [local Hub in English](http://127.0.0.1:8787/developer/?lang=en). In the overview, expect 748 distinct person–initiative pairs for the full year of 2026. Compare `data.total.leads` in the [indicators endpoint](http://127.0.0.1:8787/api/v1/indicators). Stop the server with Ctrl+C. Open `dist/developer/index.html` directly to explore the generated offline HTML.

## Customization and sources

1. **Interface.** Run `npm run dev` while editing. Styles live in `developer/style.css`, screens in `developer/main.jsx`, charts in `developer/visuals.jsx` and indicator definitions in `developer/analytics.mjs`.
2. **Input contract.** Inspect a snapshot from `generate()` in `data/generate.mjs`. Map campaigns, ads, ad-by-day observations and conversion events. Preserve identifiers, initiative, objective category, integer cents and missing values. Campaign totals alone cannot support cross-channel person deduplication.
3. **Your adapter.** Begin with a small fictional fixture from the new source in a working copy. Feed the same normalized output into the two places that call `generate()`: the build in `developer/vite.config.mjs` and the API in `scripts/server.mjs`. Review channels and dates in `developer/analytics.mjs`, dates and coverage in the API, and allowed values in the contracts. The HTML embeds the entire dataset. Only include data authorized for distribution.
4. **Acceptance.** Keep the original seed and suite as a baseline. Add fixture checks for duplicates, mixed objectives, coverage gaps and a zero divisor. Rebuild. Compare identical filters in the HTML and API, then compare fields covered by the independent SQL query. The `npm test` suite passes its snapshot to an in-memory replay.
5. **Integrations.** `docs/API.en.md` describes local routes. The `connectors/` directory contains tool declarations and a local dispatcher. The `infra/` directory contains infrastructure examples. Collection, credentials, normalization and cloud deployment need their own implementation or configuration.

## Prompt for your agent

> Read this README, the API, generator and tests. Run the baseline and record the revision, command and observed values. Help me map a fictional source field by field, including grain, units, coverage and gaps. Propose the smallest suitable adapter change. For each selection, compare the dashboard, API and fields covered by SQL. Identify discrepancies and list the tests actually run. Use synthetic examples only.

Any compatible assistant can explain and edit the code. The dashboard calculates its indicators without access to a language model.

## Licenses

`LICENSE.txt` governs the package’s original code. See `THIRD-PARTY.txt` for dependency notices. Preserve both files when redistributing the package.
