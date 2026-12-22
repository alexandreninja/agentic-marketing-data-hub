# Plataforma de Gestão de Tráfego do Sebrae Rio · Dashboard Gerencial 2026

[Português](README.md) · [English](README.en.md) · [Site publicado, versão anterior](https://alexandreninja.github.io/agentic-marketing-data-hub/)

![Captura do dashboard gerencial de 2026 da Plataforma de Gestão de Tráfego do Sebrae Rio](docs/visual/cover.pt.png)

Quanto custa conseguir uma inscrição quando a mesma pessoa aparece em três canais? O dashboard do Sebrae Rio permite partir do investimento de uma iniciativa, examinar suas campanhas e conferir quais conversões têm evidência de origem paga. A Portfolio Edition recria essa experiência com dados inteiramente sintéticos.

[**Avaliar o dashboard bilíngue →**](docs/guide.md#reprodução) · [Baixar o candidato pelo GitHub Actions](https://github.com/alexandreninja/agentic-marketing-data-hub/actions/workflows/verify.yml?query=branch%3Acodex%2Fportfolio-experience)

[![Captura da visão Executive da Portfolio Edition com indicadores de mídia e filtros de análise](docs/visual/case.pt.png)](docs/guide.md#reprodução)

## Uma decisão de marketing, dois denominadores

Selecione **Inscrições** em 2026. Os R$ 65.599,13 investidos correspondem a **R$ 4,75 por resultado** informado pelas plataformas e a **R$ 145,13 por lead consolidado**. No primeiro cálculo entram 13.796 resultados. No segundo, 452 pares distintos de pessoa e iniciativa com evidência de mídia paga. O guia mostra como reproduzir os dois números. [Método e indicadores](docs/guide.md#indicadores)

| Para investigar | Onde começar |
| --- | --- |
| Por que a equipe precisava de uma visão por iniciativa | [Desafio e entrega](docs/guide.md#case) |
| Como cruzar campanhas, anúncios e conversões | [Arquitetura de dados](docs/guide.md#arquitetura) · [SQL](data/metrics.sql) |
| Como agentes, memória operacional e Git apoiam o desenvolvimento | [Orquestração e validação](docs/guide.md#desenvolvimento-assistido-por-ia) · [Evidências](EVIDENCE_INDEX.json) |

## Quer construir sua própria solução de Marketing Intelligence?

O **Agentic Marketing Data Hub** disponibiliza a engenharia do dashboard para outras equipes. O pacote reúne uma interface independente, o cálculo determinístico e uma API local de leitura. Você pode mudar a identidade visual e adaptar os dados ao contrato. Uma fonte externa exige seu próprio adaptador.

![Interface do Agentic Marketing Data Hub, derivada da engenharia do case](docs/visual/editions.pt.png)

[**Abrir o Hub do candidato**](docs/guide.md#reprodução) · [HTML e código reutilizável](https://github.com/alexandreninja/agentic-marketing-data-hub/actions/workflows/verify.yml?query=branch%3Acodex%2Fportfolio-experience) · [Adaptar com um agente](docs/guide.md#tutoria)

O navegador e a API calculam os indicadores com o mesmo motor. [React](https://github.com/facebook/react), [shadcn/ui](https://ui.shadcn.com/docs) e [Vite](https://github.com/vitejs/vite) compõem a interface reutilizável. Os testes comparam os resultados com um replay independente em [SQLite](https://github.com/sqlite/sqlite). [Reproduzir os testes](docs/guide.md#reprodução)

Os links do Pages abrem a versão publicada. Para avaliar o candidato desta branch, consulte a [revisão visual](review/RECYCLE.md) e o [catálogo de imagens](docs/visual/README.md).

A licença MIT abrange o código original distribuído no ZIP. A demonstração institucional é não oficial e não comercial. Marca, fonte Campuni, interface e capturas têm escopo próprio. [Licença](LICENSE-DEVELOPER.txt) · [Direitos dos ativos](ASSET_NOTICE.md)

Guias complementares · [Google Analytics MCP](https://github.com/alexandreninja/google-analytics-mcp-cloud-run-guide) · [Google Ads MCP](https://github.com/alexandreninja/google-ads-mcp-cloud-run-guide)

---

<img src="portal/avatar.png" width="72" height="72" align="left" alt="">

**Alexandre Carvalho Ribeiro Costa**<br>
Marketing Analytics • Digital Analytics • MarTech • AI & Automation<br>
[GitHub](https://github.com/alexandreninja) · [LinkedIn](https://www.linkedin.com/in/alexandrecarvalhoribeirocosta/)
