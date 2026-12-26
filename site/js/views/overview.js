import { h } from '../lib/dom.js';
import { courseId, progressMeter, STATUS } from '../components/shell.js';
import { checklist } from '../components/certificate-panel.js';
import { lessonsOf, lessonStatus } from '../lib/completion.js';
import { startAction } from './home.js';
import { downloadsList } from './resources.js';

const mins = n => `${n} ${n === 1 ? 'minute' : 'minutes'}`;

const guidanceList = (g, slug) => { const link = x => h('a', { href: x.url, rel: 'noopener noreferrer' }, x.name);
  return h('section', { id: `${slug}-guidance` }, h('h2', { tabindex: '-1' }, 'The guidance it follows'), h('p', null, g.note),
    h('ul.guidance', null, g.items.map(x => h('li', null, h('h3', null, link(x)), h('p', null, x.use), h('p.quiet', null, x.status)))),
    h('h3', null, 'A change on the way'), h('p', null, `${g.coming.text} `, link(g.coming), '.'), h('p.quiet', null, `All links checked on ${g.checked}. They open other organisations’ websites.`)); };

export function overview({ lab, course, store }) {
  const go = startAction(lab, course, store), begun = store.hasProgress(); let n = 0;
  const lessonRow = l => { const st = lessonStatus(course, l, store.state); n++;
    return h('li', { class: `is-${st}` }, h('span.state-mark', { 'aria-hidden': true }), h('div', null, h('a', { href: `#${lab.slug}-${l.id}` }, l.title), l.requires?.includes(l.id) && h('span.lesson-tag', null, 'Required activity')),
      h('span.row-end', null, begun ? STATUS[st] || 'Not started' : mins(l.minutes))); };
  return { title: lab.title, at: 'course', main: [
    h('section.course-top', null, h('div.wrap', null, h('nav.crumbs', { 'aria-label': 'Breadcrumb' }, h('ol', null, h('li', null, h('a', { href: '#home' }, 'Courses')), h('li', { 'aria-current': 'page' }, lab.number))),
      courseId(lab), h('h1', null, lab.title), h('p.lead', null, lab.summary),
      h('dl.fact-strip', null, [['Time', `About ${lab.minutes} minutes`], ['Lessons', `${lessonsOf(lab).length}, in ${lab.modules.length} modules`], ['Study', 'Online, at your own pace'], ['Record', 'Certificate of completion']].map(([k, v]) => h('div', null, h('dt', null, k), h('dd', null, v)))))),
    h('div.wrap.overview', null,
      h('div.overview-main', null,
        h('section', null, h('h2', null, 'What you will be able to do'), h('ol.outcomes', null, lab.outcomes.map(o => h('li', null, o)))),
        h('section', null, h('h2', null, 'Course content'), h('p', null, 'Lessons run in order, and you can open any of them to look ahead.'),
          h('ol.outline', null, course.modules.map((m, i) => h('li', null, h('div.outline-head', null, h('h3', null, h('span.quiet', null, `Module ${i + 1} `), m.title), h('span.quiet', null, mins(m.minutes))), h('ol.rows', { start: n + 1 }, m.lessons.map(lessonRow)))))),
        h('section', null, h('h2', null, 'Who it is for'), h('p', null, lab.audience)),
        guidanceList(lab.guidance, lab.slug),
        h('section', null, h('h2', null, 'Resources'), downloadsList(lab))),
      h('aside.overview-side', { 'aria-label': 'Start and complete the course' }, h('div.start-card', null,
        begun && progressMeter(course, store.state), h('a.btn.btn-primary.btn-large', { href: go.href }, go.label), (!begun || go.next) && h('p.start-note', null, begun ? go.next : go.note),
        h('h2', null, 'To complete it'), begun ? checklist(course, store.state) : h('ul.needs', null, lab.completion.map(c => h('li', null, c.label))), h('p.quiet', null, lab.recommended), h('p.quiet', null, 'The certificate records course completion. It is not accredited CPD.'),
        h('p.quiet', null, h('a', { href: '#privacy' }, begun ? 'Privacy, and clearing this device' : 'How your information is handled'))))),
  ] };
}
