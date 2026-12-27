import { h } from '../lib/dom.js';
import { externalLink, externalLogo, externalNote } from '../components/blocks.js';

export const downloadHref = (lab, d) => `labs/${lab.slug}/downloads/${d.file}`;
export const downloadsList = lab => h('ul.plain', null, lab.downloads.map(d => h('li', null, h('a', { href: downloadHref(lab, d), download: d.file }, d.title), h('span.quiet', null, ` ${d.format}`))));

export function resources({ lab }) {
  return { title: 'Resources', at: 'resources', main: [h('div.wrap.page', null, h('h1', null, 'PAUSE poster and handout'), h('p.lead', null, 'Free to print and use in your school. Open to everyone, whether or not you have taken the course.'),
    h('div.downloads', null, lab.downloads.map(d => h('section', null, h('img', { src: `labs/${lab.slug}/downloads/${d.preview}`, alt: `Preview of the ${d.title}`, width: 420, height: 594, loading: 'lazy' }),
      h('div', null, h('h2', null, d.title), h('p', null, d.text), h('p.quiet', null, d.format), h('p', null, h('a.btn.btn-primary', { href: downloadHref(lab, d), download: d.file }, `Download the ${d.title.replace('Participant ', '')}`)))))),
    h('section.aside', null, externalLogo(lab.external), h(lab.external.logo ? 'h2.sr-only' : 'h2', null, lab.external.name), h('p', null, 'An optional, separate pastoral AI tool. The course does not depend on it.'), externalNote(lab.external), h('p', null, externalLink(lab.external))))] };
}
