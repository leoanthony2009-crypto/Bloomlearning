import { h } from '../lib/dom.js';
import { LEADERS as L } from '../../leaders/content.js';
import { SITE } from '../config.js';
import { downloadHref } from './resources.js';

// Which parts sit on a band of colour, so the page is not one long ivory sheet.
const BANDS = { ready: '.band.band-teal', session: '.band', workshop: '.band.band-sand' };
// Each part has an address (#leaders-session and so on), so the route at the top of the page can jump to it.
const part = (id, title, ...body) => h(`section.ov-part${BANDS[id] || ''}`, { id: `leaders-${id}` }, h('h2', { tabindex: -1 }, title), h('div.ov-body', null, body));
const dl = d => h('p.get', null, h('a.btn', { href: `leaders/${d.file}`, download: d.file }, d.label), h('span.quiet', null, d.format));
// The tables keep their meaning for a screen reader when a narrow screen lays the rows out as blocks.
const cell = (tag, role, attrs, ...body) => h(tag, { role, ...attrs }, body);

// A page for the people who will run a staff session. It asks for nothing and records nothing.
export function leaders({ lab }) {
  const steps = L.plan.steps; const total = steps.reduce((n, s) => n + s.minutes, 0);
  let at = 0; const starts = steps.map(s => { const from = at; at += s.minutes; return from; });
  const [checklist, guide] = L.downloads;
  const files = [...lab.downloads.map(d => ({ href: downloadHref(lab, d), file: d.file, name: d.title, text: d.text, format: d.format })),
    { href: `leaders/${checklist.file}`, file: checklist.file, name: 'Readiness checklist', text: L.checklist.sheet, format: checklist.format },
    { href: `leaders/${guide.file}`, file: guide.file, name: 'Facilitator guide', text: L.plan.sheet, format: guide.format }];
  const route = [['#leaders-ready', L.checklist.title, L.route[0]], ['#leaders-session', L.plan.title, L.route[1]], [`#${lab.slug}`, lab.title, L.route[2]], ['#leaders-follow', L.followUp.title, L.route[3]]];
  return { title: L.title, at: 'leaders', main: [
    h('section.course-top', null, h('div.wrap', null, h('div.course-intro.leaders-top', null,
      h('div', null, h('p.course-id', null, `${lab.number}, version ${lab.version.slice(1)}`), h('h1', null, L.title), h('p.lead', null, L.lead)),
      h('nav.route', { 'aria-label': 'On this page, in order' }, h('ol', null, route.map(([href, name, note]) => h('li', null, h('a', { href }, name), h('span', null, note)))))))),
    h('div.wrap.overview.leaders', null,
      h('section.ov-part', null, h('h2', null, 'Where this fits'), h('div.fits', null, L.fits.map(t => h('p', null, t)))),
      part('ready', L.checklist.title, h('div.with-rail', null,
        h('div', null, h('p', null, L.checklist.lead),
          h('table.ready', { role: 'table' }, h('caption.sr-only', null, 'Readiness checklist: five areas and what should be true in each'),
            h('thead', { role: 'rowgroup' }, h('tr', { role: 'row' }, cell('th', 'columnheader', { scope: 'col' }, 'Area'), cell('th', 'columnheader', { scope: 'col' }, 'What should be true'))),
            h('tbody', { role: 'rowgroup' }, L.checklist.groups.map(g => h('tr', { role: 'row' }, cell('th', 'rowheader', { scope: 'row' }, g.name), cell('td', 'cell', null, h('ul', null, g.items.map(t => h('li', null, t))))))))),
        h('aside.rail', { 'aria-label': 'The checklist to print' }, dl(checklist), h('p.quiet', null, L.checklist.note)))),
      part('session', L.plan.title, h('p.ground-rule', null, L.plan.note), dl(guide),
        h('div.timeline', { 'aria-hidden': 'true' }, h('div.timeline-bar', null, steps.map((s, i) => h(`span.m${s.minutes}`, null, i + 1))), h('div.timeline-ticks', null, [...starts, total].map((m, i) => h(i < steps.length ? `span.m${steps[i].minutes}` : 'span.end', null, m)))),
        h('table.plan', { role: 'table' }, h('caption.sr-only', null, `Session plan: six parts, ${total} minutes in all`),
          h('thead', { role: 'rowgroup' }, h('tr', { role: 'row' }, ['No.', 'Part', 'Minutes', 'What happens'].map(t => cell('th', 'columnheader', { scope: 'col' }, t)))),
          h('tbody', { role: 'rowgroup' }, steps.map((s, i) => h('tr', { role: 'row' }, cell('td.no', 'cell', null, i + 1), cell('th', 'rowheader', { scope: 'row' }, s.name), cell('td.min', 'cell', null, s.minutes, h('span.sr-only', null, ` minutes, starting at minute ${starts[i]}`)),
            cell('td', 'cell', null, s.text, s.link && [' ', h('a', { href: s.link[0] === 'poster' ? files[0].href : `#${lab.slug}-${s.link[0]}` }, s.link[1])])))),
          h('tfoot', { role: 'rowgroup' }, h('tr', { role: 'row' }, cell('td.no', 'cell', null), cell('th', 'rowheader', { scope: 'row' }, 'Total'), cell('td.min', 'cell', null, total, h('span.sr-only', null, ' minutes')), cell('td', 'cell', null)))),
        h('p', null, L.plan.after)),
      h('div.ov-pair.leaders-pair', null,
        part('follow', L.followUp.title, h('p', null, L.followUp.lead), h('ol.follow', null, L.followUp.questions.map(q => h('li', null, q))), h('p.quiet', null, L.followUp.note)),
        part('handouts', 'What to hand out',
          h('table.files', { role: 'table' }, h('caption.sr-only', null, 'Files to print or share'),
            h('thead', { role: 'rowgroup' }, h('tr', { role: 'row' }, ['File', 'What it is', 'Format'].map(t => cell('th', 'columnheader', { scope: 'col' }, t)))),
            h('tbody', { role: 'rowgroup' }, files.map(f => h('tr', { role: 'row' }, cell('th', 'rowheader', { scope: 'row' }, h('a', { href: f.href, download: f.file }, f.name)), cell('td', 'cell', null, f.text), cell('td.quiet', 'cell', null, f.format))))),
          h('p.also', null, 'Also on this site: ', h('a', { href: `#${lab.slug}` }, `${lab.number}: ${lab.title}`), ', ', h('a', { href: '#framework' }, 'the BLOOM Learning Framework'), ' and ', h('a', { href: 'newsletter/' }, 'the newsletter'), '.'))),
      SITE.contact && part('workshop', L.workshop.title, h('p', null, L.workshop.text), h('p', null, h('a.btn', { href: `mailto:${SITE.contact}?subject=${encodeURIComponent(L.workshop.subject)}` }, `Email ${SITE.contact}`)), h('p.quiet', null, L.workshop.privacy))),
  ] };
}
