// Router and page frame. Addresses are plain hashes: #lab-01, #lab-01-pause, #framework, #privacy.
import { h, fill, focusOn } from './lib/dom.js';
import { showSafeguard } from './components/pause.js';
import { SITE } from './config.js';
import { LABS } from '../labs/index.js';
import { createStore } from './lib/store.js';
import { lessonsOf } from './lib/completion.js';
import { siteHeader, siteFooter, lessonFooter } from './components/shell.js';
import { home } from './views/home.js';
import { overview } from './views/overview.js';
import { resources } from './views/resources.js';
import { feedback } from './views/feedback.js';
import { privacy } from './views/privacy.js';
import { framework } from './views/framework.js';
import { leaders } from './views/leaders.js';
import { lesson } from './views/lesson.js';
// The home page keeps the title written in index.html, which says what the site is for people searching.
const HOME_TITLE = document.title;

const app = document.getElementById('app'); let first = true;

const labs = await Promise.all(LABS.map(async ({ manifest, load }) => { const course = await load(); return { manifest, course, store: createStore(course) }; }));

function route() {
  const hash = location.hash.slice(1);
  if (!hash || ['home', 'pause', 'pause-s', 'real-concern', 'ecosystem'].includes(hash)) return { view: home({ labs }), lab: labs[0], scrollTo: hash && hash !== 'home' && hash };
  if (hash === 'privacy') return { view: privacy({ labs, refreshPage }), lab: labs[0] };
  if (hash === 'framework') return { view: framework(), lab: labs[0] };
  if (hash === 'leaders' || hash.startsWith('leaders-')) return { view: leaders({ lab: labs[0].manifest }), lab: labs[0], scrollTo: hash !== 'leaders' && hash };
  const entry = labs.find(l => hash === l.manifest.slug || hash.startsWith(l.manifest.slug + '-'));
  if (entry) {
    const { manifest: lab, course, store } = entry; const page = hash.slice(lab.slug.length + 1);
    const ctx = { lab, course, store, go: id => { location.hash = `${lab.slug}-${id}`; } };
    if (!page) return { view: overview(ctx), lab: entry };
    if (page === 'guidance') return { view: overview(ctx), lab: entry, scrollTo: hash };
    if (page === 'resources') return { view: resources(ctx), lab: entry };
    if (page === 'feedback') return { view: feedback(ctx), lab: entry };
    if (lessonsOf(course).some(l => l.id === page)) return { view: lesson(ctx, page), lab: entry };
  }
  return { lab: labs[0], view: { title: 'Page not found', main: [h('div.wrap.page.narrow', null, h('h1', null, 'That page is not here'), h('p', null, 'The link may be old. ', h('a', { href: '#home' }, 'Go to the home page')))] } };
}

function render(message) {
  document.querySelectorAll('dialog').forEach(d => d.remove());
  const { view, lab, scrollTo: anchor } = route();
  document.title = view.title ? `${view.title} | ${SITE.name}` : HOME_TITLE;
  if (view.course) fill(app, view.header, view.layout, lessonFooter(lab.manifest));
  else fill(app, siteHeader(lab.manifest, view.at), h('main', { id: 'main', tabindex: -1 }, message && h('div.wrap', null, h('p.notice', { role: 'status' }, message)), view.main), siteFooter(lab.manifest));
  if (message) { scrollTo(0, 0); focusOn(app.querySelector('main .notice')); }
  else if (anchor === 'pause-s') showSafeguard();
  else if (anchor) { const part = document.getElementById(anchor); const fold = part?.querySelector('.fold'); if (fold) fold.open = true; part?.scrollIntoView(); part?.querySelector('h2[tabindex], .fold>summary')?.focus({ preventScroll: true }); }
  else if (!first) { scrollTo(0, 0); const t = app.querySelector('h1'); t.tabIndex = -1; t.focus({ preventScroll: true }); }
  first = false;
}
const refreshPage = message => render(typeof message === 'string' ? message : undefined);

let news; // a message for the next page shown
addEventListener('hashchange', () => { render(news); news = undefined; });
// The same course can be open in two tabs. Each follows what the other saves, and clearing one clears both.
let later;
// Draws the page again with what the other tab saved, unless someone is typing or answering a question on it.
const follow = () => { if (document.querySelector('dialog[open]') || (document.hasFocus() && document.activeElement?.matches('input, textarea'))) return; const y = scrollY; render(); scrollTo(0, y); };
for (const { course, store } of labs) {
  addEventListener('storage', e => { if (e.key === null || e.key === course.storageKey) store.sync(); });
  addEventListener('pageshow', e => { if (e.persisted) store.sync(); });
  store.watch(what => { if (what === 'changed') { clearTimeout(later); later = setTimeout(follow, 300); } else if (what === 'cleared') { news = 'This device was cleared in another tab.'; if (location.hash === '#privacy') render(news), news = undefined; else location.hash = 'privacy'; } });
}
document.querySelector('.skip').addEventListener('click', e => { e.preventDefault(); document.getElementById('main').focus(); });
render();
