// Fictional learners only.
const ids = ['welcome', 'opening', 'aibasics', 'pause', 'pausesteps', 'uses', 'poui', 'humanai', 'boundary', 'quiz', 'results', 'commit'];
export const KEY = 'poui-lab-01-v1';
export const right = { 0: { pick: 1, revealed: true }, 1: { pick: 1, revealed: true }, 2: { pick: 2, revealed: true }, 3: { pick: 2, revealed: true }, 4: { pick: 2, revealed: true } };
const done = list => Object.fromEntries(list.map(i => [i, true]));
const poui = Object.fromEntries([0, 1, 2, 3, 4].map(i => [i, { answer: 'A fictional written answer', hint: true, revealed: true }]));
// The Year 4 case: answers 2, 1, 3, 0, 3. The equivalent knowledge check: 2, 0, 1, 3, 2.
export const transferRight = { 0: { pick: 2, revealed: true }, 1: { pick: 1, revealed: true }, 2: { pick: 3, revealed: true }, 3: { pick: 0, revealed: true }, 4: { pick: 3, revealed: true } };
export const quiz2Right = { 0: { pick: 2, revealed: true }, 1: { pick: 0, revealed: true }, 2: { pick: 1, revealed: true }, 3: { pick: 3, revealed: true }, 4: { pick: 2, revealed: true } };
export const transfer2Right = { 0: { pick: 0, revealed: true }, 1: { pick: 3, revealed: true }, 2: { pick: 1, revealed: true }, 3: { pick: 2, revealed: true }, 4: { pick: 1, revealed: true } };
export const ready = { rules: 'v2.1', transfer: transferRight, name: 'Test Educator', screen: 'cert', openingNote: '', forget: 'P', completed: done(ids), poui, hai: {}, quiz: right, commit: 'Prepare a generic check-in structure', commitStep: 'P', credId: '', order: [], rating: { stars: 0, useful: '', text: '', sent: false, synced: false }, resTab: 'poster' };
export const midway = { ...ready, name: '', screen: 'poui', completed: done(ids.slice(0, 6)), poui: { 0: poui[0], 1: { answer: 'They may be guessing at a cause.', hint: false, revealed: false } }, quiz: {}, commit: '' };
export const critMissed = { ...ready, screen: 'results', completed: done(ids.slice(0, 9)), quiz: { ...right, 1: { pick: 0, revealed: true }, 2: { pick: 0, revealed: true }, 3: { pick: 3, revealed: true } } };
export const made = { ...ready, credId: 'BLL01-L0001', issuedOn: '26 December 2026', completed: { ...ready.completed, cert: true } };
export const rewritten = { ...midway, draft: { 1: true }, redraft: { line: 'We have noticed some missed work.', why: 'It gives no cause.', compared: true } };

// Saved before version 2.1: no `rules`, no fresh case. `finishedV20` met every version 2.0 rule; `partV20` had not reached the check.
const { rules, transfer, ...old } = ready;
export const finishedV20 = old;
export const madeV20 = { ...old, credId: 'BLL01-L0001', issuedOn: '26 December 2026', completed: { ...old.completed, cert: true } };
export const partV20 = { ...old, screen: 'quiz', completed: Object.fromEntries(['welcome', 'opening', 'aibasics', 'pause', 'pausesteps', 'uses', 'poui', 'humanai', 'boundary'].map(i => [i, true])), quiz: {}, commit: '' };
// Version 2.0 allowed 3 of 5 when both critical items were right.
export const lowV20 = { ...old, quiz: { ...right, 0: { pick: 0, revealed: true }, 2: { pick: 0, revealed: true } } };
