# Da planilha à plataforma · Catálogo de imagens

[Português](README.md) · [English](README.en.md) · [Início](../../README.md) · [Dimensões e SHA-256](manifest.json) · [Inspeção visual](../../review/RECYCLE.md)

A capa do README (1600 × 600), a imagem social do GitHub (1280 × 640) e a miniatura para links (1200 × 630) apresentam Alexandre Carvalho Ribeiro Costa, sua assinatura profissional e o painel Executive. A moldura azul-marinho identifica o portfólio. O painel preserva as cores e a tipografia institucionais. As outras 17 imagens de cada idioma têm 1600 × 900. A biblioteca não contém retratos.

Na planilha, três inscrições fictícias ilustram como conto pares distintos de pessoa e iniciativa. O exemplo didático é independente da base do painel. Todas as capturas do dashboard usam dados sintéticos. As peças de adaptação apresentam a arquitetura reutilizável derivada do case. O catálogo fica fora do pacote genérico.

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

**Capturas diretas** · [Executive](../../review/screenshots/executive.png) · [Movimento](../../review/screenshots/movimento.png) · [Atlântico](../../review/screenshots/atlantico.png) · [Celular](../../review/screenshots/atlantico-mobile.png) · [Hub](../../review/screenshots/databuilder-light.png)

## Edição e exportação

Abra [index.html](index.html) e use **Português** ou **English**, o seletor de peça e o link **Baixar PNG**. Para abrir diretamente uma peça, use `?asset=case&lang=pt` ou troque o nome pelo primeiro segmento de qualquer PNG da tabela e o idioma por `en`. Edite [texto e SVGs](scenes.js) e [composição e fontes](art.css). O [ícone de gráfico do portfólio](dashboard.svg) tem versões em 16, 32, 48, 180, 192 e 512 px.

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

O [exportador do dashboard](../../scripts/capture-dashboard.mjs) abre o HTML aprovado sem rede e grava nove PNGs de cada idioma diretamente da interface. Para cada layout há uma vista 4K de 3840 × 2160, uma tela completa com 3840 px de largura e uma vista móvel de 1170 × 2532. A pasta de destino inclui dimensões e SHA-256. Use essas telas quando a montagem pedir somente o painel.

Execute na raiz do projeto. A variável `BROWSER_PATH` permite escolher um Chrome instalado. O primeiro build usa as capturas versionadas. O segundo incorpora os PNGs revisados. Compare bytes no mesmo sistema e navegador, pois a rasterização pode variar. Os [testes de composição](../../scripts/render.mjs) verificam carregamento das fontes, limites de texto e telas de 320 e 390 px.

## História e movimento

[Guia em três telas](../tour.md) · [Roteiro de produção](script.md) · [Manifesto dos GIFs](tour.json)

A capa abre a história e a planilha apresenta o problema. O GIF de 15 segundos mostra o caminho no painel. As imagens estáticas explicam os cálculos, a arquitetura e a solução reutilizável. No catálogo HTML, use as setas, deslize na tela ou escolha Anterior e Próxima. Para refazer a sequência após o build, capture os filtros e resultados e exporte as imagens. Só a última etapa exige o codificador opcional de GIF.

```sh
node scripts/tour-screens.mjs
npm run render
npm install --no-save --package-lock=false --ignore-scripts gifenc@1.0.3
node scripts/tour-gif.mjs
```

## Orientação para montagem posterior

1. Apresente o problema da planilha e mostre a solução na visão Executive. Alterne para Movimento e Atlântico para mostrar escolhas de leitura. Use a tela em resolução nativa ao destacar filtros ou valores.
2. Na [contagem de leads](evolution.pt.png), passe de 1.780 ocorrências por canal para 748 pares distintos. Em **Inscrições**, exiba R$ 65.599,13 com os dois denominadores, 13.796 resultados de plataforma ou 452 pares. Preserve a unidade e o aviso de simulação.
3. Para explicar a engenharia, use as camadas de dados e a separação entre hipótese e cálculo. A passagem do azul para o verde identifica a mudança para o Hub. A consulta de 2027 é uma proposta.
4. Para outro formato, recomponha o HTML antes de exportar. Use Campuni nos títulos do case, Figtree no texto e Alegreya Sans nas notas. Mantenha o [escopo dos ativos](../../ASSET_NOTICE.md). As referências institucionais originais, fotografias, artigo e vídeo final ficam fora da biblioteca gráfica.
