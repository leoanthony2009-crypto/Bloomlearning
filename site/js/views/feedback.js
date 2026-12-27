import { h, fill, focusOn } from '../lib/dom.js';
import { radioGroup, errorSummary } from '../components/fields.js';
import { sendFeedback } from '../lib/services.js';

const WORDS = ['Poor', 'Fair', 'Good', 'Very good', 'Excellent'];
const USEFUL = ['PAUSE framework', 'POUI scenario', 'Human-or-AI game', 'Knowledge check', 'Poster & handout'];

// Ideas only, not courses that exist. Each is one judgement a member of staff has to make.
const NEXT = ['Replying to a worried or upset parent', 'Deciding if AI is right for a task, and if the result is good enough', 'Agreeing one next step with a colleague I coach', 'Reading school data without claiming too much', 'Something else (tell us below)'];

export function feedback({ lab, store }) {
  const root = h('div');
  const set = patch => store.set(s => ({ rating: { ...s.rating, ...patch } }));
  const draw = problem => {
    const r = store.state.rating;
    if (r.sent) { fill(root, h('h2', { 'data-focus': '' }, 'Thank you. Your feedback was sent.'), h('p', null, `You rated the course ${r.stars} out of 5.`), h('p', null, h('a', { href: `#${lab.slug}` }, 'Back to the course'))); return; }
    const status = h('p.response', { role: 'status' });
    const send = h('button.btn.btn-primary', { type: 'submit' }, 'Send feedback');
    fill(root, h('form', { novalidate: true, onsubmit: async e => {
      e.preventDefault(); const now = store.state.rating; if (send.getAttribute('aria-disabled')) return;
      if (!now.stars) { draw('Choose a rating from 1 to 5 first.'); if (!document.title.startsWith('Error: ')) document.title = `Error: ${document.title}`; root.querySelector('.error-summary').focus(); return; }
      send.setAttribute('aria-disabled', 'true'); status.textContent = 'Sending…';
      const res = await sendFeedback({ stars: now.stars, useful: now.useful, next: now.next, text: now.text, course: `${lab.code} ${lab.version}` });
      send.removeAttribute('aria-disabled');
      if (res.status === 'sent') { set({ sent: true }); draw(); focusOn(root.querySelector('[data-focus]')); }
      else status.textContent = res.status === 'preview' ? 'This is a preview, so sending is switched off. Nothing was sent.' : 'Your feedback was not sent. It is still here, so you can try again when you have a connection.';
    } }, h('div.fb-fields', null, problem && errorSummary([[() => root.querySelector('.segmented input'), problem]]),
      radioGroup({ error: problem, legend: 'Overall, how would you rate this course?', legendClass: 'question', cls: 'segmented', value: r.stars, options: WORDS.map((w, i) => ({ value: i + 1, label: `${i + 1} ${w}` })), onChange: v => { set({ stars: v }); if (problem) { draw(); document.title = document.title.replace(/^Error: /, ''); root.querySelector(`.segmented input[value="${v}"]`).focus(); } } }),
      radioGroup({ legend: ['Which part was most useful?', h('span.optional', null, ' (optional)')], legendClass: 'question', value: r.useful, options: USEFUL.map(u => ({ value: u, label: u })), onChange: v => set({ useful: v }) }),
      radioGroup({ legend: ['Which course would help you most next?', h('span.optional', null, ' (optional)')], legendClass: 'question', value: r.next, options: NEXT.map(n => ({ value: n, label: n })), onChange: v => set({ next: v }) }),
      h('p.quiet', null, 'These are ideas. None has been made yet, and your answers will help us choose.'),
      h('div.field', null, h('label', { for: 'fb-text' }, 'What should we improve or add?', h('span.optional', null, ' (optional)')), h('p.field-privacy', { id: 'fb-help' }, h('strong', null, 'This is sent.'), ' Leave out names, schools and anything about a real child or family.'),
        h('textarea', { id: 'fb-text', rows: 4, maxlength: 600, value: r.text, 'aria-describedby': 'fb-help', oninput: e => set({ text: e.target.value }) }))),
      h('section.disclosure-plain', null, h('h2', null, 'What sending does'), h('dl.facts', null, [['What is sent', 'Your rating, the part and next course you chose, your comment, and the course code. Not your name, answers or certificate ID.'], ['Also recorded', 'The website host, Netlify, records the IP address and browser type a form is sent from'], ['Why', 'To improve this course and plan the next one'], ['Who receives it', 'BLOOM Learning Labs, through Netlify'], ['How long it is kept', 'Deleted within 12 months of being sent']].map(([k, v]) => h('div', null, h('dt', null, k), h('dd', null, v))))),
      h('div.actions', null, send), status));
  };
  draw();
  return { title: 'Feedback', main: [h('div.wrap.page.fb', null, h('h1', null, 'How was the course?'), h('p.lead', null, 'Feedback is optional and does not affect your certificate.'), root)] };
}
