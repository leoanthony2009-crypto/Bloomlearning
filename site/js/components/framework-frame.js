// The framework's own drawing: three lettered blocks, held together by Responsibility as the frame around them.
import { h } from '../lib/dom.js';

const NS = 'http://www.w3.org/2000/svg';
const shape = (tag, attrs, text) => { const el = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v); if (text) el.textContent = text; return el; };
export function letterBlock(letter) {
  const svg = shape('svg', { class: 'letter-block', viewBox: '2 0 107 110', 'aria-hidden': 'true', focusable: 'false' });
  svg.append(shape('polygon', { class: 'block-top', points: '4,8 88,2 106,16 22,16' }), shape('polygon', { class: 'block-side', points: '4,8 22,16 22,108 4,92' }),
    shape('rect', { class: 'block-face', x: 21, y: 15, width: 86, height: 93, rx: 3 }), shape('rect', { class: 'block-line', x: 27, y: 21, width: 74, height: 81, rx: 1.5 }), shape('text', { x: 64, y: 87, 'text-anchor': 'middle' }, letter));
  return svg;
}

// What AI adds: a loose sheet, dashed and unfinished, beside blocks that are solid.
export function draftSheet() {
  const svg = shape('svg', { class: 'draft-sheet', viewBox: '2 0 107 110', 'aria-hidden': 'true', focusable: 'false' });
  svg.append(shape('path', { class: 'sheet-edge', d: 'M24 9H78L98 29V103H24Z' }), shape('path', { class: 'sheet-fold', d: 'M78 9V29H98' }),
    shape('path', { class: 'sheet-text', d: 'M38 42H84M38 56H84M38 70H78M38 84H56' }));
  return svg;
}

export function frameworkFrame({ pillars }) {
  const held = pillars.filter(p => p.id !== 'responsibility'), frame = pillars.find(p => p.id === 'responsibility');
  return h('div.frame', { role: 'group', 'aria-label': 'The four pillars. Responsibility surrounds Agency, Design and Learning.' },
    h('p.frame-bar', null, h('b', null, frame.name), h('span', null, frame.question)),
    h('ul.frame-held', null, held.map(p => h('li', null, letterBlock(p.name[0]), h('p', null, h('b', null, p.name), h('span', null, p.question))))));
}
