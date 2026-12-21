# Revisão do candidato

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
npm run build
npm test
python scripts/replay_sql.py
npm run audit
npm install --no-save --package-lock=false playwright@1.61.1
npx playwright install chromium
node tests/browser.mjs
```

É possível usar um Chrome compatível já instalado definindo `BROWSER_PATH`. O Docker Compose acompanha o pacote. O ambiente Windows de avaliação não tinha Docker disponível. Os manifestos Google Cloud são referências parametrizadas, sem implantação. A revisão de navegador usou Chromium. O deploy do Pages depende do aceite final e da configuração da origem GitHub Actions.
