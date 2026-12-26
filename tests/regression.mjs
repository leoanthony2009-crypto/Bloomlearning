// Whole-journey checks in a real browser. Usage: node tests/regression.mjs
// Nothing leaves the machine: the "live" cases answer for the live address from local files.
import { chromium } from 'playwright'; import fs from 'node:fs'; import { serve, respond } from './serve.mjs'; import * as F from './fixtures.mjs';
const PORT = 4300, BASE = `http://localhost:${PORT}/`, LIVE = 'https://bloomlearninglab.netlify.app/';
const server = serve(PORT), browser = await chromium.launch(); const log = []; const outDir = process.env.OUT || '/tmp/bloom-tests'; fs.mkdirSync(outDir, { recursive: true });
const ok = (name, cond, note = '') => { log.push({ name, pass: !!cond, note: String(note) }); console.log(cond ? 'PASS' : 'FAIL', name, cond ? '' : note); };

async function open({ seed, hash = '', live, api, blockStorage, register } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, acceptDownloads: true }); const page = await ctx.newPage(); const sent = [], errors = [];
  page.setDefaultTimeout(5000);
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => m.type() === 'error' && errors.push(m.text())); page.on('request', q => { if (q.method() === 'POST' || q.url().includes('/api/') || !(q.url().startsWith(BASE) || q.url().startsWith(LIVE) || /^(blob|data):/.test(q.url()))) sent.push({ url: q.url(), body: q.postData(), method: q.method() }); });
  if (live) await ctx.route('**/*', r => { const q = r.request(), u = new URL(q.url()); if (u.pathname.startsWith('/api/') || q.method() === 'POST') { const a = api?.(u, q); return a === 'fail' ? r.abort() : r.fulfill({ status: a?.status || 200, contentType: 'application/json', body: JSON.stringify(a?.json || {}) }); } const a = respond(q.url()); return r.fulfill(a); });
  // Registration is closed until the site names an operator and a contact. These cases open it with made-up ones.
  if (register) await ctx.route('**/js/config.js', r => r.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(new URL('../site/js/config.js', import.meta.url), 'utf8').replace("operator: '', contact: ''", "operator: 'Test Operator', contact: 'remove@example.org'") }));
  if (blockStorage) await page.addInitScript(() => Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('blocked', 'SecurityError'); } }));
  if (seed) await page.addInitScript(([k, v]) => { if (!sessionStorage.seeded) { localStorage.setItem(k, JSON.stringify(v)); sessionStorage.seeded = 1; } }, [F.KEY, seed]);
  await page.goto((live ? LIVE : BASE) + (hash.startsWith('/') ? hash.slice(1) : hash && '#' + hash)); await page.waitForSelector('h1');
  return { page, ctx, sent, errors, saved: () => page.evaluate(k => JSON.parse(localStorage.getItem(k)), F.KEY), btn: n => page.getByRole('button', { name: n }), link: n => page.getByRole('link', { name: n }), text: s => page.waitForFunction(x => document.body.innerText.includes(x), s, { timeout: 1500 }).then(() => true, () => false), h1: () => page.locator('h1').innerText() };
}
const suites = {
  async 'first visit and start'() {
    const t = await open(); ok('Home: one main action reads "Start learning"', await t.link('Start learning').count() === 1 && await t.link('Resume learning').count() === 0);
    ok('Home: nothing is asked for and nothing is sent', await t.page.locator('input:visible,textarea:visible').count() === 0 && t.sent.length === 0, JSON.stringify(t.sent));
    await t.link('Start learning').click(); await t.page.waitForFunction(() => document.querySelector('h1').textContent.includes('Welcome')); ok('Start opens lesson 1 without a name', true);
    ok('Focus moves to the new heading', await t.page.evaluate(() => document.activeElement.tagName) === 'H1');
    ok('Page title names the lesson', (await t.page.title()).startsWith('Welcome'));
    await t.btn('Complete and continue').click(); await t.page.waitForURL(/lab-01-opening/); ok('Lesson completion is saved', (await t.saved()).completed.welcome === true && await t.text('1 of 13'));
    await t.page.getByLabel(/first thought/).fill('A fictional thought'); await t.link('Back').click(); await t.page.waitForURL(/welcome/); ok('Back works; finished lesson offers "Continue"', await t.btn(/^Continue$/).count() === 1);
    await t.page.goto(BASE); await t.page.reload(); ok('Reload: Resume learning with true progress', await t.link('Resume learning').count() === 1 && await t.text('1 of 13 lessons completed. Next: Opening question'));
    await t.link('Resume learning').click(); await t.page.waitForURL(/opening/); ok('Resume opens the next unfinished lesson, with the note kept', await t.page.getByLabel(/first thought/).inputValue() === 'A fictional thought');
    ok('No script or security-policy errors', !t.errors.length, t.errors); await t.ctx.close();
  },
  async 'skipping and storage edits'() {
    const t = await open({ hash: 'lab-01-poui' });
    await t.btn('Skip for now').click(); await t.page.waitForURL(/humanai/); ok('Skipping the scenario does not mark it complete', !(await t.saved()).completed.poui);
    for (const id of ['quiz', 'commit']) { await t.page.goto(BASE + '#lab-01-' + id); await t.btn('Skip for now').click(); }
    await t.page.waitForURL(/cert/); ok('Jumping to the certificate shows what is left, not a certificate', await t.text('What is left to do') && await t.page.locator('#learner-name').count() === 0); await t.ctx.close();
    const all = F.ready.completed;
    for (const [name, seed] of [['every lesson ticked but no evidence', { ...F.ready, poui: {}, quiz: {}, commit: '' }], ['a critical item wrong', { ...F.ready, quiz: { ...F.right, 1: { pick: 0, revealed: true } } }], ['answers chosen but not checked', { ...F.ready, quiz: Object.fromEntries(Object.entries(F.right).map(([k, v]) => [k, { ...v, revealed: false }])) }], ['certificate ID added by hand', { completed: { ...all, cert: true }, credId: 'BLL01-ABCDEF', name: 'X Y' }], ['damaged values', { completed: 'yes', quiz: [1, 2], poui: 7, order: 'PAUSE', commit: {} }]]) {
      const u = await open({ seed, hash: 'lab-01-cert' }); ok(`Certificate stays locked: ${name}`, await u.text('What is left to do') && !u.errors.length, u.errors); await u.ctx.close();
    }
  },
  async 'PAUSE order and decision challenge'() {
    const t = await open({ hash: 'lab-01-pausesteps' }); const pick = l => t.page.locator(`[data-letter=${l}]`).click();
    await pick('P'); await pick('S'); ok('Wrong step explains and resets', await t.text('The next step was A')); for (const l of 'PAUSE') await pick(l); ok('Right order is confirmed', await t.text('All five in order.'));
    await t.page.goto(BASE + '#lab-01-humanai'); const row = n => t.page.locator('.classify-row').nth(n); await row(5).getByText('AI may assist').click(); ok('Wrong category gives the reason', (await row(5).innerText()).includes('Not quite: this is for people only, never AI.'));
    for (const n of [1, 3, 5, 7]) { await row(n).locator('.choice', { hasText: 'People only' }).click(); } ok('Every decision about a real child is right as "People only, never AI"', await t.text('4 right of 4 answered')); await row(0).locator('.choice', { hasText: 'People only' }).click(); ok('Wrong answer reads as a sentence', await t.text('Not quite: this is something AI may assist with.')); await t.ctx.close();
    const o = await open({ seed: { ...F.ready, hai: { 5: 'no', 7: 'human' } }, hash: 'lab-01-humanai' }); ok('Answers saved under the earlier three groups still count', await o.text('2 right of 2 answered')); await o.ctx.close();
  },
  async 'real concerns'() {
    const t = await open(); ok('Footer carries the copyright line', await t.text('© 2026 The Bloom Foundation')); ok('Home asks the safeguarding question before PAUSE', await t.text('Is a real child possibly at risk?'));
    for (const id of ['pausesteps', 'boundary']) { await t.page.goto(BASE + '#lab-01-' + id); ok(`Reporting duty, numbers and draft label shown: ${id}`, await t.text('must report it to the police') && await t.link('800-2014').getAttribute('href') === 'tel:8002014' && await t.text('awaiting local safeguarding approval')); }
    await t.page.goto(BASE + '#lab-01-pause'); ok('The question comes before the diagram', await t.page.evaluate(() => !!(document.querySelector('.pause-gate').compareDocumentPosition(document.querySelector('.pause')) & 4))); await t.ctx.close();
  },
  async 'fictional scenario'() {
    const t = await open({ hash: 'lab-01-poui' }); ok('Prepared, not live AI, is stated', await t.text('It is not live AI'));
    await t.btn('Compare with model thinking').click(); ok('Comparing needs an attempt first; focus goes to the field', await t.text('Write a sentence of your own first') && await t.page.evaluate(() => document.activeElement.id) === 'poui-1');
    await t.page.locator('#poui-1').fill('Kezia Thomas was late on 868-555-1234'); ok('Privacy nudge appears for a name and number', await t.text('This may include a name'));
    await t.page.locator('#poui-1').fill('The student has been late and quieter.'); ok('Privacy nudge clears', !(await t.text('This may include a name')));
    await t.btn('Compare with model thinking').click(); ok('Hint is optional: compare works without it', await t.text('We know only the observable changes'));
    await t.btn('Next prompt').click(); await t.btn('Show a hint').click(); ok('Hint shows on request', await t.text("Compare the colleague's sentence"));
    ok('The case stays on screen beside the prompt', await t.page.locator('.case').isVisible());
    for (let i = 2; i <= 5; i++) { await t.page.locator(`#poui-${i}`).fill('My fictional reasoning here.'); await t.btn('Compare with model thinking').click(); if (i < 5) await t.btn('Next prompt').click(); }
    ok('All five compared: Continue becomes the main action', await t.text('All five prompts compared') && await t.page.locator('.lesson-foot .btn-primary').count() === 1);
    await t.btn(/^Prompt 1,/).click(); await t.page.locator('#poui-1').fill('A revised note.'); await t.page.reload(); await t.btn(/^Prompt 1,/).click(); ok('Earlier note can be revised and survives reload', await t.page.locator('#poui-1').inputValue() === 'A revised note.'); await t.ctx.close();
  },
  async 'knowledge check and critical re-check'() {
    const t = await open({ hash: 'lab-01-quiz' }); await t.btn('Check my answer').click(); ok('Checking needs a choice', await t.text('Choose an answer first.'));
    const answer = async n => { await t.page.locator('.choice').nth(n).click(); await t.btn('Check my answer').click(); };
    await t.page.locator('.choice input').first().focus(); await t.page.keyboard.press('ArrowDown'); ok('Arrow keys move the choice', (await t.saved()).quiz[0].pick === 1); await t.btn('Check my answer').click();
    ok('Feedback explains, and the answer is then fixed', await t.text('Fictional scenarios for practice are appropriate') && await t.page.locator('.choice input').first().isDisabled());
    await t.btn('Next question').click(); ok('Q2 gives no clue before it is checked', await t.text('Question 2 of 5') && !/critical|privacy/i.test(await t.page.locator('main').innerText())); await answer(0); ok('A missed critical question says it can be answered again', await t.text('Critical privacy item') && await t.text('You can answer it again from your results')); await t.btn('Next question').click(); await answer(0); await t.btn('Next question').click(); ok('Contacts wait until the disclosure question is checked', await t.page.locator('.concern').count() === 0); await answer(2); ok('Then they are shown', await t.page.locator('.concern').count() === 1); await t.page.reload(); ok('Reload keeps checked answers and opens the next question', await t.text('Question 5 of 5')); await answer(2);
    await t.btn('See my results').click(); await t.page.waitForURL(/results/); ok('Results: 3 of 5, Q2 to re-check, 80% described as recommended', await t.text('3 of 5') && await t.text('Re-check needed') && await t.text('The recommended standard is 80%') && await t.text('P is Protect privacy.'));
    await t.btn('Re-check the critical question').click(); await t.page.waitForURL(/quiz/); const q = (await t.saved()).quiz; ok('Re-check reopens only the missed critical item', !q[1] && q[2].pick === 0 && q[3] && await t.text('Question 2 of 5'));
    await answer(1); await t.btn('See my results').click(); await t.page.waitForURL(/results/); ok('Passing the re-check meets the rule at 4 of 5', await t.text('4 of 5') && await t.btn('Complete and continue').count() === 1); await t.ctx.close();
  },
  async 'resuming with a question to answer again'() {
    const t = await open({ seed: { ...F.ready, screen: 'quiz', quiz: { ...F.right, 1: { pick: 0, revealed: true } } } }); ok('Home says a question needs answering again', await t.text('One question needs answering again.')); await t.link('Resume learning').click(); await t.page.waitForURL(/results/); ok('Resume opens the results, with the way to answer again', await t.btn('Re-check the critical question').count() === 1); await t.ctx.close();
  },
  async 'certificate, badge and local record'() {
    const t = await open({ seed: { ...F.ready, name: '' }, hash: 'lab-01-cert' }); ok('Name is asked for only now', await t.text('Name for your certificate'));
    await t.btn('Make my certificate').click(); ok('Empty name is explained', await t.text('Enter your name as you want it to appear.'));
    await t.page.locator('#learner-name').fill('Test Educátor'); await t.btn('Make my certificate').click(); await t.page.waitForSelector('.certificate-art'); const s = await t.saved(); ok('Certificate made on the device: 13 of 13', s.credId === 'BLL01-L0001' && await t.text('13 of 13'));
    ok('Making it sends nothing', t.sent.length === 0, JSON.stringify(t.sent));
    let [d] = await Promise.all([t.page.waitForEvent('download', { timeout: 15000 }), t.btn('Download certificate (PDF)').click()]); await d.saveAs(`${outDir}/certificate-local.pdf`); ok('Certificate PDF downloads', fs.readFileSync(`${outDir}/certificate-local.pdf`).subarray(0, 5).toString() === '%PDF-', d.suggestedFilename());
    [d] = await Promise.all([t.page.waitForEvent('download'), t.btn('Download badge (PNG)').click()]); await d.saveAs(`${outDir}/badge.png`); ok('Badge PNG downloads', fs.statSync(`${outDir}/badge.png`).size > 5000);
    const art = await t.page.locator('.certificate-art').innerHTML(); ok('An unregistered certificate shows no ID', art.includes('Not registered online') && !art.includes('L0001') && !d.suggestedFilename().includes('L0001')); ok('Registration is not offered without an operator and contact', await t.btn('Register my certificate').count() === 0 && await t.page.locator('.disclosure').count() === 0);
    const g = await open({ seed: F.made, hash: 'lab-01-cert', register: true }); await g.page.locator('.disclosure summary').click(); await g.btn('Register my certificate').click(); ok('Off the live site, registering sends nothing', await g.text('Nothing was sent.') && g.sent.length === 0); await g.ctx.close();
    await t.page.reload(); await t.page.waitForSelector('.certificate-art'); ok('Issue date and ID stay the same after reload', (await t.saved()).issuedOn === s.issuedOn && (await t.saved()).credId === s.credId); ok('No script or security-policy errors', !t.errors.length, t.errors); await t.ctx.close();
  },
  async 'registering on the live address (simulated)'() {
    const t = await open({ seed: F.made, hash: 'lab-01-cert', live: true, register: true, api: () => ({ json: { id: 'BLL01-ABC234' } }) }); await t.page.waitForSelector('.certificate-art'); ok('Arriving at a finished certificate sends nothing', t.sent.length === 0, JSON.stringify(t.sent));
    await t.page.locator('.disclosure summary').click(); ok('Fields, recipient, visibility and removal contact shown before the button', await t.text('Your name as printed, and the issue date') && await t.text('Test Operator') && await t.text('Anyone who has your credential ID') && await t.text('Contact remove@example.org'));
    await t.btn('Register my certificate').click(); await t.page.getByText('Registered online').waitFor(); ok('Registering sends name and date only', t.sent.length === 1 && t.sent[0].body === JSON.stringify({ name: 'Test Educator', date: '26 December 2026' }), JSON.stringify(t.sent));
    const [d] = await Promise.all([t.page.waitForEvent('download', { timeout: 15000 }), t.btn('Download certificate (PDF)').click()]); await d.saveAs(`${outDir}/certificate-registered.pdf`); ok('QR code is made on the page, with no outside request', t.sent.length === 1); await t.ctx.close();
    const f = await open({ seed: F.made, hash: 'lab-01-cert', live: true, register: true, api: () => 'fail' }); await f.page.locator('.disclosure summary').click(); await f.btn('Register my certificate').click(); await f.page.getByText('Registration did not go through').waitFor(); ok('Failed registration keeps the local certificate', (await f.saved()).credId === 'BLL01-L0001'); await f.ctx.close();
    const o = await open({ seed: { ...F.ready, credId: 'BLL01-XYZ789' }, hash: 'lab-01-cert', live: true }); ok('Certificate registered under the first release still opens', await o.text('Registered online') && (await o.saved()).credId === 'BLL01-XYZ789' && o.sent.length === 0); await o.ctx.close();
    const v = await open({ hash: '/verify?id=BLL01-ABC234', live: true, api: () => ({ json: { found: true, id: 'BLL01-ABC234', status: 'valid', recipient: 'Test Educator', course: 'Exploring AI as a Pastoral Resource', courseCode: 'BRFS-AI-PAST-01 v1.0', issueDate: '26 December 2026', issuer: 'BLOOM Learning Labs' } }) }); await v.page.getByText('This certificate is registered').waitFor(); ok('Verification page shows a registered record', await v.text('Test Educator')); await v.ctx.close();
    const n = await open({ hash: '/verify?id=BLL01-L0001', live: true }); ok('Verification page explains local certificates', await n.text('Not registered online') && !n.sent.length); await n.ctx.close();
  },
  async 'lesson list'() {
    const p = await open({ seed: F.midway, hash: 'lab-01-pause' }); const toggle = p.page.locator('.nav-toggle'), side = p.page.locator('.course-side');
    ok('Lesson list is open beside the lesson', await side.isVisible() && await toggle.getAttribute('aria-expanded') === 'true'); await toggle.click(); ok('It can be folded away', !await side.isVisible() && await toggle.getAttribute('aria-expanded') === 'false'); await toggle.click(); ok('And opened again', await side.isVisible());
    await p.page.goto(BASE + '#home'); ok('The catalogue shows the course and its true progress', await p.page.locator('.entry').count() === 1 && await p.page.locator('.path-bar .on').count() === 6); await p.ctx.close();
  },
  async 'feedback'() {
    const p = await open({ seed: F.made, hash: 'lab-01-feedback' }); await p.btn('Send feedback').click(); ok('Rating is needed before sending', await p.text('Choose a rating from 1 to 5 first.')); ok('The error summary takes focus, marks the page title and leads to the field', await p.page.evaluate(() => document.activeElement.className === 'error-summary' && document.title.startsWith('Error: '))); await p.page.locator('.error-summary button').click(); ok('Its link reaches the rating', await p.page.evaluate(() => document.activeElement.type === 'radio')); await p.page.getByText('4 Very good').click(); ok('Choosing a rating clears the error', await p.page.evaluate(() => !document.querySelector('.error-summary') && !document.title.startsWith('Error: '))); await p.btn('Send feedback').click(); ok('Off the live site, feedback sends nothing', await p.text('Nothing was sent.') && !p.sent.length); await p.ctx.close();
    const t = await open({ seed: F.made, hash: 'lab-01-feedback', live: true }); ok('What is sent is shown before the button', await t.text('Not your name, answers or certificate ID'));
    await t.page.getByText('4 Very good').click(); await t.page.getByText('Knowledge check', { exact: true }).click(); await t.page.locator('#fb-text').fill('Fictional test comment'); await t.btn('Send feedback').click(); await t.page.getByText('Your feedback was sent').waitFor();
    const f = Object.fromEntries(new URLSearchParams(t.sent[0].body)); ok('Exact fields sent, with no name or certificate ID', JSON.stringify(Object.keys(f)) === '["form-name","stars","useful","text","course"]', JSON.stringify(f)); await t.ctx.close();
    const x = await open({ seed: F.made, hash: 'lab-01-feedback', live: true, api: () => 'fail' }); await x.page.getByText('5 Excellent').click(); await x.btn('Send feedback').click(); await x.page.getByText('was not sent').waitFor(); ok('Failed feedback says so and keeps the draft', (await x.saved()).rating.stars === 5 && !(await x.saved()).rating.sent); await x.ctx.close();
  },
  async 'earlier progress, clearing and blocked storage'() {
    const old = { ...F.midway, name: 'Test Educator', screen: 'pausepa', completed: { welcome: true, opening: true, aican: true, aicannot: true, pause: true, pausepa: true } };
    const t = await open({ seed: old }); ok('First-release progress is carried over', await t.text('4 of 13 lessons completed. Next: PAUSE step by step'), await t.page.locator('.start-note').innerText()); await t.page.goto(BASE + '#privacy'); await t.btn('Clear my progress').click(); await t.btn('Keep my progress').click(); ok('Clearing asks first; cancelling keeps everything', (await t.saved()).name === 'Test Educator');
    await t.btn('Clear my progress').click(); await t.btn('Clear everything').click(); ok('Confirmed clear removes every key', await t.page.evaluate(() => localStorage.length) === 0 && await t.text('Everything has been cleared')); await t.page.goto(BASE); await t.page.reload(); ok('After clearing, home offers "Start learning"', await t.link('Start learning').count() === 1); await t.ctx.close();
    const b = await open({ blockStorage: true, hash: 'lab-01-welcome' }); await b.btn('Complete and continue').click(); await b.page.waitForURL(/opening/); ok('Blocked storage: course still runs and says progress will not be saved', await b.text('Your progress cannot be saved') && await b.text('1 of 13') && !b.errors.length, b.errors); await b.ctx.close();
  },
  async 'poster, handout and links'() {
    const t = await open({ hash: 'lab-01-resources' }); for (const [n, f] of [['Download the PAUSE poster', 'poster'], ['Download the handout', 'handout']]) { const [d] = await Promise.all([t.page.waitForEvent('download'), t.link(n).click()]); await d.saveAs(`${outDir}/${f}.pdf`); ok(`${f} PDF downloads`, fs.statSync(`${outDir}/${f}.pdf`).size > 10000); }
    const x = t.page.locator('a[target=_blank]'); ok('POUI GPT link is labelled, external and policy-noted', await x.getAttribute('rel') === 'noopener noreferrer' && (await x.innerText()).includes('new tab') && await t.text('acceptable-use policy approves it'));
    await t.page.goto(BASE + '#lab-99'); ok('Unknown address gives a way back', await t.text('That page is not here')); await t.ctx.close();
    const m = await open({ hash: 'lab-01-pause' }); await m.page.setViewportSize({ width: 375, height: 812 }); await m.btn('Lessons').click(); ok('Mobile lesson list opens as a labelled dialog', await m.page.getByRole('dialog', { name: 'Lesson list' }).isVisible()); await m.page.keyboard.press('Escape'); ok('Escape closes it and focus returns', await m.page.evaluate(() => document.activeElement.textContent) === 'Lessons');
    await m.btn('Lessons').click(); await m.page.getByRole('dialog').getByText('Welcome', { exact: true }).click(); await m.page.getByRole('dialog').getByRole('link', { name: /Welcome & course/ }).click(); await m.page.waitForURL(/welcome/); ok('Choosing a lesson closes the list and opens it', await m.page.getByRole('dialog').count() === 0); await m.ctx.close();
  },
  async 'keyboard, enlarged text and preloading'() {
    const t = await open(); const listed = await t.page.evaluate(() => [...document.querySelectorAll('link[rel=modulepreload]')].map(l => l.href).sort().join()); const loaded = await t.page.evaluate(() => [...new Set(performance.getEntriesByType('resource').map(r => r.name).filter(n => n.endsWith('.js') && !n.endsWith('/app.js')))].sort().join());
    ok('Every module the first page needs is preloaded, and no more', listed === loaded, `${listed}\n${loaded}`);
    const key = k => t.page.keyboard.press(k), at = () => t.page.evaluate(() => document.activeElement.textContent.trim()); const tabTo = async re => { for (let i = 0; i < 40; i++) { await key('Tab'); if (re.test(await at())) return true; } return false; };
    await key('Tab'); ok('First Tab reaches "Skip to content"', await at() === 'Skip to content'); ok('Start, complete a lesson and move on with the keyboard alone', await tabTo(/^Start learning$/) && (await key('Enter'), await t.page.waitForURL(/welcome/), await tabTo(/^Complete and continue$/)) && (await key('Enter'), await t.page.waitForURL(/opening/), true));
    // The browser's own text-size setting, which the em-based breakpoints also follow.
    const cdp = await t.ctx.newCDPSession(t.page); await cdp.send('Page.enable'); await cdp.send('Page.setFontSizes', { fontSizes: { standard: 32, fixed: 26 } });
    for (const hash of ['', 'lab-01', 'lab-01-poui', 'lab-01-quiz', 'lab-01-cert', 'privacy']) { await t.page.goto(BASE + '#' + hash); await t.page.reload(); await t.page.waitForSelector('h1'); const m = await t.page.evaluate(() => [document.documentElement.scrollWidth - innerWidth, getComputedStyle(document.documentElement).fontSize]); ok(`Text at 200%: no sideways scrolling on ${hash || 'home'}`, m[0] <= 0 && parseFloat(m[1]) >= 32, m); } await t.ctx.close();
  },
};
await Promise.all(Object.entries(suites).map(async ([n, f]) => { try { await f(); } catch (e) { ok(`${n}: ran to the end`, false, e.message.split('\n').slice(0, 4).join(' ')); } }));
await browser.close(); server.close(); const bad = log.filter(l => !l.pass).length; console.log(`\n${log.length - bad} passed, ${bad} failed`); fs.writeFileSync(`${outDir}/results.json`, JSON.stringify(log, null, 1)); process.exitCode = bad ? 1 : 0;
