// Prints the poster and handout to tagged A4 PDFs and makes their web previews.
// Usage: node tools/build-pdfs.mjs   (needs Playwright with Chromium)
import { chromium } from 'playwright'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), out = path.join(root, 'site/labs/lab-01/downloads');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const server = http.createServer((q, r) => { const f = path.join(root, path.normalize(decodeURIComponent(q.url))); if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(4377);
const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: 794, height: 1123 } });
const leaders = path.join(root, 'site/leaders');
const JOBS = [['poster', out, 'BLOOM-PAUSE-poster.pdf', true], ['handout', out, 'BLOOM-PAUSE-handout.pdf', true],
  ['checklist', leaders, 'BLOOM-Lab-01-readiness-checklist.pdf', false], ['facilitator', leaders, 'BLOOM-Lab-01-facilitator-guide.pdf', false]];
for (const [name, dir, file, preview] of JOBS) {
  await page.goto(`http://localhost:4377/tools/print/${name}.html`); await page.waitForSelector('[data-ready]'); await page.evaluate(() => document.fonts.ready);
  const over = await page.evaluate(() => { return Math.max(...[...document.querySelectorAll('.sheet')].map(s => s.scrollHeight - s.clientHeight)); }); if (over > 1) throw new Error(`${name} overflows one page by ${over}px`);
  await page.pdf({ path: path.join(dir, file), format: 'A4', printBackground: true, tagged: true, outline: true });
  if (!preview) continue;
  const png = (await page.screenshot()).toString('base64');
  const webp = await page.evaluate(async src => { const i = new Image(); i.src = src; await i.decode(); const c = document.createElement('canvas'); c.width = 420; c.height = 594; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(i, 0, 0, 420, 594); return c.toDataURL('image/webp', 0.82).split(',')[1]; }, `data:image/png;base64,${png}`);
  fs.writeFileSync(path.join(out, `${name}.webp`), Buffer.from(webp, 'base64'));
}
await browser.close(); server.close();
