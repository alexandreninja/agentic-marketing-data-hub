# O Hub na abertura do Ato III

[Português](HUB_SCROLLYTELLING.md) · [English](HUB_SCROLLYTELLING.en.md)

Candidata local sobre `ea65505`, pendente de homologação visual. Em `#chapter-7`, a primeira placa já acompanha o título. Para ver a entrada completa, volte ao fim do capítulo 6. A leitura continua em “A plataforma ganha vida”.

- A referência é [hub.svg](../docs/visual/hub.svg). O [vetor em grupos](../docs/visual/hub-camadas.svg) mantém o desenho e os IDs, sem os metadados do editor. [O gerador](../scripts/portal.mjs) localiza a descrição e prefixa IDs e referências para preservar a rota `#hub`.
- [O CSS](../portal/hub.css) empilha título e arte em retrato, inclusive no tablet. Em paisagem ampla eles ficam lado a lado. [O script](../portal/portal.js) usa o ciclo de leitura existente. A entrada começa na borda inferior da tela. O palco percorre 2,65 alturas úteis até a liberação. Cada gesto usa uma curva senoidal reversível. Os estilos temporários saem até 85% do percurso.
- O HTML contém o quadro final. Sem JavaScript, com movimento reduzido ou abaixo de 480 px de altura, a figura segue o fluxo da página. Não há novos controles, dependências ou conteúdo audiovisual.
- Os READMEs usam a [mesma captura estática](screenshots/hub-identity.png) junto ao parágrafo que introduz o código genérico. Para regenerar após o build, execute `node scripts/hub-identity.mjs` e `node scripts/story.mjs`.

## Reprodução local

Com Node 22.12 ou superior, Python e Chromium disponível para Playwright, execute os comandos abaixo. Para usar o Chrome instalado, defina `BROWSER_PATH` com o caminho do executável.

```sh
npm ci
npm run build
npm test
node scripts/story.mjs --check
node tests/hub-scene.mjs
python scripts/replay_sql.py
python scripts/check_links.py
npm run audit
npm start
```

Abra [PT](http://127.0.0.1:8787/agentic-marketing-data-hub/#chapter-7) ou [EN](http://127.0.0.1:8787/agentic-marketing-data-hub/index.en.html#chapter-7). Os arquivos em `dist` também abrem offline.

O teste da cena cobre 12 combinações em PT e EN. Ele compara o quadro final de desktop com o vetor original na mesma posição, verifica o retorno à posição intermediária, a altura do documento e a liberação. A timeline inclui o parágrafo de transição do capítulo 8 na contagem esperada. As capturas de navegação e a gravação de revisão ficam fora da distribuição.
