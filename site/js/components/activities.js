// Interactive blocks. Each takes (block, ctx) and returns an element. ctx = { store, course, go, refresh, lesson }.
import { h, fill, rich, paragraphs, bullets, focusOn, nextId } from '../lib/dom.js';
import { infoDialog, noteField, radioGroup, stepper } from './fields.js';
import { quizResult, setsOf, setResult, activeSet, activityMet } from '../lib/completion.js';
import { concernPanel } from './concern.js';
import { printable } from '../lib/certificate.js';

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
    if (focusLetter) focusOn(root.querySelector(done ? '.response' : `[data-letter="${focusLetter}"]`));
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

// Nothing is marked until the learner asks, so moving through the options with the arrow keys gives nothing away.
export function classify(b, { store }) {
  const tally = h('p.tally', { role: 'status' }); const answers = () => store.state[b.key]; const replies = [];
  const count = checked => {
    const n = Object.keys(answers()).length, left = b.items.length - n;
    tally.textContent = !checked ? `${n} of ${b.items.length} chosen` : !n ? 'Choose a group for at least one activity first.' : `${b.items.filter((it, i) => answers()[i] === it.answer).length} right of ${n} answered.${left ? ` ${left} still to choose.` : ''}`;
  };
  const show = (it, i) => {
    const v = answers()[i]; if (!v) return; const ok = v === it.answer;
    replies[i].className = `classify-reply ${ok ? 'is-right' : 'is-wrong'}`;
    fill(replies[i], h('strong', null, ok ? 'Right. ' : `Not quite: this is ${b.categories.find(c => c.id === it.answer).long}. `), it.why);
  };
  const rows = b.items.map((it, i) => {
    replies[i] = h('p.classify-reply');
    return h('div.classify-row', null, radioGroup({ legend: it.text, value: answers()[i], cls: 'segmented', options: b.categories.map(c => ({ value: c.id, label: c.label })),
      onChange: v => { store.set(s => ({ [b.key]: { ...s[b.key], [i]: v } })); fill(replies[i]); count(); } }), replies[i]);
  });
  count();
  return h('div.block', null, h('h2', null, b.title), paragraphs(b.text), rows,
    h('div.actions', null, h('button.btn.btn-primary', { type: 'button', onclick: () => { b.items.forEach(show); count(true); } }, 'Check my answers'), tally));
}

// A fluent, flawed draft. The learner marks what they would change, then compares line by line.
export function critique(b, { store }) {
  const started = () => b.rewrite && Object.keys(store.state[b.rewrite.key]).length > 0;
  const root = h('div.block.critique'); const marked = () => store.state[b.key];
  const draw = checked => {
    const right = b.lines.filter((l, i) => !!marked()[i] === !!l.change).length;
    fill(root, h('h2', null, b.title), paragraphs(b.text), h('p.quiet', null, b.label),
      h('fieldset.choices.draft', null, h('legend.sr-only', null, 'Lines you would change or take out'), b.lines.map((l, i) => h('div.draft-line', null,
        h('label.choice', null, h('input', { type: 'checkbox', checked: !!marked()[i], onchange: e => { store.set(s => { const next = { ...s[b.key] }; if (e.target.checked) next[i] = true; else delete next[i]; return { [b.key]: next }; }); } }), h('span.choice-text', null, l.text)),
        checked && h('p.classify-reply', null, h('strong', null, `${l.change ? 'Change it' : 'Keep it'}. `), l.why)))),
      h('div.actions', null, h('button.btn.btn-primary', { type: 'button', onclick: () => { draw(true); focusOn(root.querySelector('.tally')); } }, checked ? 'Compare again' : 'Compare my choices')),
      checked ? [h('p.tally', null, `You agreed with the review on ${right} of ${b.lines.length} lines.`), h('p', null, b.after), b.rewrite && rewriteLine(b.rewrite, { store })] : '');
  };
  draw(started()); return root;
}

