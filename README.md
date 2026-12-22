[Português](README.md) · [English](README.en.md) · [📊 Explorar o painel](https://alexandreninja.github.io/agentic-marketing-data-hub/portfolio/) · [Guia visual](docs/tour.md) · [Código e testes](#como-reutilizar)

[![Plataforma de Gestão de Tráfego do Sebrae Rio. Visão anual de investimentos, campanhas e conversões.](docs/visual/cover.pt.png)](https://alexandreninja.github.io/agentic-marketing-data-hub/portfolio/)

# Quanto custa uma inscrição?

Imagine que você vai decidir o orçamento da próxima edição. A equipe divulga o evento no Google, no Instagram e no TikTok. Uma pessoa vê o anúncio em dois canais e preenche uma única ficha de inscrição. **Quantas vezes ela entra no relatório?**

No Sebrae Rio, desenvolvi um painel que reúne campanhas pelo projeto que elas promovem. A equipe pode começar pelo investimento de um evento, chegar ao anúncio e conferir quais inscrições têm evidência de mídia paga.

> [!NOTE]
> O projeto foi entregue ao Sebrae Rio em dezembro de 2026. A versão pública usa **dados fictícios**. Os valores abaixo servem para explicar o método e não representam o desempenho da instituição.

| Se você quer… | Comece por aqui |
| --- | --- |
| 🎯 Conhecer o projeto e minha contribuição | [O que desenvolvi](#o-que-desenvolvi) |
| 📈 Entender os números antes de decidir a verba | [Quanto custa um lead](#quanto-custa-um-lead) |
| 🧩 Conferir a arquitetura e o papel da IA | [Como conferir o cálculo](#como-conferir-o-cálculo) |
| 🛠️ Adaptar o painel à sua operação | [Como reutilizar](#como-reutilizar) |

## O que desenvolvi

Reuni os dados de Meta Ads, Google Ads e TikTok Ads em uma visão por **iniciativa**. Uma iniciativa pode ser um evento, um curso ou um edital. Antes de comparar canais, a equipe consegue ver o investimento total naquela ação.

Modelei as regras que ligam os registros de inscrição às campanhas, organizei a consulta dos dados e construí a interface para explorar indicadores, anúncios e criativos. O painel permite investigar a origem de um número durante a própria reunião.

**Do investimento à inscrição em três passos** · [Ver sem animação](docs/tour.md)

[![Sequência de 15 segundos. Comece pelo ano de 2026, filtre o objetivo Inscrições e consulte os 452 leads distintos em Resultados.](docs/visual/tour.pt.gif)](docs/tour.md)

1. Entre no [painel do Sebrae Rio](https://alexandreninja.github.io/agentic-marketing-data-hub/portfolio/). Em **Visão geral**, confira as 24 campanhas do ano.
2. Abra **Filtros**, escolha **Inscrições** em **Objetivo** e clique em **Aplicar filtros**.
3. Abra **Resultados**. Compare **Resultados Ads** com **Leads distintos**.

[① Visão geral](docs/tour.md#investimento) · [② Filtros](docs/tour.md#objetivo) · [③ Resultados](docs/tour.md#resultados) · [Ver o painel no celular](review/screenshots/atlantico-mobile.png)

## Quanto custa um lead

Nas campanhas de inscrição, as plataformas informaram **13.796 resultados**. Ao conferir os registros de conversão, o painel encontrou **452 leads distintos** com evidência de mídia paga. Aqui, um lead é uma pessoa que registrou interesse em uma iniciativa.

![O investimento de R$ 65.599,13 equivale a R$ 4,75 por resultado de anúncio e R$ 145,13 por lead consolidado.](docs/visual/measurement.pt.png)

Para comparar a entrega dos anúncios, use **R$ 4,75 por resultado** entre campanhas com o mesmo objetivo. Para planejar quanto custou captar um contato identificado, use **R$ 145,13 por lead consolidado**. Os dois cálculos partem do mesmo investimento. O que muda é a unidade contada. Para o próximo evento, eu começaria pelo custo por contato e conferiria quantos inscritos compareceram antes de definir a verba.

> [!TIP]
> Volte à pessoa que viu dois anúncios. Para o mesmo evento, ela conta uma vez no total consolidado. Se ela se inscrever em outro evento, passa a contar também nessa segunda iniciativa.

<details>
<summary><strong>Por que os três canais somam 1.780 e o painel mostra 748?</strong></summary>

Agora retire o filtro de inscrições. No ano inteiro, Meta Ads tem 601 pares de pessoa e iniciativa, Google Ads tem 589 e TikTok Ads tem 590. Como os canais podem compartilhar pares, somá-los repete registros. A união dos três conjuntos contém 748 pares distintos.

![Os 1.780 registros somados por canal correspondem a 748 pares distintos de pessoa e iniciativa.](docs/visual/evolution.pt.png)

[Reproduzir as contagens e conferir a cobertura](docs/guide.md#indicadores)

</details>

## Como conferir o cálculo

Na plataforma entregue, os dados passam por três etapas. A primeira preserva o que chegou das fontes. A segunda confere quais registros combinam. A terceira calcula os indicadores que o painel consulta.

![Fluxo da plataforma institucional e da versão pública com dados simulados.](docs/visual/architecture.pt.png)

**Onde entra a IA?** Um agente pode investigar por que o custo mudou, propor um filtro e sugerir um teste. O [motor de cálculo](data/model.mjs) aplica as regras. Uma [consulta independente em SQL](data/metrics.sql) permite conferir a resposta. O painel também funciona offline.

<details>
<summary><strong>Exemplo para engenharia de IA · testar uma pergunta com uma resposta conhecida</strong></summary>

![O agente propõe uma hipótese. O código recalcula o indicador para o recorte escolhido.](docs/visual/engineering.pt.png)

Pergunte quantos leads distintos aparecem em Meta Ads no ano inteiro. O [adaptador local](connectors/dispatch.mjs) aceita uma consulta estruturada. Com Node.js 22.12 ou posterior, execute na raiz do repositório.

```sh
node --input-type=module -e "import { dispatch } from './connectors/dispatch.mjs'; const r = dispatch('marketing_indicators', { platform: 'Meta Ads' }); console.log(JSON.parse(r.content[0].text).data.total.leads)"
```

O resultado esperado é **601**. Compare com o painel filtrado pelo mesmo canal. A consulta usa a base sintética local. A conexão institucional via MCP é uma proposta de evolução.

[Contratos de ferramentas](connectors/tools.json) · [API](docs/API.md) · [Decisões de arquitetura](MASTER_SPEC.md) · [Testes](tests/model.test.mjs)

</details>

## Como reutilizar

Extraí a parte reutilizável do projeto no **Agentic Marketing Data Hub**. Você pode trocar a interface, conectar uma fonte própria e testar se o significado dos indicadores foi preservado.

[![Painel independente do Agentic Marketing Data Hub, com indicadores e evolução mensal.](docs/visual/editions.pt.png)](docs/guide.md#tutoria)

[Guia de adaptação](docs/guide.md#tutoria) · [Executar e testar](docs/guide.md#reprodução) · [Verificação no GitHub](.github/workflows/verify.yml) · [Biblioteca visual](docs/visual/README.md)

> [!IMPORTANT]
> A [licença MIT](LICENSE-DEVELOPER.txt) cobre o código original do pacote reutilizável. Para criar seu painel, use sua própria identidade visual. A marca Sebrae, a interface institucional, a fotografia e as capturas têm [condições de uso próprias](ASSET_NOTICE.md).

**Outros projetos** · [Google Analytics MCP](https://github.com/alexandreninja/google-analytics-mcp-cloud-run-guide) · [Google Ads MCP](https://github.com/alexandreninja/google-ads-mcp-cloud-run-guide)

---

<img src="portal/avatar.png" width="72" height="72" align="left" alt="">

**Alexandre Carvalho Ribeiro Costa**<br>
Marketing Analytics • Digital Analytics • MarTech • AI & Automation<br>
[GitHub](https://github.com/alexandreninja) · [LinkedIn](https://www.linkedin.com/in/alexandrecarvalhoribeirocosta/)
