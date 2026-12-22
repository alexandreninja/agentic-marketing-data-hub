# Da planilha à plataforma

[Português](PORTFOLIO.md) · [English](PORTFOLIO.en.md) · [Case](../README.md) · [Índice de evidências](../EVIDENCE_INDEX.json)

**Candidata para avaliação visual e editorial.** Mantive a [referência anterior](https://github.com/alexandreninja/agentic-marketing-data-hub/tree/b76e449904c141e26ec7ee2a50dc5e088492638d) no histórico. A revisão usa a branch `codex/portfolio-experience`. O SHA do workflow Verify candidate identifica o checkpoint. A publicação permanece em `986459c199fd7f84ba2857207f0f1fe657494a33`.

## Como avaliar

Extraia todo o artefato `portfolio-and-developer-candidate` e abra `index.html` ou `index.en.html`. Para servir o projeto localmente, siga o [guia](../docs/guide.md#reprodução). As rotas do site publicado apontam para a versão anterior.

| Abertura da candidata anterior | Abertura desta revisão |
| --- | --- |
| ![Painel e título institucional no topo](screenshots/before/portfolio.png) | ![Nome completo, aviso integral, desafio e acesso à demonstração](screenshots/editions-portal.png) |

[Celular](screenshots/opening-mobile.png) · [Tablet](screenshots/portal-tablet.png) · [Portal completo](screenshots/portal-full.png) · [English](screenshots/portal-en.png) · [Perfil](screenshots/profile.png)

Abri a história com uma pergunta sobre inscrições atribuídas a mais de um canal. A moldura em azul profundo e petróleo usa Figtree e reserva a marca Sebrae para o case. Mantive as capturas do painel e seu vocabulário visual. O retrato aparece somente no rodapé do portal, com o arquivo original embutido em WebP e recorte circular por CSS. Os READMEs apontam para esse perfil quando o servidor local está ativo.

1. Compare Executive, Movimento e Atlântico por toque ou setas. Amplie uma tela, pressione Esc e confira o retorno do foco. O [aviso no dashboard](screenshots/welcome-mobile.png) precede a entrada. Um teste retira apenas o novo parágrafo de boas-vindas e reconfirma os dois hashes publicados em português.
2. No capítulo 3, abra [Pessoa × iniciativa](screenshots/reading-note.png). Feche a nota e altere os canais. Na base fictícia, as três contagens somam 1.780 e a união resulta em 748 pares. Sem canal selecionado, o painel pede uma escolha. O CPL consolidado do exemplo usa regras próprias da demonstração.
3. Acompanhe os capítulos 4 a 6 até a [demonstração](screenshots/case-frame.png) e o capítulo 8 até o Hub. Estudar, adaptar e construir usam exclusivamente o ZIP genérico. O [escopo da licença](../ASSET_NOTICE.md) exclui a experiência institucional e a fotografia.

## Engenharia e revisão

A [fonte editorial](../portal/story.json) alimenta os oito capítulos em três atos e os 23 termos de cada idioma. Após editar, execute `node scripts/story.mjs`. O [catálogo](../docs/visual/README.md) conserva os dois GIFs e as 38 peças anteriores, das quais 19 foram recompostas, e inclui mais duas planilhas sintéticas. As 40 imagens passaram pela verificação de renderização, com 80 verificações móveis e seis tamanhos de ícone. A peça social de 1280 × 640 serve à apresentação do repositório. Os metadados de compartilhamento usam miniaturas de 1200 × 630.

Reutilizei CSS, Web Animations, IntersectionObserver, ResizeObserver e eventos de ponteiro. O índice acompanha a leitura, o seletor de layout anima a troca em 360 ms e o recálculo dos canais responde em 240 ms. A preferência de movimento reduzido desliga esses efeitos. Removi a transição experimental entre documentos após o Chrome registrar cancelamentos ao trocar de experiência.

| Verificação local | Evidência |
| --- | --- |
| Instalação limpa da referência, build e testes | 14/14 na referência e 19/19 na candidata. Gerador, motor e SQL preservados. [Contratos](../tests/editions.test.mjs) e [teste editorial](../tests/editorial.test.mjs). |
| Navegador, API e SQLite | [Painel](browser-results.json), [paridade das duas edições](browser-editions.json), [cinco granularidades](../tests/model.test.mjs) e [adaptação](../tests/reuse.test.mjs). |
| Chrome 159, teclado e toque emulado | [Idiomas](languages.json), [movimento](interactions.json), [notas e foco offline](reading.json), [nove estados com axe](experience.json). Nenhuma violação automatizada. Itens manuais continuam identificados. |
| Custódia pública | [Auditoria local](sanitization.json), [controle do ZIP](../tests/archive.test.mjs) e hashes de cada artefato em `dist/manifest.json`. O CI verifica o histórico com o commit da candidata. |
| Reprodução independente | [Especificação](isolated/SPEC.md), [checkpoint](isolated/CHECKPOINT.md), [observações](isolated/observations.json) e [verificador do ensaio](isolated/verify.mjs). |

Um agente sem histórico recebeu apenas o ZIP. Em uma pasta nova, executou os dois builds e passou em 9/9 testes de cada configuração. Quatro envios fictícios produziram dois pares novos. A contagem anual passou de 748 para 750, Meta Ads em 3 de janeiro de 8 para 10 e Google Ads permaneceu em 589. O teste vazio preservou a indisponibilidade. O investimento total continuou em 16.482.383 centavos. O valor com vínculo mudou porque o novo vínculo passou a cobrir o gasto de outro fato.

## Retomada e limites

Usei cinco agentes Astra para redação e localização, arte e renderização, engenharia do pacote, reprodução independente e auditoria independente. A revisão encontrou e corrigiu o guia em inglês, as rotas das peças sociais, a nomenclatura dos layouts e os avisos de ativos. Mantive a autoria e as decisões de negócio sob responsabilidade humana.

Execute `npm ci`, `npm run build`, `npm test`, `python scripts/replay_sql.py`, `node scripts/story.mjs --check`, `python scripts/check_links.py` e `npm run audit`. Para o navegador, use a [preparação anterior](RECYCLE.md), rode também `node tests/reading.mjs` e consulte os arquivos JSON acima. Use os comandos do [catálogo](../docs/visual/README.md) para atualizar a arte.

Os testes cobrem o conjunto sintético e o navegador indicado. Não atestam dados institucionais, aquisição de clientes, conformidade jurídica, todos os navegadores ou acessibilidade integral. O aceite visual, editorial e de distribuição permanece humano. Não houve merge, atualização do Pages, artigo final ou vídeo final.
