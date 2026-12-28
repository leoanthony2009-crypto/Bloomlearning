// Browser-local progress for one course. Nothing in this file touches the network.
//
// The storage key and field names are those of the first release, so existing learners keep
// their progress and the site can be rolled back without losing it.
import { activitiesOf, completeV20 } from './completion.js';

const text = (v, max = 4000) => (typeof v === 'string' ? v.slice(0, max) : '');

export const emptyState = () => ({
  screen: '', name: '', openingNote: '', forget: '', completed: {}, poui: {}, hai: {}, quiz: {}, quiz2: {}, transfer: {}, transfer2: {},
  // Which completion rules apply: 'v2.0' only for someone who finished under them. `updated` asks for a one-off notice.
  rules: 'v2.1', updated: '',
  commit: '', commitEarlier: '', commitMode: '', plan: {}, planOwn: {}, draft: {}, redraft: {}, commitStep: '', order: [], credId: '', issuedOn: '',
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
  s.commitEarlier = text(raw.commitEarlier, 600); s.commitMode = raw.commitMode === 'own' ? 'own' : '';
  for (const id of ['when', 'use', 'check']) { const v = text(raw.plan?.[id], 160); if (v) s.plan[id] = v; }
  for (const id of ['when', 'own', 'check']) { const v = text(raw.planOwn?.[id], 160); if (v) s.planOwn[id] = v; }
  s.credId = /^BLL01-([A-Z2-9]{6}|L\d{4,})$/.test(raw.credId) ? raw.credId : '';
  s.issuedOn = text(raw.issuedOn, 40);
  for (const { type, block } of activitiesOf(course)) {
    const value = SANITISERS[type]?.(raw[block.key], block);
    if (value !== undefined) s[block.key] = value;
    if (block.rewrite) s[block.rewrite.key] = rewritten(raw[block.rewrite.key]);
    if (block.retry) s[block.retry.key] = SANITISERS.quiz(raw[block.retry.key], block.retry);
  }
  // Progress saved before version 2.1 carries no `rules`. Whoever had met every version 2.0 rule keeps that completion.
  // Anyone part-way through keeps every answer, and is told once what has been added.
  const before = raw.rules !== 'v2.0' && raw.rules !== 'v2.1';
  s.rules = (before || raw.rules === 'v2.0') && completeV20(course, s) ? 'v2.0' : 'v2.1';
  s.updated = raw.updated === 'seen' ? 'seen' : raw.updated === 'v2.1' || (before && s.rules === 'v2.1' && Object.keys(s.completed).length > 0) ? 'v2.1' : '';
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
  guidedPrompts: (raw, b) => byIndex(raw, b.prompts, v => (typeof v === 'object' ? { answer: text(v.answer), hint: v.hint === true, revealed: v.revealed === true, ...(text(v.change, 600) && { change: text(v.change, 600) }) } : null)),
  classify: (raw, b) => byIndex(raw, b.items, v => b.categories.find(c => c.id === v || c.was?.includes(v))?.id),
  quiz: (raw, b) => byIndex(raw, b.questions, (v, q) => {
    const valid = Number.isInteger(v.pick) && v.pick >= 0 && v.pick < q.options.length;
    return valid ? { pick: v.pick, revealed: v.revealed === true } : null;
  }),
  critique: (raw, b) => byIndex(raw, b.lines, v => v === true),
  order: (raw, b) => (Array.isArray(raw) && raw.every((v, i) => v === b.steps[i]?.letter) ? raw.slice(0, b.steps.length) : []),
  chooseOne: (raw, b) => (b.options.some(o => o.letter === raw) ? raw : ''),
};

const filled = v => (typeof v === 'string' ? v.trim() : v && typeof v === 'object' ? Object.keys(v).length : v);
// What counts as having begun: a finished lesson, or something written or chosen in one. Opening a lesson does not.
const WORK = ['completed', 'openingNote', 'forget', 'poui', 'hai', 'quiz', 'quiz2', 'transfer', 'transfer2', 'commit', 'plan', 'planOwn', 'draft', 'redraft', 'order'];

export function createStore(course, storage = browserStorage()) {
  const { storageKey } = course, keys = [storageKey, `${storageKey}-seq`];
  const read = () => { try { return JSON.parse(storage?.getItem(storageKey) ?? 'null'); } catch { return null; } };
  const kept = () => { try { return keys.some(k => storage?.getItem(k) != null); } catch { return false; } };
  const watchers = new Set(); let saving = canWrite(storage);
  const store = {
    state: sanitise(read(), course),
    // false when the browser blocks or runs out of storage: the course still runs, for this visit only.
    get persistent() { return saving; },
    // false when the browser will not even let the page look. Then nobody can say what was saved before.
    readable: !!storage,
    // Called with 'changed' when another tab has saved something, with 'saving' when saving stops or starts again, and 'cleared' when another tab clears this device.
    watch(fn) { watchers.add(fn); return () => watchers.delete(fn); },
    set(patch) { Object.assign(store.state, typeof patch === 'function' ? patch(store.state) : patch); save(); },
    setItem(key, index, patch) { store.set(s => ({ [key]: { ...s[key], [index]: { ...(s[key][index] || {}), ...patch } } })); },
    hasStarted: () => WORK.some(k => filled(store.state[k])),
    // Anything at all, including a feedback draft or the last lesson opened. The privacy page goes by this.
    hasSaved: () => kept() || JSON.stringify(store.state) !== JSON.stringify(emptyState()),
    // Returns false if the browser would not remove it, so that the page never claims more than happened.
    clear() {
      store.state = emptyState();
      try { keys.forEach(k => storage?.removeItem(k)); } catch { /* checked below */ }
      saving = canWrite(storage);
      return !!storage && !kept();
    },
    // Another tab has changed or cleared what is saved. Without this, the next save here would bring it back.
    sync() {
      let raw; try { raw = storage.getItem(storageKey); } catch { return; }
      const work = s => JSON.stringify({ ...s, screen: '' }), was = work(store.state), had = JSON.stringify(store.state) !== JSON.stringify(emptyState());
      if (raw === null) { store.state = emptyState(); saving = canWrite(storage); if (had) tell('cleared'); return; }
      if (!saving) return; // what is typed here exists nowhere else, so it is not swapped for the saved copy
      store.state = sanitise(read(), course); if (work(store.state) !== was) tell('changed');
    },
  };
  const tell = what => watchers.forEach(fn => fn(what));
  function save() {
    const before = saving;
    try { if (!storage) throw 0; storage.setItem(storageKey, JSON.stringify(store.state)); saving = true; } catch { saving = false; }
    if (before !== saving) tell('saving');
  }
  return store;
}

// Reading and writing are tested apart: a full store can still hold a learner's progress.
function browserStorage() { try { localStorage.getItem('__bloom__'); return localStorage; } catch { return null; } }
function canWrite(storage) { try { storage.setItem('__bloom__', '1'); storage.removeItem('__bloom__'); return true; } catch { return false; } }
