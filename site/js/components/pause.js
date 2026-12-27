import { h, focusOn } from '../lib/dom.js';
import { letterBlock, draftSheet } from './framework-frame.js';

// BLOOM's signature diagram. The solid line is the educator's responsibility: it runs unbroken from
// before the prompt to after the output. AI is the loose, dashed sheet that hangs from it, marked by a hollow ring.
export function pauseDiagram(pause, { level = 3, detail = true } = {}) {
  const step = s => h('li.pause-step', s.letter === 'S' ? { id: 'pause-s', class: 'is-safeguard' } : null, h('span.pause-letter', null, letterBlock(s.letter)), h('p.pause-name', null, h('span.sr-only', null, `${s.letter}. `), s.name), detail && h('p.pause-text', null, s.short));
  const H = `h${level}`;
  return h('div.pause', null,
    h('div.pause-part', { style: null }, h(`${H}.pause-when`, null, 'Before the prompt'), h('ol', null, pause.before.map(step))),
    h('div.pause-ai', null, h('span.pause-letter', null, draftSheet()), h('p.pause-name', null, 'AI drafts'), detail && h('p.pause-text', null, 'This is the only part AI does.')),
    h('div.pause-part.pause-after', null, h(`${H}.pause-when`, null, 'After the output'), h('ol', { start: pause.before.length + 1 }, pause.after.map(step))));
}
// The question that comes before all five letters. A real concern never waits for an AI output.
// Where the drawing is on the same page, the last sentence takes the reader to its S.
export const pauseGate = ({ gate }, { jump } = {}) => h('p.pause-gate', null, h('strong', null, gate.question), ' ', gate.answer, ' ',
  jump ? h('a', { href: '#pause-s', onclick: e => { e.preventDefault(); showSafeguard(); } }, gate.go) : gate.go, '.');
export function showSafeguard() { const s = document.getElementById('pause-s'); if (s) { s.classList.remove('is-found'); void s.offsetWidth; s.classList.add('is-found'); } focusOn(s); }
export const pauseCaption = () => h('p.pause-caption', null, 'The solid line shows that you are responsible throughout, whether or not you use AI.');
