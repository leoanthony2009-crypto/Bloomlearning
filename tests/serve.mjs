// Serves site/ the way Netlify does for these tests: same security headers, same /verify rewrite, gzip.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { fileURLToPath } from 'node:url';
export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const csp = fs.readFileSync(path.join(root, 'netlify.toml'), 'utf8').match(/Content-Security-Policy = "(.*)"/)[1];
const types = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.pdf': 'application/pdf' };
export function respond(url) {
  let p = decodeURIComponent(new URL(url, 'http://x').pathname); if (p === '/') p = '/index.html'; if (p === '/verify') p = '/verify.html'; if (p.endsWith('/')) p += 'index.html';
  const f = path.join(root, 'site', path.normalize(p)); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return { status: 404, headers: {}, body: Buffer.from('not found') };
  return { status: 200, headers: { 'content-type': types[path.extname(f)] || 'text/plain', 'content-security-policy': csp }, body: fs.readFileSync(f) };
}
export const serve = port => http.createServer((q, r) => { const a = respond(q.url); const zip = /javascript|css|html|svg|ttf/.test(a.headers['content-type'] || ''); if (zip) a.headers['content-encoding'] = 'gzip'; r.writeHead(a.status, a.headers); r.end(zip ? zlib.gzipSync(a.body) : a.body); }).listen(port);
