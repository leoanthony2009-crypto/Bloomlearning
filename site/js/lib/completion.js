// Completion rules, as pure functions of the course and the learner's saved evidence.
// "Complete" is always worked out from that evidence. There is no stored "passed" flag to edit.

export const lessonsOf = course => course.modules.flatMap(m => m.lessons);

export const activitiesOf = course => lessonsOf(course).flatMap(lesson =>
  (lesson.blocks || []).filter(b => b.key).map(block => ({ lesson, block, type: block.type })));

export const findActivity = (course, key) => activitiesOf(course).find(a => a.block.key === key);

// A check has one or two sets of questions: the first, and an equivalent set for a second attempt.
// A set passes when every question is checked, the score reaches the pass mark, and every critical item is right.
export const setsOf = b => [{ key: b.key, questions: b.questions, scenario: b.scenario }, ...(b.retry ? [{ ...b.retry }] : [])];
export function setResult(set, state, pass = 0) {
  const a = state[set.key] || {}; const total = set.questions.length;
  const answered = set.questions.filter((_, i) => a[i]?.revealed).length;
  const score = set.questions.filter((q, i) => a[i]?.revealed && a[i].pick === q.answer).length;
  const critical = set.questions.map((q, i) => ({ q, i, state: !a[i]?.revealed ? 'todo' : a[i].pick === q.answer ? 'right' : 'wrong' })).filter(x => x.q.critical);
  const finished = answered === total;
  return { key: set.key, total, answered, score, percent: Math.round((score / total) * 100), critical, finished, passMark: pass,
    passed: finished && score >= pass && critical.every(c => c.state === 'right') };
}
// The set a learner is working on: the first until it is finished without a pass, then the equivalent set.
export function activeSet(b, state) {
  const [first, second] = setsOf(b); const r = setResult(first, state, b.pass);
  return second && r.finished && !r.passed ? second : first;
}
const quizPassed = (b, s) => setsOf(b).some(set => setResult(set, s, b.pass).passed);

const MET = {
  guidedPrompts: (b, s) => b.prompts.every((_, i) => s[b.key][i]?.revealed),
  quiz: quizPassed,
  commitment: (b, s) => s[b.key].trim().length > 0,
};
// The rules of version 2.0, kept for people who completed the course under them.
const MET_V20 = {
  ...MET,
  quiz: (b, s) => b.questions.every((q, i) => s[b.key][i]?.revealed && (!q.critical || s[b.key][i].pick === q.answer)),
};
const isLegacy = state => state.rules === 'v2.0';

const metNow = (course, key, state) => { const a = findActivity(course, key); return !!a && MET[a.type](a.block, state); };
// What version 2.0 asked for. An activity added since then was not part of it.
export const metV20 = (course, key, state) => { const a = findActivity(course, key); return !!a && (!!a.block.since || MET_V20[a.type](a.block, state)); };
export const completeV20 = (course, state) => lessonsOf(course).filter(l => !l.final).every(l => state.completed[l.id])
  && course.completion.filter(r => r.type === 'activity').every(r => metV20(course, r.key, state));

export const activityMet = (course, key, state) => metNow(course, key, state) || (isLegacy(state) && completeV20(course, state) && metV20(course, key, state));
// True when the certificate rests on the version 2.0 rules alone.
export const onV20 = (course, state) => isLegacy(state) && completeV20(course, state)
  && !course.completion.filter(r => r.type === 'activity').every(r => metNow(course, r.key, state));

// A lesson the learner has worked through but whose required activity is unfinished is "unfinished", not complete.
export function lessonStatus(course, lesson, state) {
  const evidence = (lesson.requires || []).every(key => activityMet(course, key, state));
  if (lesson.final) return isComplete(course, state) && state.completed[lesson.id] ? 'complete' : 'todo';
  if (state.completed[lesson.id] && evidence) return 'complete';
  if (state.completed[lesson.id] || (lesson.requires?.length && started(course, lesson, state))) return 'unfinished';
  return 'todo';
}
const started = (course, lesson, s) => (lesson.blocks || []).some(b => b.key && MET[b.type] && Object.keys(s[b.key] || {}).length > 0);

// The 13 entries are 12 lessons and the certificate. Progress is counted in lessons.
export const teachingLessons = course => lessonsOf(course).filter(l => !l.final);
export const completedCount = (course, state) => teachingLessons(course).filter(l => lessonStatus(course, l, state) === 'complete').length;
// Visited means the learner reached the end of the lesson. Completed also needs any required activity in it to be done.
export const visitedCount = (course, state) => teachingLessons(course).filter(l => state.completed[l.id]).length;
export const allDone = (course, state) => lessonsOf(course).every(l => lessonStatus(course, l, state) === 'complete');

export function requirements(course, state) {
  const before = lessonsOf(course).filter(l => !l.final);
  return course.completion.map(rule => {
    if (rule.type === 'lessons') {
      const n = before.filter(l => state.completed[l.id]).length;
      return { ...rule, met: n === before.length, detail: `${n} of ${before.length} visited`, lesson: before.find(l => !state.completed[l.id])?.id };
    }
    const { lesson, block, type } = findActivity(course, rule.key);
    const met = activityMet(course, rule.key, state), legacy = met && !metNow(course, rule.key, state);
    let detail = met ? 'Done' : 'Not yet done';
    if (type === 'guidedPrompts') detail = `${block.prompts.filter((_, i) => state[block.key][i]?.revealed).length} of ${block.prompts.length} prompts compared`;
    if (type === 'quiz') {
      const q = quizResult(block, state);
      detail = met ? `${q.score} of ${q.total}, with every critical item correct` : q.finished ? `${q.score} of ${q.total}. A second attempt is needed` : `${q.answered} of ${q.total} answered`;
    }
    if (legacy) detail = block.since ? 'Added in version 2.1. Not needed for your version 2.0 completion' : 'Done under version 2.0';
    return { ...rule, met, detail, lesson: resumeAt(course, lesson, state).id };
  });
}

export const isComplete = (course, state) => requirements(course, state).every(r => r.met);

// The result to show for a check: the set that passed, or else the one being worked on.
export function quizResult(block, state) {
  const all = setsOf(block).map(set => setResult(set, state, block.pass));
  // A second attempt that has not been started leaves the first attempt's result on show.
  const now = all.find(x => x.key === activeSet(block, state).key);
  const r = all.find(x => x.passed) || (now.answered ? now : all[0]);
  return { ...r, attempt: all.findIndex(x => x.key === r.key) + 1, sets: all };
}

// A knowledge check that is finished but not passed picks up at its results, where the second attempt starts.
export function toRecheck(course, state) {
  const quiz = activitiesOf(course).find(a => a.type === 'quiz' && a.block.resultsLesson); if (!quiz) return 0;
  const first = setResult(setsOf(quiz.block)[0], state, quiz.block.pass);
  return first.finished && !activityMet(course, quiz.block.key, state) ? 1 : 0;
}
function resumeAt(course, lesson, state) {
  const quiz = (lesson.blocks || []).find(b => b.type === 'quiz' && b.resultsLesson);
  return quiz && toRecheck(course, state) ? lessonsOf(course).find(l => l.id === quiz.resultsLesson) : lesson;
}
export function nextLesson(course, state) {
  const all = lessonsOf(course);
  return resumeAt(course, all.find(l => lessonStatus(course, l, state) !== 'complete') || all.at(-1), state);
}
