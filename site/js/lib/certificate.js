// One certificate layout, drawn twice: as SVG on the page and as vector text in the PDF. Units are millimetres, A4 landscape.
import { SITE } from '../config.js';
const INK = '#163047', TEAL = '#1F7E7C', DEEP = '#1A6B69', SOFT = '#4A5B69', RULE = '#C9CFD0', OCHRE = '#CD9B34', WHITE = '#FFFFFF';
const FACES = {
  serif: { css: "600 {s}px 'Source Serif 4', Georgia, serif", pdf: 'BloomSerif', file: 'document-serif-600.ttf' },
  sans: { css: "400 {s}px 'Source Sans 3', Arial, sans-serif", pdf: 'BloomSans', file: 'document-sans-400.ttf' },
  bold: { css: "600 {s}px 'Source Sans 3', Arial, sans-serif", pdf: 'BloomSansBold', file: 'document-sans-600.ttf' },
};
// The logo's block B, in its own 120-unit square, with see-through strokes already mixed into flat colours for the PDF.
const CREAM = '#F7F5F0', AQUA = '#2DB5A8';
const LETTER = [['m', 44.5, 40.1], ['l', 71, 40.1], ['c', 82.7, 40.1, 89, 45.3, 89, 53.5], ['c', 89, 59.5, 85.1, 63.5, 78.9, 65.1], ['c', 86.9, 66.7, 91.5, 71.7, 91.5, 78.9], ['c', 91.5, 87.9, 84.1, 93.1, 71.7, 93.1], ['l', 44.5, 93.1], ['l', 44.5, 87.5], ['l', 49.5, 87.5], ['l', 49.5, 45.7], ['l', 44.5, 45.7], ['z'],
  ['m', 58.9, 46.5], ['l', 58.9, 62.9], ['l', 69.3, 62.9], ['c', 75.9, 62.9, 79.5, 59.7, 79.5, 54.6], ['c', 79.5, 49.5, 75.9, 46.5, 69.3, 46.5], ['z'], ['m', 58.9, 69.1], ['l', 58.9, 86.7], ['l', 70.7, 86.7], ['c', 78.3, 86.7, 82.1, 83.3, 82.1, 77.9], ['c', 82.1, 72.5, 78.3, 69.1, 70.7, 69.1], ['z']];
const points = (...p) => p.map(([x, y], i) => [i ? 'l' : 'm', x, y]);
const box = (x, y, w, h) => [...points([x, y], [x + w, y], [x + w, y + h], [x, y + h]), ['z']];
const MARK = [
  { d: [...points([18.2, 22.6], [89.2, 18.6], [102, 29.6], [32, 29.6]), ['z']], fill: '#24415A', stroke: CREAM, w: 4.5 },
  { d: points([27.2, 23.4], [83.2, 20.2]), stroke: '#2CA49C', w: 2.6 },
  { d: [...points([18.2, 22.6], [32, 29.6], [32, 103.6], [18.2, 91.6]), ['z']], fill: CREAM, stroke: CREAM, w: 4.5 },
  { d: points([24.6, 33.1], [24.6, 90.6]), stroke: '#AFB4B6', w: 1.6 },
  { d: box(31, 28.6, 72, 76), fill: '#1B3347', stroke: CREAM, w: 4.5 }, { d: box(36.5, 34.1, 61, 65), stroke: '#205762', w: 1.3 },
  { d: LETTER.map(([c, ...n]) => [c, ...n.map((v, i) => v + (i % 2 ? 2.2 : 2.4))]), fill: '#205762' }, { d: LETTER, fill: CREAM },
];
const mark = (ops, x, y, k) => MARK.forEach(p => ops.push({ t: 'path', d: p.d.map(([c, ...n]) => [c, ...n.map((v, i) => (i % 2 ? y : x) + v * k)]), fill: p.fill, stroke: p.stroke, w: p.w && p.w * k }));

