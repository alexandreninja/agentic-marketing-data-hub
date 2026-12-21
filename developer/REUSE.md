# Agentic Marketing Data Hub

[Português](REUSE.md) · [English](REUSE.en.md)

Painel independente para explorar investimento, resultados de mídia e conversões por iniciativa. Os dados sintéticos são incorporados ao HTML no build. O navegador e a API executam o mesmo modelo determinístico.

## Primeira execução

Na pasta extraída, use Node.js 22.12 ou posterior, npm e Python 3 com SQLite. O teste de equivalência chama `python` ou o executável indicado na variável `PYTHON`.

```sh
npm ci
npm run build
npm test
python scripts/replay_sql.py
npm start
```

Abra o [painel local](http://127.0.0.1:8787/developer/) e selecione **Visão geral**. Para o ano completo de 2026, espere 748 pares distintos de pessoa e iniciativa. Na [consulta de indicadores](http://127.0.0.1:8787/api/v1/indicators), confira `data.total.leads`. Encerre o servidor com Ctrl+C e abra `dist/developer/index.html` diretamente para explorar o HTML offline.

## Personalização e fontes

1. **Interface.** Execute `npm run dev` para editar. Os estilos estão em `developer/style.css`, as telas em `developer/main.jsx`, os gráficos em `developer/visuals.jsx` e as definições de indicadores em `developer/analytics.mjs`.
2. **Contrato de entrada.** Inspecione um snapshot de `generate()` em `data/generate.mjs`. Mapeie campanhas, anúncios, fatos por anúncio e dia e eventos de conversão. Conserve IDs, iniciativa, categoria de objetivo, centavos inteiros e valores ausentes. Uma linha de total por campanha é insuficiente para deduplicar pessoas.
3. **Adaptador próprio.** Comece com uma pequena amostra fictícia da nova fonte e importe-a numa cópia de trabalho. Conecte a mesma saída às duas entradas que hoje chamam `generate()`: o build em `developer/vite.config.mjs` e a API em `scripts/server.mjs`. Revise canais e intervalo em `developer/analytics.mjs`, datas e cobertura na API e domínios aceitos nos contratos. O HTML incorpora a base inteira. Use apenas dados autorizados para distribuição.
4. **Aceite.** Preserve a seed padrão e sua suíte como referência. Acrescente verificações para duplicatas, objetivos mistos, ausência de cobertura e divisor zero com a nova amostra. Refaça o build. Compare os mesmos filtros no HTML e na API e os campos reproduzidos pela consulta SQLite. O teste via `npm test` passa seu snapshot ao replay em memória. Após o build, `python scripts/replay_sql.py` lê os dados incorporados ao HTML para conferir o ano completo.
5. **Integrações.** `docs/API.md` descreve as rotas locais. `connectors/` contém declarações de ferramentas e um despachante local. `infra/` contém exemplos de infraestrutura. Coleta, credenciais, normalização e implantação em nuvem exigem implementação ou configuração própria.

## Pedido para o seu agente

> Leia este README, a API, o gerador e os testes. Execute a referência e registre versão, comando e valores observados. Ajude-me a mapear uma fonte fictícia, campo por campo, indicando grão, unidade, cobertura e lacunas. Proponha a menor mudança possível no adaptador. Para cada filtro, compare os valores calculados no painel, na API e nos campos cobertos pelo SQL. Mostre divergências e indique os testes efetivamente executados. Use somente exemplos sintéticos.

O agente pode explicar e editar o código em qualquer ambiente compatível. O dashboard calcula seus indicadores sem acesso a um modelo de linguagem.

## Licenças

`LICENSE.txt` rege o código original do pacote. Consulte `THIRD-PARTY.txt` para os avisos das dependências. Preserve ambos os arquivos ao redistribuir o pacote.
