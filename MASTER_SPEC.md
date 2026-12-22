# Especificação compartilhada

[Português](MASTER_SPEC.md) · [English](MASTER_SPEC.en.md)

## Arquitetura de 2026

```mermaid
flowchart LR
  Ads["Meta Ads, Google Ads e TikTok Ads"] --> Bronze
  CRM["Conversões e evidências de origem"] --> Bronze
  Bronze["Bronze · snapshots e proveniência"] --> Silver["Silver · fatos reconciliados"]
  Silver --> Gold["Gold · indicadores por recorte"]
  Gold --> API["API versionada · Cloud Run"]
  API --> UI["Dashboard · Salesforce CloudPages"]
  Assets["Cloud Storage · criativos"] --> API
  Sessions["Firestore · estado de sessão"] --> API
```

A entrega institucional usa SQL e Python determinísticos e mantém os detalhes de origem sob custódia. A Gold expõe agregados compatíveis com cada seleção. O frontend interpreta unidades, cobertura e indisponibilidade. A demonstração aplica os mesmos princípios em uma base e um contrato próprios.

## Implementação da demonstração

| Componente | Execução |
| --- | --- |
| Gerador e motor analítico | Node.js. Motor em comum entre navegador e servidor |
| Executive, Movimento e Atlântico | HTML, CSS, Web Animations API, SVG e preferências no armazenamento local |
| Agentic Marketing Data Hub | React, componentes shadcn/ui, Tailwind CSS, Inter, gráficos acessíveis e preferências locais |
| GitHub Pages e HTML offline | Portal e moldura do case em português e inglês. Downloads de dashboards autocontidos |
| Artefato reutilizável | ZIP do Hub com a interface genérica, fonte compartilhada, lockfile, testes, exemplos e licenças |
| API e exportação | API HTTP local somente leitura. CSV sintético de investimento por mês no painel |
| SQL | Replay independente em SQLite a partir do mesmo snapshot |
| BigQuery, Cloud Run, Firestore, Cloud Storage e MCP | Templates de referência e fixture local do conector. Implantação depende de configuração própria |

O painel abre após uma ação de entrada sem credenciais. As etapas de consulta local simulam progresso do backend. `?scenario=slow` permite testar cancelamento e retomada offline. O selo de demonstração abre a metodologia em todos os layouts.

## Continuidade · duas edições

No candidato, o portal abre em `index.html` ou `index.en.html`. As molduras externas são `case.html` e `case.en.html`. O dashboard autocontido do case abre em `agentic-marketing-data-hub.html` ou `dashboard.en.html`. O Hub aceita `developer/?lang=en` no servidor e oferece `databuilder.html` e `hub.en.html` para uso offline. Consulte a [avaliação local](docs/guide.md#reprodução).

- `/portfolio/` serve o frontend do checkpoint `eeba511`. As alterações visíveis acrescentam o aviso de finalidade, a explicação de direitos e os caminhos de navegação e download.
- `/developer/` serve o Hub. Seu adaptador organiza grupos, séries de mês, filtros dependentes e criativos em torno de `makeModel` e do mesmo catálogo. O modelo, o gerador, os schemas SQL e os endpoints de leitura permanecem compartilhados.
- `/agentic-marketing-data-hub.html` e `/databuilder.html` abrem em `file://` com seus dados, código e fontes incluídos. Ambos bloqueiam conexões externas por CSP.
- O snapshot da seed 814713 conserva o SHA-256 histórico `76c1a60a4bdea865ad523e33163d6e738d25d30fa3e3900bc691427e4b7e83a9`. A auditoria verifica os artefatos servidos e offline. Testes de navegador comparam valores brutos de ambas as edições com o contrato HTTP.
- O Hub partiu da hierarquia de `dashboard-01`. A interface inclui atalhos trimestrais, minisséries nos indicadores, orientação de reúso, comparação visual dos canais, inspeção de meses por teclado e recuperação de estados vazios. Button, Card, Table, Dialog, Checkbox e Empty usam fontes ou adaptações de `new-york-v4`, com imports locais e aviso MIT. Os gráficos SVG e a navegação são próprios do Hub.
- O portal pré-calcula no build os sete subconjuntos não vazios dos três canais com `makeModel`. Para cada seleção, a soma dos grupos e a união recalculada vêm dos fatos do ano. A escolha de nenhum canal solicita uma seleção. O portal inclui capturas reais de revisão. A moldura externa `case.html` carrega o HTML autocontido homologado, acrescentando uma barra de retorno e título do case. A rota direta original continua disponível. A moldura e as capturas ficam fora do ZIP. A abertura e as peças editoriais destacam o dashboard. A autoria abre a história. O retrato WebP aparece apenas no rodapé do portal. Os READMEs apontam para esse perfil. O [registro de validação](review/RECYCLE.md) apresenta as provas de identidade e de equivalência.

## Grão e regras

- Uma iniciativa fictícia coordena campanhas de plataformas diferentes. Cada campanha tem ID sintético, conta, objetivo nativo, categoria e origem de recurso. Cada anúncio tem uma variante de criativo e UTMs próprias.
- O fato é anúncio × dia observado. Valores monetários são inteiros em centavos de BRL até a divisão final. A identificação de campanha vem do catálogo. A classificação analítica vem de um enum explícito de objetivos.
- Um evento converte quando a iniciativa e o fato são compatíveis. A referência explícita à campanha tem precedência. Na ausência dela, a combinação exata de UTMs pode confirmar mídia paga. Uma referência explícita contraditória invalida o vínculo daquele evento.
- O total de leads corresponde à união de pares pessoa fictícia × iniciativa dentro do recorte. Vinculados têm ao menos uma referência aceita à campanha. Adicionais pertencem à união paga e ficam fora do conjunto vinculado. Totais e grupos são recalculados em cada seleção.
- CPR divide o investimento por resultados Ads comparáveis de um único objetivo. CPL vinculado divide o investimento dos fatos com ao menos um vínculo aceito pelos pares vinculados. CPL consolidado divide o investimento de inscrição e captação pelos pares pagos distintos. Um denominador ausente ou igual a zero deixa a razão indisponível.
- CPC e CTR no link exigem cobertura integral de cliques no link no recorte. Alcance e frequência requerem uma observação. A base simula eventos de mídia, registros de conversão, lacunas e sobreposições com regras distintas.

## Context engineering e orquestração

Na plataforma de 2026, contratos, ADRs, estados e handoffs preservaram decisões entre sessões. Uma referência de evidência deve incluir a versão, a decisão que sustenta e o limite de acesso. Essa prática permite retomar uma etapa sem reabrir o aceite de uma entrega anterior. O índice público vincula evidências reproduzíveis. Os recibos institucionais ficam na custódia privada.

Stage-Gate organiza as decisões humanas. Spec-Driven Development liga cada requisito a contrato, código, teste ou evidência. Agentes podem recuperar contexto, organizar comparações e explicar indicadores. O motor determinístico fornece os operandos e resultados para qualquer consumidor humano ou automatizado.
