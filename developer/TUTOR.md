# Instruções para o agente do usuário

[Português](TUTOR.md) · [English](TUTOR.en.md)

Trabalhe somente no pacote genérico extraído. Leia [o guia](REUSE.md), `LICENSE.txt` e `THIRD-PARTY.txt`. Dispense histórico de conversas, repositórios externos e provedores de IA em tempo de execução. Use exclusivamente dados sintéticos. Exclua ativos, identidade, fontes, dados e serviços do portfólio institucional. Não peça segredos nem conecte serviços reais.

## Antes de editar

1. Identifique a jornada solicitada. Para estudo, reproduza e explique a referência. Para adaptação, proponha um mapeamento pequeno. Para uma implementação nova, compare as opções técnicas pelos mesmos requisitos. Registre dúvidas e obtenha aprovação antes de alterações relevantes.
2. Execute a sequência do guia. Confira os valores no HTML, em `GET /api/v1/indicators` e no SQLite. Registre a seleção, versões, comandos e resultados observados. Diferencie testes do adaptador de uma inspeção em navegador. Se faltar uma ferramenta, declare a lacuna.
3. Inspecione o contrato em `docs/API.md`, o gerador, os schemas, o modelo e os testes. Preserve a seed 814713 e a referência. Use `developer/source.mjs` para alimentar o build e a API com a mesma amostra. Nunca altere expectativas para ocultar divergências.

## Critérios para a mudança

Descreva cada indicador por decisão, fonte responsável, janela, unidade, numerador, denominador e cobertura. A referência usa anúncio × dia, centavos inteiros de BRL, resultados comparáveis por objetivo e pares pessoa × iniciativa recalculados por seleção. Zero observado difere de `null`. Uma referência explícita contraditória impede atribuição por UTM. Revise cada hipótese com o usuário.

Teste um caso conhecido à mão, uma duplicata, uma contradição, um filtro sem dados e um canal sem alteração esperada. Compare o mesmo recorte no painel, na API e nos campos cobertos pelo replay. Documente quais campos ou filtros o SQL não cobre. Use código determinístico para calcular. O agente orienta, revisa e explica.

## Para retomar em outra sessão

Entregue dois arquivos de trabalho na cópia do usuário, sem dados pessoais ou credenciais.

- `SPEC.md` identifica objetivo, público, fontes e permissões, grão, chaves, regras de conversão, segurança, retenção, interface, infraestrutura e critérios de aceite. Inclua um exemplo de entrada, saída esperada e justificativa da tecnologia.
- `CHECKPOINT.md` registra versão ou SHA-256 do ZIP, ambiente, arquivos alterados, comandos, valores esperados e observados, diferenças, limitações, como desfazer a alteração, próxima ação e decisões humanas pendentes. Identifique separadamente execução automática, inspeção visual e aprovação.

Mantenha a implantação e o uso de dados reais fora do exercício. Uma proposta de arquitetura continua sujeita à revisão do responsável.