let ruler;
const width = (t, face, size) => { ruler ||= document.createElement('canvas').getContext('2d'); ruler.font = FACES[face].css.replace('{s}', '100'); return ruler.measureText(t).width * size / 100; };
function wrap(t, face, size, max) {
  const lines = []; let line = '';
  for (const word of t.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && width(next, face, size) > max) { lines.push(line); line = word; } else line = next;
  }
  return line ? [...lines, line] : lines;
}
export const HEXAGON = [[250, 22], [452, 137], [452, 363], [250, 478], [48, 363], [48, 137]];

// A certificate made on the learner's device has this marker in place of an ID. It is the same for everyone, so it is never shown.
export const localId = course => `${course.credentialPrefix}-L0001`;
export const isLocalId = id => /-L\d+$/.test(id);
export const verifyUrl = id => `${location.origin}/verify?id=${encodeURIComponent(id)}`;

// The lettering in the logo, as flat move, line and curve steps that both the page and the PDF can draw.
export async function logoLettering() {
  const r = await fetch(new URL('../../logo-light.svg', import.meta.url)); if (!r.ok) throw new Error('logo');
  const svg = new DOMParser().parseFromString(await r.text(), 'image/svg+xml');
  return [...svg.querySelectorAll('.lettering')].map(p => steps(p.getAttribute('d')));
}
function steps(d) {
  const out = []; let x = 0, y = 0, sx = 0, sy = 0; const to = (c, ...n) => { out.push([c, ...n]); [x, y] = n.slice(-2); };
  for (const [, c, rest] of d.matchAll(/([MHVLQZ])([^MHVLQZ]*)/g)) {
    const n = (rest.match(/-?[\d.]+/g) || []).map(Number);
    if (c === 'Z') { out.push(['z']); [x, y] = [sx, sy]; continue; }
    const size = { M: 2, L: 2, H: 1, V: 1, Q: 4 }[c];
    for (let i = 0; i < n.length; i += size) {
      const [p, q, u, v] = n.slice(i, i + size);
      if (c === 'M' && !i) { to('m', p, q); [sx, sy] = [p, q]; } else if (c === 'H') to('l', p, y); else if (c === 'V') to('l', x, p); else if (c !== 'Q') to('l', p, q);
      else to('c', x + (p - x) * 2 / 3, y + (q - y) * 2 / 3, u + (p - u) * 2 / 3, v + (q - v) * 2 / 3, u, v);
    }
  }
  return out;
}

