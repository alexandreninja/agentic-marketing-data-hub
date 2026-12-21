# Local contract marketing_demo_v1

[Português](API.md) · [English](API.en.md)

Local base URL `http://127.0.0.1:8787/api/v1/`. Read endpoints use a catalogue generated with the dashboard seed. The demonstration has its own versioned contract and response envelope.

| Route | Response |
| --- | --- |
| `GET /indicators` | Metrics recalculated for the selection and by month |
| `GET /investment` | Total and per-campaign spend in cents |
| `GET /campaigns` | Catalogue of campaigns observed within the selection |
| `GET /results` | Ad platform results by ad, day and objective |
| `GET /creatives` | Synthetic ad inventory and UTMs |
| `GET /coverage` | Grain, period, limitations and denominators |
| `GET /facets?facet=account` | Available options for the current selection |

Supply inclusive `start` and `end` dates in YYYY-MM-DD format within 2026. Exact filters include `type`, `initiative`, `platform`, `account`, `campaign` (ID), `objective` and `funding`. Lists accept `limit` from 1 to 100 and a zero-based `offset`. When querying a facet, the API discards its own filter and its child filters.

The envelope contains `contract`, `seed`, `scope`, `coverage` and `data`. A `null` value indicates unavailability. Zero is an observed measure. Spend and monetary ratios use cents, counts use units and CTR is a percentage.

```sh
curl "http://127.0.0.1:8787/api/v1/indicators?platform=Meta%20Ads&start=2026-04-01&end=2026-06-30"
```

Malformed queries return HTTP 400, unknown paths 404 and write methods 405. The HTML calls the same engine through its embedded adapter.
