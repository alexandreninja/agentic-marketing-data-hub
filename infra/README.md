# Infraestrutura de referência

[Português](README.md) · [English](README.en.md)

| Arquivo | Uso previsto |
| --- | --- |
| `bigquery.sql` | Fato particionado e visão Gold por objetivo. O SQL em `data/` demonstra a união de conversões |
| `cloud-run.template.yaml` | Imagem do servidor sintético com identidade dedicada e porta 8080 |
| `firestore.template.json` | Documentos de sessão de uma aplicação separada. O backend valida vencimento enquanto a remoção TTL é assíncrona |
| `storage.template.json` | Objetos privados identificados por geração, versão, tamanho, licença e digest |

Substitua os parâmetros com identificadores do ambiente de avaliação. Os templates são referências de integração. O replay SQLite e a API Node são os componentes executáveis verificados localmente.
