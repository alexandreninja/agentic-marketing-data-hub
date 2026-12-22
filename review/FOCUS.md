# Nitidez dos diagramas e das prévias

[Português](FOCUS.md) · [English](FOCUS.en.md)

Comparação com [138c213](https://github.com/alexandreninja/agentic-marketing-data-hub/tree/138c2139294f3ca439e42b1029114bf7cf466f07). Abra cada PNG a 100% para comparar os pixels capturados. O visualizador do GitHub pode reduzir as imagens com DPR 2.

| Ativo | Largura CSS · DPR | Referência | Candidata |
| --- | --- | --- | --- |
| Planilha | 1440 · 1 | [Antes](screenshots/before/focus-sheet-desktop.png) | [Depois](screenshots/focus-sheet-desktop.png) |
| Planilha | 1440 · 2 | [Antes](screenshots/before/focus-sheet-retina.png) | [Depois](screenshots/focus-sheet-retina.png) |
| Engenharia | 820 · 2 | [Antes](screenshots/before/focus-engineering-tablet.png) | [Depois](screenshots/focus-engineering-tablet.png) |
| Engenharia | 1440 · 1 · 125% CSS | [Antes](screenshots/before/focus-engineering-zoom.png) | [Depois](screenshots/focus-engineering-zoom.png) |
| Planilha | 390 · 1 | [Antes](screenshots/before/focus-sheet-mobile.png) | [Depois](screenshots/focus-sheet-mobile.png) |
| Executive | 390 · 1 | [Antes](screenshots/before/focus-executive-mobile.png) | [Depois](screenshots/focus-executive-mobile.png) |
| Executive | 390 · 2 | [Antes](screenshots/before/focus-executive-phone.png) | [Depois](screenshots/focus-executive-phone.png) |

## O que mudou

A planilha original de 1600 × 900 ocupava 824,09 × 463,55 px CSS no desktop. Em DPR 1 o navegador reduzia a imagem quase pela metade. Em DPR 2, os mesmos 824,09 px exigiam cerca de 1648 pixels físicos. No tablet de 820 px, o diagrama de engenharia media 746,19 px. As larguras fracionárias resultam da grade fluida. Em repouso o botão tinha `transform: none`. Os deslocamentos de entrada e de hover são transitórios.

As seis cenas usam o HTML, as tabelas, as fontes incorporadas e os traçados SVG da [biblioteca](../docs/visual/README.md). O navegador desenha os caracteres e as linhas na escala de exibição, inclusive ao ampliar. Cada cena mantém seus estilos isolados. Em contêineres de até 560 px, a disposição estreita do catálogo permite empilhar as informações. No celular de 390 px, o corpo de 27 px da arte original equivalia a 6 px em 354,89 px de largura. A nova planilha usa 15 px e passa de 200 para 617 px de altura. A timeline acompanha essa altura.

Reduzir o painel completo preservava pouco detalhe dos números em telas estreitas. Até 570 px de viewport, `picture` seleciona capturas de 1040 px obtidas em 520 px CSS e DPR 2. Os três layouts mostram os indicadores e o Hub mostra a evolução mensal. A ampliação sempre abre a captura completa de 1440 px. Em larguras maiores mantivemos essa captura. Uma cópia adicional por densidade aumentaria o HTML offline, que contém todos os candidatos do `srcset`.

| HTML autocontido | Antes em bytes | Depois em bytes |
| --- | ---: | ---: |
| PT | 2.947.811 | 2.720.070 |
| EN | 2.904.649 | 2.679.491 |

Somente os dois índices mudaram no manifesto de distribuição. Permanecem os [avisos aprovados](NOTICES.md), a fotografia, os PNGs para exportação e redes sociais, os dashboards e o ZIP.

## Reprodução

Use Node 24, Python e Chrome com `BROWSER_PATH` configurado. Após `npm ci` e `npm run build`, execute `node tests/visual-render.mjs`. Para reproduzir os pares, passe como argumento a pasta com o `index.html` gerado em 138c213. As capturas usam Chrome 159 sem rede, escala de dispositivo, DPR emulado e zoom CSS de 100% ou 125%. A verificação de PT e EN cobre 21 larguras de 320 a 1440 px, transbordamento, seleção das imagens, ampliação, teclado e devolução do foco. Não houve ensaio em aparelhos físicos.

Para sincronizar mudanças futuras nas fontes, execute `node scripts/portal-figures.mjs`. Para renovar os recortes a partir dos painéis já compilados, execute `node scripts/portal-previews.mjs review/screenshots`. Em seguida, repita o build. Os dois processos são opcionais para reproduzir a candidata com os ativos versionados.

Verificações complementares em `npm test`, `npm run audit`, [leitura](reading.json), [timeline](timeline.json), [acessibilidade](experience.json), [interações](interactions.json) e [idiomas](languages.json).
