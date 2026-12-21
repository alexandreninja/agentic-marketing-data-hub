import {queryApi} from '../scripts/server.mjs';

const routes = new Map([
  ['marketing_indicators', ['indicators', new Set(['platform', 'start', 'end'])]],
  ['marketing_coverage', ['coverage', new Set()]],
]);
export function dispatch(name, args = {}) {
  const tool = routes.get(name);
  if (!tool) throw new Error('Unknown tool');
  const [route, keys] = tool;
  const entries = Object.entries(args);
  if (entries.some(([key, value]) => !keys.has(key) || typeof value !== 'string')) {
    throw new Error('Unsupported tool arguments');
  }
  const url = new URL('http://localhost/api/v1/' + route);
  url.search = new URLSearchParams(entries);
  const {status, body} = queryApi(url);
  return {isError: status >= 400, content: [{type: 'text', text: JSON.stringify(body)}]};
}
