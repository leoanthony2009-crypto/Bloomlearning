import { h } from '../lib/dom.js';

const phone = n => h('a.phone', { href: `tel:${n.replace(/\D/g, '')}` }, n);

const numbers = c => h('ul.concern-contacts', null, c.contacts.map(([who, list]) => h('li', null, h('span', null, who), list.map((n, i) => [i ? ' or ' : '', phone(n)]))));
// The first steps and the numbers, for the home page. The same approved words as the full panel.
export const concernBrief = c => h('section.concern', { id: 'real-concern', 'aria-labelledby': 'concern-title' }, h('h2', { id: 'concern-title', tabindex: '-1' }, c.title), h('ol', null, c.steps.map(t => h('li', null, t))), numbers(c));

// What to do, and who to call, when a concern about a child is real. The words come from the course manifest.
export const concernPanel = (c, { telling } = {}) => h('section.concern', { 'aria-label': 'What to do about a real concern' },
  c.draft && h('p.concern-draft', null, c.draft),
  h('h2', null, c.title), h('ol', null, c.steps.map(t => h('li', null, t))),
  telling && [h('h3', null, c.telling.title), h('ul', null, c.telling.items.map(t => h('li', null, t))),
    h('h3', null, c.colleague.title), h('p', null, `${c.colleague.text} `, phone(c.colleague.number), '.')],
  h('h3', null, c.place),
  numbers(c),
  h('p', null, c.duty), h('p.quiet', null, c.source, c.sourceLinks && [' Read ', c.sourceLinks.map((x, i) => [i ? ' and ' : '', h('a', { href: x.url, rel: 'noopener noreferrer' }, x.name)]), '.']), h('p', null, c.elsewhere));
