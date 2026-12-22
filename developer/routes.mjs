// The standalone server only serves the built Hub and the local read-only API.
export const prefix = '/';
const html = ['developer/index.html', 'text/html; charset=utf-8'];
export const staticFiles = new Map([
  ['', html], ['index.html', html], ['developer/', html], ['developer/index.html', html],
]);
