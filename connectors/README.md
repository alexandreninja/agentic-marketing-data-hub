# Integrações de referência

[Português](README.md) · [English](README.en.md)

`tools.json` apresenta schemas para descoberta MCP. `dispatch.mjs` recebe o nome e os argumentos da ferramenta e devolve dados de leitura. Um host MCP pode registrar esses handlers. O exemplo chama o motor local sintético diretamente.

| Adaptador | Grão | Campos |
| --- | --- | --- |
| Meta Ads | Conta / campanha / anúncio / dia | Investimento, impressões, cliques no link, subtipo de resultado |
| Google Ads | Cliente / campanha / anúncio / dia | Custo na unidade nativa, impressões, cliques, ação de conversão |
| TikTok Ads | Anunciante / campanha / anúncio / dia | Investimento, impressões, cliques, evento de otimização |
| Conversões | Fato / pessoa / iniciativa | Referência de campanha, UTMs, autoridade do vínculo |

Cada adaptador preserva a unidade de origem, a janela e o subtipo de evento até a normalização. Configure clientes de leitura no ambiente autorizado da organização. O gerador produz todos os registros do portfólio.
