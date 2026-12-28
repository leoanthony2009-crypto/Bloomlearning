import { h } from '../lib/dom.js';
import { letterBlock } from '../components/framework-frame.js';
import { courseId, courseLength, progressMeter, progressNote, STATUS } from '../components/shell.js';
import { checklist } from '../components/certificate-panel.js';
import { lessonStatus, nextLesson } from '../lib/completion.js';
import { startAction } from './home.js';
import { downloadHref } from './resources.js';

const mins = n => `${n} ${n === 1 ? 'minute' : 'minutes'}`;

const guidanceList = (g, slug) => { const link = x => h('a', { href: x.url, rel: 'noopener noreferrer' }, x.name);
  return h('section', { id: `${slug}-guidance` }, h('details.fold', null, h('summary', null, h('h2', null, 'The guidance it follows'), h('span', null, `${g.items.length} national documents`)), h('div.fold-body', null, h('p', null, g.note),
    h('ul.guidance', null, g.items.map(x => h('li', null, h('h3', null, link(x)), h('p', null, x.use), h('p.quiet', null, x.status)))),
    h('div', null, h('h3', null, 'A change on the way'), h('p', null, `${g.coming.text} `, link(g.coming), '.'), h('p.quiet', null, `All links checked on ${g.checked}. They open other organisations’ websites.`))))); };

// What changed between versions, where the course comes from and what it cannot claim.
const versionNotes = lab => h('section', { id: `${lab.slug}-versions` }, h('details.fold', null, h('summary', null, h('h2', null, 'Versions, sources and limits'), h('span', null, `Version ${lab.version.slice(1)}`)), h('div.fold-body', null,
  lab.history.map(v => [h('h3', null, `Version ${v.version}, ${v.date}`), h('ul', null, v.changes.map(c => h('li', null, c)))]),
  h('h3', null, 'Limits'), h('ul', null, lab.limits.map(c => h('li', null, c))))));

// Each outcome opens with what the learner will do, so the verb carries the weight.
const outcome = text => { const [verb, ...rest] = text.split(' '); return h('li', null, h('strong', null, verb), ` ${rest.join(' ')}`); };
const contents = m => { const k = m.lessons.filter(l => !l.final).length; return `${k} ${k === 1 ? 'lesson' : 'lessons'}${k < m.lessons.length ? ' and your certificate' : ''}`; };
const part = (title, ...body) => h('section.ov-part', null, h('h2', null, title), h('div.ov-body', null, body));
const start = go => h('a.btn.btn-primary.btn-large', { href: go.href }, go.label);

// Shown once to someone who was part-way through when the course moved to a new version. Nothing of theirs is removed.
export const updateNotice = (course, store) => { const box = h('div.notice.update-note', { role: 'status' }, h('p', null, h('strong', null, `This course was updated to version ${course.version.slice(1)}. `), 'Everything you have done is kept. Two things are new: a fresh fictional case in lesson 9, and a pass mark of 4 of 5 in the knowledge check, with a second attempt if you need it.'),
  h('button.btn', { type: 'button', onclick: () => { store.set({ updated: 'seen' }); box.remove(); } }, 'I have read this')); return box; };

