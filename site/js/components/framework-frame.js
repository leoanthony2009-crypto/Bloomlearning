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

// `credit` is the copyright line. It sits inside the frame so that it stays with the drawing in a screenshot.
export function frameworkFrame({ pillars }, credit) {
  const held = pillars.filter(p => p.id !== 'responsibility'), frame = pillars.find(p => p.id === 'responsibility');
  return h('div.frame', { role: 'group', 'aria-label': 'The four pillars. Responsibility surrounds Agency, Design and Learning.' },
    h('p.frame-bar', null, h('b', null, frame.name), h('span', null, frame.question)),
    h('ul.frame-held', null, held.map(p => h('li', null, letterBlock(p.name[0]), h('p', null, h('b', null, p.name), h('span', null, p.question))))),
    credit && h('p.frame-credit', null, credit));
}

// How the parts fit together. A loop with four steps goes round one lab. Inside the lab, the stages run in
// order and each pillar's line passes through all of them. Phones get the same drawing turned on its side.
const NAVY = '#163047', TEAL = '#1A6B69', BRIGHT = '#2DB5A8', IVORY = '#F4F1EA', SLATE = '#4A5B69', STEEL = '#3A566E';
const SERIF = "'Source Serif 4', Georgia, serif", SANS = "'Source Sans 3', Arial, sans-serif";
const CYCLE = ['Listen', 'Understand', 'Improve', 'Flourish'];
export function partsDrawing({ pillars, stages }, tall = false) {
  const [W, H] = tall ? [360, 700] : [1200, 760];
  const svg = shape('svg', { class: tall ? 'parts is-tall' : 'parts is-wide', viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Listen, Understand, Improve and Flourish form a loop around one lab. Inside it, five stages run in order: Orientate, Explore, Practise, Review and Apply. Lines from Agency, Design, Learning and Responsibility pass through every stage.' });
  const put = (tag, attrs, text) => svg.appendChild(shape(tag, attrs, text));
  const word = (text, x, y, size, fill, { serif, weight = 600, anchor = 'middle' } = {}) => put('text', { x, y, fill, 'font-size': size, 'font-weight': weight, 'text-anchor': anchor, 'font-family': serif ? SERIF : SANS }, text);
  const block = (letter, x, y, size) => { const k = size / 107, g = put('g', { transform: `translate(${x} ${y}) scale(${k}) translate(-2 0)` });
    g.append(shape('polygon', { points: '8.5,8.9 87.5,3.4 101.9,14.5 22.3,14.5', fill: STEEL }), shape('polygon', { points: '5.5,10.3 20.5,16.9 20.5,104.8 5.5,91.3', fill: TEAL }), shape('rect', { x: 22.5, y: 16.5, width: 83, height: 90, rx: 1.5, fill: NAVY }),
      shape('rect', { x: 27, y: 21, width: 74, height: 81, rx: 1.5, fill: 'none', stroke: IVORY, 'stroke-opacity': .35, 'stroke-width': 1.2 }), shape('text', { x: 64, y: 87, fill: IVORY, 'font-size': 72, 'font-weight': 600, 'text-anchor': 'middle', 'font-family': SERIF }, letter)); };
  const arrow = (x, y, turn, k = 1) => put('path', { d: 'M-9 -11L9 0L-9 11Z', fill: BRIGHT, transform: `translate(${x} ${y}) rotate(${turn}) scale(${k})` });
  put('rect', { width: W, height: H, rx: 8, fill: NAVY });
  // The loop, with each step's name set into the line.
  const [lx, ly, lw, lh, r] = tall ? [16, 40, 328, 622, 34] : [44, 66, 1112, 628, 90];
  put('rect', { x: lx, y: ly, width: lw, height: lh, rx: r, fill: 'none', stroke: BRIGHT, 'stroke-width': tall ? 3 : 5 });
  const size = tall ? 19 : 34, half = tall ? [33, 58, 42, 42] : [62, 102, 76, 80], at = tall ? [[98, ly], [252, ly], [252, ly + lh], [98, ly + lh]] : [[360, ly], [840, ly], [840, ly + lh], [360, ly + lh]];
  CYCLE.forEach((name, i) => { const [x, y] = at[i]; put('rect', { x: x - half[i], y: y - 20, width: half[i] * 2, height: 40, fill: NAVY }); word(name, x, y + size * .32, size, IVORY, { serif: true }); });
  if (tall) { arrow(166, ly, 0, .7); arrow(lx + lw, 350, 90, .7); arrow(174, ly + lh, 180, .7); arrow(lx, 350, -90, .7); }
  else { arrow(580, ly, 0, 1.3); arrow(lx + lw, 380, 90, 1.3); arrow(600, ly + lh, 180, 1.3); arrow(lx, 380, -90, 1.3); }
  // One lab.
  const [px, py, pw, ph] = tall ? [36, 76, 288, 552] : [104, 128, 992, 504]; put('rect', { x: px, y: py, width: pw, height: ph, rx: 5, fill: IVORY });
  const n = stages.length;
  if (tall) {
    const cx = pillars.map((_, i) => px + 36 + i * 69), top = py + 122, step = 84;
    word('One lab', px + 16, py + 27, 17, SLATE, { anchor: 'start' });
    cx.forEach(x => put('path', { d: `M${x} ${py + 92}V${top + (n - 1) * step + 57}`, stroke: TEAL, 'stroke-width': 3 }));
    pillars.forEach((p, i) => { block(p.name[0], cx[i] - 23, py + 40, 46); put('rect', { x: cx[i] - 34, y: py + 91, width: 68, height: 18, fill: IVORY }); word(p.name, cx[i], py + 105, 12.5, NAVY); });
    stages.forEach((s, i) => { const y = top + i * step, last = i === n - 1; put('path', { d: `M${px + 14} ${y}H${px + pw - 14}V${y + 30}${last ? '' : `H${px + pw / 2 + 12}L${px + pw / 2} ${y + 40}L${px + pw / 2 - 12} ${y + 30}`}H${px + 14}Z`, fill: NAVY }); word(s.name, px + pw / 2, y + 21, 17, IVORY, { serif: true });
      cx.forEach(x => put('circle', { cx: x, cy: y + 57, r: 6.5, fill: TEAL, stroke: IVORY, 'stroke-width': 2.5 })); });
  } else {
    const x0 = 392, w = 134, rowY = i => 278 + i * 88;
    word('One lab', px + 30, py + 60, 26, SLATE, { anchor: 'start' });
    stages.forEach((s, i) => { const x = x0 + i * w; if (i % 2 === 0) put('rect', { x: x + 2, y: 226, width: w - 4, height: 378, fill: '#E3E9E4' });
      put('path', { d: `M${x + 2} 164H${x + w - 14}L${x + w + 2} 192L${x + w - 14} 220H${x + 2}${i ? 'L' + (x + 18) + ' 192' : ''}Z`, fill: NAVY }); word(s.name, x + w / 2 + (i ? 4 : -4), 199, 21, IVORY, { serif: true }); });
    pillars.forEach((p, i) => { const y = rowY(i); put('path', { d: `M${x0 + 2} ${y}H${x0 + n * w - 14}`, stroke: TEAL, 'stroke-width': 4 }); block(p.name[0], px + 28, y - 38, 74);
      word(p.name, 222, y + 8, 24, NAVY, { serif: true, anchor: 'start' });
      stages.forEach((_, j) => put('circle', { cx: x0 + j * w + w / 2, cy: y, r: 10, fill: TEAL, stroke: IVORY, 'stroke-width': 4 })); });
  }
  return svg;
}
