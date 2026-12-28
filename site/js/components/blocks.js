// Reading blocks, and the map from a block's type to the component that draws it.
import { h, rich, paragraphs, bullets } from '../lib/dom.js';
import { pauseDiagram, pauseCaption, pauseGate } from './pause.js';
import { concernPanel } from './concern.js';
import * as activities from './activities.js';
import { certificate } from './certificate-panel.js';

const sequence = items => h('ol.sequence', null, items.map(t => h('li', null, t)));
export const newTab = () => h('span.new-tab', null, ' (opens in a new tab)');

export const externalLink = (x, cls = 'btn') => h('a', { class: cls, href: x.url, target: '_blank', rel: 'noopener noreferrer' }, `Open ${x.name}`, newTab());
// The heading beside it already gives the name, so the picture stays silent.
export const externalLogo = x => x.logo && h('img.external-logo', { ...x.logo, alt: '' });
export const externalNote = x => h('p.quiet', null, `This takes you to ${x.host}, outside BLOOM Learning Labs. Use it only if your school's acceptable-use policy approves it, and never enter details of a real case.`);

const BLOCKS = {
  prose: b => h('div.block', null, b.title && h('h2', null, b.title), paragraphs(b.text), b.list && bullets(b.list), paragraphs(b.after)),
  statement: b => h('div.statement', null, h('p.statement-title', null, b.title), b.text && h('p', null, b.text)),
  compare: b => h('div.block.compare', null, b.columns.map(c => h('section', { class: c.stop ? 'is-stop' : null }, h('h2', null, c.title), bullets(c.items)))),
  terms: b => h('dl.block.terms', null, b.items.map(([t, d]) => h('div', null, h('dt', null, t), h('dd', null, d)))),
  outcomes: b => h('div.block', null, h('h2', null, b.title), h('ol.outcomes', null, b.items.map(t => h('li', null, t)))),
  steps: b => h('div.block', null, h('h2', null, b.title), b.items.map(s => h('section.step', { class: s.urgent ? 'is-urgent' : null }, h('span.step-letter', { 'aria-hidden': true }, s.letter),
    h('div', null, h('h3', null, s.title), paragraphs(s.text), s.list && bullets(s.list), paragraphs(s.after))))),
  uses: b => h('ol.block.uses', null, b.items.map(u => h('li', null, h('h2', null, u.title), h('p', null, u.text), u.prompt && h('figure.prompt', null, h('figcaption', null, 'Example prompt'), h('blockquote', null, u.prompt)), u.sequence && sequence(u.sequence), paragraphs(u.boundary)))),
  pause: (b, { course }) => h('div.block', null, pauseGate(course.pause, { jump: true }), pauseDiagram(course.pause, { level: 2 }), pauseCaption()),
  gate: (b, { course }) => h('div.block', null, h('h2', null, b.title), pauseGate(course.pause)),
  concern: (b, { course }) => concernPanel(course.concern, b),
  guidanceLink: (b, { course }) => h('div.block', null, h('p', null, `${b.text} `, h('a', { href: `#${course.slug}-guidance` }, 'See the national guidance this course follows'), '.')),
  debrief: b => h('div.block', null, h('h2', null, b.title), paragraphs(b.text)),
  external: (b, { course }) => h('aside.block.aside', null, externalLogo(course.external), h('h2', null, b.title), paragraphs(b.text), externalNote(course.external), h('p', null, externalLink(course.external))),
  // An optional next step, after the course. Nothing in it counts towards completion.
  invite: b => h('section.block.invite', { 'aria-labelledby': 'invite-title' }, h('h2', { id: 'invite-title' }, b.title), b.text.map(t => h('p', null, t)), h('div.actions', null, b.links.map(([href, label], i) => h('a.btn', { href, class: i ? null : 'btn-primary' }, label))), b.note && h('p.quiet', null, b.note)),
  certificate, ...activities,
};
export const drawBlock = (b, ctx) => {
  if (!BLOCKS[b.type]) throw new Error(`Unknown block type "${b.type}" in lesson "${ctx.lesson.id}"`);
  return BLOCKS[b.type](b, ctx);
};
