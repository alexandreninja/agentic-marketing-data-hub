# Agentic Marketing Data Hub

**[Open the GitHub Pages demo](https://alexandreninja.github.io/agentic-marketing-data-hub/)** · **[Download offline HTML](https://alexandreninja.github.io/agentic-marketing-data-hub/agentic-marketing-data-hub.html)** · [Português](README.md)

The public links will activate after release approval. A local build is available during review.

Marketing analytics portfolio case by **Alexandre Carvalho Ribeiro Costa**, based on the Sebrae Rio Traffic Management Platform delivered on December 19, 2026. Explore ad spend, campaigns, creatives, and results for Meta Ads, Google Ads, and TikTok Ads using fully synthetic data.

Switch among Executive, Movimento, and Atlântico. Explore campaigns by initiative or media platform, configure reusable column profiles and modules, and inspect the operands behind cost per result and cost per lead. The offline HTML includes the interface, model, data, and assets.

## Run locally

Use Node.js 22 or later.

```sh
npm run build
npm start
```

Open the [local demo](http://127.0.0.1:8787/agentic-marketing-data-hub/) or open `dist/agentic-marketing-data-hub.html` directly. The optional local API is served at `/api/v1/`.

```sh
npm test
python scripts/replay_sql.py
npm run audit
```

See the [technical specification](MASTER_SPEC.md), [API contract](docs/API.md), and [evidence index](EVIDENCE_INDEX.json) for measurement rules, reproducibility, and release review.
