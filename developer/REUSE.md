# DataBuilder · Developer Edition

Interface React com Tailwind CSS, componentes shadcn/ui, tipografia Inter e dados sintéticos reproduzíveis. O motor de cálculo em `data/model.mjs` roda tanto no navegador quanto na API Node.

## Executar e adaptar

```bash
npm ci
npm run build
npm test
npm start
```

Use Node 22.12 ou posterior e Python para o replay do SQLite nos testes. Abra `dist/developer/index.html` diretamente ou visite o [servidor local](http://127.0.0.1:8787/developer/). Use `npm run dev` ao editar a interface. As rotas de leitura estão descritas em [docs/API.md](docs/API.md).

- `developer/` contém a interface e os componentes. Edite os tokens em `developer/style.css`.
- `data/` contém geração, seleção, métricas e replay SQL. Os valores monetários são inteiros em centavos até a divisão final.
- `scripts/server.mjs` serve o painel e a API. `connectors/` e `infra/` são referências de integração.
- `tests/` cobre deduplicação, métricas, API e equivalência JavaScript–SQLite.

## Reutilização

A licença MIT em `LICENSE.txt` aplica-se ao código original desta distribuição. Os componentes shadcn/ui, React, Inter e demais dependências preservam seus próprios avisos em `THIRD-PARTY.txt` e no lockfile. O pacote contém a interface genérica e o motor compartilhado.

The source archive is the reuse artifact. It includes React source, the deterministic model, the synthetic generator, API and reference integrations. The generated HTML is the standalone demonstration. This package contains no institutional branding assets.