// After the comparison, the learner rewrites one unsafe line and says why. Theirs comes first, then an example to compare.
function rewriteLine(r, { store }) {
  const root = h('section.rewrite', { 'aria-label': r.title }); const saved = () => store.state[r.key]; const keep = patch => store.set(s => ({ [r.key]: { ...s[r.key], ...patch } }));
  const draw = (focus, missing = {}) => {
    const field = (id, label, rows) => {
      const errorId = `${r.key}-${id}-error`;
      const f = noteField({ id: `${r.key}-${id}`, label, rows, value: saved()[id], describe: missing[id] && errorId, privacy: r.privacy, onInput: v => keep({ [id]: v }) });
      if (missing[id]) f.area.setAttribute('aria-invalid', 'true');
      return [f, missing[id] && h('p.field-error', { id: errorId, role: 'alert' }, missing[id])];
    };
    const compare = () => {
      const short = id => (saved()[id] || '').trim().length < 10;
      const gaps = { ...(short('line') && { line: 'Write your own version first, then compare.' }), ...(short('why') && { why: 'Say in a few words why your version is safer.' }) };
      if (Object.keys(gaps).length) { draw(`#${r.key}-${gaps.line ? 'line' : 'why'}`, gaps); return; }
      keep({ compared: true }); draw('.model');
    };
    fill(root, h('h3', null, r.title), h('p', null, r.text), h('blockquote.rewrite-from', null, r.from),
      ...field('line', r.label, 2), ...field('why', r.whyLabel, 2),
      saved().compared ? h('section.model', { 'aria-label': 'One safer version' }, h('h4', null, 'One safer version'), h('p', null, r.model), h('p', null, r.why), h('p.quiet', null, r.after))
        : h('div.actions', null, h('button.btn.btn-primary', { type: 'button', onclick: compare }, 'Compare with an example')));
    if (focus) { const el = root.querySelector(focus); if (el.matches('textarea')) el.focus(); else focusOn(el); }
  };
  draw(); return root;
}

export function guidedPrompts(b, { store, refresh, lesson }) {
  const answers = () => store.state[b.key];
  let current = Math.max(0, b.prompts.findIndex((_, i) => !answers()[i]?.revealed)); let nudge = false;
  const panel = h('div.practice-prompt'); const sc = b.scenario;
  const wide = matchMedia('(min-width: 64em)').matches;
  const caseBody = () => h('div.case-body', null, h('p', null, sc.lead), bullets(sc.facts), h('p', null, sc.quoteIntro), h('blockquote', null, `“${sc.quote}”`), h('p.case-task', null, sc.task));
  // On a small screen the case scrolls away, so a button that stays in view brings it back.
  const caseAgain = h('button.btn.case-again', { type: 'button', 'aria-haspopup': 'dialog', onclick: () => infoDialog({ title: `${sc.title}: ${sc.label.toLowerCase()}`, body: caseBody() }) }, 'Read the case again');
  const caseFile = h('details.case', { open: true }, h('summary', null, h('span', null, sc.title), h('span.case-label', null, sc.label)), caseBody());
  const draw = focus => {
    const i = current, p = b.prompts[i], a = answers()[i] || {}; const last = i === b.prompts.length - 1;
    const allDone = b.prompts.every((_, n) => answers()[n]?.revealed);
    const move = n => { current = n; nudge = false; draw('question'); };
    const nudgeId = nextId('nudge');
    const field = noteField({ id: `${b.key}-${i + 1}`, label: 'Your thinking', value: a.answer, rows: 5, describe: nudge ? nudgeId : null, onInput: v => store.setItem(b.key, i, { answer: v }) });
    const reveal = () => {
      if ((answers()[i]?.answer || '').trim().length < 10) { nudge = true; draw('field'); return; }
      nudge = false; store.setItem(b.key, i, { revealed: true, hint: true });
      if (b.prompts.every((_, n) => answers()[n]?.revealed)) store.set(s => ({ completed: { ...s.completed, [lesson.id]: true } }));
      refresh(); draw('model');
    };
    fill(panel, 
      stepper({ label: 'Prompts', noun: 'Prompt', count: b.prompts.length, current: i, onPick: move,
        stateOf: n => { const x = answers()[n] || {}; return x.revealed ? { kind: 'done', label: 'compared' } : x.answer || x.hint ? { kind: 'started', label: 'started' } : { kind: 'todo', label: 'not started' }; } }),
      h('h2', { 'data-focus': 'question' }, p.q), field,
      ...(nudge ? [h('p.field-error', { id: nudgeId, role: 'alert' }, 'Write a sentence of your own first, then compare.')] : []),
      ...(a.hint && !a.revealed ? [h('p.hint', { 'data-focus': 'hint' }, h('strong', null, 'Hint: '), p.hint)] : []),
      ...(a.revealed ? [h('section.model', { 'data-focus': 'model', 'aria-label': 'Model thinking' }, h('h3', null, 'Model thinking'), h('p', null, p.model), h('p.quiet', null, 'You can go back to your own answer and revise it.')),
        noteField({ id: `${b.key}-${i + 1}-change`, label: 'Having compared, what would you change in your answer, and why? (optional)', value: a.change, rows: 2, onInput: v => store.setItem(b.key, i, { change: v.slice(0, 600) }) })] : []),
      h('div.actions', null,
        !a.revealed && h('button.btn.btn-primary', { type: 'button', onclick: reveal }, 'Compare with model thinking'),
        !a.revealed && !a.hint && h('button.btn', { type: 'button', onclick: () => { store.setItem(b.key, i, { hint: true }); draw('hint'); } }, 'Show a hint'),
        a.revealed && !last && !allDone && h('button.btn.btn-primary', { type: 'button', onclick: () => move(i + 1) }, 'Next prompt'),
        a.revealed && last && !allDone && h('button.btn.btn-primary', { type: 'button', onclick: () => move(b.prompts.findIndex((_, n) => !answers()[n]?.revealed)) }, 'Go to unfinished prompt')),
      ...(allDone ? [h('p.done-line', null, 'All five prompts compared. This part of the course is complete.')] : []));
    if (nudge) field.area.setAttribute('aria-invalid', 'true');
    if (focus === 'field') field.area.focus(); else if (focus) focusOn(panel.querySelector(`[data-focus="${focus}"]`));
  };
  draw();
  if (!wide && answers()[0]?.answer) caseFile.open = false;
  return h('div.practice', null, h('div.practice-case', null, caseFile), h('div.practice-work', null, caseAgain, h('p.quiet', null, b.notice), panel));
}

