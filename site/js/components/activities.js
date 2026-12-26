// Interactive blocks. Each takes (block, ctx) and returns an element. ctx = { store, course, go, refresh, lesson }.
import { h, fill, rich, paragraphs, bullets, focusOn, nextId } from '../lib/dom.js';
import { noteField, radioGroup, stepper } from './fields.js';
import { quizResult } from '../lib/completion.js';
import { concernPanel } from './concern.js';

export function note(b, { store }) {
  return h('div.block', null, h('h2', null, b.title), paragraphs(b.text), noteField({ label: b.label, value: store.state[b.key], onInput: v => store.set({ [b.key]: v }) }));
}

export function chooseOne(b, { store }) {
  const reply = h('div.response', { role: 'status' });
  const show = v => { fill(reply, v && b.response && h('p', null, rich(b.response))); };
  show(store.state[b.key]);
  return h('div.block', null,
    radioGroup({ legend: [b.title, b.note && h('span.optional', null, ` (${b.note.toLowerCase()})`)], legendClass: 'question', value: store.state[b.key],
      options: b.options.map(o => ({ value: o.letter, mark: o.letter, label: o.name })), onChange: v => { store.set({ [b.key]: v }); show(v); } }), reply);
}

export function order(b, { store }) {
  const root = h('div.block'); let miss = '';
  const draw = focusLetter => {
    const got = store.state[b.key]; const done = got.length === b.steps.length;
    fill(root, h('h2', null, b.title), ...paragraphs(b.text),
      h('ol.slots', { 'aria-label': 'Your sequence so far' }, b.steps.map((s, i) => h('li', { class: got[i] ? 'is-filled' : null }, got[i] || h('span.sr-only', null, 'empty')))),
      done ? null : h('div.order-options', null, b.shuffled.map(L => h('button.btn', { type: 'button', 'data-letter': L, 'aria-disabled': got.includes(L) ? 'true' : null, onclick: () => pick(L) }, h('b', null, L), ' ', b.steps.find(s => s.letter === L).label))),
      h('p.response', { role: 'status' }, done ? b.done : miss),
      done ? h('button.btn-text', { type: 'button', onclick: () => { store.set({ [b.key]: [] }); miss = ''; draw(b.shuffled[0]); } }, 'Try again') : '');
    if (focusLetter) root.querySelector(`[data-letter="${focusLetter}"]`)?.focus();
  };
  const pick = L => {
    const got = store.state[b.key]; if (got.includes(L)) return;
    const want = b.steps[got.length];
    if (L === want.letter) { miss = ''; store.set({ [b.key]: [...got, L] }); }
    else { miss = `Not quite. The next step was ${want.letter} (${want.label}). The sequence has reset, so start again from ${b.steps[0].letter}.`; store.set({ [b.key]: [] }); }
    draw(L);
  };
  draw(); return root;
}

export function classify(b, { store }) {
  const tally = h('p.tally', { role: 'status' });
  const count = () => {
    const a = store.state[b.key]; const n = Object.keys(a).length;
    tally.textContent = n ? `${b.items.filter((it, i) => a[i] === it.answer).length} right of ${n} answered` : `${b.items.length} activities`;
  };
  const rows = b.items.map((it, i) => {
    const reply = h('p.classify-reply', { role: 'status' });
    const show = v => {
      if (!v) return; const ok = v === it.answer;
      reply.className = `classify-reply ${ok ? 'is-right' : 'is-wrong'}`;
      fill(reply, h('strong', null, ok ? 'Right. ' : `Not quite: this is ${b.categories.find(c => c.id === it.answer).long}. `), it.why);
    };
    show(store.state[b.key][i]);
    return h('div.classify-row', null, radioGroup({ legend: it.text, value: store.state[b.key][i], cls: 'segmented', options: b.categories.map(c => ({ value: c.id, label: c.label })),
      onChange: v => { store.set(s => ({ [b.key]: { ...s[b.key], [i]: v } })); show(v); count(); } }), reply);
  });
  count();
  return h('div.block', null, h('h2', null, b.title), paragraphs(b.text), tally, rows);
}

