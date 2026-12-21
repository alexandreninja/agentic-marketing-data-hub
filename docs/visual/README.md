# DataBuilder · Catálogo e entrega para produção

[Case em português](../../README.md) · [English case study](../../README.en.md) · [Manifesto / Manifest](manifest.json) · [Revisão visual / Visual review](../../review/G4.md)

| Peça · Asset | Português | English |
| --- | --- | --- |
| Capa · Cover | [cover.pt](cover.pt.png) | [cover.en](cover.en.png) |
| Comparação · Editions | [editions.pt](editions.pt.png) | [editions.en](editions.en.png) |
| CPR e CPL · Denominators | [measurement.pt](measurement.pt.png) | [measurement.en](measurement.en.png) |
| Arquitetura · Architecture | [architecture.pt](architecture.pt.png) | [architecture.en](architecture.en.png) |
| Camadas de dados · Data layers | [medallion.pt](medallion.pt.png) | [medallion.en](medallion.en.png) |
| IA e cálculo · AI and computation | [engineering.pt](engineering.pt.png) | [engineering.en](engineering.en.png) |
| Orquestração · Agent coordination | [agents.pt](agents.pt.png) | [agents.en](agents.en.png) |
| Branch e aceite · Branch and approval | [git.pt](git.pt.png) | [git.en](git.en.png) |
| Memória operacional · Context | [context.pt](context.pt.png) | [context.en](context.en.png) |
| Tecnologias · Technology | [stack.pt](stack.pt.png) | [stack.en](stack.en.png) |
| Proposta 2027 · 2027 proposal | [roadmap.pt](roadmap.pt.png) | [roadmap.en](roadmap.en.png) |
| Prévia social GitHub · GitHub social card | [social.pt](social.pt.png) | [social.en](social.en.png) |

## Reprodução

Com o projeto instalado, abra [index.html](index.html) em um navegador. Use `?asset=measurement&lang=pt` ou troque o nome pelo primeiro segmento de qualquer PNG e o idioma por `en`. O texto vem de [scenes.js](scenes.js), os estilos de [art.css](art.css) e a ilustração de [hub.svg](hub.svg). O portal incorpora o mesmo SVG. A marca do Playwright na peça de tecnologias vem do pacote instalado `playwright-core` e identifica o projeto usado nos testes.

```sh
npm ci
npx playwright install chromium
npm run render
npm run render -- --check
```

O [renderizador](../../scripts/render.mjs) também aceita a variável de ambiente `BROWSER_PATH`. A primeira passagem grava a saída e o manifesto. A segunda compara os bytes sem sobrescrever arquivos. Use a mesma máquina, navegador e dependências para essa prova. A rasterização de texto pode variar entre sistemas.

Para renovar as capturas, execute o build, os dois testes de navegador do projeto e a renderização. Faça um novo build para incorporar as capturas atualizadas ao portal. As edições em inglês preservam os textos originais das telas em português.

## Para montagem posterior

- Use os dez quadros de 1600 × 900 em 16:9. A capa de 1600 × 600 foi desenhada para o README e a peça de 1280 × 640 para o compartilhamento no GitHub. A prévia social não foi aplicada às configurações do repositório.
- Para ilustrar uma decisão de mídia, associe o quadro de denominadores ao recorte **Inscrições** de 2026. Mostre numerador, denominador e unidade juntos. A mesma pessoa em duas iniciativas gera dois pares.
- A camada de texto é HTML. O desenho é vetorial e as telas são capturas reais. Para outra proporção, ajuste a composição e renderize novamente. Em telas estreitas, prefira o texto refluído do HTML e o guia à redução do PNG.
- Preserve o rótulo de dados sintéticos e a distinção entre a entrega de 2026 e a hipótese de 2027. O traço descontínuo marca uma possibilidade ou uma etapa pendente.
- As capturas da Portfolio Edition e as peças que as contêm são restritas ao [escopo demonstrativo](../../ASSET_NOTICE.md). Reveja direitos antes de qualquer outro uso. O ZIP reutilizável não inclui essas peças.

## Production notes

Render with the locked dependencies and the same Chrome build to compare bytes. Use the HTML for reflow and the PNGs for fixed layouts. The screenshots show the actual Portuguese interfaces. Keep synthetic results separate from organizational outcomes and label the 2027 idea as a proposal. The DataBuilder ZIP license excludes institutional artwork and screenshots. No article or video is included.
