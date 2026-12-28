import { h } from '../lib/dom.js';
import { LEADERS as L } from '../../leaders/content.js';
import { SITE } from '../config.js';
import { downloadHref } from './resources.js';

const part = (title, ...body) => h('section.ov-part', null, h('h2', null, title), h('div.ov-body', null, body));
const dl = d => h('p', null, h('a.btn', { href: `leaders/${d.file}`, download: d.file }, d.label), ' ', h('span.quiet', null, d.format));

// A page for the people who will run a staff session. It asks for nothing and records nothing.
export function leaders({ lab }) {
  const total = L.plan.steps.reduce((n, s) => n + s.minutes, 0);
  const links = [[`#${lab.slug}`, `${lab.number}: ${lab.title}`], ...lab.downloads.map(d => [downloadHref(lab, d), `${d.title} (${d.format})`]), ['#framework', 'The BLOOM Learning Framework'], ['newsletter/', 'The newsletter']];
  return { title: L.title, at: 'leaders', main: [
    h('section.course-top', null, h('div.wrap', null, h('div.course-intro', null, h('div', null, h('p.course-id', null, `${lab.number}, version ${lab.version.slice(1)}`), h('h1', null, L.title), h('p.lead', null, L.lead))))),
    h('div.wrap.overview.leaders', null,
      part('Where this fits', L.fits.map(t => h('p', null, t))),
      part(L.plan.title, h('p', null, L.plan.note),
        h('table.plan', null, h('caption.sr-only', null, `Session plan, ${total} minutes in all`), h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Minutes'), h('th', { scope: 'col' }, 'Part'), h('th', { scope: 'col' }, 'What happens'))),
          h('tbody', null, L.plan.steps.map(s => h('tr', null, h('td', null, s.minutes), h('th', { scope: 'row' }, s.name), h('td', null, s.text)))),
          h('tfoot', null, h('tr', null, h('td', null, total), h('th', { scope: 'row' }, 'Total'), h('td', null, L.plan.after)))),
        dl(L.downloads[1])),
      part(L.checklist.title, h('p', null, L.checklist.lead),
        h('div.ready', null, L.checklist.groups.map(g => h('section', null, h('h3', null, g.name), h('ul', null, g.items.map(t => h('li', null, t)))))),
        h('p.quiet', null, L.checklist.note), dl(L.downloads[0])),
      part(L.followUp.title, h('p', null, L.followUp.lead), h('ol.follow', null, L.followUp.questions.map(q => h('li', null, q))), h('p.quiet', null, L.followUp.note)),
      part('What to hand out', h('ul.plain-links', null, links.map(([href, label]) => h('li', null, h('a', { href }, label))))),
      SITE.contact && part(L.workshop.title, h('p', null, L.workshop.text), h('p', null, h('a.btn', { href: `mailto:${SITE.contact}?subject=${encodeURIComponent(L.workshop.subject)}` }, `Email ${SITE.contact}`)), h('p.quiet', null, L.workshop.privacy))),
  ] };
}
