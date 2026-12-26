// Completion rules, as pure functions of the course and the learner's saved evidence.
// "Complete" is always worked out from that evidence. There is no stored "passed" flag to edit.

export const lessonsOf = course => course.modules.flatMap(m => m.lessons);

export const activitiesOf = course => lessonsOf(course).flatMap(lesson =>
  (lesson.blocks || []).filter(b => b.key).map(block => ({ lesson, block, type: block.type })));

export const findActivity = (course, key) => activitiesOf(course).find(a => a.block.key === key);

const MET = {
  guidedPrompts: (b, s) => b.prompts.every((_, i) => s[b.key][i]?.revealed),
  quiz: (b, s) => b.questions.every((q, i) => s[b.key][i]?.revealed && (!q.critical || s[b.key][i].pick === q.answer)),
  commitment: (b, s) => s[b.key].trim().length > 0,
};

export const activityMet = (course, key, state) => {
  const a = findActivity(course, key);
  return !!a && MET[a.type](a.block, state);
};

// A lesson the learner has worked through but whose required activity is unfinished is "unfinished", not complete.
export function lessonStatus(course, lesson, state) {
  const evidence = (lesson.requires || []).every(key => activityMet(course, key, state));
  if (lesson.final) return isComplete(course, state) && state.completed[lesson.id] ? 'complete' : 'todo';
  if (state.completed[lesson.id] && evidence) return 'complete';
  if (state.completed[lesson.id] || (lesson.requires?.length && started(course, lesson, state))) return 'unfinished';
  return 'todo';
}
const started = (course, lesson, s) => (lesson.blocks || []).some(b => b.key && MET[b.type] && Object.keys(s[b.key] || {}).length > 0);

export const completedCount = (course, state) => lessonsOf(course).filter(l => lessonStatus(course, l, state) === 'complete').length;

export function requirements(course, state) {
  const before = lessonsOf(course).filter(l => !l.final);
  return course.completion.map(rule => {
    if (rule.type === 'lessons') {
      const n = before.filter(l => state.completed[l.id]).length;
      return { ...rule, met: n === before.length, detail: `${n} of ${before.length} done`, lesson: before.find(l => !state.completed[l.id])?.id };
    }
    const { lesson, block, type } = findActivity(course, rule.key);
    const met = activityMet(course, rule.key, state);
    let detail = met ? 'Done' : 'Not yet done';
    if (type === 'guidedPrompts') detail = `${block.prompts.filter((_, i) => state[block.key][i]?.revealed).length} of ${block.prompts.length} prompts compared`;
    if (type === 'quiz') {
      const q = quizResult(block, state);
      detail = `${q.answered} of ${q.total} answered` + (q.answered === q.total ? (met ? ', both critical items correct' : ', critical item to re-check') : '');
    }
    return { ...rule, met, detail, lesson: lesson.id };
  });
}

export const isComplete = (course, state) => requirements(course, state).every(r => r.met);

export function quizResult(block, state) {
  const a = state[block.key]; const total = block.questions.length;
  const answered = block.questions.filter((_, i) => a[i]?.revealed).length;
  const score = block.questions.filter((q, i) => a[i]?.revealed && a[i].pick === q.answer).length;
  const critical = block.questions.map((q, i) => ({ q, i, state: !a[i]?.revealed ? 'todo' : a[i].pick === q.answer ? 'right' : 'wrong' })).filter(x => x.q.critical);
  return { total, answered, score, percent: Math.round((score / total) * 100), critical };
}

export const nextLesson = (course, state) => lessonsOf(course).find(l => lessonStatus(course, l, state) !== 'complete') || lessonsOf(course).at(-1);
