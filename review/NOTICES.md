# Avisos de dados fictícios

[Português](NOTICES.md) · [English](NOTICES.en.md)

A candidata parte de [7057dad](https://github.com/alexandreninja/agentic-marketing-data-hub/tree/7057dad8273c0e3d319cc2641230824343687811). Aguarda aceite visual.

Ao abrir o portfólio, feche o aviso com **Entendi, continuar**, com o X ou com Esc. Selecione **Explorar o dashboard**. A demonstração apresenta o aviso integral novamente. O link **Dados fictícios** permite reler o texto na tela de boas-vindas e depois de entrar no painel. No Hub, **Dados sintéticos** explica a base de exemplo da edição genérica.

Cada carregamento de documento inicia um aviso independente, inclusive ao abrir outra versão de idioma. A página não grava o aceite. Filtros, temas, layouts e navegação entre capítulos mantêm o aviso fechado.

| Experiência | PT · 1440 | PT · 390 | EN · 820 | EN · 390 |
| --- | --- | --- | --- | --- |
| Portfólio | ![Portfólio pt-1440](screenshots/notice-portal-pt-desktop.png) | ![Portfólio pt-390](screenshots/notice-portal-pt-mobile.png) | ![Portfólio en-820](screenshots/notice-portal-en-tablet.png) | ![Portfólio en-390](screenshots/notice-portal-en-mobile.png) |
| Demonstração | ![Demonstração pt-1440](screenshots/notice-dashboard-pt-desktop.png) | ![Demonstração pt-390](screenshots/notice-dashboard-pt-mobile.png) | ![Demonstração en-820](screenshots/notice-dashboard-en-tablet.png) | ![Demonstração en-390](screenshots/notice-dashboard-en-mobile.png) |
| Hub | ![Hub pt-1440](screenshots/notice-hub-pt-desktop.png) | ![Hub pt-390](screenshots/notice-hub-pt-mobile.png) | ![Hub en-820](screenshots/notice-hub-en-tablet.png) | ![Hub en-390](screenshots/notice-hub-en-mobile.png) |

Após o fechamento, confira a [abertura do portal](screenshots/opening-mobile.png) e as [boas-vindas no dashboard](screenshots/welcome.png).

O ícone vetorial, o título e o botão ficam centralizados. O texto integral usa alinhamento justificado e hifenização opcional para evitar espaços excessivos mesmo quando o navegador está offline. A última linha segue alinhada à esquerda.

## Verificação

O [teste dos avisos](../tests/notices.mjs) usa Chrome com Playwright sem rede. Verifica sete dimensões de 320 × 640 a 1440 × 900, incluindo 844 × 390 em paisagem, nos dois idiomas. Testa foco, toque emulado, teclado, reabertura, entrada e saída animadas e movimento reduzido. A [verificação de acessibilidade](experience.json) é automatizada.

```sh
npm run build
npm test
node tests/notices.mjs
node tests/reading.mjs
node tests/languages.mjs
node tests/browser-editions.mjs
node tests/motion.mjs
node tests/timeline.mjs
```