export function overview({ lab, course, store }) {
  const go = startAction(lab, course, store), begun = store.hasStarted(), here = begun ? nextLesson(course, store.state)?.id : lab.modules[0].lessons[0].id; let n = 0;
  const lessonRow = l => { const st = lessonStatus(course, l, store.state); if (!l.final) n++;
    return h('li', { class: `is-${st}` }, begun ? h('span.state-mark', { 'aria-hidden': true }) : h('span.row-number', { 'aria-hidden': true }, l.final ? '' : n), h('div', null, h('a', { href: `#${lab.slug}-${l.id}` }, l.title), l.requires?.includes(l.id) && h('span.tag', null, 'Required activity')),
      h('span.row-end', null, begun ? STATUS[st] || 'Not started' : mins(l.minutes))); };
  const modules = course.modules.map((m, i) => h('details.module', { open: m.lessons.some(l => l.id === here) }, h('summary', null, h('span.module-number', { 'aria-hidden': true }, i + 1),
    h('div', null, h('h3', null, h('span.sr-only', null, `Module ${i + 1}: `), m.title), h('span.quiet', null, contents(m))), h('span.module-time', null, mins(m.minutes))), h('ol.rows', { start: n + 1 }, m.lessons.map(lessonRow))));
  const all = h('button.btn-text', { type: 'button', onclick: () => { const open = !modules.every(d => d.open); modules.forEach(d => { d.open = open; }); label(); } });
  const label = () => { all.textContent = modules.every(d => d.open) ? 'Hide all lessons' : 'Show all lessons'; };
  modules.forEach(d => d.addEventListener('toggle', label)); label();
  return { title: lab.title, at: 'course', main: [
    h('section.course-top', null, h('div.wrap', null, h('nav.crumbs', { 'aria-label': 'Breadcrumb' }, h('ol', null, h('li', null, h('a', { href: '#home' }, 'Learning')), h('li', { 'aria-current': 'page' }, lab.number))),
      h('div.course-intro', null, h('div', null, courseId(lab), h('h1', null, lab.title), h('p.lead', null, lab.summary),
        begun && store.state.updated === 'v2.1' && updateNotice(course, store),
        begun && progressMeter(course, store.state), begun && progressNote(course, store.state), h('div.course-start', null, start(go), (!begun || go.next) && h('p.start-note', null, begun ? go.next : go.note))),
      lab.pause && h('div.course-mark', { 'aria-hidden': true }, [...lab.pause.before, ...lab.pause.after].map(s => letterBlock(s.letter)))),
      h('dl.fact-strip', null, [['Time', `About ${lab.minutes} minutes`], ['Lessons', courseLength(lab)], ['Study', 'Online, at your own pace'], ['Cost', 'Free, with no account or AI tool needed'], ['Version', `${lab.version.slice(1)}${lab.released ? `, ${lab.released}` : ''}`]].map(([k, v]) => h('div', null, h('dt', null, k), h('dd', null, v)))))),
    h('div.wrap.overview', null,
      h('div.ov-pair', null, part('Who it is for', h('p', null, lab.audience)), part('What you will be able to do', h('ul.outcome-list', null, lab.outcomes.map(outcome)))),
      part('Learning content', h('div.outline-top', null, h('p', null, `${courseLength(lab)}, in ${lab.modules.length} modules. Start at the beginning, or open any lesson to look ahead.`), all), h('div.outline', null, modules)),
      h('section.finish', null, h('div', null, h('h2', null, 'To complete it'), h('p', null, 'The certificate records course completion. It is not accredited CPD, and the course does not replace statutory safeguarding training.'), h('p.quiet', null, lab.recommended)),
        h('div', null, begun ? checklist(course, store.state) : h('ul.needs', null, lab.completion.map(c => h('li', null, c.label))), h('div.course-start', null, start(go), h('a.quiet-link', { href: '#privacy' }, begun ? 'Privacy, and clearing this device' : 'How your information is handled')))),
      guidanceList(lab.guidance, lab.slug),
      versionNotes(lab),
      part('Using it with your staff', h('p', null, 'A 45-minute session plan, a readiness checklist and a two-week follow-up are on the page ', h('a', { href: '#leaders' }, 'for school leaders'), '.')),
      part('Resources', h('ul.resource-cards', null, lab.downloads.map(d => h('li', null, h('img', { src: `labs/${lab.slug}/downloads/${d.preview}`, alt: '', width: 420, height: 594, loading: 'lazy' }), h('div', null, h('h3', null, h('a', { href: downloadHref(lab, d), download: d.file }, d.title)), h('p', null, d.text), h('p.quiet', null, d.format))))))),
  ] };
}
