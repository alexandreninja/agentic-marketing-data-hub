# Trabalhar neste repositório

[Português](AGENTS.md) · [English](AGENTS.en.md)

Apresente Alexandre Carvalho Ribeiro Costa desde a abertura de Da planilha à plataforma. Mostre o case do Sebrae Rio com capturas sintéticas e aviso integral antes dos indicadores. Reserve a foto WebP original para o rodapé do portal com máscara circular CSS. O Hub deriva do case. Edite a narrativa em portal/story.json, gere os READMEs com node scripts/story.mjs e valide ambos os idiomas. A reprodução começa exclusivamente no ZIP genérico.

1. Antes de alterar o escopo, leia [case](CASE_BRIEF.md), [especificação](MASTER_SPEC.md), [estado](PROJECT_STATE.md) e [política de publicação](PUBLICATION_POLICY.md). Identifique o consumidor da mudança, os arquivos envolvidos e um resultado observável. No ZIP extraído, comece pelo README que acompanha o pacote.
2. Use dados fictícios gerados em código. Preserve a seed 814713, o fato por anúncio e dia, o centavo de BRL, a unidade de cada objetivo, a evidência de origem, a cobertura e a distinção entre zero e indisponível. Mantenha o snapshot de referência para regressão.
3. Para adaptar uma fonte, descreva a correspondência de campos e as lacunas com exemplos sintéticos. Implemente a normalização antes de chamar o motor. Compare a mesma seleção no navegador e na API. O agente explica a diferença observada. O cálculo pertence ao modelo determinístico.
4. Para mudanças de distribuição, execute `npm ci`, `npm run build`, `npm test`, `python scripts/replay_sql.py` e `npm run audit`. Para interface, confira também teclado, toque, movimento reduzido, HTML offline e equivalência no navegador conforme o [guia](docs/guide.md#reprodução).
5. Registre commit, comandos, resultados, limitações e arquivos de evidência. Compare com a referência antes de atualizar qualquer expectativa. Preserve o frontend homologado e mantenha os ativos do case fora do ZIP. Recibos institucionais ficam em custódia privada. A publicação segue o aceite humano do candidato.

[Mapa para agentes](llms.txt) · [Tutoria e adaptação](docs/guide.md#tutoria) · [Revisão do candidato](review/RECYCLE.md)