export function guidedPrompts(b, { store, refresh }) {
  const answers = () => store.state[b.key];
  let current = Math.max(0, b.prompts.findIndex((_, i) => !answers()[i]?.revealed)); let nudge = false;
  const panel = h('div.practice-prompt'); const sc = b.scenario;
  const wide = matchMedia('(min-width: 64em)').matches;
  const caseFile = h('details.case', { open: true }, h('summary', null, h('span', null, sc.title), h('span.case-label', null, sc.label)),
    h('div.case-body', null, h('p', null, sc.lead), bullets(sc.facts), h('p', null, sc.quoteIntro), h('blockquote', null, `“${sc.quote}”`), h('p.case-task', null, sc.task)));
  const draw = focus => {
    const i = current, p = b.prompts[i], a = answers()[i] || {}; const last = i === b.prompts.length - 1;
    const allDone = b.prompts.every((_, n) => answers()[n]?.revealed);
    const move = n => { current = n; nudge = false; draw('question'); };
    const nudgeId = nextId('nudge');
    const field = noteField({ id: `${b.key}-${i + 1}`, label: 'Your thinking', value: a.answer, rows: 5, describe: nudge ? nudgeId : null, onInput: v => store.setItem(b.key, i, { answer: v }) });
    const reveal = () => {
      if ((answers()[i]?.answer || '').trim().length < 10) { nudge = true; draw('field'); return; }
      nudge = false; store.setItem(b.key, i, { revealed: true, hint: true }); refresh(); draw('model');
    };
    fill(panel, 
      stepper({ label: 'Prompts', noun: 'Prompt', count: b.prompts.length, current: i, onPick: move,
        stateOf: n => { const x = answers()[n] || {}; return x.revealed ? { kind: 'done', label: 'compared' } : x.answer || x.hint ? { kind: 'started', label: 'started' } : { kind: 'todo', label: 'not started' }; } }),
      h('h2', { 'data-focus': 'question' }, p.q), field,
      ...(nudge ? [h('p.field-error', { id: nudgeId, role: 'alert' }, 'Write a sentence of your own first, then compare.')] : []),
      ...(a.hint && !a.revealed ? [h('p.hint', { 'data-focus': 'hint' }, h('strong', null, 'Hint: '), p.hint)] : []),
      ...(a.revealed ? [h('section.model', { 'data-focus': 'model', 'aria-label': 'Model thinking' }, h('h3', null, 'Model thinking'), h('p', null, p.model), h('p.quiet', null, 'You can go back to your own answer and revise it.'))] : []),
      h('div.actions', null,
        !a.revealed && h('button.btn.btn-primary', { type: 'button', onclick: reveal }, 'Compare with model thinking'),
        !a.revealed && !a.hint && h('button.btn', { type: 'button', onclick: () => { store.setItem(b.key, i, { hint: true }); draw('hint'); } }, 'Show a hint'),
        a.revealed && !last && !allDone && h('button.btn.btn-primary', { type: 'button', onclick: () => move(i + 1) }, 'Next prompt'),
        a.revealed && last && !allDone && h('button.btn.btn-primary', { type: 'button', onclick: () => move(b.prompts.findIndex((_, n) => !answers()[n]?.revealed)) }, 'Go to unfinished prompt')),
      ...(allDone ? [h('p.done-line', null, 'All five prompts compared. This part of the course is complete.')] : []));
    if (focus === 'field') field.area.focus(); else if (focus) focusOn(panel.querySelector(`[data-focus="${focus}"]`));
  };
  draw();
  if (!wide && answers()[0]?.answer) caseFile.open = false;
  return h('div.practice', null, h('div.practice-case', null, caseFile), h('div.practice-work', null, h('p.quiet', null, b.notice), panel));
}

export function quiz(b, { store, course, refresh, go }) {
  const root = h('div.block.quiz'); const answers = () => store.state[b.key]; const letters = 'ABCD';
  let current = b.questions.findIndex((_, i) => !answers()[i]?.revealed); if (current < 0) current = 0; let nudge = false;
  const draw = focus => {
    const i = current, q = b.questions[i], a = answers()[i] || {}; const right = a.pick === q.answer;
    const left = b.questions.findIndex((_, n) => !answers()[n]?.revealed);
    const move = n => { current = n; nudge = false; draw('question'); };
    fill(root, 
      stepper({ label: 'Questions', noun: 'Question', count: b.questions.length, current: i, onPick: move,
        stateOf: n => { const x = answers()[n]; return x?.revealed ? (x.pick === b.questions[n].answer ? { kind: 'done', label: 'answered correctly' } : { kind: 'missed', label: 'answered, not correct' }) : { kind: x ? 'started' : 'todo', label: x ? 'chosen, not checked' : 'not answered' }; } }),
      radioGroup({ value: a.pick, disabled: a.revealed, legendClass: 'question', error: nudge && 'Choose an answer first.',
        legend: [h('span.question-meta', null, `Question ${i + 1} of ${b.questions.length}`, a.revealed && q.critical && `. ${q.critical}`), h('span', { 'data-focus': 'question' }, q.q)],
        options: q.options.map((label, n) => ({ value: n, mark: letters[n], label, cls: a.revealed ? (n === q.answer ? 'is-answer' : n === a.pick ? 'is-missed' : 'is-other') : null, note: a.revealed ? (n === q.answer ? 'Correct answer' : n === a.pick ? 'Your answer' : null) : null })),
        onChange: v => { nudge = false; store.setItem(b.key, i, { pick: v, revealed: false }); root.querySelector('.field-error')?.remove(); root.querySelector('.has-error')?.classList.remove('has-error'); } }),
      ...(a.revealed ? [h('div.model', { 'data-focus': 'feedback', class: right ? 'is-right' : 'is-wrong' }, h('h2.model-title', null, right ? 'Correct' : `Not quite. The answer is ${letters[q.answer]}.`), h('p', null, q.why), q.critical && !right && h('p.again', null, h('strong', null, 'You need this one to complete the course. '), left < 0 ? 'You can answer it again from your results.' : 'You can answer it again from your results, once you have checked all five.')),
        ...(q.concern ? [concernPanel(course.concern)] : [])] : []),
      h('div.actions', null,
        !a.revealed && h('button.btn.btn-primary', { type: 'button', onclick: () => {
          if (answers()[i]?.pick === undefined) { nudge = true; draw(); root.querySelector('input')?.focus(); return; }
          store.setItem(b.key, i, { revealed: true }); refresh(); draw('feedback'); } }, 'Check my answer'),
        a.revealed && left >= 0 && h('button.btn.btn-primary', { type: 'button', onclick: () => move(b.questions.findIndex((_, n) => n > i && !answers()[n]?.revealed) >= 0 ? b.questions.findIndex((_, n) => n > i && !answers()[n]?.revealed) : left) }, 'Next question'),
        a.revealed && left < 0 && h('button.btn.btn-primary', { type: 'button', onclick: () => { store.set(s => ({ completed: { ...s.completed, quiz: true } })); go(b.resultsLesson); } }, 'See my results')),
      !a.revealed ? h('p.quiet', null, 'One attempt per question. The two needed for completion can be answered again afterwards.') : '');
    if (focus) focusOn(root.querySelector(`[data-focus="${focus}"]`));
  };
  draw(); return root;
}

