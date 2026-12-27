// Draws site/share.png, the picture shown when a link to the site is shared. Usage: node tools/build-share.mjs
import { chromium } from 'playwright'; import { fileURLToPath } from 'node:url'; import { serve } from '../tests/serve.mjs';
const server = serve(4391), browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto('http://localhost:4391/'); await page.waitForSelector('.stage .pause');
await page.evaluate(() => {
  const letters = [...document.querySelectorAll('.stage .pause-step .letter-block')]; const card = document.createElement('div'); card.className = 'stage';
  card.innerHTML = '<div class="pause" id="blocks"></div><p id="line">Learn where AI can help in school, and where your judgement comes first.</p><p id="who">Free professional learning for staff in primary schools in England</p>';
  const logo = new Image(); logo.src = 'logo.svg'; logo.id = 'mark'; card.prepend(logo); document.body.replaceChildren(card); letters.forEach(l => document.getElementById('blocks').append(l));
  const css = new CSSStyleSheet(); css.replaceSync(`body{background:#163047}.stage{width:1200px;height:630px;padding:52px 64px;display:grid;grid-template-rows:auto 1fr auto auto;box-sizing:border-box}#mark{width:372px;display:block}
    #blocks{display:grid!important;grid-template-columns:repeat(5,1fr);gap:18px;border:0;align-self:center;width:920px;--block-gap:#163047}#line{font:600 41px/1.18 'Source Serif 4';color:#fff;letter-spacing:-.01em;max-width:1010px}#who{margin-top:12px;font:400 25px/1.4 'Source Sans 3';color:#D5DDE2}`);
  document.adoptedStyleSheets = [css];
});
await page.evaluate(() => Promise.all([document.fonts.load("600 41px 'Source Serif 4'"), document.fonts.load("400 25px 'Source Sans 3'"), document.getElementById('mark').decode()]));
await page.screenshot({ path: fileURLToPath(new URL('../site/share.png', import.meta.url)) }); await browser.close(); server.close();
