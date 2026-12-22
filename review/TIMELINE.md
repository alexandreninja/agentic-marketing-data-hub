# Linha do tempo e assinatura profissional

[Português](TIMELINE.md) · [English](TIMELINE.en.md)

[Ver a rolagem em vídeo · 20 s](timeline.webm) · [Testes](timeline.json) · [Capturas e integridade](timeline-capture.json) · [Referência daf82d1](https://github.com/alexandreninja/agentic-marketing-data-hub/tree/daf82d17255ad27a932167ee85e8f878e801a412)

A candidata aguarda aceite visual. O vídeo percorre os oito capítulos, volta ao terceiro e segue até o fim da página. As capturas usam o mesmo capítulo e as mesmas dimensões nas duas versões. Clique nas imagens para ampliar.

## Capítulo 5

| Tela | Antes · daf82d1 | Candidata |
| --- | --- | --- |
| 1440 × 900 | ![Capítulo 5 · 1440 × 900 · antes](screenshots/before/timeline-desktop.png) | ![Capítulo 5 · 1440 × 900 · agora](screenshots/timeline-desktop.png) |
| 820 × 1100 | ![Capítulo 5 · 820 × 1100 · antes](screenshots/before/timeline-tablet.png) | ![Capítulo 5 · 820 × 1100 · agora](screenshots/timeline-tablet.png) |
| 390 × 844 | ![Capítulo 5 · 390 × 844 · antes](screenshots/before/timeline-mobile.png) | ![Capítulo 5 · 390 × 844 · agora](screenshots/timeline-mobile.png) |
| 320 × 720 | ![Capítulo 5 · 320 × 720 · antes](screenshots/before/timeline-narrow.png) | ![Capítulo 5 · 320 × 720 · agora](screenshots/timeline-narrow.png) |

A barra indica a posição na página, de 0 a 100%. Cada marcador ocupa a fração de rolagem necessária para posicionar a seção 12 px abaixo do cabeçalho. Os três atos agrupam os capítulos 1–3, 4–6 e 7–8. Voltar na página também recua o destaque. Use Tab, as setas laterais, Home ou End para focar um capítulo e Enter para abri-lo. Esc fecha a dica.

### Como estimamos o tempo

Adotamos 200 palavras por minuto nos dois idiomas. A contagem inclui os títulos e parágrafos dos oito capítulos. Cada sequência de letras ou dígitos conta uma vez, incluindo hífens e apóstrofos internos. Navegação, figuras, notas opcionais e ferramentas ficam fora da conta.

| Idioma | Total de palavras | Tempo total | Restante no início do capítulo 5 |
| --- | ---: | ---: | ---: |
| PT | 909 | 5 min | 412 palavras · 3 min |
| EN | 886 | 5 min | 394 palavras · 2 min |

A cada mudança de layout, o portal mede onde termina cada palavra. Ao rolar, conta as palavras que ainda ficam abaixo da linha de leitura junto ao cabeçalho. Arredonda para cima, exibe “< 1 min” quando restam de 1 a 199 palavras e chega a zero ao fim do texto. O tempo pode chegar a zero antes de a página atingir 100%. A estimativa permanece estável com a página parada e não comprova leitura.

## Rodapé

| Tela | Antes · daf82d1 | Candidata |
| --- | --- | --- |
| 1440 × 900 | ![Rodapé · 1440 × 900 · antes](screenshots/before/signature-desktop.png) | ![Rodapé · 1440 × 900 · agora](screenshots/signature-desktop.png) |
| 820 × 1100 | ![Rodapé · 820 × 1100 · antes](screenshots/before/signature-tablet.png) | ![Rodapé · 820 × 1100 · agora](screenshots/signature-tablet.png) |
| 390 × 844 | ![Rodapé · 390 × 844 · antes](screenshots/before/signature-mobile.png) | ![Rodapé · 390 × 844 · agora](screenshots/signature-mobile.png) |
| 320 × 720 | ![Rodapé · 320 × 720 · antes](screenshots/before/signature-narrow.png) | ![Rodapé · 320 × 720 · agora](screenshots/signature-narrow.png) |

A largura disponível na assinatura determina se as quatro expressões ficam em uma linha, em dois pares ou em quatro linhas. Os separadores aparecem apenas entre expressões na mesma linha. A fotografia original conserva o SHA-256 registrado nos testes.

## Verificação local

Testamos 39 larguras por idioma entre 320 e 1440 px em Chrome com Playwright. Toque e rotação foram simulados. Dos 25 arquivos do manifesto, 23 mantiveram os mesmos hashes. Somente `index.html` e `index.en.html` mudaram. As evidências ficam fora da distribuição.

Para repetir a comparação, extraia o [artefato de referência](https://github.com/alexandreninja/agentic-marketing-data-hub/actions/runs/51102967300/artifacts/17565332714) em `../baseline` e use Chromium e FFmpeg do Playwright.

```sh
npm ci
npm run build
npm test
node tests/timeline.mjs
node tests/timeline-evidence.mjs ../baseline ../capture
```
