import { h, nextId, focusOn } from '../lib/dom.js';
import { mayIdentify } from '../lib/privacy-check.js';

// A text field for learner thinking. The privacy instruction sits beside every one.
export function noteField({ id = nextId('note'), label, value, rows = 4, placeholder, onInput, describe, privacy = ['Fictional details only.', ' Removing a name may not make a small-community case anonymous.'] }) {
  const warn = h('p.field-warning', { role: 'status', hidden: true });
  const check = v => {
    const flagged = mayIdentify(v);
    if (flagged === warn.hidden) {
      warn.hidden = !flagged;
      warn.textContent = flagged ? 'This may include a name, number or contact detail. Please check it does not describe a real person. This check misses things, so rely on your own judgement first.' : '';
    }
  };
  const area = h('textarea', { id, rows, placeholder, value: value || '', autocomplete: 'off', 'aria-describedby': [`${id}-privacy`, describe].filter(Boolean).join(' '),
    oninput: e => { check(e.target.value); onInput(e.target.value); } });
  check(value || '');
  return Object.assign(h('div.field', null,
    h('label', { for: id }, label),
    h('p.field-privacy', { id: `${id}-privacy` }, h('strong', null, privacy[0]), privacy[1]),
    area, warn), { area, recheck: check });
}

// Native radio buttons in a fieldset, so keyboard and screen-reader behaviour comes from the browser.
// `error` appears between the question and its options, where the eye already is.
export function radioGroup({ error, legend, legendClass, name = nextId('choice'), options, value, onChange, disabled, cls }) {
  return h('fieldset.choices', { class: [cls, error && 'has-error'].filter(Boolean).join(' ') || null, disabled }, h('legend', { class: legendClass }, legend, error && errorText(error)),
    h('div.choices-list', null, options.map(o => h('label.choice', { class: o.cls }, h('input', { type: 'radio', name, value: o.value, checked: o.value === value, onchange: () => onChange(o.value) }),
      o.mark && h('span.choice-mark', { 'aria-hidden': true }, o.mark), h('span.choice-text', null, o.label), o.note && h('span.choice-note', null, o.note)))));
}

// Numbered steps for one-at-a-time activities. The state is in words as well as in the drawn mark.
export function stepper({ label, noun, count, current, stateOf, onPick }) {
  return h('nav.stepper', { 'aria-label': label }, h('ol', null, Array.from({ length: count }, (_, i) => {
    const st = stateOf(i);
    return h('li', null, h('button', { type: 'button', class: `is-${st.kind}`, 'aria-current': i === current ? 'step' : null, onclick: () => onPick(i) },
      h('span', { 'aria-hidden': true }, i + 1), h('span.sr-only', null, `${noun} ${i + 1}, ${st.label}`)));
  })));
}

export const errorText = (text, props) => h('span.field-error', props, h('span.sr-only', null, 'Error: '), text);

// Sits at the top of a form that could not be sent. Each line takes the reader to the field to fix.
export function errorSummary(items) {
  return h('div.error-summary', { role: 'alert', tabindex: -1 }, h('h2', null, 'There is a problem'), h('ul', null, items.map(([target, text]) => h('li', null, h('button.btn-text', { type: 'button', onclick: () => target().focus() }, text)))));
}

export function confirmDialog({ title, text, confirm, cancel = 'Keep my progress', onConfirm }) {
  const opener = document.activeElement; const id = nextId('dialog');
  const close = () => { d.close(); d.remove(); if (opener?.isConnected) opener.focus(); };
  const d = h('dialog.dialog', { 'aria-labelledby': id, oncancel: e => { e.preventDefault(); close(); } },
    h('h2', { id }, title), [].concat(text).map(t => h('p', null, t)),
    h('div.actions', null, h('button.btn', { type: 'button', onclick: close }, cancel),
      h('button.btn.btn-danger', { type: 'button', onclick: () => { d.close(); d.remove(); onConfirm(); } }, confirm)));
  document.body.append(d); d.showModal();
}
// Something to read again without losing your place.
export function infoDialog({ title, body }) {
  const opener = document.activeElement; const id = nextId('dialog');
  const d = h('dialog.dialog', { 'aria-labelledby': id, onclose: () => { d.remove(); if (opener?.isConnected) opener.focus({ preventScroll: true }); } },
    h('h2', { id }, title), body, h('div.actions', null, h('button.btn.btn-primary', { type: 'button', onclick: () => d.close() }, 'Back to my answer')));
  document.body.append(d); d.showModal();
}
export { focusOn };
