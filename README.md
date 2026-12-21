# Agentic Marketing Data Hub

[English](README.en.md) · [Abrir o portal](https://alexandreninja.github.io/agentic-marketing-data-hub/) · [Guia do case](docs/guide.md) · [Testes e evidências](review/G4.md)

![Agentic Marketing Data Hub, um projeto de análise de mídia paga e conversões de Alexandre Carvalho Ribeiro Costa](docs/visual/cover.pt.png)

**Como contar leads quando a mesma pessoa aparece em três canais?** Na demonstração, somar os totais de Meta Ads, Google Ads e TikTok Ads dá 1.780. Ao cruzar os registros por pessoa e iniciativa, o painel encontra **748 pares distintos**. Você pode [reproduzir a diferença](docs/guide.md#indicadores) sem criar uma conta.

Sou **Alexandre Carvalho Ribeiro Costa**. Na Plataforma de Gestão de Tráfego entregue ao Sebrae Rio em dezembro de 2026, trabalhei na definição dos indicadores, na integração dos dados e na experiência de análise. Este case recria o percurso do investimento à conversão com **dados inteiramente sintéticos**. Os números ilustram o método e não medem o desempenho do Sebrae.

## 🧭 Comece por aqui

| Quero… | Caminho |
| --- | --- |
| Conhecer o case profissional | [Problema, decisões e entrega](docs/guide.md#case) |
| Experimentar o dashboard | [Escolher uma edição](https://alexandreninja.github.io/agentic-marketing-data-hub/) |
| Compreender os indicadores | [Comparar custo por resultado e custo por lead](docs/guide.md#indicadores) |
| Explorar a arquitetura | [Do anúncio ao painel](docs/guide.md#arquitetura) |
| Reproduzir a solução | [Rodar o projeto ou adaptar o ZIP](docs/guide.md#reprodução) |
| Consultar testes e evidências | [Revisão visual](review/G4.md) · [Índice de evidências](EVIDENCE_INDEX.json) |

## Duas edições, um cálculo

![Portfolio Edition com a identidade Sebrae Rio e Developer Edition com a interface reutilizável DataBuilder](docs/visual/editions.pt.png)

| Edição | O que experimentar | Para baixar |
| --- | --- | --- |
| [**Portfolio · Sebrae Rio**](https://alexandreninja.github.io/agentic-marketing-data-hub/portfolio/) | Explore uma iniciativa nos layouts Executive, Movimento e Atlântico. | [HTML offline](https://alexandreninja.github.io/agentic-marketing-data-hub/agentic-marketing-data-hub.html) |
| [**Developer · DataBuilder**](https://alexandreninja.github.io/agentic-marketing-data-hub/developer/) | Escolha os indicadores, abra os criativos e exporte a série mensal. | [HTML offline](https://alexandreninja.github.io/agentic-marketing-data-hub/databuilder.html) · [Código em ZIP](https://alexandreninja.github.io/agentic-marketing-data-hub/databuilder-source.zip) |

Os links abrem a versão publicada no GitHub Pages. Para avaliar as mudanças desta branch, consulte a [revisão do candidato](review/G4.md).

## Quanto custa uma inscrição?

Selecione **Inscrições** em 2026. Para o mesmo gasto de R$ 65.599,13, o **custo por resultado** é R$ 4,75 e o **custo por lead consolidado** é R$ 145,13. O primeiro usa 13.796 resultados reportados pelas plataformas. O segundo usa 452 pares distintos de pessoa e iniciativa com evidência de mídia paga. A escolha do denominador depende da pergunta de negócio.

## Da origem à decisão

![Fluxo de dados do case e da demonstração, com cálculo compartilhado entre as interfaces e a API local](docs/visual/architecture.pt.png)

O [gerador](data/generate.mjs) cria a base sintética. O [motor em JavaScript](data/model.mjs) recalcula os indicadores a cada filtro no navegador e na [API local](docs/API.md). Uma [consulta SQL independente](data/metrics.sql) permite conferir os resultados. A IA pode apoiar o desenvolvimento e a interpretação. Os painéis funcionam offline sem um modelo de linguagem.

- **Interface** · HTML, CSS e SVG na Portfolio. [React](https://github.com/facebook/react), [shadcn/ui](https://ui.shadcn.com/docs), [Tailwind CSS](https://tailwindcss.com/) e [Vite](https://github.com/vitejs/vite) na DataBuilder.
- **Cálculo e verificação** · [Node.js](https://github.com/nodejs/node), [Python](https://github.com/python/cpython), [SQLite](https://github.com/sqlite/sqlite) e [Playwright](https://github.com/microsoft/playwright).

[Especificação](MASTER_SPEC.md) · [Glossário](docs/guide.md#glossário) · [Tutoria com IA](docs/guide.md#tutoria) · [Referências](docs/guide.md#referências)

## Reutilização e direitos

O [ZIP DataBuilder](https://alexandreninja.github.io/agentic-marketing-data-hub/databuilder-source.zip) delimita o código original sob [licença MIT](LICENSE-DEVELOPER.txt). Preserve os avisos das dependências. A Portfolio Edition é uma demonstração não oficial e não comercial. A marca Sebrae, a fonte Campuni, a interface institucional, os grafismos e as capturas dessa edição ficam fora da licença. Consulte os [direitos dos ativos](ASSET_NOTICE.md).
