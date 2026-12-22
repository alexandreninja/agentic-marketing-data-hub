# Especificação de reprodução

A equipe de marketing e engenharia avalia quanto o formulário sintético acrescenta à cobertura anual e diária de leads. Usar apenas data/generate.mjs com seed 814713 e developer/registrations.mjs. Nenhuma integração real, credencial, registro pessoal ou distribuição. Manter os avisos MIT e de terceiros, limitar a retenção local ao estudo e lembrar que o HTML contém toda a base.

O grão de mídia é anúncio × dia, com gastos em centavos de BRL. Para o fato camp-1-ad-1:2026-01-03 e a iniciativa init-1, A aparece duas vezes com referência camp-1, B não tem referência e C aponta para camp-2. Os três carregam a UTM meta / paid_social / demo-camp-1. Exigir fato existente, chaves não vazias e sem barras e UTMs sem colisões. Validar a iniciativa e priorizar a referência explícita. A conta uma vez, B entra via UTM exata, C é excluído por contradição.

Em cada seleção inclusiva de 2026, considerar cobertura de objetivos de lead ou inscrição. Contar pares distintos pessoa × iniciativa, sem denominador. Os vinculados medem atribuição direta, os adicionais medem contribuição exclusiva das UTMs e a união mede leads consolidados. Recalcular por filtro e dar prioridade ao vínculo. Ausência de cobertura gera null. Zero é observado.

Aceitar se as quatro seleções do CHECKPOINT coincidirem no adaptador do HTML, em GET /api/v1/indicators e nos totais comuns do SQLite, com +2 no ano e na Meta em 03/01, sem mudança no gasto ou no Google. React e Vite geram um arquivo offline, Node compartilha a fonte e SQLite permite cálculo independente em memória. Uma base centralizada com autorização por usuário serviria para acesso compartilhado e atualização contínua, dependentes de revisão humana.
