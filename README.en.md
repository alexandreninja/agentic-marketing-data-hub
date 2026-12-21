# Agentic Marketing Data Hub

**[Open the demo hub](https://alexandreninja.github.io/agentic-marketing-data-hub/)** · [Portfolio Edition](https://alexandreninja.github.io/agentic-marketing-data-hub/portfolio/) · [Developer Edition](https://alexandreninja.github.io/agentic-marketing-data-hub/developer/) · [Português](README.md)

GitHub Pages links activate after publication approval. During private review, use the local build or the GitHub Actions artifact.

A marketing analytics portfolio case by **Alexandre Carvalho Ribeiro Costa**, based on the traffic management platform delivered to Sebrae Rio on December 19, 2026. Explore ad spend, campaigns, creatives and outcomes across Meta Ads, Google Ads and TikTok Ads.

| Edition | Interface | Distribution |
| --- | --- | --- |
| **Portfolio · Sebrae Rio** | Executive, Movimento and Atlântico with the case's original visual identity | [Offline HTML](https://alexandreninja.github.io/agentic-marketing-data-hub/agentic-marketing-data-hub.html) for unofficial, noncommercial demonstration |
| **Developer · DataBuilder** | React, shadcn/ui, Tailwind, light and dark themes, configurable reports | [Offline HTML](https://alexandreninja.github.io/agentic-marketing-data-hub/databuilder.html) and [reusable source](https://alexandreninja.github.io/agentic-marketing-data-hub/databuilder-source.zip) |

The browser interfaces and local API share one deterministic model. Leads are deduplicated by synthetic person and initiative within the selection. Cost per result is defined for comparable advertising objectives, and cost per lead exposes the eligible spend and denominator. Both standalone HTML files embed the same synthetic snapshot, generated with seed 814713, and run without credentials or a backend.

## Run and verify

Use Node.js 22.12 or later and Python 3 for SQL replay and auditing.

```sh
npm ci
npm run build
npm test
python scripts/replay_sql.py
npm run audit
npm start
```

Open the [local hub](http://127.0.0.1:8787/agentic-marketing-data-hub/) or one of the HTML files in `dist/`. The read-only API is available at `/api/v1/`. See the [technical specification](MASTER_SPEC.md) for definitions and contracts, and the [review report](review/REVIEW.md) for test evidence.

## Reuse

The DataBuilder ZIP includes the generic source, model, generator, API, schemas and reference templates. Its [MIT license](LICENSE-DEVELOPER.txt) applies to the original code covered by that package. shadcn/ui, Inter and other dependencies retain their own notices.

The Portfolio HTML is for demonstrating the project. The DataBuilder license excludes Sebrae marks, Campuni, institutional graphics, the Portfolio frontend and its screenshots. See [asset rights](ASSET_NOTICE.md).