// A scenario shown above a set of questions. Always marked as fictional.
const caseCard = sc => h('section.case-card', { 'aria-label': `${sc.title}: ${sc.label.toLowerCase()}` }, h('p.case-tag', null, sc.label), h('h2', null, sc.title), h('p', null, sc.lead), bullets(sc.facts),
  sc.quoteIntro && h('p', null, sc.quoteIntro), sc.quote && h('blockquote', null, `“${sc.quote}”`), sc.later && h('p', null, sc.later), sc.laterQuote && h('blockquote', null, `“${sc.laterQuote}”`));
const passRule = (b, set) => { const n = set.questions.filter(q => q.critical).length; return `at least ${b.pass} of ${set.questions.length} correct, including ${n === 2 ? 'both' : `all ${n}`} critical items`; };

// One set of questions at a time. Each answer is checked on its own, with the reason, before the next question.
// A check with a results lesson reports there. One without reports in place, and offers its second set.
export function quiz(b, { store, course, refresh, go }) {
  const root = h('div.block.quiz'); const letters = 'ABCD'; const sets = setsOf(b); const inline = !b.resultsLesson;
  // setsOf() builds new objects on every call, so two sets are the same set when their keys match, never when the objects do.
  const isSecond = s => !!sets[1] && s.key === sets[1].key;
  let set = sets.find(s => s.key === activeSet(b, store.state).key);
  // Arriving with the first set finished and not passed, and the second untouched: show how the first went before starting again.
  if (inline && isSecond(set) && !Object.keys(store.state[set.key]).length) set = sets[0];
  const answers = () => store.state[set.key];
  let current = set.questions.findIndex((_, i) => !answers()[i]?.revealed); let nudge = false;
  let summary = inline && current < 0; if (current < 0) current = 0;
  const startSet = (next, clear) => { if (clear) store.set({ [next.key]: {} }); set = next; current = 0; summary = false; nudge = false; refresh(); draw('question'); };
  const drawSummary = focus => {
    const r = setResult(set, store.state, b.pass), second = sets[1], onSecond = isSecond(set);
    fill(root, set.scenario && caseCard(set.scenario),
      h('section.result', { 'data-focus': 'summary', 'aria-label': 'Your result' }, h('p.result-score', null, h('b', null, `${r.score} of ${r.total}`)),
        h('p', null, r.passed ? 'You have met the standard for this task.' : `Not yet. This task needs ${passRule(b, set)}.`)),
      h('ul.checklist', null, h('li', { class: r.score >= b.pass ? 'is-met' : 'is-open' }, h('span', null, `At least ${b.pass} of ${r.total} correct`), h('span.check-state', null, `${r.score} of ${r.total}`)),
        r.critical.map(c => h('li', { class: c.state === 'right' ? 'is-met' : 'is-open' }, h('span', null, `Question ${c.i + 1}: ${c.q.short}`), h('span.check-state', null, c.state === 'right' ? 'Correct' : 'Not correct')))),
      !r.passed && h('section.reteach', null, h('h2', null, 'Read this, then try a parallel case'), set.questions.map((q, i) => answers()[i].pick !== q.answer && h('p', null, h('strong', null, `Question ${i + 1}. `), q.why)),
        h('p', null, onSecond ? 'The parallel case can be answered again. Your earlier answers to it will be replaced.' : 'The parallel case is a different fictional pupil with the same five decisions.'),
        h('div.actions', null, second && h('button.btn.btn-primary', { type: 'button', onclick: () => startSet(second, onSecond) }, onSecond ? 'Answer the parallel case again' : 'Try the parallel case'))),
      r.passed && b.after && h('p', null, b.after),
      h('div.actions', null, h('button.btn', { type: 'button', onclick: () => { summary = false; current = 0; draw('question'); } }, 'Look back at the questions')));
    if (focus) focusOn(root.querySelector('[data-focus="summary"]'));
  };
  const draw = focus => {
    if (summary) return drawSummary(focus);
    const i = current, q = set.questions[i], a = answers()[i] || {}; const right = a.pick === q.answer;
    const left = set.questions.findIndex((_, n) => !answers()[n]?.revealed);
    const move = n => { current = n; nudge = false; draw('question'); };
    const done = () => { if (inline) { summary = true; refresh(); draw('summary'); } else { store.set(s => ({ completed: { ...s.completed, quiz: true } })); go(b.resultsLesson); } };
    fill(root, set.scenario && caseCard(set.scenario),
      isSecond(set) && h('p.attempt-note', null, h('strong', null, 'Second attempt. '), inline ? 'A parallel fictional case, with the same five decisions.' : 'Five equivalent questions. The pass rule is the same.'),
      stepper({ label: 'Questions', noun: 'Question', count: set.questions.length, current: i, onPick: move,
        stateOf: n => { const x = answers()[n]; return x?.revealed ? (x.pick === set.questions[n].answer ? { kind: 'done', label: 'answered correctly' } : { kind: 'missed', label: 'answered, not correct' }) : { kind: x ? 'started' : 'todo', label: x ? 'chosen, not checked' : 'not answered' }; } }),
      radioGroup({ value: a.pick, disabled: a.revealed, legendClass: 'question', error: nudge && 'Choose an answer first.',
        legend: [h('span.question-meta', null, `Question ${i + 1} of ${set.questions.length}`, a.revealed && q.critical && `. ${q.critical}`), h('span', { 'data-focus': 'question' }, q.q)],
        options: q.options.map((label, n) => ({ value: n, mark: letters[n], label, cls: a.revealed ? (n === q.answer ? 'is-answer' : n === a.pick ? 'is-missed' : 'is-other') : null, note: a.revealed ? (n === q.answer ? 'Correct answer' : n === a.pick ? 'Your answer' : null) : null })),
        onChange: v => { nudge = false; store.setItem(set.key, i, { pick: v, revealed: false }); root.querySelector('.field-error')?.remove(); root.querySelector('.has-error')?.classList.remove('has-error'); } }),
      ...(a.revealed ? [h('div.model', { 'data-focus': 'feedback', class: right ? 'is-right' : 'is-wrong' }, h('h2.model-title', null, right ? 'Correct' : `Not quite. The answer is ${letters[q.answer]}.`), h('p', null, q.why), q.critical && !right && h('p.again', null, h('strong', null, 'This is a critical item. '), `Completion needs it correct, so you will be offered ${inline ? 'a parallel case' : 'five equivalent questions'} once you have checked all ${set.questions.length}.`)),
        ...(q.concern ? [concernPanel(course.concern)] : [])] : []),
      h('div.actions', null,
        !a.revealed && h('button.btn.btn-primary', { type: 'button', onclick: () => {
          if (answers()[i]?.pick === undefined) { nudge = true; draw(); root.querySelector('input')?.focus(); return; }
          store.setItem(set.key, i, { revealed: true }); refresh(); draw('feedback'); } }, 'Check my answer'),
        a.revealed && left >= 0 && h('button.btn.btn-primary', { type: 'button', onclick: () => move(set.questions.findIndex((_, n) => n > i && !answers()[n]?.revealed) >= 0 ? set.questions.findIndex((_, n) => n > i && !answers()[n]?.revealed) : left) }, 'Next question'),
        a.revealed && left < 0 && h('button.btn.btn-primary', { type: 'button', onclick: done }, 'See my results')),
      !a.revealed ? h('p.quiet', null, `One attempt per question. Passing needs ${passRule(b, set)}.`) : '');
    if (focus) focusOn(root.querySelector(`[data-focus="${focus}"]`));
  };
  draw(); return root;
}

