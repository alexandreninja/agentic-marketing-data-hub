# Agentic Marketing Data Hub

**[Abrir a demonstração](https://alexandreninja.github.io/agentic-marketing-data-hub/)** · [Portfolio Edition](https://alexandreninja.github.io/agentic-marketing-data-hub/portfolio/) · [Developer Edition](https://alexandreninja.github.io/agentic-marketing-data-hub/developer/) · [English](README.en.md)

Os links do GitHub Pages ficam disponíveis após o aceite de publicação. A revisão privada usa o build local ou o artefato do GitHub Actions.

Case de **Alexandre Carvalho Ribeiro Costa**, baseado na Plataforma de Gestão de Tráfego entregue ao Sebrae Rio em 19 de dezembro de 2026. O projeto reúne a análise de campanha, investimento, criativos e resultados de Meta Ads, Google Ads e TikTok Ads.

| Edição | Experiência | Distribuição |
| --- | --- | --- |
| **Portfolio · Sebrae Rio** | Executive, Movimento e Atlântico, com a identidade visual do case | [HTML offline](https://alexandreninja.github.io/agentic-marketing-data-hub/agentic-marketing-data-hub.html) para avaliação demonstrativa, não oficial e não comercial |
| **Developer · DataBuilder** | React, shadcn/ui, Tailwind e temas claro e escuro, com filtros e módulos configuráveis | [HTML offline](https://alexandreninja.github.io/agentic-marketing-data-hub/databuilder.html) e [código reutilizável](https://alexandreninja.github.io/agentic-marketing-data-hub/databuilder-source.zip) |

As duas interfaces e a API local usam o mesmo motor determinístico. Os eventos de conversão são deduplicados por pessoa fictícia e iniciativa no recorte. O CPR usa resultados comparáveis por objetivo. O CPL explicita o conjunto e o investimento usados no denominador. Um HTML autocontido incorpora o mesmo snapshot sintético gerado a partir da seed 814713 e roda sem credenciais ou backend.

## Executar e conferir

Use Node.js 22.12 ou posterior e Python 3 para o replay SQL e a auditoria.

```sh
npm ci
npm run build
npm test
python scripts/replay_sql.py
npm run audit
npm start
```

Abra a [entrada local](http://127.0.0.1:8787/agentic-marketing-data-hub/) ou os HTMLs em `dist/`. O backend de leitura continua em `/api/v1/`. A [especificação](MASTER_SPEC.md) descreve o grão, contratos e regras. O [relatório](review/REVIEW.md) reúne evidências dos dois builds, da equivalência e das verificações no navegador.

## Reutilização

O ZIP DataBuilder reúne código genérico, motor, gerador, API, esquemas e templates. A [licença MIT](LICENSE-DEVELOPER.txt) cobre o código original definido nesse pacote. shadcn/ui, Inter e demais dependências mantêm seus avisos próprios.

O HTML Portfolio é destinado à demonstração do trabalho. A licença DataBuilder exclui nomes e marcas Sebrae, Campuni, grafismos, arquivos da interface institucional e suas capturas. Consulte o [escopo de direitos](ASSET_NOTICE.md).
