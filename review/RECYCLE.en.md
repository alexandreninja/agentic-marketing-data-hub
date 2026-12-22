# 2026 Management Dashboard · G4.5 review

[Português](RECYCLE.md) · [English](RECYCLE.en.md) · [Home](../README.en.md) · [Evidence](../EVIDENCE_INDEX.json) · [Image catalog and production notes](../docs/visual/README.en.md)

> Historical G4.5 record. See the [portfolio review](PORTFOLIO.en.md) for current criteria and screenshots.

**Awaiting visual approval.** Pages still serves `986459c199fd7f84ba2857207f0f1fe657494a33`. The previous candidate is [a78e796](https://github.com/alexandreninja/agentic-marketing-data-hub/tree/a78e79609856218ac4737338f4703d2e45c84aff). Use the SHA of the **Verify candidate** run on `codex/portfolio-experience` to identify the revision.

Extract that run’s artifact or follow the [local build instructions](../docs/guide.en.md#reproduction). Open `index.html` with the folder intact and select **English**.

## Portuguese first

The portal initially displays Portuguese even in a browser set to English. **English** opens the [English version](screenshots/portal-en.png), including screenshots, methodology, downloads and return links. Changing languages reloads the page with a fresh filter selection. The case wrapper provides the language controls. The approved standalone Portuguese dashboard remains byte-identical. Each language has its own offline dashboard file. The Hub also provides an internal language switch.

[Language tests](languages.json) compare four raw measures in both English interfaces to the API for the full year and Meta Ads. The independent reviewer also checked 320 and 1440 px in Portuguese and English and the offline return path. File names, contract keys, parameters, codes, original licenses and archived evidence retain their original spelling.

## Before and after

| Surface | Previous candidate | Current revision |
| --- | --- | --- |
| Entry | ![Previous entry](screenshots/previous/editions-portal.png) | ![Dashboard in the foreground](screenshots/editions-portal.png) |
| Hub | ![Previous interface](screenshots/previous/databuilder-light.png) | ![Metrics, trends and date filters](screenshots/hub-en.png) |
| Dark theme | ![Previous dark theme](screenshots/previous/databuilder-dark.png) | ![Current channel breakdown](screenshots/databuilder-dark.png) |
| Mobile Hub | ![Previous mobile](screenshots/previous/databuilder-mobile.png) | ![Current mobile navigation](screenshots/hub-page-mobile-en.png) |

[Previous page](screenshots/previous/portal-full.png) · [Desktop](screenshots/portal-en.png) · [Tablet](screenshots/portal-tablet.png) · [Previous mobile](screenshots/previous/portal-mobile.png) · [Current mobile](screenshots/portal-mobile-en.png) · [Case navigation](screenshots/case-frame.png)

### Art direction

The opening of the supplied video and the pocket guide informed the slanted bands, blue gradient and green year. The case uses Campuni for headings, Figtree for body copy and Alegreya Sans for notes. The README cover, GitHub card and link preview show the real Executive view with synthetic data. The header, cover, social card and thumbnail use the dashboard SVG logo. Two slanted bands identify the platform title. A small chart identifies the browser tab. The artwork and opening screen exclude portraits, monograms and personal signatures. The footer includes Alexandre Carvalho Ribeiro Costa, his chosen professional tagline, GitHub and [LinkedIn](https://www.linkedin.com/in/alexandrecarvalhoribeirocosta/). Both HTML files embed the original personal PNG in a blue jacket unchanged, with circular framing in CSS. The READMEs use the same file. Footer checks covered eight widths from 320 to 1440 px in both languages, keyboard navigation and reduced motion. The entrance animation plays once.

Two equal entry points made visitors choose before they understood the problem. A biography-led opening left less room for the interface. This revision starts with the dashboard, explains the measurement decision and leads to the independent Hub in green. The Hub keeps its own typography and components. Existing addresses remain available.

## Walkthrough

1. Choose Motion and Atlantic with the arrow keys or swipe on the screenshot. Enlarge the preview, pan across the image and press Escape. Choose **Explore the dashboard** and use **Back to portfolio**.
2. In **Methodology**, compare all three channels with a single channel. The three counts total 1,780 because they include overlap. The union contains 748 distinct person–initiative pairs. With a single channel both numbers are equal.
3. Choose **Build my dashboard**, open the Hub and select Q2. Restore the full year and use the keyboard to explore a month. Open **Reuse** to check what needs configuration. The [guide](../docs/guide.en.md#tutoring) covers customization, adapters, testing and infrastructure templates.
4. Review the [cover](../docs/visual/cover.en.png), [social card](../docs/visual/social.en.png) and [link thumbnail](../docs/visual/thumbnail.en.png). GitHub’s social settings are unchanged. Production metadata and third-party caches can only be tested after an approved release.

## Independent review and accessibility

The reviewer explored the integrated site and read both READMEs. Eight questions informed the inspection. The footer profiles cover professional background and contact. The business challenge is reconciling conversions across channels. The solution is a management dashboard organized by initiative. The main action opens that dashboard. The Hub is the separate architecture, available so other teams can adapt the measurement system. The ZIP, guide and tests explain how to start. This was an expert inspection without external participants.

The initial review found that the legacy tab title and footer return link made it harder to navigate back. The external `case.html` wrapper now provides a visible return action while retaining the approved dashboard. The reviewer confirmed the title, fonts, preview, touch controls, return path and absence of horizontal overflow at 390 and 1440 px. A subsequent finding led to a hint about swiping and arrow keys when zoomed on a narrow screen.

- [Experience and axe-core 4.10.3](experience.json) · Chrome 159 on Windows at 320, 390, 768, 1024 and 1440 px. Nine automated checks of WCAG 2.0 and 2.1 A/AA rule sets recorded no violations. Contrast and hidden focusable content in preferences still require manual judgment. The review included Tab, Enter, arrows, Escape, focus restoration, themes, empty states and reduced motion. This does not certify compliance.
- [Interaction results](interactions.json) · Emulated touch at 320 and 390 px, horizontal swipes, zoom, filters, return navigation, hover, transitions and byte checks on the three downloads. The test opens the full distribution offline. The local recording covers only the browser viewport.
- Safari, physical devices, screen readers and an exhaustive audit of the institutional UI were outside the inspection. The public [GitHub profile](https://github.com/alexandreninja) lists the [LinkedIn URL](https://www.linkedin.com/in/alexandrecarvalhoribeirocosta/). Public indexing corroborated the URL. LinkedIn returned HTTP 999 to the automated request.

## Engineering evidence

| Check | Result |
| --- | --- |
| [Model](../tests/model.test.mjs), [editions](../tests/editions.test.mjs) and [editorial regressions](../tests/editorial.test.mjs) | 14 tests. Seed 814713, 1,980 observations, 748 pairs, 701 linked and 47 additional. Annual CPR unavailable. SQLite replay across five selections. |
| [Portfolio](browser-results.json) and [integrated browser comparison](browser-editions.json) | Three layouts, themes, filters, creatives, exports and offline use. Six raw measures across both interfaces and the API under four selections, including a null value. |
| [Distribution and audit manifest](sanitization.json) | Hosted and offline Portuguese dashboard SHA-256 hashes match the approved release. The generator, engine, rules, contracts and analytics endpoints are preserved. |
| [Reusable package](../developer/REUSE.en.md) | Isolated lockfile install, build, six tests, SQL replay and offline HTML opening. Meta Ads returned 601 leads. Standalone replay reads the embedded data when the archive has no separate JSON. |
| [Image manifest](../docs/visual/manifest.json) | 19 assets per language, 76 narrow layouts and six icon sizes. Two renders were compared byte-for-byte on the same machine. |

## Interaction choices and contributors

The original interface uses Web Animations and CSS transitions. The Hub uses [React](https://github.com/facebook/react), [Radix](https://github.com/radix-ui/primitives), [Tailwind](https://github.com/tailwindlabs/tailwindcss) and [Lucide](https://github.com/lucide-icons/lucide). The official [shadcn/ui](https://github.com/shadcn-ui/ui) MCP consultation over STDIO included Carousel and Dialog examples. [Motion](https://github.com/motiondivision/motion) and the Embla carousel would have added dependencies for three fixed previews. Buttons, horizontal gestures, a native dialog and Web Animations covered the interaction. Layout switching takes 360 ms, channel feedback 240 ms and the first Hub preview entrance 620 ms. Reduced motion disables portal animations.

| Contributor | Responsibility |
| --- | --- |
| Coordination and integration | Portal art direction, navigation, language integration, motion, accessibility, rendering, audit and checkpoint |
| `art_recycle` | Bilingual HTML, CSS and SVG artwork, English institutional view and Edge inspection |
| `docs_recycle` | Bilingual editing, GitHub navigation, technical guides, tutoring and repository references |
| `hub_recycle` | Hub interface, localization, charts, interactions, responsive design and Chrome verification |
| `qa_recycle` | Independent reviews of the layout, return path and both languages |

## Reproduce the checks

Follow [setup](../docs/guide.en.md#reproduction) and [asset export](../docs/visual/README.en.md). After building, run the following commands. Set `AXE_PATH` to a separate `axe.min.js` installation to skip local axe installation.

```sh
npm install --no-save --package-lock=false --ignore-scripts axe-core@4.10.3
node tests/experience.mjs
node tests/languages.mjs
node tests/motion.mjs
python scripts/check_links.py
npm run audit
```

For the transition recording, use `npx playwright install ffmpeg`, set `MOTION_DIR` to an output folder and repeat `node tests/motion.mjs`. The test opens the 1280 × 800 WebM to verify playback. The recording remains outside the distribution. No final video or article was produced.