export function results(b, { store, course, go, findBlock }) {
  const q = findBlock(b.quiz); const sets = setsOf(q); const r = quizResult(q, store.state); const set = sets[r.attempt - 1]; const a = store.state[set.key];
  const met = activityMet(course, q.key, store.state), nth = r.attempt === 2 ? 'second attempt' : 'knowledge check';
  if (!r.finished) return h('div.block', null, h('h2', null, r.attempt === 2 ? 'Finish your second attempt first' : 'Finish the knowledge check first'), h('p', null, `You have answered ${r.answered} of ${r.total} questions${r.attempt === 2 ? ' in your second attempt' : ''}. Your result appears here when all five are answered.`),
    h('div.actions', null, h('button.btn.btn-primary', { type: 'button', onclick: () => go(b.quizLesson) }, 'Go to the knowledge check')));
  const missed = r.critical.filter(c => c.state === 'wrong');
  const again = () => { if (r.attempt === 2) store.set({ [set.key]: {} }); go(b.quizLesson); };
  return h('div.block', null,
    h('div.result', null, h('p.result-score', null, h('b', null, `${r.score} of ${r.total}`), ` (${r.percent}%)`),
      h('p', null, r.passed ? `You passed the ${nth}.` : met ? 'You completed this course under version 2.0, whose rules you met. That completion stands. Version 2.1 asks for more, and you are welcome to try it.' : `You have not passed yet. Your answers and the reasons are below, and you can take a second attempt.`)),
    h('h2', null, 'What completion requires'), h('p', null, `In one attempt: ${passRule(q, set)}.`),
    h('ul.checklist', null, h('li', { class: r.score >= q.pass ? 'is-met' : 'is-open' }, h('span', null, `At least ${q.pass} of ${r.total} correct`), h('span.check-state', null, `${r.score} of ${r.total}`)),
      r.critical.map(c => h('li', { class: c.state === 'right' ? 'is-met' : 'is-open' }, h('span', null, `Question ${c.i + 1}: ${c.q.short}`), h('span.check-state', null, c.state === 'right' ? 'Correct' : 'Not correct')))),
    !r.passed ? h('section.reteach', null, h('h2', null, 'Read this, then take a second attempt'), missed.map(c => h('p', null, rich(c.q.reteach))),
      h('p', null, r.attempt === 2 ? 'You can answer the equivalent questions again. Your earlier second-attempt answers will be replaced.' : 'The second attempt has five equivalent questions on the same points. Your first answers stay on record here until you pass.'),
      h('div.actions', null, sets[1] && h('button.btn.btn-primary', { type: 'button', onclick: again }, r.attempt === 2 ? 'Answer the equivalent questions again' : 'Answer five equivalent questions'))) : '',
    h('h2', null, 'Question by question'),
    h('ol.review', null, set.questions.map((x, i) => h('li', null, h('p.review-q', null, x.q), h('p', null, h('strong', null, a[i].pick === x.answer ? 'Correct. ' : 'Not correct. '), a[i].pick === x.answer ? x.options[x.answer] : `You chose “${x.options[a[i].pick]}”. The answer is “${x.options[x.answer]}”.`), a[i].pick !== x.answer && h('p.quiet', null, x.why)))));
}

