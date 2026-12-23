[Português](README.md) · [English](README.en.md) · [Índice](#índice) · [Glossário](#glossário)

<a name="quanto-custa-uma-inscrição"></a>

# Da planilha à plataforma

**Como desenvolvi uma solução de Marketing Intelligence para o Sebrae Rio**

**Alexandre Carvalho Ribeiro Costa**<br>
Marketing Analytics • Digital Analytics • MarTech • AI & Automation

> [!WARNING]
> ATENÇÃO — DADOS INTEGRALMENTE FICTÍCIOS. Esta demonstração pública foi desenvolvida exclusivamente para fins de portfólio profissional, estudo e reprodução da metodologia. Todos os investimentos, campanhas, indicadores, registros de conversão e resultados apresentados são sintéticos e não representam o desempenho real do Sebrae Rio. A arquitetura e a experiência demonstradas são baseadas no projeto desenvolvido, mas os dados institucionais não são disponibilizados.

Se uma pessoa chega por dois anúncios e preenche uma ficha, quantas inscrições entram na conta? Ao desenvolver a **Plataforma de Gestão de Tráfego do Sebrae Rio · Dashboard Gerencial 2026**, precisei conciliar o que os canais de mídia informavam com o que o Sebrae Rio registrava.

**[Abrir demonstração publicada](https://alexandreninja.github.io/agentic-marketing-data-hub/portfolio/)** · [Explorar o portfólio](https://alexandreninja.github.io/agentic-marketing-data-hub/) · [Percorrer três telas](docs/tour.md)

[![Dashboard Gerencial 2026 do Sebrae Rio com a visão de investimento em mídia e conversões simuladas.](docs/visual/cover.pt.png)](docs/tour.md)

## Índice

1. [Tudo começou com uma planilha](#tudo-começou-com-uma-planilha)
2. [Três plataformas, diferentes sistemas](#três-plataformas-diferentes-sistemas)
3. [Quanto custa um lead para o Sebrae Rio?](#quanto-custa-um-lead-para-o-sebrae-rio)
4. [Da necessidade à arquitetura](#da-necessidade-à-arquitetura)
5. [A inteligência artificial não faz as contas](#a-inteligência-artificial-não-faz-as-contas)
6. [O desafio de construir com agentes](#o-desafio-de-construir-com-agentes)
7. [A plataforma ganha vida](#a-plataforma-ganha-vida)
8. [Do case ao conhecimento compartilhado](#do-case-ao-conhecimento-compartilhado)

## Tudo começou com uma planilha

Toda semana eu reunia numa planilha os dados de impulsionamento do Sebrae Rio. Para saber quanto havia investido em um evento, eu procurava as campanhas que o divulgavam em diferentes contas e canais.

Para acompanhar a mídia, eu poderia conectar as plataformas ao Looker Studio. Mas, ao olhar as inscrições atribuídas aos anúncios, eu queria saber também quem atendia aos critérios para participar.

Ao longo dos anos no Sebrae Rio, aprendi quanto essa resposta varia. Em um edital, a inscrição pode abrir uma etapa de seleção. Um produto pode exigir pagamento. Em um evento, a presença só se confirma no dia. Decidi organizar a análise em torno de cada iniciativa.

![Exemplo fictício de consolidação manual. A pessoa P01 aparece em dois canais na mesma iniciativa e volta em outra iniciativa.](docs/visual/sheet.pt.png)

<details>
<summary><strong>Notas · Iniciativa · Qualificação</strong></summary>

**Iniciativa** — Evento, produto, edital ou jornada com objetivo próprio. Pode reunir campanhas de várias contas e plataformas.

**Qualificação** — Verificação dos critérios de uma iniciativa. Um lead identificado registrou interesse e ainda pode depender de seleção ou confirmação.

</details>

## Três plataformas, diferentes sistemas

Comecei por Meta Ads, Google Ads e TikTok Ads. Cada plataforma me dizia quanto havia gasto e quantos resultados atribuía aos anúncios. Para conferir as inscrições, precisei mudar de fonte.

Usei os registros de conversão do SQL Server como referência e os parâmetros de marketing do Salesforce Marketing Cloud para complementar a investigação. No Google Analytics 4, eu podia examinar o percurso digital. O desfecho de um atendimento seguia regras próprias do Sebrae Rio.

Se duas fontes divergiam, eu investigava o que cada uma tinha contado, em qual período e com que evidência de origem. Um formulário enviado duas vezes e uma inscrição atribuída a dois canais pedem verificações diferentes.

![As plataformas informam o gasto, os registros identificam conversões e a navegação ajuda a investigar a origem.](docs/visual/stack.pt.png)

> [!NOTE]
> No Sebrae Rio, o sistema FOCO ajuda a entender os critérios de atendimento. Distingo esse contexto das fontes consultadas pelo painel. O mesmo vale para a análise de comportamento no GA4. A arquitetura descrita aqui não pressupõe integração direta com esses dois sistemas.

<details>
<summary><strong>Um disparo por sessão resolve a duplicidade?</strong></summary>

Usei regras no Google Tag Manager para reduzir disparos repetidos na mesma sessão. Se uma pessoa voltar em outro dia ou por outro canal, o navegador pode iniciar uma nova sessão. Por isso, confiro a identidade e a iniciativa nos registros de conversão. Uma UTM ajuda a localizar a origem, mas não identifica a pessoa.

</details>

<details>
<summary><strong>Notas · Fonte por domínio · Atribuição · UTM</strong></summary>

**Fonte por domínio** — A fonte de referência depende da pergunta. Para gasto, consulto a plataforma de mídia. Para inscrição, o registro de conversão.

**Atribuição** — Regra que associa um resultado a uma interação dentro de uma janela de tempo. Mais de um canal pode receber crédito sem que isso prove causalidade.

**UTM** — Parâmetro de um link que registra, por exemplo, origem, meio ou campanha. Ajuda a conferir o caminho até o formulário.

</details>

## Quanto custa um lead para o Sebrae Rio?

Imagine que uma empreendedora veja um anúncio no Instagram, volte por uma busca paga e se inscreva no evento. Mesmo que os dois canais recebam crédito, conto uma vez o interesse dela naquele evento. Se também se inscrever em um edital, conto outro par de pessoa e iniciativa.

Primeiro aplico os filtros. Depois reúno os pares distintos com evidência de mídia paga. Para calcular o custo por lead vinculado, uso apenas os pares com vínculo aceito a uma campanha e o investimento correspondente. O custo por resultado publicitário responde a outra pergunta, definida pelo objetivo do anúncio.

Na entrega, priorizei o custo por lead vinculado nas campanhas de geração de leads. O investimento geral por lead me dava uma visão complementar. Já o custo de aquisição de cliente ficou indisponível, porque eu não tinha como confirmar quem havia se tornado cliente.

Por que não dividir o gasto de geração de leads por todos os leads distintos? Em 2026, eu conseguia identificar a origem paga de alguns registros sem confirmar o objetivo da campanha. Incluir esses registros por suposição distorceria a conta. Por isso, deixei o CPL consolidado de geração de leads indeterminado. Também preservei o investimento compartilhado entre iniciativas sem rateio.

### Quanto custa um lead

Na **simulação**, filtre **Inscrições** para o ano inteiro, com todos os canais. Aqui há evidência para calcular as três razões. Repare no que muda em cada linha.

| Medida sintética | Investimento | O que contei | Custo |
| --- | ---: | --- | ---: |
| CPR | R$ 65.599,13 | 13.796 resultados dos anúncios | R$ 4,75 |
| CPL vinculado | R$ 50.621,67 | 430 pares com vínculo direto aceito | R$ 117,72 |
| CPL consolidado | R$ 65.599,13 | 452 pares com evidência de mídia paga | R$ 145,13 |

Os 22 pares adicionais têm evidência de mídia paga sem vínculo direto aceito com uma campanha. Ao restringir a conta aos 430 vinculados, também restrinjo o gasto. O custo menor nessa linha, por si só, não demonstra ganho de eficiência.

<details>
<summary><strong>Por que a soma dos canais chega a 1.780 e o total mostra 748?</strong></summary>

Retire o filtro de Inscrições. No ano completo, encontrei 601 pares na Meta, 589 no Google e 590 no TikTok. Como o mesmo par pode aparecer em mais de um canal, a união dos conjuntos contém apenas 748 pares distintos. Essa diferença tampouco revela quantas pessoas viram anúncios em vários canais.

![De 1.780 ocorrências por canal a 748 pares distintos no ano.](docs/visual/evolution.pt.png)

[Comparar os dois denominadores](docs/visual/measurement.pt.png) · [Reproduzir as contas](docs/guide.md#indicadores)

</details>

<details>
<summary><strong>Notas · Pessoa × iniciativa · CPR · CPL · CAC</strong></summary>

**Pessoa × iniciativa** — Unidade de deduplicação. Depois de aplicar os filtros, conto cada pessoa uma vez por iniciativa elegível, mesmo que apareça em vários canais.

**CPR** — Custo por resultado publicitário. Divido o gasto pelos resultados comparáveis de um mesmo objetivo, como inscrições.

**CPL** — Custo por lead. O investimento e os leads precisam cobrir o mesmo universo. O CPL vinculado exige evidência da campanha.

**CAC** — Custo de aquisição de cliente. Exige um critério de aquisição, clientes novos confirmados e custos compatíveis com esse grupo.

</details>

## Da necessidade à arquitetura

Imagine tentar reconstruir o gasto de março pelo nome de uma campanha em dezembro. Nesse intervalo, ela pode ter sido renomeada ou reutilizada. A divulgação também pode ter migrado de conta. Para recuperar o histórico de 2026, precisei distinguir a identidade da campanha das informações que mudam com o tempo.

No BigQuery, organizei os dados em camadas. Preservei a origem dos registros, reconciliei mídia e conversões e preparei os indicadores para cada consulta. Assim, pude investigar um valor do painel voltando às regras que o produziram.

Uma API no Cloud Run levou os resultados ao painel em Salesforce CloudPages. Usei o Cloud Storage para os criativos e o Firestore para manter o estado da sessão.

![Fluxo de dados da entrega institucional e execução independente da demonstração sintética.](docs/visual/architecture.pt.png)

<details>
<summary><strong>O que mudou entre o desenho inicial e a entrega?</strong></summary>

A ideia inicial era aproximar anúncios, navegação e formulários. Para o histórico de 2026, precisei também preservar as fontes e refazer cálculos por período. Uma regra de projeto foi manter separados os identificadores de plataforma, conta e campanha, o nome em cada período e a iniciativa. O nome atual sozinho não sustenta uma atribuição histórica.

![Bronze registra a origem, Silver reconcilia os fatos e Gold prepara os indicadores.](docs/visual/medallion.pt.png)

[Arquitetura e regras analíticas](MASTER_SPEC.md)

</details>

<details>
<summary><strong>Notas · Backfill · Medallion · API</strong></summary>

**Backfill** — Processamento retroativo de um período. Recuperar o histórico uma vez e atualizá-lo todos os dias são operações diferentes.

**Medallion** — Organização em camadas. Bronze preserva a origem, Silver harmoniza os registros e Gold fornece os indicadores para consulta.

**API** — Interface de programação que define as consultas disponíveis e o formato da resposta. O painel pede indicadores para os filtros escolhidos.

</details>

## A inteligência artificial não faz as contas

Um agente pode sugerir que o custo caiu porque chegaram mais inscrições. Eu começaria conferindo se o período mudou ou se mais registros passaram a ter vínculo com campanhas. Uma explicação plausível ainda precisa passar por esse teste.

Na plataforma, escrevi as regras de cálculo em SQL e Python. Na demonstração, o navegador e a API usam o mesmo motor em JavaScript. Para conferir os resultados, também posso repetir os cálculos em SQL.

Duas implementações podem reproduzir o mesmo erro. Para decidir se escolhi a conta certa, preciso voltar à pergunta de negócio e examinar quem entrou no denominador.

![O agente propõe uma hipótese e o motor calcula o indicador para os filtros selecionados.](docs/visual/engineering.pt.png)

### Como conferir o cálculo

No exemplo sintético, a campanha `camp-2` em 18 de fevereiro tem **zero leads**. O custo por lead fica **indisponível**. Se um assistente responder “custo zero”, peça que mostre os dois valores usados na divisão.

[Motor](data/model.mjs) · [SQL](data/metrics.sql) · [API](docs/API.md) · [Contratos de ferramentas](connectors/tools.json) · [Testes](tests/model.test.mjs)

<details>
<summary><strong>Notas · Determinismo · MCP · Contrato de dados</strong></summary>

**Determinismo** — Com os mesmos dados, filtros e regras, o cálculo se repete. Um erro na regra também pode se repetir.

**MCP** — O Model Context Protocol permite que um agente descubra e use ferramentas autorizadas, como uma consulta de indicadores.

**Contrato de dados** — Especificação dos campos, unidades e estados válidos. Um custo indisponível tem significado diferente de custo zero.

</details>

## O desafio de construir com agentes

De uma sessão para outra, eu precisava preservar decisões tão específicas quanto a diferença entre o total de leads exibido e o conjunto usado para calcular o custo. Passei a registrar no Git a regra, a versão do código e o teste que permitiria retomá-la.

Em uma rodada de revisão, distribuí a verificação entre agentes especializados e pedi a outro agente que reproduzisse as falhas de forma independente. Ao voltar à visão geral, por exemplo, a interface ainda usava dados da tela de investimentos.

Depois da correção, repeti o percurso. Esse tipo de verificação orientou minhas decisões de avançar ou rever cada etapa, inclusive quando os totais pareciam corretos.

<details>
<summary><strong>Como uma soma correta pode esconder um filtro incorreto?</strong></summary>

Em uma revisão, encontrei uma campanha compartilhada que, ao ser expandida, trazia grupos de outras iniciativas para a seleção. O gasto total continuava batendo. Para testar a correção, precisei conferir também quais grupos voltavam na consulta. Na revisão dos indicadores, deixei explícito que o total de leads visível podia ser maior que o denominador do CPL vinculado.

Escolhi os ambientes conforme o acesso necessário a cada etapa e distribuí tarefas de identidade e conversões, mídia, contratos e testes, experiência e regressões. Ao escolher agentes e modelos para cada tarefa, mantive os critérios de verificação.

![Divisão do trabalho de revisão entre agentes e avaliação independente.](docs/visual/agents.pt.png)

[Memória do projeto](docs/visual/context.pt.png) · [Revisão e aceite](docs/visual/git.pt.png)

</details>

<details>
<summary><strong>Notas · Engenharia de contexto · Handoff · Orquestração multiagente · Stage-Gate</strong></summary>

**Engenharia de contexto** — Seleção de instruções, evidências e ferramentas para cada tarefa. Em conversas extensas, o modelo pode deixar de aproveitar detalhes importantes, efeito chamado context rot.

**Handoff** — Registro para retomar o trabalho. Inclui a versão, a decisão, a evidência e as pendências. Um ADR documenta o motivo de uma decisão de arquitetura.

**Orquestração multiagente** — Distribuição de tarefas entre agentes com responsabilidades específicas. A revisão independente tenta reproduzir o problema com evidência própria.

**Stage-Gate** — Organização por etapas com critérios explícitos para uma pessoa decidir se o trabalho pode avançar.

</details>

## A plataforma ganha vida

Em 19 de dezembro de 2026, entreguei a Plataforma de Gestão de Tráfego do Sebrae Rio. No Dashboard Gerencial, pude começar pelo investimento de uma iniciativa e chegar às campanhas, aos anúncios e às peças que a divulgaram.

Na demonstração, escolha Inscrições em Objetivo e abra Resultados. Compare a contagem dos anúncios com a de leads distintos. Depois, mantenha os filtros e alterne entre Executive, Movimento e Atlântico para escolher como quer ler os mesmos dados.

### O que desenvolvi

> [!TIP]
> Em **Personalizar indicadores**, acrescente o CPL vinculado. Abra um criativo e confira os parâmetros do link. Volte à [comparação de custos](#quanto-custa-um-lead) com o mesmo período e objetivo.

[![Animação de 15 segundos. Da visão geral ao filtro de Inscrições e aos 452 leads distintos em Resultados.](docs/visual/tour.pt.gif)](docs/tour.md)

**[Ver sem animação](docs/tour.md)** · [Executive](review/screenshots/executive.png) · [Movimento](review/screenshots/movimento.png) · [Atlântico](review/screenshots/atlantico.png)

<details>
<summary><strong>Notas · Recorte · Cobertura</strong></summary>

**Recorte** — Conjunto de registros selecionados pelo período e pelos filtros. Ao mudar um filtro, recalculo os pares distintos.

**Cobertura** — Parte do recorte para a qual existe a evidência necessária. Um dado ausente pode impedir o cálculo mesmo quando há gasto registrado.

</details>

## Do case ao conhecimento compartilhado

Hoje, quando volto à pergunta da planilha, consigo mostrar o investimento de um evento e explicar quais inscrições entraram na conta. Para saber quanto custou trazer cada participante, ainda preciso conferir a presença.

Para 2027, minha proposta é atualizar os dados todos os dias. Antes, preciso validar se as mesmas regras funcionam à medida que chegam novos registros.

Se duas plataformas atribuem a si a mesma venda e seu CRM registra um único pedido, qual número orienta o investimento? Ao integrar sistemas no Sebrae Rio, aprendi a conferir primeiro o que cada fonte contava.

No Agentic Marketing Data Hub, compartilho meus aprendizados, o passo a passo e o código genérico para você investigar seu caso com seu agente de IA. O Hub pode atender à sua necessidade por inteiro, resolver uma parte ou servir de referência para outra solução.

![Agentic Marketing Data Hub. Três camadas conectam os fluxos de dados aos indicadores da implementação de referência.](review/screenshots/hub-identity.png)

### Antes de baixar o ZIP

Envie este pedido ao seu agente. Use exemplos fictícios para explicar onde os registros divergem.

<details>
<summary><strong>Investigue seu problema com seu agente de IA</strong></summary>

> Estude o Agentic Marketing Data Hub em https://github.com/alexandreninja/agentic-marketing-data-hub. Leia o README, a especificação (MASTER_SPEC.md), o passo a passo (docs/tour.md) e a tutoria (docs/guide.md). Examine o código genérico e seus testes. Explique o que aprendeu sobre conciliação e contagem. Avise se algum material estiver inacessível.
>
> Pergunte qual decisão preciso tomar, que sistemas uso, onde os dados divergem e quais regras, permissões e restrições se aplicam. Use só exemplos fictícios. Não solicite dados pessoais ou credenciais.
>
> Compare alternativas tecnológicas. Explique o que posso reutilizar ou adaptar, o que exige outra abordagem e por quê. Apresente um plano com cálculos determinísticos, testes, critérios de aceite, rastreabilidade e controles de acesso e retenção. Aguarde minha aprovação antes de implementar.

</details>

### Como reutilizar

[![Painel independente do Agentic Marketing Data Hub com indicadores sintéticos.](docs/visual/editions.pt.png)](developer/REUSE.md)

Para testar a implementação, baixe e extraia [`databuilder-source.zip`](https://alexandreninja.github.io/agentic-marketing-data-hub/databuilder-source.zip) em uma pasta vazia. Comece pelo README do pacote e pelo [pedido para o agente](developer/REUSE.md#pedido-para-o-seu-agente).

1. [Estudar](developer/REUSE.md#estudar) — confira o mesmo indicador no navegador, na API e no replay SQL.
2. [Adaptar](developer/REUSE.md#adaptar) — acrescente o formulário fictício e teste uma inscrição repetida.
3. [Construir](developer/REUSE.md#construir) — defina seus objetivos, regras, fontes, identidade e infraestrutura. Peça uma proposta antes de implementar.

> [!IMPORTANT]
> A [licença MIT](LICENSE-DEVELOPER.txt) cobre o código original do pacote genérico. Preserve os avisos de terceiros. O case é uma demonstração não oficial e não comercial, sem endosso institucional. A interface do case, a marca, as fontes proprietárias, os grafismos, as capturas e a fotografia ficam fora da licença. Consulte os [direitos de uso](ASSET_NOTICE.md).

<details>
<summary><strong>Notas · Independência de modelo · Desenvolvimento orientado por especificações</strong></summary>

**Independência de modelo** — O cálculo funciona sem depender de um fornecedor de modelos de linguagem. Você escolhe o assistente que vai usar para estudar ou adaptar o código.

**Desenvolvimento orientado por especificações** — Cada requisito orienta a implementação e define uma condição verificável. Por exemplo, um divisor zero deve deixar o custo indisponível.

</details>

## Glossário

Abra as notas de cada capítulo para consultar estes termos em contexto.

- [1. Iniciativa · Qualificação](#tudo-começou-com-uma-planilha)
- [2. Fonte por domínio · Atribuição · UTM](#três-plataformas-diferentes-sistemas)
- [3. Pessoa × iniciativa · CPR · CPL · CAC](#quanto-custa-um-lead-para-o-sebrae-rio)
- [4. Backfill · Medallion · API](#da-necessidade-à-arquitetura)
- [5. Determinismo · MCP · Contrato de dados](#a-inteligência-artificial-não-faz-as-contas)
- [6. Engenharia de contexto · Handoff · Orquestração multiagente · Stage-Gate](#o-desafio-de-construir-com-agentes)
- [7. Recorte · Cobertura](#a-plataforma-ganha-vida)
- [8. Independência de modelo · Desenvolvimento orientado por especificações](#do-case-ao-conhecimento-compartilhado)

[Especificação do MCP](https://github.com/modelcontextprotocol/modelcontextprotocol) · [GitHub Spec Kit](https://github.com/github/spec-kit) · [Biblioteca visual](docs/visual/README.md) · [Voltar ao índice](#índice)

---

**Alexandre Carvalho Ribeiro Costa**<br>
Marketing Analytics • Digital Analytics • MarTech • AI & Automation<br>
[GitHub](https://github.com/alexandreninja) · [LinkedIn](https://www.linkedin.com/in/alexandrecarvalhoribeirocosta/) · [Perfil no portfólio](https://alexandreninja.github.io/agentic-marketing-data-hub/#author)
