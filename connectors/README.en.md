# Reference integrations

[Português](README.md) · [English](README.en.md)

`tools.json` defines tool discovery schemas for MCP. `dispatch.mjs` accepts a tool name and arguments and returns read-only data. An MCP host can register these handlers. This example calls the local synthetic engine directly.

| Adapter | Grain | Fields |
| --- | --- | --- |
| Meta Ads | Account / campaign / ad / day | Spend, impressions, link clicks, result subtype |
| Google Ads | Customer / campaign / ad / day | Cost in native units, impressions, clicks, conversion action |
| TikTok Ads | Advertiser / campaign / ad / day | Spend, impressions, clicks, optimization event |
| Conversions | Fact / person / initiative | Campaign reference, UTMs, evidence supporting the link |

Preserve the source unit, window and event subtype until normalization. Configure read clients in your organization’s authorized environment. The generator creates every demo record.
