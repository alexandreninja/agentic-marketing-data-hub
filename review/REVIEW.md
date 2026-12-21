# Revisão histórica do G3

[Português](REVIEW.md) · [English](REVIEW.en.md)

O Pages está ativo. Para o novo candidato, consulte a [revisão G4](G4.md).

## Continuidade · Portfolio e Developer

O checkpoint `eeba5110287e2455a37a7cd0fd7c2753e11ebd96` permanece como referência da edição de portfólio. O tema, os layouts, as animações, a interface e o motor daquele checkpoint foram reaproveitados. O aviso permanente identifica a finalidade de demonstração não oficial e não comercial. A captura e os testes incluem Executive, Movimento e Atlântico, três temas, filtros, criativos e personalização.

DataBuilder usa React, Tailwind, Inter, cinco componentes shadcn/ui e uma visualização própria. O MCP oficial confirmou `dashboard-01`, os componentes e os exemplos usando os certificados confiáveis do Windows. O layout implementado preserva a composição das referências visuais produzidas para esta revisão, com barra de navegação em azul-petróleo, faixa de indicadores, área de tendência, distribuição e tabela. A interface usa os dados e objetivos do snapshot homologado. O gráfico exibe valores efetivamente calculados e oferece valores acessíveis por mês.

- [Entrada das duas edições](screenshots/before/editions-portal.png)
- [DataBuilder claro](screenshots/before/databuilder-light.png)
- [DataBuilder escuro](screenshots/before/databuilder-dark.png)
- [DataBuilder móvel](screenshots/before/databuilder-mobile.png)

As oito verificações do navegador na Portfolio Edition passaram. O teste integrado acrescentou cinco verificações em Chromium e comparou investimento, impressões, leads, CPL consolidado, resultado e CPR no DOM das duas edições e na API em quatro recortes. A comparação inclui ausência de denominador. O teste integrado também percorreu as duas rotas locais, baixou o ZIP, aplicou filtros dependentes, abriu criativos e UTMs, persistiu um perfil, mudou o tema, exportou CSV e abriu o HTML DataBuilder com rede desativada. Não houve erros de página nem requisições externas. A interface foi inspecionada no navegador integrado e as regressões foram automatizadas em Playwright. As capturas desktop DataBuilder têm 1440 × 1000 e a captura móvel 390 × 844. A largura de 320 px foi verificada.

Os nove testes de código incluem o digest do snapshot homologado, a igualdade dos dados nos quatro HTMLs, sete comparações entre a Developer Edition e a API, o replay SQLite de cinco recortes e o isolamento dos ativos no HTML e no ZIP DataBuilder. A auditoria cobre a árvore, a linhagem Git, o manifesto, os HTMLs e o conteúdo do ZIP. O relatório abaixo mantém a descrição da revisão base.

O ZIP passou por extração em pasta temporária própria, instalação via lockfile, build da interface e a suíte de seis testes do motor e da API. A edição genérica executou com os arquivos do pacote. O Docker Compose do candidato foi atualizado para o lockfile. A execução em Docker segue pendente por indisponibilidade dessa ferramenta no ambiente de revisão.

## Escopo verificado

O snapshot da seed 814713 contém 24 campanhas, 48 anúncios e 1.980 observações de anúncio por dia. As associações, UTMs, registros de conversão, sobreposições e repetições vieram do gerador. O recorte padrão consolida 748 pares distintos de pessoa fictícia e iniciativa, sendo 701 vinculados e 47 adicionais. O total é recalculado após cada filtro.

Seis testes Node passaram. Um deles compara os números do motor JavaScript com um cálculo SQLite independente em cinco recortes, incluindo período sem fatos, canal sem cobertura de cliques no link e objetivo sem conversões. Os testes incluem integridade das chaves, distinção entre zero e ausência, deduplicação entre plataformas, precedência de referência explícita e validação do contrato.

O Chrome 159 executou oito verificações de fluxo. O HTML autocontido abriu em `file://` com a rede desligada. O teste serviu também o build no subcaminho esperado do Pages, verificou o download e consultou a API local. A coleta registrou zero erros de página e zero requisições externas. As capturas foram tomadas em 1440 × 960, com prova móvel em 390 × 844 e verificação de largura em 320 px.

- [Executive](screenshots/executive.png)
- [Movimento](screenshots/movimento.png)
- [Atlântico](screenshots/atlantico.png)
- [Atlântico no celular](screenshots/atlantico-mobile.png)

## Sanitização

O histórico começa no repositório de portfólio. O inventário de builds e a auditoria são reproduzíveis. O manifesto registra os caminhos analisados, a linhagem auditada, o tamanho e os digests dos artefatos. A revisão conferiu a fonte do gerador, a ausência de entrada de dados institucionais, a inclusão dos avisos de fonte, a marca e o binário tipográfico autorizados e o conteúdo das capturas.

| Superfície | Tratamento |
| --- | --- |
| Dados, fixtures, IDs e resultados | Gerador local e snapshot incorporado idêntico aos builds. Criativos gerados a partir do catálogo sintético |
| URLs, autenticação, chaves e configurações | Seleção explícita dos arquivos do Executive. Cliente institucional, login, endpoints e configuração de implantação original excluídos |
| Fontes, grafismos e marca | Autorização de portfólio registrada em [ASSET_NOTICE.md](../ASSET_NOTICE.md). As duas famílias abertas mantêm seus textos de licença |
| Capturas e metadados | PNGs gerados nesta revisão, com conferência de escopo e teste de metadados |
| Histórico e evidência | Histórico independente. Checkpoints e recibos institucionais preservados na custódia privada |

## Reproduzir

```sh
npm ci
npm run build
npm test
python scripts/replay_sql.py
npm run audit
npx playwright install chromium
node tests/browser.mjs
node tests/browser-editions.mjs
```

É possível usar um Chrome compatível já instalado definindo `BROWSER_PATH`. O Docker Compose acompanha o pacote. O ambiente Windows de avaliação não tinha Docker disponível. Os manifestos Google Cloud são referências parametrizadas, sem implantação. A revisão de navegador usou Chromium.
