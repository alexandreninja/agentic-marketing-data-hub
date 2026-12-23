# The Hub at the start of Act III

[Português](HUB_SCROLLYTELLING.md) · [English](HUB_SCROLLYTELLING.en.md)

Local candidate based on `ea65505`, awaiting visual approval. A direct visit to `#chapter-7` shows the title and first layer. Scroll back to the end of chapter 6 to see the full entrance. Continue scrolling to read chapter 7.

- [hub.svg](../docs/visual/hub.svg) is the reference. The [grouped vector](../docs/visual/hub-camadas.svg) preserves the drawing and IDs with editor metadata removed. The [generator](../scripts/portal.mjs) localizes the description and prefixes IDs and references to preserve the `#hub` destination.
- [CSS](../portal/hub.css) stacks the title above the artwork in portrait, including on tablets. Wide landscape screens show them side by side. The [script](../portal/portal.js) shares the reading progress update cycle. The entrance starts at the bottom of the screen. The stage releases after 2.65 usable viewport heights. Each gesture uses a reversible sine curve. All temporary styles clear by 85% of the sequence.
- HTML contains the final frame. The illustration stays in normal flow without JavaScript, with reduced motion or below 480 px in height. No additional controls, dependencies or audiovisual content are included.
- Both READMEs use the [same still](screenshots/hub-identity.png) alongside the paragraph introducing the generic code. To regenerate after building, run `node scripts/hub-identity.mjs` and `node scripts/story.mjs`.

## Local reproduction

Use Node 22.12 or later, Python and Chromium available to Playwright. Set `BROWSER_PATH` to the installed Chrome executable if needed.

```sh
npm ci
npm run build
npm test
node scripts/story.mjs --check
node tests/hub-scene.mjs
python scripts/replay_sql.py
python scripts/check_links.py
npm run audit
npm start
```

Open [PT](http://127.0.0.1:8787/agentic-marketing-data-hub/#chapter-7) or [EN](http://127.0.0.1:8787/agentic-marketing-data-hub/index.en.html#chapter-7). The files in `dist` also work offline.

The scene test covers 12 PT and EN combinations. It compares the final desktop frame with the original vector in place, checks an intermediate position in both directions and verifies document height and release. The timeline test counts the existing transition paragraph in chapter 8. Navigation screenshots and review footage remain outside the distribution.