// data: { name, id, issuedOn, commitment, course, qr: module matrix or null }
export function layout({ name, id, issuedOn, commitment, course, qr, lettering }) {
  const ops = []; const L = 22, MAIN = 176, R = 246;
  const text = (t, x, y, size, face = 'sans', color = INK, align = 'left') => ops.push({ t: 'text', text: t, x, y, size, face, color, align });
  const lines = (t, x, y, size, lead, max, face, color, limit = 9) => { const all = wrap(t, face, size, max); const ls = all.slice(0, limit); if (all.length > limit) ls[limit - 1] = ls[limit - 1].replace(/\W*\S*$/, '…'); ls.forEach((l, i) => text(l, x, y + i * lead, size, face, color)); return y + ls.length * lead; };
  const line = (x1, y1, x2, y2, w, color, dash) => ops.push({ t: 'line', x1, y1, x2, y2, w, color, dash });
  ops.push({ t: 'rect', x: 0, y: 0, w: 297, h: 210, color: WHITE });

  const tile = 17; ops.push({ t: 'rect', x: L, y: 15, w: tile, h: tile, color: '#15293A' }); mark(ops, L + tile * 0.11, 15 + tile * 0.11, tile * 0.78 / 120);
  // The logo's own lettering, from logo-light.svg, set beside the block at the same scale as in the logo.
  const k = tile / 88, X = L - 20 * k, Y = 15 - 17 * k;
  lettering.forEach(d => ops.push({ t: 'path', fill: INK, d: d.map(([c, ...n]) => [c, ...n.map((v, i) => (i % 2 ? Y : X) + v * k)]) })); line(X + 297 * k, Y + 36 * k, X + 297 * k, Y + 84 * k, 0.3, INK);
  text('Certificate of completion', L, 52, 7.4, 'serif', DEEP);
  text('This records that', L, 66, 4.6, 'sans', SOFT);
  let size = 17; while (size > 9 && width(name, 'serif', size) > MAIN) size -= 0.5;
  const nameLines = wrap(name, 'serif', size, MAIN).slice(0, 2);
  nameLines.forEach((l, i) => text(l, L, 82 + i * size * 1.05, size, 'serif'));
  let y = 82 + (nameLines.length - 1) * size * 1.05 + 12;
  text('completed', L, y, 4.6, 'sans', SOFT);
  y = lines(course.title, L, y + 10.5, 9, 10, MAIN, 'serif', INK);
  text(`${course.number}, ${course.strand.toLowerCase()}`, L, y - 2.2, 4.6);
  y = lines(course.certificate.statement, L, y + 7, 4.2, 5.8, 164, 'sans', INK);
  if (commitment) lines(`Their safe-use commitment: “${commitment}”`, L, y + 2, 4.2, 5.6, 164, 'sans', SOFT, 3);

  // The PAUSE line: solid for the educator, dashed beside it where AI drafts.
  if (course.pause) { const ly = 165; line(L, ly, 275, ly, 0.9, INK); line(98, ly + 2.4, 130, ly + 2.4, 0.5, OCHRE, [1.8, 1.4]);
  [['P', L], ['A', 62], ['U', 142], ['S', 186], ['E', 230]].forEach(([c, x]) => text(c, x, ly - 3, 8, 'serif')); }
  [['Issued', issuedOn, L], ['Learning time', `About ${course.minutes} minutes, self-paced`, 72], isLocalId(id) ? ['Online record', 'Not registered online', 142] : ['Credential ID', id, 142], ['Course', `${course.code} ${course.version}`, 200]].forEach(([k, v, x]) => { text(k, x, 178, 3.6, 'sans', SOFT); text(v, x, 183.4, 4.2, 'bold'); });
  lines('Records course completion only. It is not accredited CPD and does not confer clinical, counselling, safeguarding-specialist or regulated professional competence.', L, 195, 3.5, 4.6, 253, 'sans', SOFT);

  badge(ops, R, 48, 50, course);
  if (qr) {
    const s = 26, m = s / qr.length, x0 = R - s / 2, y0 = 88;
    qr.forEach((row, r) => row.forEach((on, c) => on && ops.push({ t: 'rect', x: x0 + c * m, y: y0 + r * m, w: m * 1.02, h: m * 1.02, color: INK })));
    text('Scan to verify', R, 120, 4.2, 'bold', INK, 'center');
  } else {
    text('Local record', R, 88, 4.6, 'bold', INK, 'center');
    text('Made on the learner’s device.', R, 94.4, 4, 'sans', SOFT, 'center');
  }
  return ops;
}

function badge(ops, cx, cy, d, course) {
  const k = d / 500, X = x => cx + (x - 250) * k, Y = y => cy + (y - 250) * k;
  ops.push({ t: 'poly', points: HEXAGON.map(([x, y]) => [X(x), Y(y)]), color: DEEP });
  mark(ops, X(180), Y(75), 1.16 * k);
  const t = (s, y, size, face) => ops.push({ t: 'text', text: s, x: cx, y: Y(y), size: size * k, face, color: WHITE, align: 'center' });
  t(course.certificate.badge, 278, 78, 'serif'); t('Course completed', 326, 36, 'bold'); t(course.number, 372, 34, 'sans');
}