export function results(b, { store, course, go, findBlock }) {
  const q = findBlock(b.quiz); const r = quizResult(q, store.state); const a = store.state[b.quiz];
  if (r.answered < r.total) return h('div.block', null, h('h2', null, 'Finish the knowledge check first'), h('p', null, `You have answered ${r.answered} of ${r.total} questions. Your result appears here when all five are answered.`),
    h('div.actions', null, h('button.btn.btn-primary', { type: 'button', onclick: () => go(b.quizLesson) }, 'Go to the knowledge check')));
  const missed = r.critical.filter(c => c.state === 'wrong');
  const state = { right: 'Correct', wrong: 'Re-check needed', todo: 'Not answered' };
  return h('div.block', null,
    h('div.result', null, h('p.result-score', null, h('b', null, `${r.score} of ${r.total}`), ` (${r.percent}%)`),
      h('p', null, r.percent >= 80 ? 'You reached the recommended standard of 80%.' : 'The recommended standard is 80%. You can complete the course below it, so use the review to look again at what you missed.')),
    h('h2', null, 'What completion requires'), h('p', null, 'Both critical items correct. Your overall score does not decide completion.'),
    h('ul.checklist', null, r.critical.map(c => h('li', { class: c.state === 'right' ? 'is-met' : 'is-open' }, h('span', null, `Question ${c.i + 1}: ${c.q.short}`), h('span.check-state', null, state[c.state])))),
    missed.length ? h('section.reteach', null, h('h2', null, missed.length > 1 ? 'Read these again, then re-check' : 'Read this again, then re-check'), missed.map(c => h('p', null, rich(c.q.reteach))),
      h('div.actions', null, h('button.btn.btn-primary', { type: 'button', onclick: () => {
        store.set(s => { const next = { ...s[b.quiz] }; missed.forEach(c => delete next[c.i]); return { [b.quiz]: next }; }); go(b.quizLesson); } }, missed.length > 1 ? 'Re-check the critical questions' : 'Re-check the critical question'))) : '',
    h('h2', null, 'Question by question'), h('p', null, 'Only the critical items can be re-checked.'),
    h('ol.review', null, q.questions.map((x, i) => h('li', null, h('p.review-q', null, x.q), h('p', null, h('strong', null, a[i].pick === x.answer ? 'Correct. ' : 'Not correct. '), a[i].pick === x.answer ? x.options[x.answer] : `You chose “${x.options[a[i].pick]}”. The answer is “${x.options[x.answer]}”.`)))));
}

export function commitment(b, { store, refresh }) {
  const s = store.state; const had = s[b.recall]?.trim(); let area; let met = !!s[b.key].trim();
  const write = v => { store.set({ [b.key]: v.slice(0, 600) }); if (!!v.trim() !== met) { met = !!v.trim(); refresh(); } };
  const field = noteField({ id: 'commit-text', privacy: ['Describe your own practice.', ' Leave out names and anything about a real child, family or colleague.'], label: b.label, value: s[b.key], rows: 3, placeholder: b.placeholder, onInput: write }); area = field.area; area.maxLength = 600;
  return h('div.block', null, h('h2', null, b.title),
    had && h('p.recall', null, 'At the start you wrote: ', h('q', null, had), ' Does your commitment answer it?'),
    h('p', { id: 'commit-start' }, 'Choose a starting point, or write your own.'),
    h('ul.suggestions', { 'aria-labelledby': 'commit-start' }, b.suggestions.map(t => h('li', null, h('button.btn-text', { type: 'button', onclick: () => {
      const now = area.value.trim(); area.value = !now || b.suggestions.includes(now) ? t : `${now} ${t}`; field.recheck(area.value); write(area.value); area.focus(); } }, t)))),
    field, h('p.quiet', null, 'Your commitment is printed on your certificate. It stays in this browser and is never sent.'));
}
