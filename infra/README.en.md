# Reference infrastructure

[Português](README.md) · [English](README.en.md)

| File | Intended use |
| --- | --- |
| `bigquery.sql` | Partitioned facts and a Gold view by objective. The SQL in `data/` demonstrates the union of conversions |
| `cloud-run.template.yaml` | Synthetic server image with a dedicated identity and port 8080 |
| `firestore.template.json` | Session documents for a separate application. The backend validates expiration while TTL deletion runs asynchronously |
| `storage.template.json` | Private objects identified by generation, version, size, license and digest |

Replace parameters with identifiers from your evaluation environment. The templates illustrate integration. The SQLite replay and Node API are the components verified locally.
