# Dashboard Gerencial 2026 · Revisão G4.5

**Aguardando aceite visual.** A publicação continua em `986459c199fd7f84ba2857207f0f1fe657494a33`. A referência comparativa é [a78e796](https://github.com/alexandreninja/agentic-marketing-data-hub/tree/a78e79609856218ac4737338f4703d2e45c84aff). A revisão está na branch `codex/portfolio-experience`. O SHA do workflow **Verify candidate** identifica a versão a avaliar.

> Registro histórico de G4.5. Para as capturas e os critérios vigentes, consulte a [revisão do portfólio](PORTFOLIO.md).

[Português](RECYCLE.md) · [English](RECYCLE.en.md) · [Início](../README.md) · [Provas](../EVIDENCE_INDEX.json) · [Catálogo e orientação audiovisual](../docs/visual/README.md)

Para testar, extraia o artefato de verificação dessa revisão ou execute o [build local](../docs/guide.md#reprodução). Abra `index.html` com a pasta intacta. Os links externos do Pages apontam para a versão publicada.

## Português primeiro

A entrada abre em português mesmo em um navegador configurado em inglês. **English** abre a [versão inglesa](screenshots/portal-en.png), incluindo as capturas, o método, os downloads e a navegação de retorno. Trocar o idioma recarrega a tela e inicia uma nova seleção de filtros. A moldura contém o seletor do dashboard institucional. O arquivo homologado avulso em português permanece idêntico. Cada idioma tem seu próprio HTML de dashboard para download. O Hub também oferece o seletor interno.

Os [testes de idioma](languages.json) comparam quatro medidas nas interfaces em inglês e na API, no ano completo e em Meta Ads. A inspeção independente cobriu também 320 e 1440 px em português e inglês e o retorno offline. Nomes de arquivo, identificadores de contrato, parâmetros, códigos, licenças originais e evidências históricas mantêm sua grafia de origem. O catálogo de imagens e os documentos permitem trocar de idioma sem procurar outro índice.

## Antes e depois

| Superfície | Candidato anterior | Revisão atual |
| --- | --- | --- |
| Entrada | ![Entrada anterior](screenshots/previous/editions-portal.png) | ![Dashboard Gerencial 2026 em destaque](screenshots/editions-portal.png) |
| Hub | ![Interface anterior](screenshots/previous/databuilder-light.png) | ![Indicadores, séries e filtros de período](screenshots/databuilder-light.png) |
| Tema escuro | ![Tema anterior](screenshots/previous/databuilder-dark.png) | ![Distribuição de mídia em tema escuro](screenshots/databuilder-dark.png) |
| Hub móvel | ![Tela móvel anterior](screenshots/previous/databuilder-mobile.png) | ![Navegação inferior do Hub](screenshots/databuilder-mobile.png) |

**Portal completo** · [Anterior](screenshots/previous/portal-full.png) · [Desktop](screenshots/portal-full.png) · [Tablet](screenshots/portal-tablet.png) · [Celular anterior](screenshots/previous/portal-mobile.png) · [Celular atual](screenshots/portal-mobile.png) · [Retorno do case](screenshots/case-frame.png)

### Critério visual

A orientação final priorizou a tela do dashboard. A abertura do vídeo e a capa do guia de bolso fornecidos orientaram as faixas inclinadas, o degradê azul e o ano em verde. A composição usa Campuni nos títulos, Figtree no corpo e Alegreya Sans nas notas. A capa, a imagem de compartilhamento e a miniatura usam uma captura real do layout Executive com dados sintéticos. O cabeçalho, a capa, a imagem social e a miniatura usam o SVG do painel. As duas faixas inclinadas acompanham o título da plataforma. Um pequeno gráfico identifica a aba do navegador. As peças e a entrada não incluem retratos, assinatura pessoal nem monograma. O rodapé apresenta Alexandre Carvalho Ribeiro Costa, a assinatura profissional fornecida pelo autor, GitHub e [LinkedIn](https://www.linkedin.com/in/alexandrecarvalhoribeirocosta/). O PNG pessoal de jaqueta azul é incorporado sem alterações nos dois HTMLs, com enquadramento circular em CSS. Os READMEs usam o mesmo arquivo. A verificação do rodapé cobriu oito larguras de 320 a 1440 px nos dois idiomas, com teclado e movimento reduzido. A animação ocorre uma vez ao entrar na tela.

Na comparação de composições, duas entradas equivalentes exigiam escolher uma edição antes de conhecer o problema. Uma abertura centrada na biografia tirava espaço da interface. A solução adotada começa pela visão gerencial, explica a medição e termina com a arquitetura reutilizável em verde. O Hub preserva seus componentes e sua tipografia independente. Os endereços históricos permanecem disponíveis.

## Roteiro de inspeção

1. Selecione Movimento e Atlântico com as setas ou deslize sobre a captura. Amplie a prévia, percorra a imagem e feche com Esc. Em **Explorar o dashboard**, entre e use **Voltar ao portfólio**.
2. Em **Metodologia**, compare os três canais e depois um só. Com os três, a soma de 1.780 inclui repetições. A união contabiliza 748 pares distintos de pessoa e iniciativa. Um canal sozinho produz duas contagens iguais.
3. Em **Criar meu painel**, abra a demonstração independente. Escolha o segundo trimestre, volte ao ano e explore um mês por teclado. Abra **Reutilizar** e confira o que exige configuração. O [guia](../docs/guide.md#tutoria) separa personalização, adaptadores, testes e modelos de infraestrutura.
4. Compare a [capa](../docs/visual/cover.pt.png), a [prévia social](../docs/visual/social.pt.png) e a [miniatura](../docs/visual/thumbnail.pt.png). As configurações sociais do GitHub continuam inalteradas. Metadados em produção e caches de terceiros só podem ser conferidos após a publicação autorizada.

## Revisão independente e acessibilidade

O auditor examinou a integração em navegador e a leitura dos dois READMEs. Oito perguntas orientaram a revisão. A identificação profissional e os caminhos de contato ficaram nos perfis do rodapé por decisão editorial. O desafio é reconciliar conversões entre canais. A entrega é uma plataforma de análise por iniciativa. A ação principal abre a demonstração. O Hub é a arquitetura separada, criada para que outras equipes possam adaptá-la. O ZIP, a tutoria e os testes dão o caminho de reutilização. Esta avaliação é uma inspeção especializada, sem participantes externos.

A primeira revisão apontou que o título legado e o retorno no rodapé do painel dificultavam voltar ao case. Uma moldura externa em `case.html` agora abre o HTML aprovado e oferece retorno visível. O auditor confirmou título, fontes, prévia, toque, retorno e ausência de transbordamento em 390 e 1440 px na nova apresentação. A segunda revisão indicou que o zoom no celular precisava de orientação. Acrescentamos uma dica de arraste e navegação pelas setas.

- [Experiência e axe-core 4.10.3](experience.json) · Chrome 159 no Windows. Larguras de 320, 390, 768, 1024 e 1440 px. Nove estados com regras automatizadas WCAG 2.0 e 2.1 A/AA, sem violações registradas. Restaram verificações manuais de contraste e de foco em conteúdo oculto no diálogo de preferências. Houve inspeção visual, navegação por Tab, Enter, setas e Esc, retorno de foco, temas, estados vazios e movimento reduzido. A varredura não certifica conformidade.
- [Interações](interactions.json) · Toque emulado em 320 e 390 px, gesto horizontal, ampliação, filtros, retorno, hover, transições e bytes dos três downloads. O teste abre a distribuição completa em modo offline. A gravação local de verificação usa só a janela do navegador.
- A inspeção não cobriu Safari, dispositivos físicos, leitores de tela ou uma auditoria completa de todos os estados da interface institucional. O LinkedIn está vinculado pelo perfil público do [GitHub](https://github.com/alexandreninja). A URL foi corroborada pelo índice público, mas o [LinkedIn](https://www.linkedin.com/in/alexandrecarvalhoribeirocosta/) devolveu HTTP 999 à consulta automatizada.

## Engenharia preservada

| Evidência | Resultado |
| --- | --- |
| [Suíte analítica](../tests/model.test.mjs), [edições](../tests/editions.test.mjs) e [regressão editorial](../tests/editorial.test.mjs) | 14 testes. Seed 814713, 1.980 observações, 748 pares, 701 vinculados, 47 adicionais e CPR anual indisponível. Replay SQLite em cinco recortes. |
| [Portfolio](browser-results.json) e [comparação no navegador](browser-editions.json) | Três layouts, temas, filtros, criativos, exportação e execução offline. Seis medidas brutas nas duas interfaces e na API em quatro seleções, incluindo valor nulo. |
| [Manifesto de distribuição e auditoria](sanitization.json) | Os SHA-256 dos HTMLs institucional hospedado e autocontido coincidem com os da publicação de referência. O gerador, o motor, as regras, os contratos e os endpoints de análise foram preservados. |
| [Pacote reutilizável](../developer/REUSE.md) | Instalação isolada com lockfile, build, seis testes, replay SQL e abertura do HTML sem rede. Meta Ads retornou 601 leads. O replay autônomo lê a base incorporada quando o pacote não contém um JSON avulso. |
| [Manifesto de imagens](../docs/visual/manifest.json) | 19 peças em cada idioma, 76 verificações de layout estreito e seis dimensões de ícone. Foram comparados os bytes de duas renderizações no mesmo ambiente. |

## Decisões de interação e responsabilidades

O painel original já usava Web Animations e transições CSS. O Hub usa [React](https://github.com/facebook/react), [Radix](https://github.com/radix-ui/primitives), [Tailwind](https://github.com/tailwindlabs/tailwindcss) e [Lucide](https://github.com/lucide-icons/lucide). A consulta ao MCP oficial do [shadcn/ui](https://github.com/shadcn-ui/ui) por STDIO incluiu exemplos de Carousel e Dialog. A avaliação de [Motion](https://github.com/motiondivision/motion) e do carrossel com Embla indicou custo adicional para três prévias fixas. Botões, gesto horizontal, diálogo nativo e Web Animations atendem ao percurso sem nova dependência de execução. A troca de tela dura 360 ms. A união dos canais responde em 240 ms. A primeira entrada da prévia do Hub dura 620 ms. A preferência de redução de movimento suprime as animações do portal.

| Participação efetiva | Responsabilidade |
| --- | --- |
| Coordenação e integração | Direção do portal, decisões de composição, navegação, movimento, acessibilidade, renderização, integração, auditoria e checkpoint |
| `art_recycle` | Direção gráfica, composição HTML/CSS/SVG nos dois idiomas, localização do painel institucional e inspeção no Edge |
| `docs_recycle` | Edição bilíngue, navegação GitHub, guias, instruções de tutoria e leitura dos projetos de referência |
| `hub_recycle` | Interface do Hub, gráficos, interação, responsividade e validação em Chrome |
| `qa_recycle` | Rodadas independentes de inspeção, incluindo a revisão da composição final e do retorno ao portal e das duas línguas |

## Reproduzir as provas

Siga a [preparação](../docs/guide.md#reprodução) e a [exportação gráfica](../docs/visual/README.md). Com o build atualizado, execute também os comandos abaixo. É possível definir `AXE_PATH` para uma instalação separada de `axe.min.js` e omitir a instalação local do axe.

```sh
npm install --no-save --package-lock=false --ignore-scripts axe-core@4.10.3
node tests/experience.mjs
node tests/languages.mjs
node tests/motion.mjs
python scripts/check_links.py
npm run audit
```

Para gravar a prova das transições, use `npx playwright install ffmpeg`, defina `MOTION_DIR` como uma pasta de saída e repita `node tests/motion.mjs`. O teste abre o WebM de 1280 × 800 para verificar a reprodução. A gravação de inspeção fica fora da distribuição. Nenhum vídeo definitivo ou artigo foi produzido.
