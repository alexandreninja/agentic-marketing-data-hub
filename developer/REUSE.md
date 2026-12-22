# Agentic Marketing Data Hub

[Português](REUSE.md) · [English](REUSE.en.md)

> [!WARNING]
> **Dados integralmente fictícios.** Todos os investimentos, campanhas, conversões e indicadores são sintéticos. Use este exemplo para estudar e testar a metodologia. O HTML incorpora a base inteira e permite sua leitura offline.

Se duas fontes contam a mesma venda, que registro deve orientar a sua decisão? Antes de escolher uma tecnologia, descreva um caso fictício ao seu agente. Peça que compare as regras das fontes e avalie se vale usar o Hub inteiro, adaptar um componente ou seguir outro caminho. Aprove a proposta antes de implementar.

Para testar a referência, baixe o **Código reutilizável** no menu **Reutilizar** do Hub e extraia o ZIP em uma pasta vazia. Execute os comandos nessa pasta. O pacote contém o painel genérico, o código e as instruções necessárias. Você pode trabalhar com ou sem um agente de IA.

## Estudar

O que acontece quando uma pessoa envia duas inscrições? Compare a visão geral do painel com o recorte de um canal. O modelo calcula novamente a união de pares pessoa × iniciativa a cada seleção. Somar os canais pode contar o mesmo par mais de uma vez.

Use Node.js 22.12 ou posterior, npm e Python 3 com SQLite. A instalação precisa do registro npm ou de um cache completo. Nos testes, defina `PYTHON` se o comando local for diferente de `python`.

```sh
npm ci
npm run build
npm test
python scripts/replay_sql.py
npm start
```

Abra o [painel local](http://127.0.0.1:8787/developer/) e consulte `data.total.leads` na [API de indicadores](http://127.0.0.1:8787/api/v1/indicators). Compare o ano completo com `leads` no SQLite. Encerre o servidor com Ctrl+C e abra `dist/developer/index.html` offline.

O gerador em `data/generate.mjs` produz o catálogo, os anúncios, os fatos por anúncio e dia e as conversões. O painel e a API usam `data/model.mjs`. O replay lê a base do HTML e executa `data/schema.sql` e `data/metrics.sql` em memória. O SQL cobre parte dos indicadores. A concordância testa a implementação das regras de exemplo. Sua equipe decide se essas regras respondem à pergunta de negócio.

## Adaptar

Experimente um formulário fictício. Em `developer/source.mjs`, mude apenas `includeRegistrations` de `false` para `true`. Repita os comandos a partir de `npm run build`. A opção afeta o HTML e a API local. Reinicie o servidor após cada alteração.

| Seleção sintética | Referência | Com o formulário |
| --- | ---: | ---: |
| Ano de 2026 | 748 | 750 |
| Vinculados no ano | 701 | 702 |
| Adicionais no ano | 47 | 48 |
| [Meta Ads em 3 de janeiro](http://127.0.0.1:8787/api/v1/indicators?start=2026-01-03&end=2026-01-03&platform=Meta%20Ads) | 8 | 10 |
| Google Ads no ano | 589 | 589 |

Em `developer/registrations.mjs`, dois envios de A produzem um vínculo. B entra pelas UTMs exatas. A referência de C contradiz a campanha do anúncio e exclui o registro, mesmo com UTMs compatíveis. Veja `tests/reuse.test.mjs` e repita o recorte diário com `python scripts/replay_sql.py 2026-01-03 2026-01-03 "Meta Ads"`. Para retornar à referência, restaure `false`, refaça o build e reinicie o servidor.

Para criar um adaptador, preserve a referência e mapeie primeiro uma amostra fictícia. Aqui, anúncio e dia formam `factId`, participante e evento alimentam `person` e `initiativeId`, e `referral` alimenta `campaignRef`. Conserve a origem, o meio e a campanha UTM separadamente. Documente chaves ausentes, colisões e cobertura. Normalize tudo antes de chamar o motor.

## Construir

Comece pela decisão que o painel deve orientar. Especifique as fontes autorizadas, quem conta como lead ou cliente e quando. Escolha quais contratos preservar e quais exigem outra tecnologia ou uma nova versão. Use o [roteiro para agentes](TUTOR.md) para registrar a proposta e o aceite.

- Consulte `docs/API.md` e `connectors/` para integrar as rotas de leitura. Os exemplos de `infra/` exigem configuração própria.
- Execute `npm run dev` para editar o painel. Aplique sua identidade em `developer/style.css`, revise `main.jsx`, `visuals.jsx` e `locale.mjs` em `developer/`. Revise datas, filtros e indicadores em `developer/analytics.mjs` e `scripts/server.mjs`.
- Antes de usar dados próprios ou publicar, valide permissões, acesso, retenção e distribuição. Mantenha credenciais e registros pessoais fora do HTML e das conversas. Exija revisão humana das regras e dos resultados.

## Pedido para o seu agente

> Use a metodologia do Agentic Marketing Data Hub de https://github.com/alexandreninja/agentic-marketing-data-hub. Trabalhe exclusivamente com este pacote genérico extraído. Leia README.md e AGENTS.md, reproduza a referência e explique os contratos. Levante meus objetivos, fontes, métricas, conversões, requisitos de segurança e infraestrutura. Compare o reúso com outras tecnologias e apresente a proposta para aprovação antes de mudanças relevantes. Valide com dados sintéticos e cálculos determinísticos independentes de IA. Entregue a especificação, os testes e um registro para retomada.

## Licença e titularidade

A licença MIT de `LICENSE.txt` abrange a interface original do Hub, o motor genérico, o gerador e os contratos distribuídos no ZIP. Preserve os avisos de autoria e permissão. Componentes de terceiros mantêm suas licenças, incluindo shadcn/ui (MIT) e Inter (SIL OFL). Conserve `THIRD-PARTY.txt`. A licença do Hub não concede direitos sobre o portfólio institucional, suas telas, marcas, fotografia, grafismos, fontes proprietárias, dados ou infraestrutura.
