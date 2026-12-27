import { h } from '../lib/dom.js';
import { courseId, pathway } from '../components/shell.js';
import { pauseDiagram, pauseCaption, pauseGate } from '../components/pause.js';
import { frameworkFrame } from '../components/framework-frame.js';
import { FRAMEWORK } from '../../framework/content.js';
import { completedCount, lessonsOf, nextLesson, toRecheck } from '../lib/completion.js';

// Start or resume, worded from what is actually saved in this browser.
export function startAction(lab, course, store) {
  if (!store?.hasProgress()) return { href: `#${lab.slug}-${lab.modules[0].lessons[0].id}`, label: 'Start learning', note: 'No account needed. Progress is saved in this browser.' };
  const n = completedCount(course, store.state), total = lessonsOf(course).length, next = nextLesson(course, store.state), again = next.blocks?.some(b => b.type === 'results') && toRecheck(course, store.state);
  return { href: `#${lab.slug}-${next.id}`, label: n === total ? 'View my certificate' : 'Resume learning', note: n === total ? `You have completed all ${total} lessons.` : again ? `${n} of ${total} lessons completed. ${again > 1 ? `${again} questions need` : 'One question needs'} answering again.` : `${n} of ${total} lessons completed. Next: ${next.title}.`, next: n < total && `Next: ${next.title}.` };
}

// One catalogue entry per lab. Everything in it comes from the lab's manifest.
const catalogueEntry = ({ manifest: lab, course, store }) => h('li', null, h('article.entry', null,
  h('div.entry-main', null, courseId(lab), h('h3', null, h('a', { href: `#${lab.slug}` }, lab.title)), h('p', null, lab.summary)),
  h('dl.entry-facts', null, [['Time', `About ${lab.minutes} minutes`], ['Lessons', `${lessonsOf(lab).length}, in ${lab.modules.length} modules`], ['For', lab.audienceShort], ['Record', 'Certificate of completion']].map(([k, v]) => h('div', null, h('dt', null, k), h('dd', null, v)))),
  pathway(course, store.state)));

const METHOD = [
  ['Understand', 'Read a short explanation.'],
  ['Try', 'Work through a fictional case before you see an answer.'],
  ['Reflect', 'Compare your answer with a model answer.'],
  ['Apply', 'Choose one safe step to try at work.'],
];
const PROMISES = [
  ['Your notes stay private.', 'Notes and answers are kept in your browser. You can begin without giving your name.'],
  ['Cases are fictional.', 'No lesson asks about a real child, family or colleague.'],
  ['The certificate records completion.', 'It shows that you finished the course. It is not accredited CPD.'],
];

export function home({ labs }) {
  const [{ manifest: lab, course, store }] = labs; const go = startAction(lab, course, store);
  return { title: '', at: 'home', main: [
    h('section.hero.wrap', null, h('h1', null, 'Professional learning for the adults children rely on.'),
      h('div.hero-row', null, h('p.lead', null, 'Short, practical courses for staff in primary schools in England.'),
        h('div', null, h('div.actions', null, h('a.btn.btn-primary.btn-large', { href: go.href }, go.label), h('a.quiet-link', { href: `#${lab.slug}` }, `About ${lab.number}`)), h('p.start-note', null, go.note)))),
    lab.pause && h('section.stage', { id: 'pause', 'aria-labelledby': 'pause-title' }, h('div.wrap', null, h('div.stage-head', null, h('h2', { id: 'pause-title' }, lab.home.title), h('p', null, lab.home.text)), pauseGate(lab.pause), pauseDiagram(lab.pause), pauseCaption())),
    h('section.wrap.nl-teaser', { 'aria-labelledby': 'newsletter-title' }, h('h2', { id: 'newsletter-title' }, 'AI in Schools, our newsletter'), h('div', null, h('p', null, 'Every two weeks in term time: recent research, one decision for your school and one activity you can use. Free to read, with no account.'), h('p', null, h('a.quiet-link', { href: 'newsletter/' }, 'Read the latest issue')))),
    h('section.wrap.catalogue', { 'aria-labelledby': 'courses-title' }, h('div.section-head', null, h('h2', { id: 'courses-title' }, 'Courses'), h('p', null, 'We will add new labs here when they are ready.')), h('ul.entries', null, labs.map(catalogueEntry))),
    h('section.wrap.method', null, h('h2', null, 'How the lessons work'), h('ol', null, METHOD.map(([t, d]) => h('li', null, h('h3', null, t), h('p', null, d))))),
    h('section.wrap.fw-teaser', { 'aria-labelledby': 'framework-title' }, h('div', null, h('h2', { id: 'framework-title' }, 'The BLOOM Learning Framework'), h('p', null, 'The framework asks four questions about any use of AI. It explains what our courses teach, how we build them and the rules they follow. It is a working draft that anyone can read.'), h('p', null, h('a.quiet-link', { href: '#framework' }, 'Read the framework'))), frameworkFrame(FRAMEWORK)),
    h('section.promises', null, h('div.wrap', null, h('h2', null, 'Privacy, cases and certificates'), h('ul', null, PROMISES.map(([t, d]) => h('li', null, h('h3', null, t), h('p', null, d)))))),
  ] };
}
