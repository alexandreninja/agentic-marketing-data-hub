# Contrato local marketing_demo_v1

[Português](API.md) · [English](API.en.md)

Base local `http://127.0.0.1:8787/api/v1/`. As rotas de leitura usam o catálogo gerado com a mesma seed do painel. O contrato de portfólio tem versão e envelope próprios.

| Rota | Retorno |
| --- | --- |
| `GET /indicators` | Medidas recalculadas na seleção e por mês |
| `GET /investment` | Investimento total e por campanha em centavos |
| `GET /campaigns` | Catálogo de campanhas observadas no recorte |
| `GET /results` | Resultados Ads por anúncio, dia e objetivo |
| `GET /creatives` | Inventário sintético de anúncios e UTMs |
| `GET /coverage` | Grão, período, restrições e denominadores |
| `GET /facets?facet=account` | Opções dependentes do recorte |

Use `start` e `end` inclusivos em AAAA-MM-DD, no ano de 2026. Os filtros exatos incluem `type`, `initiative`, `platform`, `account`, `campaign` (ID), `objective` e `funding`. Listas aceitam `limit` de 1 a 100 e `offset` a partir de zero. Ao consultar uma faceta, a API descarta seu próprio filtro e os filtros filhos.

O envelope inclui `contract`, `seed`, `scope`, `coverage` e `data`. O valor `null` representa indisponibilidade. Zero representa uma medida observada. Despesas e razões monetárias usam centavos, contagens usam unidades e CTR usa percentual.

```sh
curl "http://127.0.0.1:8787/api/v1/indicators?platform=Meta%20Ads&start=2026-04-01&end=2026-06-30"
```

Consultas malformadas respondem HTTP 400, caminhos desconhecidos 404 e métodos de escrita 405. O HTML usa o mesmo motor pelo adaptador embutido.
