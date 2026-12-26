// Browser-local progress for one course. Nothing in this file touches the network.
//
// The storage key and field names are those of the first release, so existing learners keep
// their progress and the site can be rolled back without losing it.
import { activitiesOf } from './completion.js';

const text = (v, max = 4000) => (typeof v === 'string' ? v.slice(0, max) : '');

export const emptyState = () => ({
  screen: '', name: '', openingNote: '', forget: '', completed: {}, poui: {}, hai: {}, quiz: {},
  commit: '', plan: {}, draft: {}, redraft: {}, commitStep: '', order: [], credId: '', issuedOn: '',
  rating: { stars: 0, useful: '', next: '', text: '', sent: false },
});

// Everything read back is checked, so damaged or hand-edited storage cannot break the course
// or stand in for evidence of completion.
export function sanitise(raw, course) {
  const s = emptyState();
  if (!raw || typeof raw !== 'object') return s;
  const lessons = course.modules.flatMap(m => m.lessons);
  const done = raw.completed && typeof raw.completed === 'object' ? { ...raw.completed } : {};
  const renamed = { aican: 'aibasics', aicannot: 'aibasics', pausepa: 'pausesteps', pauseuse: 'pausesteps' };
  // First-release drafts split two lessons in half; both halves were needed.
  if (done.aican && done.aicannot) done.aibasics = true;
  if (done.pausepa && done.pauseuse) done.pausesteps = true;
  lessons.forEach(l => { if (done[l.id] === true) s.completed[l.id] = true; });
  const screen = renamed[raw.screen] || raw.screen;
  s.screen = lessons.some(l => l.id === screen) ? screen : '';
  s.name = text(raw.name, 120).trim();
  s.openingNote = text(raw.openingNote); s.commit = text(raw.commit, 600);
  for (const id of ['when', 'use', 'check']) { const v = text(raw.plan?.[id], 160); if (v) s.plan[id] = v; }
  s.credId = /^BLL01-([A-Z2-9]{6}|L\d{4,})$/.test(raw.credId) ? raw.credId : '';
  s.issuedOn = text(raw.issuedOn, 40);
  for (const { type, block } of activitiesOf(course)) {
    const value = SANITISERS[type]?.(raw[block.key], block);
    if (value !== undefined) s[block.key] = value;
    if (block.rewrite) s[block.rewrite.key] = rewritten(raw[block.rewrite.key]);
  }
  const r = raw.rating || {};
  s.rating = { stars: [1, 2, 3, 4, 5].includes(r.stars) ? r.stars : 0, useful: text(r.useful, 60), next: text(r.next, 100), text: text(r.text, 600), sent: r.sent === true && r.synced !== false };
  return s;
}

const byIndex = (raw, items, one) => {
  const out = {};
  if (raw && typeof raw === 'object') items.forEach((item, i) => { const v = raw[i] && one(raw[i], item); if (v) out[i] = v; });
  return out;
};
const rewritten = v => {
  const out = {};
  for (const id of ['line', 'why']) { const t = text(v?.[id], 600); if (t) out[id] = t; }
  if (v?.compared === true && out.line) out.compared = true;
  return out;
};
const SANITISERS = {
  guidedPrompts: (raw, b) => byIndex(raw, b.prompts, v => (typeof v === 'object' ? { answer: text(v.answer), hint: v.hint === true, revealed: v.revealed === true } : null)),
  classify: (raw, b) => byIndex(raw, b.items, v => b.categories.find(c => c.id === v || c.was?.includes(v))?.id),
  quiz: (raw, b) => byIndex(raw, b.questions, (v, q) => {
    const valid = Number.isInteger(v.pick) && v.pick >= 0 && v.pick < q.options.length;
    return valid ? { pick: v.pick, revealed: v.revealed === true } : null;
  }),
  critique: (raw, b) => byIndex(raw, b.lines, v => v === true),
  order: (raw, b) => (Array.isArray(raw) && raw.every((v, i) => v === b.steps[i]?.letter) ? raw.slice(0, b.steps.length) : []),
  chooseOne: (raw, b) => (b.options.some(o => o.letter === raw) ? raw : ''),
};

export function createStore(course, storage = safeStorage()) {
  const { storageKey } = course;
  let raw = null, readable = !!storage;
  try { raw = JSON.parse(storage?.getItem(storageKey) ?? 'null'); } catch { raw = null; }
  const store = {
    state: sanitise(raw, course),
    // false when the browser blocks storage: the course still runs, for this visit only.
    persistent: readable,
    set(patch) { Object.assign(store.state, typeof patch === 'function' ? patch(store.state) : patch); save(); },
    setItem(key, index, patch) { store.set(s => ({ [key]: { ...s[key], [index]: { ...(s[key][index] || {}), ...patch } } })); },
    hasProgress() {
      const { screen, name, openingNote, completed, commit } = store.state;
      return !!(screen || name || openingNote || commit || Object.keys(completed).length);
    },
    clear() {
      store.state = emptyState();
      try { storage?.removeItem(storageKey); storage?.removeItem(storageKey + '-seq'); } catch { /* nothing stored */ }
    },
  };
  function save() {
    try { if (!storage) throw 0; storage.setItem(storageKey, JSON.stringify(store.state)); store.persistent = true; }
    catch { store.persistent = false; }
  }
  return store;
}

function safeStorage() {
  try { const t = '__bloom__'; localStorage.setItem(t, '1'); localStorage.removeItem(t); return localStorage; } catch { return null; }
}
