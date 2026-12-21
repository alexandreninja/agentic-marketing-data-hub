import {fileURLToPath} from 'node:url';
import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import {viteSingleFile} from 'vite-plugin-singlefile';
import {generate} from '../data/generate.mjs';

const snapshot = JSON.stringify(generate()).replaceAll('<', '\\u003c');
const root = fileURLToPath(new URL('./', import.meta.url));

export default defineConfig({
  root,
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'inline-synthetic-snapshot',
      transformIndexHtml(html) {
        return html.replace('<!-- SNAPSHOT -->',
          '<script id="synthetic-data" type="application/json">' + snapshot + '</script>');
      },
    },
    viteSingleFile(),
  ],
  build: {
    outDir: fileURLToPath(new URL('../dist/developer/', import.meta.url)),
    emptyOutDir: true,
    sourcemap: false,
  },
});
