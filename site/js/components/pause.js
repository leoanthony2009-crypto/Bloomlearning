import { h } from '../lib/dom.js';
import { letterBlock, draftSheet } from './framework-frame.js';

// BLOOM's signature diagram. The solid line is the educator's responsibility: it runs unbroken from
// before the prompt to after the output. AI is the loose, dashed sheet that hangs from it, marked by a hollow ring.
export function pauseDiagram(pause, { level = 3, detail = true } = {}) {
  const step = s => h('li.pause-step', null, h('span.pause-letter', null, letterBlock(s.letter)), h('p.pause-name', null, s.name), detail && h('p.pause-text', null, s.short));
  const H = `h${level}`;
  return h('div.pause', null,
    h('div.pause-part', { style: null }, h(`${H}.pause-when`, null, 'Before the prompt'), h('ol', null, pause.before.map(step))),
    h('div.pause-ai', null, h('span.pause-letter', null, draftSheet()), h('p.pause-name', null, 'AI drafts'), detail && h('p.pause-text', null, 'This is the only part AI does.')),
    h('div.pause-part.pause-after', null, h(`${H}.pause-when`, null, 'After the output'), h('ol', { start: pause.before.length + 1 }, pause.after.map(step))));
}
// The question that comes before all five letters. A real concern never waits for an AI output.
export const pauseGate = ({ gate }) => h('p.pause-gate', null, h('strong', null, gate.question), ' ', gate.answer);
export const pauseCaption = () => h('p.pause-caption', null, 'The solid line is your professional responsibility. It carries on, unbroken, whether or not AI is used.');
