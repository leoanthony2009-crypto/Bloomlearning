import { h, fromMarkup } from '../lib/dom.js';
import { ECOSYSTEM_BAND } from '../ecosystem.js';
import { LATEST_ISSUE, SITE } from '../config.js';
import { courseId, courseLength, pathway } from '../components/shell.js';
import { pauseDiagram, pauseCaption, pauseGate } from '../components/pause.js';
import { concernBrief } from '../components/concern.js';
import { frameworkFrame } from '../components/framework-frame.js';
import { FRAMEWORK } from '../../framework/content.js';
import { allDone, completedCount, teachingLessons, nextLesson, toRecheck } from '../lib/completion.js';

// Start or resume, worded from what is actually saved in this browser. Opening a lesson is not enough to change it.
export function startAction(lab, course, store) {
  if (!store?.hasStarted()) return { href: `#${lab.slug}-${lab.modules[0].lessons[0].id}`, label: 'Start learning', card: `Start ${lab.number}`, note: store?.persistent === false ? 'No account needed. This browser cannot save your progress, so allow time to finish in one visit.' : 'No account needed. Progress is saved in this browser.' };
  const n = completedCount(course, store.state), total = teachingLessons(course).length, finished = allDone(course, store.state), place = teachingLessons(course).findIndex(l => l.id === nextLesson(course, store.state).id) + 1, next = nextLesson(course, store.state), again = next.blocks?.some(b => b.type === 'results') && toRecheck(course, store.state);
  return { href: `#${lab.slug}-${next.id}`, label: finished ? 'View my certificate' : 'Resume learning', card: finished ? 'View my certificate' : place ? `Continue: lesson ${place} of ${total}` : 'Continue: your certificate', note: finished ? `You have completed all ${total} lessons.` : again ? `${n} of ${total} lessons completed. The knowledge check needs a second attempt.` : `${n} of ${total} lessons completed. Next: ${next.title}.`, next: !finished && `Next: ${next.title}.` };
}

// One catalogue entry per lab. Everything in it comes from the lab's manifest.
const catalogueEntry = ({ manifest: lab, course, store }) => h('li', null, h('article.entry', null,
  h('div.entry-main', null, courseId(lab), h('h3', null, h('a', { href: `#${lab.slug}` }, lab.title)), h('p', null, lab.summary)),
  pathway(course, store.state),
  entryActions(lab, startAction(lab, course, store)), otherCourse()));
const entryActions = (lab, go) => h('div.entry-actions', null, h('a.btn.btn-primary', { href: go.href }, go.card), h('a.quiet-link', { href: `#${lab.slug}` }, 'View the syllabus'), go.next && h('p.start-note', null, go.next));

const glance = lab => h('aside.glance', { 'aria-labelledby': 'glance-title' }, h('h2', { id: 'glance-title' }, `${lab.number} at a glance`), h('p.glance-name', null, lab.title),
  h('dl.entry-facts', null, [['Time', `About ${lab.minutes} minutes`], ['Learning', courseLength(lab)], ['Cost', 'Free'], ['You need', 'No account and no AI tool']].map(([k, v]) => h('div', null, h('dt', null, k), h('dd', null, v)))),
  h('p', null, h('a.quiet-link', { href: `#${lab.slug}` }, `About ${lab.number}`)));

const METHOD = [
  ['Understand', 'Read a short explanation.'],
  ['Try', 'Work through a fictional case before you see an answer.'],
  ['Reflect', 'Compare your answer with a model answer.'],
  ['Apply', 'Choose one safe step to try at work.'],
];
const PROMISES = [
  ['Your notes stay private.', ['Notes and answers are kept in your browser. You can begin without giving your name. ', h('a', { href: '#privacy' }, 'Read about privacy, or clear this device'), '.']],
  ['Cases are fictional.', 'No lesson asks about a real child, family or colleague.'],
  ['The certificate records completion.', 'It shows that you finished the course. It is not accredited CPD.'],
];

