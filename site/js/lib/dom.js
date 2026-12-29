// h('button.btn', { type:'button', onclick }, 'Label') → element. No framework, no HTML strings.
export function h(spec, props, ...kids) {
  const [tag, ...classes] = spec.split('.');
  const el = document.createElement(tag || 'div');
  if (classes.length) el.className = classes.join(' ');
  for (const [k, v] of Object.entries(props || {})) {
    if (v === undefined || v === null) continue;
    if (k.startsWith('aria-')) { el.setAttribute(k, String(v)); continue; } // aria needs the words "true" and "false"
    if (v === false) continue;
    if (k === 'class') el.className = [el.className, v].filter(Boolean).join(' ');
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'value' || k === 'checked' || k === 'disabled' || k === 'open') el[k] = v;
    else el.setAttribute(k, v === true ? '' : String(v));
  }
  el.append(...flat(kids));
  return el;
}
// The one place an HTML string becomes elements: markup this site ships itself, such as the shared ecosystem kit. Never text a person typed.
export const fromMarkup = markup => { const t = document.createElement('template'); t.innerHTML = markup; return t.content; };
const flat = kids => kids.flat(Infinity).filter(k => k !== null && k !== undefined && k !== false);

export const fill = (el, ...kids) => el.replaceChildren(...flat(kids));

// Text with **strong** marks, as authored in course content.
export const rich = text => String(text).split('**').map((part, i) => (i % 2 ? h('strong', null, part) : part));

export const paragraphs = (texts, cls) => [].concat(texts || []).map(t => h('p', { class: cls }, rich(t)));
export const bullets = (items, cls) => h('ul', { class: cls }, items.map(t => h('li', null, rich(t))));

let uid = 0;
export const nextId = prefix => `${prefix}-${++uid}`;

// Move keyboard and screen-reader focus to something that has just appeared.
export function focusOn(el) {
  if (!el) return;
  if (!el.matches('a,button,input,textarea,select')) el.tabIndex = -1;
  el.focus({ preventScroll: true });
  const r = el.getBoundingClientRect();
  if (r.top < 80 || r.bottom > innerHeight) {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTo({ top: scrollY + r.top - 96, behavior: calm ? 'auto' : 'smooth' });
  }
}
