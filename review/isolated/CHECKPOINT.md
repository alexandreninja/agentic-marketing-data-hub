# Retomada da verificação independente

databuilder-source.zip SHA-256 579ABC7658F8219FECEC7D055F45460B06116D97649483049C9C5D4C90817FC0 conferido antes e depois. Pasta nova e vazia, exclusivamente a partir do arquivo final. Windows PowerShell, Node 24.18.0, npm 11.16.0, Python 3.14.6, SQLite 3.50.4, Vite 8.4.5. Execução autorizada com suporte a subprocessos.

## Automação

Instalação npm.cmd ci --offline --no-audit --no-fund com cache completo, 115 pacotes. Repetir em cada versão

    npm.cmd run build
    npm.cmd test
    python scripts/replay_sql.py
    node verify.mjs baseline

Para repetir a conferência adicional, copie verify.mjs desta pasta para a raiz extraída. O agente criou esse verificador depois de receber o ZIP. Na segunda execução usar node verify.mjs adapted. A única alteração ao código distribuído foi em developer/source.mjs, includeRegistrations de false para true. A cópia está adaptada. Para reverter, restaurar false, repetir a sequência e reiniciar o servidor se estiver aberto. O novo verify.mjs inicia e encerra makeServer em porta local dinâmica, confere o HTML nas rotas /developer/ e /developer/?lang=en com o arquivo local, confronta adaptador dos dados embutidos, GET HTTP e replay nos quatro recortes. A seleção diária pode ser conferida com python scripts/replay_sql.py 2026-01-03 2026-01-03 "Meta Ads".

Ambos os builds passaram. Suítes 9/9 em cada execução. Os resultados de baseline.jsonl e adapted.jsonl estão reunidos em observations.json. Logs e HTML temporários ficam fora do repositório. Esperado e observado coincidem nas três contagens total / vinculados / adicionais.

| Seleção de 2026 | Referência | Formulário |
|---|---|---|
| Ano | 748 / 701 / 47 | 750 / 702 / 48 |
| Meta Ads 03/01 | 8 / 4 / 4 | 10 / 5 / 5 |
| Google Ads ano | 589 / 457 / 132 | 589 / 457 / 132 |
| Plataforma Empty ano | null / null / null | null / null / null |

Os quatro envios acrescentam dois pares e preservam 1.980 observações e 16.482.383 centavos de gasto anual. O gasto vinculado aumenta de 7.848.722 para 7.858.553 centavos ao incluir o fato com novo vínculo. Recalcular a união por seleção evita duplicar pares.

## Limites

Adaptador e API compartilham motor. SQLite recalcula 14 campos de totais sobre a mesma entrada, com filtros de data, plataforma e objetivo. Não verifica CTR, engajamento, séries mensais diretamente, facetas, tipo, iniciativa, conta, campanha ou financiamento.

Inspeção visual não realizada neste ensaio. Próxima ação sugerida é revisar os HTML em navegador nos dois idiomas. Aprovação restrita ao exemplo sintético. Definições de negócio, autorização de fontes, retenção e infraestrutura para uso real continuam sujeitas à revisão humana. Nenhuma publicação.