// Why choose this course, in one line. It promises nothing the course does not do.
const WHY = 'A free, independent course for primary pastoral staff. It does not replace the DfE\u2019s materials or your safeguarding training.';
// AISG has a 30-minute course too. This line says which is which, so nobody takes the wrong one.
const otherCourse = () => h('p.other-course', null, 'For AI and safeguarding, see ', h('a', { href: 'https://aisafegovernance.co.uk/learning', rel: 'noopener noreferrer' }, 'the 30-minute learning at AISG'), '.');
export function home({ labs }) {
  const [{ manifest: lab, course, store }] = labs; const go = startAction(lab, course, store);
  return { title: '', at: 'home', main: [
    h('section.hero-band', null, h('div.hero.wrap', null, h('div.hero-text', null, h('h1', null, 'Learn where AI can help in school, and where your judgement comes first.'),
      h('p.lead', null, `${lab.number} is for staff in primary schools in England. You practise on fictional cases, learn the five-step PAUSE check and plan one thing to do at work.`),
      h('div.actions', null, h('a.btn.btn-primary.btn-large', { href: go.href }, go.label), h('a.hero-second', { href: '#leaders' }, 'Deliver this with your staff')), h('p.start-note', null, go.note)),
      lab.pause && h('p.pause-gate.hero-gate', null, h('strong', null, lab.pause.gate.question), ' ', lab.pause.gate.answer, ' ', lab.pause.gate.now, ' ', h('a', { href: '#real-concern' }, 'See what to do'), '.'), glance(lab), h('div.hero-more', null, h('p.why', null, WHY), otherCourse()))),
    h('section.learning-band', { 'aria-labelledby': 'courses-title' }, h('div.wrap.catalogue', null, h('div.section-head', null, h('h2', { id: 'courses-title' }, 'Learning'), h('p', null, 'We will add new labs here when they are ready.')), h('ul.entries', null, labs.map(catalogueEntry)))),
    h('section.wrap.nl-teaser', { 'aria-labelledby': 'newsletter-title' }, h('div', null, h('h2', { id: 'newsletter-title' }, 'AI in Schools, our newsletter'), h('p', null, 'Issue 01 is out now. We plan one issue a month: recent research, one decision for your school and one activity you can use. Free to read, with no account.')),
      h('div.nl-teaser-issue', null, h('p.quiet', null, `Issue ${LATEST_ISSUE.number}, ${LATEST_ISSUE.date}, ${LATEST_ISSUE.minutes} minute read`), h('h3', null, h('a', { href: `newsletter/${LATEST_ISSUE.slug}/` }, LATEST_ISSUE.title)), h('p', null, h('a.quiet-link', { href: 'newsletter/' }, 'All about the newsletter')))),
    lab.pause && h('section.stage', { id: 'pause', 'aria-labelledby': 'pause-title' }, h('div.wrap', null, h('div.stage-head', null, h('h2', { id: 'pause-title', tabindex: '-1' }, lab.home.title), h('p', null, lab.home.text)), pauseGate(lab.pause, { jump: true }), pauseDiagram(lab.pause), pauseCaption(), concernBrief(lab.concern))),
    h('section.wrap.method', null, h('h2', null, 'How the lessons work'), h('ol', null, METHOD.map(([t, d]) => h('li', null, h('h3', null, t), h('p', null, d))))),
    h('section.stage.fw-band', { 'aria-labelledby': 'framework-title' }, h('div.wrap', null, h('div.stage-head', null, h('h2', { id: 'framework-title' }, 'The BLOOM Learning Framework'),
      h('div', null, h('p', null, 'The framework asks four questions about any use of AI. It explains what our courses teach, how we build them and the rules they follow. It is a working draft that anyone can read.'), h('p', null, h('a.quiet-link', { href: '#framework' }, 'Read the framework')))), frameworkFrame(FRAMEWORK, SITE.copyright))),
    h('section.promises', null, h('div.wrap', null, h('h2', null, 'Privacy, cases and certificates'), h('ul', null, PROMISES.map(([t, d]) => h('li', null, h('h3', null, t), h('p', null, d)))))),
    h('div.eco-foot', null, h('div.wrap', null, fromMarkup(ECOSYSTEM_BAND))),
  ] };
}
