import { h, fill, bullets, focusOn } from '../lib/dom.js';
import { drawBlock } from '../components/blocks.js';
import { courseHeader, lessonList, lessonDrawer } from '../components/shell.js';
import { STATUS } from '../components/shell.js';
import { lessonsOf, lessonStatus, activityMet, isComplete } from '../lib/completion.js';

const PHASE = { understand: 'Understand', try: 'Try', reflect: 'Reflect', apply: 'Apply' };
let navOpen = true;

export function lesson({ course, store, go }, id) {
  const all = lessonsOf(course), i = all.findIndex(l => l.id === id), L = all[i], mod = course.modules.find(m => m.lessons.includes(L));
  const state = () => store.state; store.set({ screen: id });
  const nav = h('nav.course-nav', { 'aria-label': 'Course lessons', id: 'course-nav' }), foot = h('div.lesson-foot'), notice = h('div');
  const toggle = h('button.nav-toggle', { type: 'button', 'aria-expanded': navOpen, 'aria-controls': 'course-nav', onclick: () => { navOpen = !navOpen; toggle.setAttribute('aria-expanded', navOpen); layout.classList.toggle('nav-closed', !navOpen); drawNav(); } }, h('span.sr-only', null, 'Lesson list'));
  const header = courseHeader(course, state, () => lessonDrawer(course, state(), id), { lessonTitle: L.title, toggle });
  const status = h('dd');

  const met = () => (L.requires || []).every(k => activityMet(course, k, state()));
  const drawFoot = () => {
    const next = all[i + 1]; const done = state().completed[id]; const primary = met();
    const label = !met() ? 'Skip for now' : done ? 'Continue' : 'Complete and continue';
    fill(foot, i > 0 ? h('a.btn.btn-large', { href: `#${course.slug}-${all[i - 1].id}` }, 'Back') : '',
      next && h('button.btn.btn-large', { type: 'button', class: primary ? 'btn-primary' : null, onclick: () => { if (met()) store.set(s => ({ completed: { ...s.completed, [id]: true } })); go(next.id); } }, label),
      next && h('p.next-up', null, h('span.quiet', null, 'Next lesson'), ' ', next.title),
      !met() && next && h('p.quiet', null, L.id === 'results' ? 'The knowledge check still needs your attention before you can complete the course.' : 'This activity is needed to complete the course. You can come back to it.'));
  };
  const drawNav = () => fill(nav, navOpen && h('p.side-title', null, h('a', { href: `#${course.slug}` }, course.title)), navOpen && lessonList(course, state(), id), navOpen && h('p.side-link', null, h('a', { href: `#${course.slug}-resources` }, 'Poster and handout')), navOpen && store.persistent && h('p.side-note', null, 'Saved in this browser as you go.'));
  const drawNotice = () => fill(notice, !store.persistent && h('p.notice', { role: 'status' }, h('strong', null, 'Your progress cannot be saved. '), 'This browser is blocking storage. You can still take the course, but keep this page open and download your certificate before you leave.'));
  const drawStatus = () => { status.textContent = STATUS[lessonStatus(course, L, state())] || 'Not completed yet'; };
  const refresh = () => { header.draw(); drawStatus(); drawNav(); drawFoot(); drawNotice(); };
  const ctx = { store, course, lesson: L, go, refresh, findBlock: key => all.flatMap(l => l.blocks).find(b => b.key === key) };

  // Group blocks under their phase. Understand, Try, Reflect, Apply: a lesson uses the ones it needs, and always ends with Apply.
  const groups = []; L.blocks.forEach(b => { if (b.phase || !groups.length) groups.push({ phase: b.phase, blocks: [] }); groups.at(-1).blocks.push(b); });
  const takeaway = h('div.takeaway', null, h('h2', null, 'Key takeaway'), h('p', null, L.takeaway));
  if (groups.at(-1).phase !== 'apply') groups.push({ phase: 'apply', blocks: [], extra: takeaway }); else groups.at(-1).extra = takeaway;

  const layout = h('div.course', { class: navOpen ? null : 'nav-closed' }, h('div.course-side', null, nav),
    h('main.lesson', { id: 'main', tabindex: -1 }, notice,
      h('header.lesson-head', null, h('h1', null, L.title), h('p.lead', null, L.intro),
        h('dl.props', null, h('div', null, h('dt', null, 'Lesson'), h('dd', null, `${i + 1} of ${all.length}, in ${mod.title}`)), h('div', null, h('dt', null, 'Time'), h('dd', null, `About ${L.minutes} ${L.minutes === 1 ? 'minute' : 'minutes'}`)), h('div', null, h('dt', null, 'Status'), status), h('div', null, h('dt', null, 'You will'), h('dd', null, bullets(L.outcomes))))),
      groups.map(g => h('div.phase', { class: `phase-${g.phase}` }, h('p.phase-name', null, PHASE[g.phase]), h('div.phase-body', { class: g.blocks.some(b => b.wide) ? 'is-wide' : null }, g.blocks.map(b => drawBlock(b, ctx)), g.extra))),
      foot));
  refresh();
  return { title: L.title, header: header.root, layout, course: true };
}
