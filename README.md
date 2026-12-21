# Agentic Marketing Data Hub

**[Abrir demonstração no GitHub Pages](https://alexandreninja.github.io/agentic-marketing-data-hub/)** · **[Baixar HTML offline](https://alexandreninja.github.io/agentic-marketing-data-hub/agentic-marketing-data-hub.html)** · [English](README.en.md)

Os links públicos passam a funcionar após o aceite da versão. Durante a revisão, o HTML pode ser gerado localmente.

Case de portfólio de **Alexandre Carvalho Ribeiro Costa**, baseado na Plataforma de Gestão de Tráfego do Sebrae Rio entregue em 19/12/2026. Explore investimento, campanhas, criativos e resultados de Meta Ads, Google Ads e TikTok Ads em uma demonstração com dados integralmente sintéticos.

O painel permite alternar entre Executive, Movimento e Atlântico, comparar recortes por iniciativa ou mídia e entender os operandos do CPR e do CPL. Perfis de colunas, módulos e temas são configuráveis no navegador. O HTML leva os dados, o cálculo e os ativos para execução offline sem credenciais.

## Executar

Com Node.js 22 ou posterior:

```sh
npm run build
npm start
```

Abra [a demonstração local](http://127.0.0.1:8787/agentic-marketing-data-hub/) ou abra `dist/agentic-marketing-data-hub.html` diretamente. A API local usa `/api/v1/`. O resultado e os hashes são reproduzíveis a partir da seed registrada em `dist/manifest.json`.

```sh
npm test
python scripts/replay_sql.py
npm run audit
```

- [Case e arquitetura](MASTER_SPEC.md)
- [Contrato de API e unidades](docs/API.md)
- [Revisão e evidências](EVIDENCE_INDEX.json)
- [Política de publicação](PUBLICATION_POLICY.md)
