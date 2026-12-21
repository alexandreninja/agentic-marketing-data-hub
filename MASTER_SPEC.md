# Especificação compartilhada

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
| GitHub Pages e HTML único | Build estático com fontes e marca autorizadas embutidas. Caminho relativo para download |
| API e exportação | API HTTP local somente leitura. CSV sintético de investimento por mês no painel |
| SQL | Replay independente em SQLite a partir do mesmo snapshot |
| BigQuery, Cloud Run, Firestore, Cloud Storage e MCP | Templates de referência e fixture local do conector. Implantação depende de configuração própria |

O painel abre após uma ação de entrada sem credenciais. As etapas de consulta local simulam progresso do backend. `?scenario=slow` permite testar cancelamento e retomada offline. O selo de demonstração abre a metodologia em todos os layouts.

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
