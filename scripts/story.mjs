// node scripts/story.mjs [--check] regenerates or checks both repository introductions.
// Chapter prose, terminology and the full warning also feed the interactive portal.
import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';

const file = name => new URL('../' + name, import.meta.url);
const story = JSON.parse(await readFile(file('portal/story.json'), 'utf8'));
const live = 'https://alexandreninja.github.io/agentic-marketing-data-hub/portfolio/';
const portal = new URL('../', live).href;
const author = 'Alexandre Carvalho Ribeiro Costa';
const tagline = 'Marketing Analytics • Digital Analytics • MarTech • AI & Automation';
const slug = text => '#' + text.toLowerCase().replace(/[^\p{L}\p{N} -]/gu, '').replaceAll(' ', '-');
const link = (title, href) => `[${title}](${href})`;
const details = (title, body) => `<details>\n<summary><strong>${title}</strong></summary>\n\n${body}\n\n</details>`;

function render(lang) {
  const {warning, chapters, glossary} = story[lang];
  const {discovery} = chapters[7];
  const en = lang === 'en';
  const t = (pt, english) => en ? english : pt;
  const suffix = t('.md', '.en.md');
  const tour = 'docs/tour' + suffix;
  const guide = 'docs/guide' + suffix;
  const reuse = 'developer/REUSE' + suffix;
  const image = (name, alt) => '!' + link(alt, 'docs/visual/' + name + '.' + lang + (name === 'tour' ? '.gif' : '.png'));
  const hero = t('Da planilha à plataforma', 'From spreadsheet to platform');
  const index = t('Índice', 'Contents');
  const terms = t('Glossário', 'Glossary');
  const chapterLink = ({title}, i) => (i + 1) + '. ' + link(title, slug(title));

  assert.equal(chapters.length, 8);
  assert.deepEqual(chapters.map(c => c.terms), story.pt.chapters.map(c => c.terms));
  assert.deepEqual(new Set(chapters.flatMap(c => c.terms)), new Set(Object.keys(glossary)));
  const chapter = n => {
    const {title, paragraphs} = chapters[n - 1];
    assert.ok([2, 3].includes(paragraphs.length));
    return '## ' + title + '\n\n' + paragraphs.join('\n\n');
  };
  const notes = n => {
    const entries = chapters[n - 1].terms.map(id => glossary[id]);
    return details(t('Notas', 'Notes') + ' · ' + entries.map(x => x.term).join(' · '),
      entries.map(x => '**' + x.term + '** — ' + x.definition).join('\n\n'));
  };
  const layouts = ['Executive', t('Movimento','Motion'), t('Atlântico','Atlantic')].map((name, i) =>
    link(name, 'review/screenshots/' + ['executive', 'movimento', 'atlantico'][i] + t('', '-en') + '.png')).join(' · ');

  return `[Português](README.md) · [English](README.en.md) · [${index}](${slug(index)}) · [${terms}](${slug(terms)})

<a name="${t('quanto-custa-uma-inscrição','how-much-does-a-registration-cost')}"></a>

# ${hero}

**${t('Como desenvolvi uma solução de Marketing Intelligence para o Sebrae Rio', 'How I built a Marketing Intelligence solution for Sebrae Rio')}**

**${author}**<br>
${tagline}

> [!WARNING]
> ${warning}

${t('Se uma pessoa chega por dois anúncios e preenche uma ficha, quantas inscrições entram na conta? Ao desenvolver a **Plataforma de Gestão de Tráfego do Sebrae Rio · Dashboard Gerencial 2026**, precisei conciliar o que os canais de mídia informavam com o que o Sebrae Rio registrava.', 'If someone follows two ads and fills out one form, how many registrations count? To build the **Sebrae Rio Paid Media Management Platform · 2026 Management Dashboard**, I had to reconcile what the ad platforms reported with what Sebrae Rio recorded.')}

**[${t('Abrir demonstração publicada', 'Open the published demo')}](${t(live, portal + 'case.en.html')})** · [${t('Explorar o portfólio', 'Explore the portfolio')}](${portal}${t('', 'index.en.html')}) · [${t('Percorrer três telas', 'Walk through three screens')}](${tour})

${link(image('cover', t('Dashboard Gerencial 2026 do Sebrae Rio com a visão de investimento em mídia e conversões simuladas.', 'Sebrae Rio’s 2026 Management Dashboard with simulated media spend and conversions.')), tour)}

## ${index}

${chapters.map(chapterLink).join('\n')}

${chapter(1)}

${image('sheet', t('Exemplo fictício de consolidação manual. A pessoa P01 aparece em dois canais na mesma iniciativa e volta em outra iniciativa.', 'A fictional spreadsheet shows P01 in two channels for one initiative and again for another initiative.'))}

${notes(1)}

${chapter(2)}

${image('stack', t('As plataformas informam o gasto, os registros identificam conversões e a navegação ajuda a investigar a origem.', 'Ad platforms report spend, conversion records identify leads and browsing behavior adds context.'))}

> [!NOTE]
> ${t('No Sebrae Rio, o sistema FOCO ajuda a entender os critérios de atendimento. Distingo esse contexto das fontes consultadas pelo painel. O mesmo vale para a análise de comportamento no GA4. A arquitetura descrita aqui não pressupõe integração direta com esses dois sistemas.', 'Sebrae Rio’s FOCO system provides context for its service criteria, while GA4 helps explain browsing behavior. Neither role implies that the dashboard queries those systems directly.')}

${details(t('Um disparo por sessão resolve a duplicidade?', 'Does firing a tag once per session prevent duplicates?'), t(
    'Usei regras no Google Tag Manager para reduzir disparos repetidos na mesma sessão. Se uma pessoa voltar em outro dia ou por outro canal, o navegador pode iniciar uma nova sessão. Por isso, confiro a identidade e a iniciativa nos registros de conversão. Uma UTM ajuda a localizar a origem, mas não identifica a pessoa.',
    'I used Google Tag Manager rules to reduce repeated events in a single session. If someone returns another day or through another channel, the browser may start a new session. That’s why I check identity and initiative in the conversion records. A UTM can help trace the source without identifying the person.'))}

${notes(2)}

${chapter(3)}

${t('Por que não dividir o gasto de geração de leads por todos os leads distintos? Em 2026, eu conseguia identificar a origem paga de alguns registros sem confirmar o objetivo da campanha. Incluir esses registros por suposição distorceria a conta. Por isso, deixei o CPL consolidado de geração de leads indeterminado. Também preservei o investimento compartilhado entre iniciativas sem rateio.', 'Why not divide lead generation spend by all distinct leads? In 2026, I could trace some records to paid traffic without confirming the campaign objective. Counting them as lead generation by default could distort the result. I left consolidated CPL for that objective undetermined. I also kept shared spend unallocated across initiatives.')}

### ${t('Quanto custa um lead', 'Cost per lead')}

${t('Na **simulação**, filtre **Inscrições** para o ano inteiro, com todos os canais. Aqui há evidência para calcular as três razões. Repare no que muda em cada linha.', 'In the **simulation**, filter the full year to **Registrations** across all channels. The sample provides enough evidence for all three calculations. Notice what changes in each row.')}

${t(`| Medida sintética | Investimento | O que contei | Custo |
| --- | ---: | --- | ---: |
| CPR | R$ 65.599,13 | 13.796 resultados dos anúncios | R$ 4,75 |
| CPL vinculado | R$ 50.621,67 | 430 pares com vínculo direto aceito | R$ 117,72 |
| CPL consolidado | R$ 65.599,13 | 452 pares com evidência de mídia paga | R$ 145,13 |`, `| Simulated metric | Spend | What I counted | Cost |
| --- | ---: | --- | ---: |
| CPR | R$65,599.13 | 13,796 ad results | R$4.75 |
| Linked CPL | R$50,621.67 | 430 pairs with a verified campaign link | R$117.72 |
| Consolidated CPL | R$65,599.13 | 452 pairs with evidence of paid traffic | R$145.13 |`)}

${t('Os 22 pares adicionais têm evidência de mídia paga sem vínculo direto aceito com uma campanha. Ao restringir a conta aos 430 vinculados, também restrinjo o gasto. O custo menor nessa linha, por si só, não demonstra ganho de eficiência.', 'The 22 additional pairs have evidence of paid traffic without a verified campaign link. When I narrow the count to the 430 linked pairs, I also narrow the spend. The lower cost in that row alone tells me little about efficiency.')}

${details(t('Por que a soma dos canais chega a 1.780 e o total mostra 748?', 'Why do the channels add up to 1,780 when the total is 748?'), `${t(
    'Retire o filtro de Inscrições. No ano completo, encontrei 601 pares na Meta, 589 no Google e 590 no TikTok. Como o mesmo par pode aparecer em mais de um canal, a união dos conjuntos contém apenas 748 pares distintos. Essa diferença tampouco revela quantas pessoas viram anúncios em vários canais.',
    'Clear the Registrations filter. For the full year, I found 601 pairs on Meta, 589 on Google and 590 on TikTok. A pair may appear in several channels, so their union contains just 748 distinct pairs. The difference cannot tell me how many people saw ads on multiple channels.')}

${image('evolution', t('De 1.780 ocorrências por canal a 748 pares distintos no ano.', 'From 1,780 channel occurrences to 748 distinct pairs for the year.'))}

[${t('Comparar os dois denominadores', 'Compare the denominators')}](docs/visual/measurement.${lang}.png) · [${t('Reproduzir as contas', 'Reproduce the calculations')}](${guide}${t('#indicadores', '#metrics')})`)}

${notes(3)}

${chapter(4)}

${image('architecture', t('Fluxo de dados da entrega institucional e execução independente da demonstração sintética.', 'The institutional data flow and the separate runtime for the synthetic demo.'))}

${details(t('O que mudou entre o desenho inicial e a entrega?', 'What changed between the initial design and delivery?'), `${t(
    'A ideia inicial era aproximar anúncios, navegação e formulários. Para o histórico de 2026, precisei também preservar as fontes e refazer cálculos por período. Uma regra de projeto foi manter separados os identificadores de plataforma, conta e campanha, o nome em cada período e a iniciativa. O nome atual sozinho não sustenta uma atribuição histórica.',
    'My initial idea was to bring ad, browsing and form data together. To cover 2026, I also needed to preserve the source records and recalculate metrics by period. One design rule was to keep platform, account and campaign IDs separate from time-specific names and the initiative. A current name alone cannot support historical attribution.')}

${image('medallion', t('Bronze registra a origem, Silver reconcilia os fatos e Gold prepara os indicadores.', 'Bronze records provenance, Silver reconciles facts and Gold prepares metrics.'))}

[${t('Arquitetura e regras analíticas', 'Architecture and analytical rules')}](MASTER_SPEC${suffix})`)}

${notes(4)}

${chapter(5)}

${image('engineering', t('O agente propõe uma hipótese e o motor calcula o indicador para os filtros selecionados.', 'An agent suggests a hypothesis and the engine calculates the metric for the selected filters.'))}

### ${t('Como conferir o cálculo', 'Check the calculation')}

${t('No exemplo sintético, a campanha `camp-2` em 18 de fevereiro tem **zero leads**. O custo por lead fica **indisponível**. Se um assistente responder “custo zero”, peça que mostre os dois valores usados na divisão.', 'In the sample, campaign `camp-2` has **zero leads** on February 18. Cost per lead is **unavailable**. If an assistant says “zero cost,” ask it to show both inputs to the division.')}

[${t('Motor', 'Engine')}](data/model.mjs) · [SQL](data/metrics.sql) · [API](docs/API${suffix}) · [${t('Contratos de ferramentas', 'Tool contracts')}](connectors/tools.json) · [${t('Testes', 'Tests')}](tests/model.test.mjs)

${notes(5)}

${chapter(6)}

${details(t('Como uma soma correta pode esconder um filtro incorreto?', 'How can a correct sum hide an incorrect filter?'), `${t(
    'Em uma revisão, encontrei uma campanha compartilhada que, ao ser expandida, trazia grupos de outras iniciativas para a seleção. O gasto total continuava batendo. Para testar a correção, precisei conferir também quais grupos voltavam na consulta. Na revisão dos indicadores, deixei explícito que o total de leads visível podia ser maior que o denominador do CPL vinculado.',
    'During a review, I found that expanding a shared campaign brought groups from other initiatives into the selection. Total spending still matched. Testing the fix meant checking which groups the query returned. I also clarified that the visible lead count could exceed the denominator for linked CPL.')}

${t('Escolhi os ambientes conforme o acesso necessário a cada etapa e distribuí tarefas de identidade e conversões, mídia, contratos e testes, experiência e regressões. Ao escolher agentes e modelos para cada tarefa, mantive os critérios de verificação.', 'I chose environments based on the access each task required and split the work across identity and conversions, media, contracts and tests, and interface regressions. I kept verification criteria consistent across agents and models.')}

${image('agents', t('Divisão do trabalho de revisão entre agentes e avaliação independente.', 'Review assignments and independent verification.'))}

[${t('Memória do projeto', 'Project memory')}](docs/visual/context.${lang}.png) · [${t('Revisão e aceite', 'Review and approval')}](docs/visual/git.${lang}.png)`)}

${notes(6)}

${chapter(7)}

### ${t('O que desenvolvi', 'What I built')}

> [!TIP]
> ${t('Em **Personalizar indicadores**, acrescente o CPL vinculado. Abra um criativo e confira os parâmetros do link. Volte à [comparação de custos](#quanto-custa-um-lead) com o mesmo período e objetivo.', 'In **Customize metrics**, add linked CPL. Open an ad creative and inspect the link parameters. Return to the [cost comparison](#cost-per-lead) with the same date range and objective.')}

${link(image('tour', t('Animação de 15 segundos. Da visão geral ao filtro de Inscrições e aos 452 leads distintos em Resultados.', 'A 15-second tour from Overview through the Registrations filter to 452 distinct leads in Results.')),tour)}

**[${t('Ver sem animação', 'View stills')}](${tour})** · ${layouts}

${notes(7)}

${chapter(8)}

${discovery.bridge}

![${t('Agentic Marketing Data Hub. Três camadas conectam os fluxos de dados aos indicadores da implementação de referência.', 'Agentic Marketing Data Hub. Three layers connect data streams to the metrics in the reference implementation.')}](review/screenshots/hub-identity.png)

### ${discovery.heading}

${discovery.intro}

${details(discovery.label, discovery.paragraphs.map(p => '> ' + p).join('\n>\n'))}

### ${t('Como reutilizar', 'Reuse the dashboard')}

${link(image('editions', t('Painel independente do Agentic Marketing Data Hub com indicadores sintéticos.', 'The standalone Agentic Marketing Data Hub with synthetic metrics.')),reuse)}

${t('Para testar a implementação, baixe e extraia [`databuilder-source.zip`]', 'To test the implementation, download and extract [`databuilder-source.zip`]')}(${portal}databuilder-source.zip)${t(' em uma pasta vazia. Comece pelo README do pacote e pelo [pedido para o agente]', ' into an empty folder. Start with the package README and its [prompt for your agent]')}(${reuse}${t('#pedido-para-o-seu-agente', '#prompt-for-your-agent')}).

${t(`1. [Estudar](${reuse}#estudar) — confira o mesmo indicador no navegador, na API e no replay SQL.
2. [Adaptar](${reuse}#adaptar) — acrescente o formulário fictício e teste uma inscrição repetida.
3. [Construir](${reuse}#construir) — defina seus objetivos, regras, fontes, identidade e infraestrutura. Peça uma proposta antes de implementar.`,
    `1. [Study](${reuse}#study) — check the same metric in the browser, API and SQL replay.
2. [Adapt](${reuse}#adapt) — add the fictional form and test a repeated registration.
3. [Build](${reuse}#build) — define your objectives, rules, sources, visual identity and infrastructure. Ask for a proposal before implementation.`)}

> [!IMPORTANT]
> ${t('A [licença MIT](LICENSE-DEVELOPER.txt) cobre o código original do pacote genérico. Preserve os avisos de terceiros. O case é uma demonstração não oficial e não comercial, sem endosso institucional. A interface do case, a marca, as fontes proprietárias, os grafismos, as capturas e a fotografia ficam fora da licença. Consulte os [direitos de uso]', 'The [MIT license](LICENSE-DEVELOPER.txt) covers original code in the generic package. Keep third-party notices. This is an unofficial, noncommercial case study without institutional endorsement. The case interface, branding, proprietary fonts, graphics, screenshots and portrait are outside that license. See the [asset terms]')}(ASSET_NOTICE${suffix}).

${notes(8)}

## ${terms}

${t('Abra as notas de cada capítulo para consultar estes termos em contexto.', 'Open the notes in each chapter to read these terms in context.')}

${chapters.map(({title, terms}, i) => '- ' + link(String(i + 1) + '. ' + terms.map(id => glossary[id].term).join(' · '), slug(title))).join('\n')}

[${t('Especificação do MCP','MCP specification')}](https://github.com/modelcontextprotocol/modelcontextprotocol) · [GitHub Spec Kit](https://github.com/github/spec-kit) · [${t('Biblioteca visual','Visual library')}](docs/visual/README${suffix}) · [${t('Voltar ao índice','Back to contents')}](${slug(index)})

---

**${author}**<br>
${tagline}<br>
[GitHub](https://github.com/alexandreninja) · [LinkedIn](https://www.linkedin.com/in/alexandrecarvalhoribeirocosta/) · [${t('Perfil no portfólio', 'Portfolio profile')}](${portal}${t('', 'index.en.html')}#author)
`;
}

for (const lang of ['pt', 'en']) {
  const path = file(lang === 'pt' ? 'README.md' : 'README.en.md');
  const output = render(lang);
  if (process.argv.includes('--check')) {
    assert.equal((await readFile(path, 'utf8')).replaceAll('\r\n', '\n'), output, 'Run node scripts/story.mjs');
  } else {
    await writeFile(path, output);
  }
}
