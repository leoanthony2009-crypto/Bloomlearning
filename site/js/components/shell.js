// The shared frame: masthead, footer, course navigation.
import { h, fill } from '../lib/dom.js';
import { SITE } from '../config.js';
import { lessonsOf, lessonStatus, completedCount, visitedCount, teachingLessons } from '../lib/completion.js';

// The full logo is drawn for navy, so it sits on the navy masthead. The white lesson bar uses the light version, and the block alone on a phone.
export const logo = (href = '#home') => h('a.logo', { href }, h('img', { src: 'logo.svg', alt: 'BLOOM Learning Labs home', width: 456, height: 88 }));
export const wordmark = () => h('a.wordmark', { href: '#home' }, h('img.wordmark-full', { src: 'logo-on-white.svg', alt: 'BLOOM Learning Labs home', width: 228, height: 44 }), h('img.wordmark-block', { src: 'mark-on-white.svg', alt: 'BLOOM Learning Labs home', width: 40, height: 40 }));

// `at` names the current section, so the masthead can show where the visitor is.
export const siteHeader = (lab, at) => h('header.site-header', null, h('div.wrap', null, logo(),
  h('nav', { 'aria-label': 'Site' }, h('ul', null,
    [['course', `#${lab.slug}`, 'Learning'], ['framework', '#framework', 'Framework'], ['resources', `#${lab.slug}-resources`, 'Resources'], ['leaders', '#leaders', 'Leaders'], ['newsletter', 'newsletter/', 'Newsletter']].map(([key, href, label, cls]) => h('li', { class: cls || null }, h('a', { href, 'aria-current': key === at ? 'page' : null }, label)))))));

const footLinks = (title, items) => h('nav', { 'aria-label': title }, h('p.foot-title', null, title), h('ul', null, items.map(([href, label]) => h('li', null, h('a', { href }, label)))));
// `base` is the site root, needed when the footer appears on a page of its own such as /verify.
// The three sites of the family, in the same order on each. The site you are on is marked and is not a link.
const ECO = [['aisg', 'AISG', 'Responsible AI governance', 'https://aisafegovernance.co.uk/'], ['bloom-learning-labs', 'BLOOM Learning Labs', 'Professional learning', null], ['governorbrief', 'GovernorBrief', 'Evidence-led school improvement', 'https://governorbrief.co.uk/']];
const footEco = base => h('nav.foot-eco', { 'aria-label': 'The BLOOM ecosystem' }, h('p.foot-title', null, 'Explore the BLOOM ecosystem'), h('ul', null, ECO.map(([file, name, what, href]) => {
  const inner = [h('img', { src: `${base}eco/${file}.svg`, alt: '', width: 36, height: 36 }), h('span', null, h('b', null, name), h('span', null, what))];
  return h('li', null, href ? h('a', { href }, inner) : h('p', { 'aria-current': 'true' }, inner)); })));
export const siteFooter = (lab, base = '') => h('footer.site-footer', null, h('div.wrap', null,
  h('p.footer-mission', null, SITE.mission),
  footLinks('Learn', [[`${base}#home`, 'All learning'], [`${base}#${lab.slug}`, lab.title], [`${base}#framework`, 'The BLOOM Learning Framework'], [`${base}#${lab.slug}-resources`, 'Poster and handout'], [`${base}#leaders`, 'For school leaders'], [`${base}newsletter/`, 'Newsletter']]),
  footLinks('This site', [[`${base}#privacy`, 'Privacy and your data'], [`${base}#${lab.slug}-feedback`, 'Give feedback'], ...(SITE.contact ? [[`mailto:${SITE.contact}`, 'Contact']] : [])]),
  footEco(base),
  h('p.footer-base', null, 'Never enter identifiable or sensitive pupil information, here or in any AI tool.', h('span', null, `${lab.number}: ${lab.code}, ${lab.version}`), h('span', null, SITE.copyright))));
// Inside a lesson the footer is one line, so nothing competes with the work.
export const lessonFooter = lab => h('footer.lesson-footer', null, h('p', null, 'Never enter identifiable or sensitive pupil information, here or in any AI tool.'), h('p', null, `${lab.number}: ${lab.code}, ${lab.version}`), h('p', null, SITE.copyright));

