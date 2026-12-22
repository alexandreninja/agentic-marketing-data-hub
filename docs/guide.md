# Plataforma de Gestão de Tráfego do Sebrae Rio · Dashboard Gerencial 2026

[Português](guide.md) · [English](guide.en.md)

[Início](../README.md) · [Indicadores](#indicadores) · [Arquitetura](#arquitetura) · [Reprodução](#reprodução) · [Glossário](#glossário) · [Tutoria](#tutoria)

## Case

Imagine que a equipe de Growth precise explicar o custo de captar participantes para um evento. A campanha de vídeo trouxe visualizações, a de tráfego trouxe visitas e a de inscrição registrou resultados na plataforma. Qual desses números ajuda a decidir quanto investir na próxima edição?

O dashboard entregue em **19 de dezembro de 2026** organiza a análise em torno de três decisões de gestão.

| Escolha | O que o gestor consegue fazer |
| --- | --- |
| Reunir campanhas de diferentes plataformas por iniciativa | Ver o investimento de um projeto e depois investigar a contribuição de cada canal. |
| Preservar a unidade de cada objetivo | Comparar custos de campanhas que buscam o mesmo tipo de resultado. |
| Reconciliar conversões com evidências de origem | Conferir quantos pares de pessoa e iniciativa têm vínculo direto e quantos entram pela identificação da mídia paga. |

O resultado foi uma interface gerencial com indicadores, campanhas, criativos e metodologia. O [guia em três telas](tour.md) mostra como comparar os resultados. O [Agentic Marketing Data Hub](#reprodução) permite estudar e adaptar a solução genérica. O [resumo do case](../CASE_BRIEF.md) delimita a entrega. Todos os exemplos a seguir usam uma simulação de 2026.

## Indicadores

![Os resultados declarados pelas plataformas e os registros de conversão têm unidades distintas e exigem denominadores próprios](visual/measurement.pt.png)

### Quantos leads chegaram pelos três canais?

1. Na **Visão geral** do Hub, comece com o ano inteiro. Se já houver filtros ativos, use **Limpar recorte**. Em **Leads únicos**, confira 748.
2. Em **Plataforma**, selecione um canal de cada vez. Meta Ads mostra 601, Google Ads mostra 589 e TikTok Ads mostra 590.
3. Volte a todas as plataformas. A soma dos três números é 1.780 porque um par pode aparecer em vários canais. O painel reúne os conjuntos e conta cada par uma única vez. A mesma pessoa em duas iniciativas distintas conta duas vezes.

![A soma de 1.780 leads por canal corresponde a 748 pares distintos na visão consolidada](visual/evolution.pt.png)

**Para o relatório da iniciativa**, use o total recalculado no recorte. Para investigar um canal, use seu próprio recorte. A sobreposição também pode ocorrer entre meses, por isso o total anual pode divergir da soma da coluna de leads no CSV.

### Quando vale comparar custos?

Em **Personalizar → Indicadores**, acrescente **Resultados Ads** e **CPR** ao padrão. Com todos os objetivos, o CPR fica indisponível. Em **Objetivo**, escolha **Inscrições**. Compare os resultados com o ano completo, mantendo todos os canais.

| Medida | Inscrições em 2026 | Pergunta que responde |
| --- | --- | --- |
| CPR | R$ 65.599,13 ÷ 13.796 = **R$ 4,75** | Quanto custou cada resultado da plataforma para esse objetivo? |
| CPL consolidado | R$ 65.599,13 ÷ 452 = **R$ 145,13** | Quanto custou cada par distinto com evidência de mídia paga? |
| CPL vinculado | R$ 50.621,67 ÷ 430 = **R$ 117,72** | Qual foi o custo por par com referência direta aceita, considerando só o gasto das observações com vínculo? |

Para ver o **CPL vinculado**, troque um dos indicadores em **Personalizar**. Ao ampliar o recorte para todos os objetivos, o CPL consolidado usa apenas o investimento em inscrição e captação. O modelo considera cada gasto elegível uma vez, mesmo que vários eventos apontem para a mesma observação.

**Antes de realocar verba**, confira o objetivo e a cobertura de cada campanha. Um CPL vinculado menor pode refletir quais registros têm referência direta. Esses vínculos, por si sós, não demonstram que a mídia causou a conversão.

### Por que aparece um traço?

Na campanha `camp-2` em 18/02/2026, duas observações somam R$ 78,89 e 16 resultados Ads. Há **zero** leads reconciliados. O CPL fica **indisponível** porque o divisor é zero. Já em 01/01/2026 não há observações no catálogo. Nos resultados da API, a indisponibilidade é `null`.

Também há limites de cobertura. Só a Meta Ads tem cliques no link nesta simulação. CPC e CTR no link exigem cobertura em todas as observações selecionadas. Os cliques nativos seguem a definição de cada plataforma. Alcance e frequência exigem uma única observação.

## Arquitetura

### Entrega de 2026

![Bronze preserva a origem, Silver reconcilia os registros e Gold fornece os agregados por recorte](visual/medallion.pt.png)

A [especificação](../MASTER_SPEC.md) descreve o fluxo institucional. Bronze conserva as extrações de mídia e conversões. Silver organiza os fatos e resolve vínculos. Gold serve agregados para a API em Cloud Run, consumida pelo painel em Salesforce CloudPages. Cloud Storage guarda criativos e Firestore mantém estado de sessão. Os [templates](../infra/README.md) são referências para estudo. A demonstração independe desses serviços.

### O que roda neste repositório

![Fontes de mídia, conversão e comportamento por domínio](visual/stack.pt.png)

| Etapa | Onde verificar |
| --- | --- |
| Gerar | A [seed 814713](../data/generate.mjs) produz 24 campanhas, 48 anúncios e 1.980 observações. Cada fato corresponde a um anúncio em um dia observado. O catálogo atribui o objetivo explicitamente. |
| Reconciliar | O [schema SQLite](../data/schema.sql) exige compatibilidade entre fato e iniciativa. A referência explícita de campanha prevalece. Quando contraditória, invalida o vínculo. Quando ausente, a combinação exata de origem, meio e campanha nas UTMs pode confirmar a mídia paga. |
| Medir | O [motor](../data/model.mjs) reúne pares nos objetivos de inscrição e captação. Dos 748 pares do ano, 701 têm referência aceita e 47 são adicionais, identificados por UTM e fora do conjunto vinculado. A [consulta SQL](../data/metrics.sql) refaz o cálculo independentemente. |
| Apresentar | O [adaptador Portfolio](../frontend/demo.js) e o [adaptador Hub](../developer/analytics.mjs) usam o mesmo motor local. A [API HTTP](API.md) oferece os resultados para outros consumidores. O GitHub Pages serve os arquivos estáticos. |

### Desenvolvimento assistido por IA

![O agente pode orientar uma investigação e o código calcula as medidas reproduzíveis](visual/engineering.pt.png)

Uma pergunta como “por que o custo mudou?” pode levar um assistente a sugerir filtros. Os valores vêm do motor. Os [schemas de ferramentas](../connectors/tools.json) e o [adaptador de leitura](../connectors/dispatch.mjs) demonstram como um cliente compatível com MCP poderia solicitar indicadores e cobertura. A demonstração inclui chamadas locais e dispensa um servidor MCP ativo.

Para conferir a resposta da ferramenta, execute o comando na raiz do repositório com Node.js. Compare a saída esperada de **601** leads com o filtro Meta Ads no painel.

```sh
node --input-type=module -e "import { dispatch } from './connectors/dispatch.mjs'; const reply = dispatch('marketing_indicators', { platform: 'Meta Ads' }); console.log(JSON.parse(reply.content[0].text).data.total.leads)"
```

<details>
<summary>Como coordenar agentes, preservar contexto e revisar uma mudança</summary>

![Divisão de tarefas independentes, integração e revisão humana](visual/agents.pt.png)

Separe trabalhos que possam ser verificados isoladamente, como documentação e interface. Para cada tarefa, registre os arquivos sob sua responsabilidade, o contrato de entrada e a prova esperada. A integração deve comparar as duas edições com a API antes do aceite visual.

![Especificação, estado e evidências permitem retomar decisões entre sessões](visual/context.pt.png)

Na retomada, leia o [estado](../PROJECT_STATE.md), a [especificação](../MASTER_SPEC.md) e o [índice de evidências](../EVIDENCE_INDEX.json). Para uma alteração de CPL, por exemplo, identifique o denominador no contrato, localize o cálculo e compare o teste antes de propor qualquer mudança. Os recibos institucionais ficam em custódia privada.

![A branch de trabalho passa por verificação e aceite antes da publicação](visual/git.pt.png)

O [workflow de verificação](../.github/workflows/verify.yml) gera o candidato. O [workflow de publicação](../.github/workflows/pages.yml) é manual e confere o identificador do commit aprovado em `main`. Consulte a [política de publicação](../PUBLICATION_POLICY.md).

</details>

<details>
<summary>O que está em discussão para 2027?</summary>

![Arquitetura entregue em 2026 e possibilidades de evolução para 2027, identificadas como proposta](visual/roadmap.pt.png)

A evolução para 2027 é uma proposta. Para avaliar uma integração assistida por IA, uma primeira prova seria comparar os valores e as lacunas de cobertura devolvidos pela ferramenta com a API local, mantendo os mesmos filtros e a mesma versão do contrato.

</details>

## Reprodução

Para avaliar esta branch, abra o [workflow do candidato](https://github.com/alexandreninja/agentic-marketing-data-hub/actions/workflows/verify.yml?query=branch%3Acodex%2Fportfolio-experience), escolha uma execução concluída com sucesso para o commit exato e baixe **portfolio-and-developer-candidate** em **Artifacts**. Entre no GitHub se solicitado. Extraia o download preservando as pastas. O artefato contém o conteúdo de `dist/`. Se ele expirou ou a revisão é posterior à execução, faça o build local pelos comandos abaixo.

| Experiência | Português (padrão) | English |
| --- | --- | --- |
| Portal | `index.html` | `index.en.html` |
| Case com navegação de retorno | `case.html` | `case.en.html` |
| Dashboard do case autocontido | `agentic-marketing-data-hub.html` | `dashboard.en.html` |
| Hub servido | `developer/` | `developer/?lang=en` |
| Hub autocontido | `databuilder.html` | `hub.en.html` |

Abra o HTML autocontido diretamente para uso offline. Para navegar por todas as rotas estáticas, rode `python -m http.server 8080 --bind 127.0.0.1` na pasta extraída e visite o [portal local](http://127.0.0.1:8080/). O servidor estático atende os arquivos. Para consultar também a API analítica, use o build de código abaixo. O arquivo `databuilder-source.zip` dentro do candidato contém o código reutilizável.

**Para verificar o repositório**, use Node.js 22.12 ou superior, npm, Git e Python 3 com SQLite. Execute na raiz do clone, na revisão que pretende avaliar.

```sh
npm ci
npm run build
npm test
python scripts/replay_sql.py
npm run audit
npm start
```

O build cria `dist/`. Os testes comparam [JavaScript e SQLite](../tests/model.test.mjs) e conferem a [equivalência entre edições](../tests/editions.test.mjs). No replay anual, procure `leads = 748` e `cpr = null`. A auditoria confere, entre outros pontos, a integridade dos artefatos e a separação dos ativos. Com o processo ativo, abra o [portal local](http://127.0.0.1:8787/agentic-marketing-data-hub/).

### Conferir o exemplo de zero pela API

Em outro terminal, consulte o mesmo dia nas duas extremidades do período.

```sh
curl "http://127.0.0.1:8787/api/v1/indicators?campaign=camp-2&start=2026-02-18&end=2026-02-18"
```

Confira `contract = marketing_demo_v1`, a seed e os filtros em `scope`. Em `data.total`, espere `spend = 7889` em centavos, `result = 16`, `leads = 0` e `cplConsolidated = null`. No [contrato da API](API.md), procure também `coverage` para as restrições e `facets` para descobrir opções de filtro. Encerre o servidor com **Ctrl+C**.

### Conferir a interface

```sh
npx playwright install chromium
node tests/browser.mjs
node tests/browser-editions.mjs
```

Esses testes geram capturas e resultados em `review/`. É possível apontar `BROWSER_PATH` para um navegador compatível já instalado. Consulte a [revisão](../review/RECYCLE.md) para comparar os resultados e conhecer os limites dos testes.

### Adaptar somente o Hub

Extraia o arquivo `databuilder-source.zip` do candidato baixado e abra seu README. Na pasta extraída, rode `npm ci`, `npm run build`, `npm test` e `npm start`. Abra o [Hub local](http://127.0.0.1:8787/developer/). O pacote tem seu próprio README, comandos e [escopo de licença](../LICENSE-DEVELOPER.txt). Os [ativos institucionais](../ASSET_NOTICE.md) permanecem separados.

## Glossário

| Termo | Como ler no painel |
| --- | --- |
| Iniciativa | Projeto de negócio que pode reunir campanhas em várias plataformas. |
| Recorte | Conjunto de observações que resta após combinar período e filtros. |
| UTM | Parâmetro do link que registra dados como origem, meio e campanha. Abra um criativo para conferir os valores. |
| CPR e CPL | Custo por resultado da plataforma e custo por lead reconciliado, respectivamente. |
| CPC e CTR | Custo por clique e percentual de cliques sobre impressões. Confira qual tipo de clique foi medido. |
| Seed | Número inicial que permite gerar a mesma base fictícia novamente. |
| API e MCP | A API define como consultar os dados. O Model Context Protocol permite que clientes descubram e chamem ferramentas. |

## Tutoria

Se você ainda está investigando uma divergência entre sistemas, use o [pedido de diagnóstico](../README.md#antes-de-baixar-o-zip) antes de escolher uma tecnologia ou baixar o código.

Para estudar o case com um assistente de IA, compartilhe apenas os arquivos públicos. Use este pedido como ponto de partida.

> Leia este guia, `data/model.mjs` e `tests/model.test.mjs`. Se algum arquivo estiver inacessível, diga qual falta. Guie-me pelo exemplo de Inscrições, um filtro por vez. Peça que eu identifique o numerador, o denominador e a unidade antes de mostrar a resposta. Confira o resultado na API sintética ou explique como eu posso verificá-lo. Encerre com o exemplo de zero e indisponibilidade. Diferencie o que você verificou de uma hipótese e não solicite credenciais nem dados reais.

### Da demonstração ao seu primeiro adaptador

![Uma venda atribuída a dois canais. Compare regras e alternativas antes de propor um teste.](visual/adapt.pt.png)

Comece com uma pergunta que a nova fonte precisa responder. Se ela entrega apenas totais mensais de uma campanha, é possível avaliar o investimento por período, mas faltam os registros por pessoa e iniciativa para calcular leads distintos entre canais.

1. **Reproduza o exemplo antes de editar.** Extraia o ZIP e siga o [README do pacote](../developer/REUSE.md). Anote o resultado anual com a seed padrão, depois filtre Meta Ads. Espere 748 e 601 leads, respectivamente.
2. **Defina o contrato.** Construa uma pequena amostra fictícia da nova fonte. Para cada campo de campanhas, anúncios, fatos e conversões em `data/generate.mjs`, documente a origem, a unidade, a chave e a possibilidade de ausência. Identifique as medidas que a fonte permite publicar.
3. **Adapte as duas entradas.** A configuração Vite incorpora o snapshot no HTML. O servidor Node cria a base para a API. Faça ambos receberem o mesmo conteúdo normalizado e revise período, canais e cobertura declarados. Guarde a amostra original para os testes de regressão. Para mudar o visual, edite estilos, componentes e gráficos na pasta `developer/`.
4. **Peça uma prova.** Compare um período vazio, um denominador zero e uma pessoa repetida entre canais. Use os mesmos filtros no HTML offline e na API. Verifique no replay os campos cobertos pelo SQL e registre versão, comandos e divergências.

> Você será meu tutor de adaptação. Primeiro, ajude-me a definir a pergunta de negócio e a desenhar uma amostra inteiramente fictícia. Mostre como cada campo chega ao motor e quais indicadores perdem cobertura. Implemente uma transformação pequena e mostre o resultado nos testes. Só proponha integrar a fonte seguinte após reconciliar a primeira. Liste o que foi verificado e o que ainda depende de implementação.

O fluxo pode ser conduzido com ChatGPT, Codex, Claude, Gemini ou outro agente com acesso aos arquivos. A execução offline e a API local dispensam esses serviços.

## Referências

Os guias sobre [Google Analytics MCP](https://github.com/alexandreninja/google-analytics-mcp-cloud-run-guide) e [Google Ads MCP](https://github.com/alexandreninja/google-ads-mcp-cloud-run-guide) aprofundam o uso de ferramentas remotas em Cloud Run. São leituras complementares. O painel executa localmente.

[Voltar ao início](../README.md) · [Abrir o portal](https://alexandreninja.github.io/agentic-marketing-data-hub/)
