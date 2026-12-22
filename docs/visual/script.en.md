# How much does a registration cost? · 90-second script

[Português](script.md) · [English](script.en.md) · [Catalog](README.en.md) · [Back to the project](../../README.en.md)

Proposed edit. The conversation follows a budget decision. Nayara asks the questions a manager would ask. Rafael opens the dashboard and explains what each number measures. Timing is approximate until recording.

## Placement in the README

| Position | Current asset | Narrated version |
| --- | --- | --- |
| Opening | [Static cover](cover.en.png) and dashboard guide | Keep the cover as the project header |
| After the author’s contribution | [15-second GIF](tour.en.gif) and [static walkthrough](../tour.en.md) | Link the [Results](results.en.png) poster to the captioned video once available |
| Interpreting the numbers | [Cost comparison](measurement.en.png) | Keep the image and both calculations in text |
| Engineering | [Data flow](architecture.en.png) and [role of AI](engineering.en.png) | Retain the diagrams for reference |
| Closing | [Hub](editions.en.png) | End with the dashboard and adaptation guide |

## Dialogue and direction

| Time | Screen and action | Proposed dialogue |
| --- | --- | --- |
| 00–09 s | [Cover](cover.en.png). Cut to the dashboard with the simulation notice visible. | **Nayara** — To plan our next event, I need to know how much each registration cost. Where do I start? |
| 09–20 s | [Overview](overview.en.png). Zoom in on spend while keeping the dates visible. | **Rafael** — Start with the objective. The dashboard brings together twenty-four campaigns across three channels. Some aimed for views. Others aimed for registrations. |
| 20–29 s | [Filters](objective.en.png). Open Objective, select Registrations and apply. | **Nayara** — If I keep only registration campaigns, how much did we spend? |
| 29–42 s | [Results](results.en.png). Caption filtered spend, then highlight the metrics. | **Rafael** — About sixty-five thousand six hundred reais. The ad platforms reported over thirteen thousand results. When we checked the records, we found four hundred and fifty-two distinct contacts. |
| 42–51 s | [Two costs](measurement.en.png). Reveal the first division, then the second. | **Nayara** — So four reais and seventy-five centavos is the cost per ad result. What did each identified contact cost? |
| 51–64 s | Hold the second calculation. Show one registration linked to two channels. | **Rafael** — One hundred and forty-five reais and thirteen centavos. The same person can appear in two channels. For this event, we count that contact once. |
| 64–72 s | [Data layers](medallion.en.png). Trace a source record to the calculation. | **Nayara** — How can I check the numbers? And where does artificial intelligence fit in? |
| 72–83 s | [AI and calculation](engineering.en.png). Highlight the hypothesis, the rule and the SQL check. | **Rafael** — An agent can suggest what to investigate. Code calculates the metrics. An independent query checks the answer using the same filters. |
| 83–90 s | [Hub](editions.en.png). Return to the two paths in the README. | **Nayara** — Explore the dashboard or follow the guide to adapt it for your team. |

## Production

- In a future ElevenLabs session, verify Rafael and Nayara against the voice IDs in the earlier project. Record individual lines and adjust cuts to actual duration. The speaker assignments above are proposals.
- Show exact amounts on screen. R$164.8K covers the full year before filtering. The calculation uses R$65,599.13. The 452 distinct person–initiative pairs have evidence of paid traffic.
- Edit in 16:9, use native screenshots for close-ups and export synchronized captions in both languages. Keep “Simulated data” legible. Preserve the static alternative and [asset terms](../../ASSET_NOTICE.en.md).
