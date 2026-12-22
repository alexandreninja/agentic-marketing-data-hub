# Synthetic data notices

[Português](NOTICES.md) · [English](NOTICES.en.md)

This candidate builds on [7057dad](https://github.com/alexandreninja/agentic-marketing-data-hub/tree/7057dad8273c0e3d319cc2641230824343687811). Visual approval is pending.

When the portfolio opens, close the notice with **Got it, continue**, the X or Escape. Select **Explore the dashboard**. The demo shows the full notice again. **Synthetic data** reopens it on the welcome screen and in the dashboard. In the Hub, **Synthetic data** describes the generic edition’s sample dataset.

Each document load opens an independent notice, including when loading another language version. The page stores no acknowledgement. Filters, themes, layouts and chapter navigation leave the notice closed.

| Experience | PT · 1440 | PT · 390 | EN · 820 | EN · 390 |
| --- | --- | --- | --- | --- |
| Portfolio | ![Portfolio pt-1440](screenshots/notice-portal-pt-desktop.png) | ![Portfolio pt-390](screenshots/notice-portal-pt-mobile.png) | ![Portfolio en-820](screenshots/notice-portal-en-tablet.png) | ![Portfolio en-390](screenshots/notice-portal-en-mobile.png) |
| Demo | ![Demo pt-1440](screenshots/notice-dashboard-pt-desktop.png) | ![Demo pt-390](screenshots/notice-dashboard-pt-mobile.png) | ![Demo en-820](screenshots/notice-dashboard-en-tablet.png) | ![Demo en-390](screenshots/notice-dashboard-en-mobile.png) |
| Hub | ![Hub pt-1440](screenshots/notice-hub-pt-desktop.png) | ![Hub pt-390](screenshots/notice-hub-pt-mobile.png) | ![Hub en-820](screenshots/notice-hub-en-tablet.png) | ![Hub en-390](screenshots/notice-hub-en-mobile.png) |

After dismissal, see the [portfolio opening](screenshots/opening-mobile.png) and the [dashboard welcome screen](screenshots/welcome.png).

The vector icon, heading and button are centered. The full paragraph uses justification and optional hyphenation to limit gaps between words even when offline. The final line stays left-aligned.

## Verification

The [notice test](../tests/notices.mjs) runs offline in Chrome with Playwright. It checks seven sizes from 320 × 640 to 1440 × 900, including 844 × 390 in landscape, in both languages. It covers focus, emulated touch, keyboard, reopening, entrance and exit animations and reduced motion. The [accessibility check](experience.json) is automated.

```sh
npm run build
npm test
node tests/notices.mjs
node tests/reading.mjs
node tests/languages.mjs
node tests/browser-editions.mjs
node tests/motion.mjs
node tests/timeline.mjs
```
