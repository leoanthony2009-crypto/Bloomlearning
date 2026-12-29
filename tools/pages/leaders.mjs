// Builds /leaders/: the page for school leaders at an address of its own, so it can be shared, bookmarked and found by
// search engines (they do not read addresses after a #). The words and layout come from the app's own page at /#leaders,
// read once in a browser, so the two cannot drift apart. Needs Playwright. Usage: node tools/pages/leaders.mjs,
// then node tools/pages/build.mjs to add the page to the site map. Run both again after changing site/leaders/content.js.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
import { page } from '../newsletter/build.mjs';
import { LEADERS as L } from '../../site/leaders/content.js';
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../site');
const { serve } = await import('../../tests/serve.mjs'); const { chromium } = createRequire(import.meta.url)('playwright');
const server = serve(4391), browser = await chromium.launch(), tab = await browser.newPage();
await tab.goto('http://localhost:4391/#leaders'); await tab.waitForSelector('main .leaders');
// Links inside the page keep working as they are. Links to the app and to files are given their full path.
const main = await tab.evaluate(() => { const m = document.querySelector('main').cloneNode(true);
  m.querySelectorAll('a[href]').forEach(a => { const to = a.getAttribute('href'); if (/^(mailto:|https?:|\/)/.test(to) || (to.startsWith('#leaders-') && m.querySelector(`[id="${to.slice(1)}"]`))) return; a.setAttribute('href', '/' + to); });
  return m.innerHTML; });
await browser.close(); server.close();
const description = 'For headteachers, DSLs and CPD leads in primary schools in England: check your school is ready, run a 45-minute staff session on AI in pastoral work, and follow it up. Free, with a checklist and facilitator guide to print.';
const html = page({ title: `${L.title}: run a staff session on AI in pastoral work`, description, url: '/leaders/', at: 'Leaders', main })
  .replace('</head>', `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebPage', name: L.title, description, url: 'https://www.bloomlearninglabs.co.uk/leaders/', inLanguage: 'en-GB', isPartOf: { '@type': 'WebSite', name: 'BLOOM Learning Labs', url: 'https://www.bloomlearninglabs.co.uk/' } }).replace(/</g, '\\u003c')}</script>\n</head>`);
fs.writeFileSync(path.join(root, 'leaders/index.html'), html); console.log('Leaders page written.');
