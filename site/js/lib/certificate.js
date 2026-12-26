// One certificate layout, drawn twice: as SVG on the page and as vector text in the PDF. Units are millimetres, A4 landscape.
import { SITE } from '../config.js';
const INK = '#163047', TEAL = '#1F7E7C', DEEP = '#1A6B69', SOFT = '#4A5B69', RULE = '#C9CFD0', OCHRE = '#CD9B34', WHITE = '#FFFFFF';
const FACES = {
  serif: { css: "600 {s}px 'Source Serif 4', Georgia, serif", pdf: 'BloomSerif', file: 'document-serif-600.ttf' },
  sans: { css: "400 {s}px 'Source Sans 3', Arial, sans-serif", pdf: 'BloomSans', file: 'document-sans-400.ttf' },
  bold: { css: "600 {s}px 'Source Sans 3', Arial, sans-serif", pdf: 'BloomSansBold', file: 'document-sans-600.ttf' },
};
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

export const isLocalId = id => /-L\d+$/.test(id);
export const verifyUrl = id => `${location.origin}/verify?id=${encodeURIComponent(id)}`;

// data: { name, id, issuedOn, commitment, course, qr: module matrix or null }
export function layout({ name, id, issuedOn, commitment, course, qr }) {
  const ops = []; const L = 22, MAIN = 176, R = 246;
  const text = (t, x, y, size, face = 'sans', color = INK, align = 'left') => ops.push({ t: 'text', text: t, x, y, size, face, color, align });
  const lines = (t, x, y, size, lead, max, face, color, limit = 9) => { const all = wrap(t, face, size, max); const ls = all.slice(0, limit); if (all.length > limit) ls[limit - 1] = ls[limit - 1].replace(/\W*\S*$/, '…'); ls.forEach((l, i) => text(l, x, y + i * lead, size, face, color)); return y + ls.length * lead; };
  const line = (x1, y1, x2, y2, w, color, dash) => ops.push({ t: 'line', x1, y1, x2, y2, w, color, dash });
  ops.push({ t: 'rect', x: 0, y: 0, w: 297, h: 210, color: WHITE });

  text('BLOOM', L, 27, 8, 'serif'); const w = width('BLOOM', 'serif', 8);
  line(L + w + 3.4, 20.6, L + w + 3.4, 27.6, 0.3, INK); text('Learning Labs', L + w + 6.8, 27, 6, 'sans');
  text('Certificate of completion', L, 52, 7.4, 'serif', DEEP);
  text('This records that', L, 66, 4.6, 'sans', SOFT);
  let size = 17; while (size > 9 && width(name, 'serif', size) > MAIN) size -= 0.5;
  const nameLines = wrap(name, 'serif', size, MAIN).slice(0, 2);
  nameLines.forEach((l, i) => text(l, L, 82 + i * size * 1.05, size, 'serif'));
  let y = 82 + (nameLines.length - 1) * size * 1.05 + 12;
  text('completed', L, y, 4.6, 'sans', SOFT);
  y = lines(course.title, L, y + 10.5, 9, 10, MAIN, 'serif', INK);
  text(`${course.number}, ${course.strand.toLowerCase()}`, L, y - 2.2, 4.6);
  y = lines('They worked through every lesson, a guided fictional scenario and a knowledge check, with both critical privacy and safeguarding questions answered correctly.', L, y + 7, 4.2, 5.8, 164, 'sans', INK);
  if (commitment) lines(`Their safe-use commitment: “${commitment}”`, L, y + 2, 4.2, 5.6, 164, 'sans', SOFT, 3);

  // The PAUSE line: solid for the educator, dashed beside it where AI drafts.
  const ly = 165; line(L, ly, 275, ly, 0.9, INK); line(98, ly + 2.4, 130, ly + 2.4, 0.5, OCHRE, [1.8, 1.4]);
  [['P', L], ['A', 62], ['U', 142], ['S', 186], ['E', 230]].forEach(([c, x]) => text(c, x, ly - 3, 8, 'serif'));
  [['Issued', issuedOn, L], ['Learning time', `About ${course.minutes} minutes, self-paced`, 72], ['Credential ID', id, 142], ['Course', `${course.code} ${course.version}`, 200]].forEach(([k, v, x]) => { text(k, x, 178, 3.6, 'sans', SOFT); text(v, x, 183.4, 4.2, 'bold'); });
  lines('Records course completion only. It is not accredited CPD and does not confer clinical, counselling, safeguarding-specialist or regulated professional competence.', L, 195, 3.5, 4.6, 253, 'sans', SOFT);

  badge(ops, R, 48, 50, course.number);
  if (qr) {
    const s = 26, m = s / qr.length, x0 = R - s / 2, y0 = 88;
    qr.forEach((row, r) => row.forEach((on, c) => on && ops.push({ t: 'rect', x: x0 + c * m, y: y0 + r * m, w: m * 1.02, h: m * 1.02, color: INK })));
    text('Scan to verify', R, 120, 4.2, 'bold', INK, 'center');
  } else {
    text('Local record', R, 88, 4.6, 'bold', INK, 'center');
    ['Made on the learner’s device.', 'Not registered online.'].forEach((t, i) => text(t, R, 94.4 + i * 5.4, 4, 'sans', SOFT, 'center'));
  }
  return ops;
}

function badge(ops, cx, cy, d, number) {
  const k = d / 500, X = x => cx + (x - 250) * k, Y = y => cy + (y - 250) * k;
  ops.push({ t: 'poly', points: HEXAGON.map(([x, y]) => [X(x), Y(y)]), color: DEEP });
  for (const x of [204, 260]) ops.push({ t: 'rect', x: X(x), y: Y(104), w: 36 * k, h: 92 * k, color: WHITE });
  const t = (s, y, size, face) => ops.push({ t: 'text', text: s, x: cx, y: Y(y), size: size * k, face, color: WHITE, align: 'center' });
  t('PAUSE', 278, 78, 'serif'); t('Course completed', 326, 36, 'bold'); t(number, 372, 34, 'sans');
}

export function toSvg(ops, label) {
  const NS = 'http://www.w3.org/2000/svg'; const el = (n, a) => { const e = document.createElementNS(NS, n); for (const [k, v] of Object.entries(a)) if (v !== undefined) e.setAttribute(k, v); return e; };
  const svg = el('svg', { viewBox: '0 0 297 210', role: 'img', 'aria-label': label, class: 'certificate-art' });
  for (const o of ops) {
    if (o.t === 'rect') svg.append(el('rect', { x: o.x, y: o.y, width: o.w, height: o.h, fill: o.color }));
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
