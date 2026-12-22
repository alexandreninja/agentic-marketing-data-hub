# From spreadsheet to platform · Image catalog

[Português](README.md) · [English](README.en.md) · [Home](../../README.en.md) · [Dimensions and SHA-256](manifest.json) · [Visual review](../../review/RECYCLE.en.md)

The README cover (1600 × 600), GitHub social card (1280 × 640) and link thumbnail (1200 × 630) pair Alexandre Carvalho Ribeiro Costa’s name and professional tagline with the Executive dashboard. The author’s navy frame surrounds the case. The institutional interface keeps its own colors and typography. The other 17 images in each language measure 1600 × 900. The library contains no portrait.

The spreadsheet uses three fictional registrations to show how I count distinct person–initiative pairs. It is a teaching example independent of the dashboard dataset. All dashboard images show synthetic data. The adaptation material introduces the reusable architecture derived from the case. This catalog is outside the generic package.

| Peça · Asset | Português | English |
| --- | --- | --- |
| Capa · Cover | [cover.pt](cover.pt.png) | [cover.en](cover.en.png) |
| Planilha fictícia · Fictional spreadsheet | [sheet.pt](sheet.pt.png) | [sheet.en](sheet.en.png) |
| Fontes de dados · Data sources | [stack.pt](stack.pt.png) | [stack.en](stack.en.png) |
| Contagem de leads · Counting leads | [evolution.pt](evolution.pt.png) | [evolution.en](evolution.en.png) |
| Custo por resultado e por lead · Cost per result and per lead | [measurement.pt](measurement.pt.png) | [measurement.en](measurement.en.png) |
| Arquitetura · Architecture | [architecture.pt](architecture.pt.png) | [architecture.en](architecture.en.png) |
| Camadas de dados · Data layers | [medallion.pt](medallion.pt.png) | [medallion.en](medallion.en.png) |
| IA e cálculo · AI and calculation | [engineering.pt](engineering.pt.png) | [engineering.en](engineering.en.png) |
| Orquestração · Coordination | [agents.pt](agents.pt.png) | [agents.en](agents.en.png) |
| Memória operacional · Project memory | [context.pt](context.pt.png) | [context.en](context.en.png) |
| Validação e aceite · Review and approval | [git.pt](git.pt.png) | [git.en](git.en.png) |
| Dashboard · Executive | [case.pt](case.pt.png) | [case.en](case.en.png) |
| 01 · Investimento / Spend | [overview.pt](overview.pt.png) | [overview.en](overview.en.png) |
| 02 · Objetivo / Objective | [objective.pt](objective.pt.png) | [objective.en](objective.en.png) |
| 03 · Resultados / Results | [results.pt](results.pt.png) | [results.en](results.en.png) |
| GIF · 15 s | [tour.pt](tour.pt.gif) | [tour.en](tour.en.gif) |
| Engenharia reutilizável · Reusable Hub | [editions.pt](editions.pt.png) | [editions.en](editions.en.png) |
| Tutoria · Adaptation | [adapt.pt](adapt.pt.png) | [adapt.en](adapt.en.png) |
| Proposta para 2027 · 2027 proposal | [roadmap.pt](roadmap.pt.png) | [roadmap.en](roadmap.en.png) |
| Imagem social · Social preview | [social.pt](social.pt.png) | [social.en](social.en.png) |
| Miniatura · Link preview | [thumbnail.pt](thumbnail.pt.png) | [thumbnail.en](thumbnail.en.png) |

**Raw screenshots** · [Executive](../../review/screenshots/executive-en.png) · [Motion](../../review/screenshots/movimento-en.png) · [Atlantic](../../review/screenshots/atlantico-en.png) · [Hub](../../review/screenshots/hub-en.png)

## Edit and export

Open [index.html](index.html) locally. Select **English**, choose a scene and use **Download PNG**. You can also append `?asset=case&lang=en` to the URL and replace `case` with any asset name from the table. Edit [copy and vectors](scenes.js) and [layout and fonts](art.css). The [portfolio chart icon](dashboard.svg) has 16, 32, 48, 180, 192 and 512 px exports.

```sh
npm ci
npx playwright install chromium
npm run build
node tests/browser.mjs
node scripts/build.mjs --previews
node scripts/preview-languages.mjs
npm run render:icons
npm run render
npm run render:icons -- --check
npm run render -- --check
npm run build
npm test
node tests/browser-editions.mjs
node tests/languages.mjs
node scripts/capture-dashboard.mjs ../capturas
node scripts/capture-dashboard.mjs ../capturas-en --en
```

The [dashboard exporter](../../scripts/capture-dashboard.mjs) opens each language offline and saves nine PNGs per language. Each layout has a 3840 × 2160 frame, a full page 3840 pixels wide and a 1170 × 2532 mobile view. Each output directory includes dimensions and SHA-256 hashes. Use these files when only the dashboard should appear.

Run the commands from the repository root. Set `BROWSER_PATH` to use an existing Chrome installation. The first build uses versioned screenshots. The preview step refreshes the screens in both languages. The last build embeds the reviewed images. Compare bytes on the same machine and browser as text rendering varies. The [layout tests](../../scripts/render.mjs) check fonts, text boundaries and previews at 320 and 390 px.

## Story and motion

[Walkthrough](../tour.en.md) · [Production script](script.en.md) · [GIF manifest](tour.json)

The cover opens the story and the spreadsheet introduces the problem. The 15-second GIF illustrates the path through the dashboard. Still images explain the calculations, architecture and reusable tool. Browse the HTML catalog with the arrow keys, a swipe or the previous and next buttons. To recreate the tour, capture the filters and results after building, then export the stills. The optional GIF encoder is only needed for this last step.

```sh
node scripts/tour-screens.mjs
npm run render
npm install --no-save --package-lock=false --ignore-scripts gifenc@1.0.3
node scripts/tour-gif.mjs
```

## Notes for future production

1. Introduce the spreadsheet problem and show the solution in Executive, then explore Motion and Atlantic. Use native resolution to highlight a number or filter.
2. In the [lead count](evolution.en.png), move from 1,780 channel counts to 748 distinct pairs. For registrations, keep the spend of R$65,599.13 visible with each denominator, either 13,796 reported outcomes or 452 distinct pairs. Label all examples as synthetic.
3. Use the data layers to explain the distinction between investigation and calculation. The transition from blue to green introduces the reusable Hub. The 2027 query interface is a proposal.
4. Reflow the HTML for other formats. Use Campuni for case headings, Figtree for body text and Alegreya Sans for notes. Preserve the [asset terms](../../ASSET_NOTICE.en.md). The original institutional references, portraits, final article and final video are outside this graphics library.