export function toSvg(ops, label) {
  const NS = 'http://www.w3.org/2000/svg'; const el = (n, a) => { const e = document.createElementNS(NS, n); for (const [k, v] of Object.entries(a)) if (v !== undefined) e.setAttribute(k, v); return e; };
  const svg = el('svg', { viewBox: '0 0 297 210', role: 'img', 'aria-label': label, class: 'certificate-art' });
  for (const o of ops) {
    if (o.t === 'rect') svg.append(el('rect', { x: o.x, y: o.y, width: o.w, height: o.h, fill: o.color }));
    if (o.t === 'path') svg.append(el('path', { d: o.d.map(([c, ...n]) => c.toUpperCase() + n.map(v => +v.toFixed(3)).join(' ')).join(''), fill: o.fill || 'none', 'fill-rule': 'evenodd', stroke: o.stroke, 'stroke-width': o.w, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));
    if (o.t === 'poly') svg.append(el('polygon', { points: o.points.map(p => p.join()).join(' '), fill: o.color }));
    if (o.t === 'line') svg.append(el('line', { x1: o.x1, y1: o.y1, x2: o.x2, y2: o.y2, stroke: o.color, 'stroke-width': o.w, 'stroke-dasharray': o.dash?.join(' ') }));
    if (o.t === 'text') { const e = el('text', { x: o.x, y: o.y, 'font-size': o.size, class: `face-${o.face}`, fill: o.color, 'text-anchor': o.align === 'center' ? 'middle' : 'start' }); e.textContent = o.text; svg.append(e); }
  }
  return svg;
}

const loadScript = src => new Promise((ok, fail) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = fail; document.head.append(s); });
const asset = path => new URL(`../../${path}`, import.meta.url).href;

// The PDF library and document fonts load only when someone asks for a PDF.
export async function toPdf(ops, { title }) {
  if (!window.jspdf) await loadScript(asset('js/vendor/jspdf.umd.min.js'));
  const pdf = new window.jspdf.jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4', compress: true });
  await Promise.all(Object.values(FACES).map(async f => {
    const r = await fetch(asset(`fonts/${f.file}`)); if (!r.ok) throw new Error('font');
    const bytes = new Uint8Array(await r.arrayBuffer()); let s = ''; for (let i = 0; i < bytes.length; i += 8192) s += String.fromCharCode(...bytes.subarray(i, i + 8192));
    pdf.addFileToVFS(f.file, btoa(s)); pdf.addFont(f.file, f.pdf, 'normal');
  }));
  pdf.setProperties({ title, author: SITE.name, creator: SITE.name }); pdf.setLanguage?.('en-GB');
  for (const o of ops) {
    if (o.t === 'rect') { pdf.setFillColor(o.color); pdf.rect(o.x, o.y, o.w, o.h, 'F'); }
    if (o.t === 'path') {
      const trace = () => pdf.path(o.d.map(([c, ...n]) => ({ op: c === 'z' ? 'h' : c, c: n })));
      if (o.fill) { pdf.setFillColor(o.fill); trace(); pdf.fillEvenOdd(); }
      if (o.stroke) { pdf.setDrawColor(o.stroke); pdf.setLineWidth(o.w); pdf.setLineDashPattern([], 0); pdf.setLineJoin('round'); pdf.setLineCap('round'); trace(); pdf.stroke(); pdf.setLineCap('butt'); }
    }
    if (o.t === 'poly') { pdf.setFillColor(o.color); const [a, ...rest] = o.points; let p = a; pdf.lines(rest.map(q => { const d = [q[0] - p[0], q[1] - p[1]]; p = q; return d; }), a[0], a[1], [1, 1], 'F', true); }
    if (o.t === 'line') { pdf.setDrawColor(o.color); pdf.setLineWidth(o.w); pdf.setLineDashPattern(o.dash || [], 0); pdf.line(o.x1, o.y1, o.x2, o.y2); }
    if (o.t === 'text') { pdf.setFont(FACES[o.face].pdf, 'normal'); pdf.setFontSize(o.size * 72 / 25.4); pdf.setTextColor(o.color); pdf.text(o.text, o.x, o.y, { align: o.align }); }
  }
  return pdf.output('blob');
}

export async function qrMatrix(url) {
  const { qrcode } = await import('../vendor/qrcode.js'); const q = qrcode(0, 'M'); q.addData(url); q.make();
  const n = q.getModuleCount(); return Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => q.isDark(r, c)));
}

// Letters the embedded document fonts can print: Latin, including accents used in Caribbean, European and transliterated South Asian names.
export const printable = t => !/[^\u0020-\u024F\u1E00-\u1EFF\u2010-\u2026]/.test(t);