export const courseId = lab => h('p.course-id', null, h('b', null, lab.number), h('span', { 'aria-hidden': true }, ' / '), lab.strand);

export const STATUS = { complete: 'Completed', unfinished: 'Visited, activity to do', todo: '' };

export function lessonList(course, state, currentId) {
  return h('ol.modules', null, course.modules.map(m => {
    const here = m.lessons.some(l => l.id === currentId); const taught = m.lessons.filter(l => !l.final), done = taught.filter(l => lessonStatus(course, l, state) === 'complete').length;
    return h('li', null, h('details', { open: here }, h('summary', null, h('span', null, m.title), h('span.module-count', null, `${done} of ${taught.length}`, h('span.sr-only', null, ' lessons completed'))),
      h('ol', null, m.lessons.map(l => {
        const st = lessonStatus(course, l, state); const now = l.id === currentId;
        const tag = [now && 'You are here', STATUS[st] || (l.requires?.includes(l.id) && 'Required activity')].filter(Boolean).join('. ');
        return h('li', null, h('a', { href: `#${course.slug}-${l.id}`, class: `is-${st}`, 'aria-current': now ? 'page' : null }, h('span.state-mark', { 'aria-hidden': true }), h('span', null, l.title, tag && h('span.lesson-tag', null, tag))));
      }))));
  }));
}

// Says why the two counts differ when a visited lesson still has a required activity to do. Nothing is lost: the visit is kept.
export function progressNote(course, state) {
  const done = completedCount(course, state), seen = visitedCount(course, state), open = seen - done;
  return open > 0 ? h('p.progress-note', null, `${seen} lessons visited, ${done} completed. ${open === 1 ? 'One visited lesson has' : `${open} visited lessons have`} a required activity still to do, shown as “${STATUS.unfinished}” in the syllabus.`) : null;
}
export function progressMeter(course, state) {
  const n = completedCount(course, state), total = teachingLessons(course).length;
  return h('div.meter', null, h('span.meter-text', null, `${n} of ${total}`, h('span.meter-long', null, ' lessons completed')),
    h('span.meter-ticks', { 'aria-hidden': true }, lessonsOf(course).map(l => h('i', { class: [lessonStatus(course, l, state) === 'complete' && 'on', l.final && 'is-end'].filter(Boolean).join(' ') || null }))));
}

// What the course holds, in the same words wherever it is counted.
export const courseLength = lab => `${teachingLessons(lab).length} short lessons, then your certificate`;

// The course as a line of modules, each as long as the time it takes. Lessons already done are filled.
export function pathway(course, state) {
  return h('ol.pathway', { 'aria-label': 'Course pathway' }, course.modules.map(m => {
    const li = h('li', null, h('span.path-bar', { 'aria-hidden': true }, m.lessons.map(l => h('i', { class: lessonStatus(course, l, state) === 'complete' ? 'on' : null }))),
      h('span.path-name', null, m.title), h('span.path-time', null, `${m.minutes} minutes`));
    li.style.setProperty('--share', m.minutes); return li;
  }));
}

export function courseHeader(course, store, openList, { lessonTitle, toggle }) {
  const root = h('header.course-header');
  const draw = () => fill(root, h('div.bar', null, toggle, h('button.btn.lessons-btn', { type: 'button', 'aria-haspopup': 'dialog', onclick: openList }, 'Lessons'), wordmark(), h('p.here', null, h('a', { href: `#${course.slug}` }, course.number), h('span', { 'aria-hidden': true }, '/'), h('span.here-title', null, lessonTitle)), progressMeter(course, store.state), h('a.exit', { href: `#${course.slug}` }, store.persistent ? 'Save and exit' : 'Exit, not saved')));
  draw(); return { root, draw };
}

export function lessonDrawer(course, state, currentId) {
  const close = () => d.close();
  const d = h('dialog.drawer', { 'aria-label': 'Lesson list', onclick: e => { if (e.target === d || e.target.closest('a')) close(); }, onclose: () => d.remove() },
    h('div.drawer-body', null, h('div.drawer-head', null, h('h2', null, 'Lessons'), h('button.btn', { type: 'button', onclick: close }, 'Close')), lessonList(course, state, currentId), h('p', null, h('a', { href: `#${course.slug}-resources` }, 'Poster and handout'))));
  document.body.append(d); d.showModal();
}