// Three short answers make one sentence: when, what for, and what will be checked. It counts once all three are there.
// Deciding to do a task without AI is as good a commitment as using it.
export function commitment(b, { store, refresh }) {
  const s = store.state; const had = s[b.recall]?.trim();
  // A commitment written in the first release is kept until three new answers replace it.
  const MODES = { '': { key: 'plan', plan: b.plan, line: p => `${b.plan[0].before} ${p[0]}, ${b.plan[1].before} ${p[1]}. ${b.plan[2].before} ${p[2]}.` }, own: { key: 'planOwn', plan: b.own, line: p => `${b.own[0].before} ${p[0]}, ${b.own[1].before} ${p[1]}. ${b.own[2].before} ${p[2]}.` } };
  const sentence = mode => { const m = MODES[mode], parts = m.plan.map(p => tidy(store.state[m.key][p.id], p.before)); return parts.every(Boolean) ? m.line(parts) : ''; };
  let met = !!s[b.key].trim();
  const whole = h('p.commitment-line'), aloud = h('p.sr-only', { role: 'status' }); let wait;
  const say = quiet => { const line = store.state[b.key], other = line && line !== sentence(store.state.commitMode);
    if (!quiet) { clearTimeout(wait); wait = setTimeout(() => { aloud.textContent = line && !other ? `${b.label}: ${line}` : ''; }, 1200); } // read out once the typing stops
    fill(whole, line && [other && h('span.commitment-print', null, 'This is your earlier commitment. It stays until you answer all three questions above.'), h('strong', null, `${b.label}: `), line, !printable(line) && h('span.commitment-print', null, 'Some characters here, such as emoji, will not print on the certificate.')]); };
  if (s[b.key].trim() && !s.commitEarlier && !sentence('') && !sentence('own')) store.set({ commitEarlier: s[b.key] });
  // The chosen kind comes first. Until its three answers are in, a finished one of the other kind still counts.
  const settle = () => {
    const mode = store.state.commitMode, text = sentence(mode) || sentence(mode ? '' : 'own') || store.state.commitEarlier;
    store.set({ [b.key]: text }); say(); if (!!text !== met) { met = !!text; refresh(); }
  };
  const fields = h('div.commitment-fields');
  const drawFields = () => { const mode = store.state.commitMode, m = MODES[mode];
    fill(fields, m.plan.map(p => { const f = noteField({ id: `commit-${mode ? `${mode}-` : ''}${p.id}`, privacy: ['', p.hint], label: p.label, value: store.state[m.key][p.id], rows: 2, onInput: v => { store.set({ [m.key]: { ...store.state[m.key], [p.id]: v.slice(0, 160) } }); settle(); } }); f.area.maxLength = 160; return f; })); };
  drawFields();
  say(true);
  return h('div.block', null, h('h2', null, b.title),
    had && h('p.recall', null, 'At the start you wrote: ', h('q', null, had), ' Does your commitment answer it?'),
    h('p.field-privacy', null, h('strong', null, 'Describe your own practice.'), ' Leave out names and anything about a real child, family or colleague.'),
    radioGroup({ legend: b.choice, legendClass: 'commitment-choice', value: s.commitMode, options: [{ value: '', label: b.withAI }, { value: 'own', label: b.withoutAI }], onChange: v => { store.set({ commitMode: v }); drawFields(); settle(); } }),
    fields,
    whole, aloud, h('p.quiet', null, 'Your commitment is printed on your certificate. It stays in this browser and is never sent.'));
}
// Words that keep their capital in the middle of a sentence.
const NAMES = /^(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day|^(January|February|March|April|May|June|July|August|September|October|November|December|Christmas|Easter|Year|Key|Reception|English|Ofsted)\b/;
// Fits an answer into the sentence: no repeated opening words, no closing full stop, no stray capital.
const tidy = (v, before) => {
  let t = (v || '').trim().replace(/\s+/g, ' ').replace(/[.,;\s]+$/, ''); 
  // Take off any part of the opening that was typed again: "I will use AI to", "I will", "to".
  const opening = before.toLowerCase().split(' '); for (let i = 0; i < opening.length; i++) { const end = `${opening.slice(i).join(' ')} `; if (t.toLowerCase().startsWith(end)) { t = t.slice(end.length); break; } }
  return /^[A-Z][a-z]/.test(t) && !NAMES.test(t) ? t[0].toLowerCase() + t.slice(1) : t;
};
