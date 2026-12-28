import { h, fill, focusOn } from '../lib/dom.js';
import { requirements, isComplete, onV20 } from '../lib/completion.js';
import { layout, logoLettering, toSvg, toPdf, qrMatrix, isLocalId, localId, verifyUrl, printable } from '../lib/certificate.js';
import { REGISTER, registrationOpen } from '../config.js';
import { registerCertificate } from '../lib/services.js';
import { saveFile } from '../lib/save-file.js';

const today = () => new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export const checklist = (course, state, go) => h('ul.checklist', null, requirements(course, state).map(r => h('li', { class: r.met ? 'is-met' : 'is-open' },
  !r.met && go ? h('button.btn-text', { type: 'button', onclick: () => go(r.lesson) }, r.label) : h('span', null, r.label), h('span.check-state', null, r.detail))));

export function certificate(_, { store, course, go, refresh }) {
  const root = h('div.block');
  const s = () => store.state; let editing = false;

  const draw = focus => {
    if (!isComplete(course, s())) {
      fill(root, h('h2', null, 'What is left to do'), h('p', null, 'Your certificate is made here once every item is done.'), checklist(course, s(), go), h('p.quiet', null, course.recommended));
      return;
    }
    const { credId, name, issuedOn, completed } = s();
    // Certificates registered under the first release keep the name they were registered with.
    const registered = credId && !isLocalId(credId) && name;
    if (registered && (!issuedOn || !completed.cert)) store.set({ issuedOn: issuedOn || 'See online record', completed: { ...completed, cert: true } });
    const made = registered || (credId && name && issuedOn && completed.cert && !editing);
    fill(root, made ? [h('h2', null, 'Well done. Your certificate is ready.'), finished()] : [h('h2', null, 'Everything is done'), h('p', null, 'Add your name to make your certificate.'), checklist(course, s()), nameForm()]);
    if (focus) focusOn(root.querySelector(`[data-focus="${focus}"]`));
  };

  const nameForm = () => {
    const err = h('p.field-error', { id: 'name-error', role: 'alert' });
    const input = h('input', { id: 'learner-name', type: 'text', autocomplete: 'name', maxlength: 120, value: s().name, 'aria-describedby': 'name-help name-error' });
    return h('form.name-form', { novalidate: true, onsubmit: e => {
      e.preventDefault(); const name = input.value.trim().replace(/\s+/g, ' ');
      err.textContent = name.length < 2 ? 'Enter your name as you want it to appear.' : !printable(name) ? 'The certificate can only print Latin letters and accents. Please enter your name in Latin letters.' : '';
      if (err.textContent) { input.setAttribute('aria-invalid', 'true'); input.focus(); return; }
      editing = false;
      store.set(st => ({ name, credId: st.credId || localId(course), issuedOn: st.issuedOn || today(), completed: { ...st.completed, cert: true } }));
      refresh(); draw('certificate');
    } }, h('div.field', null, h('label', { for: 'learner-name' }, 'Name for your certificate'), h('p.field-privacy', { id: 'name-help' }, `Used only to make your certificate. It stays in this browser${registrationOpen ? ' unless you choose to register it' : ''}.`), err, input),
    h('div.actions', null, h('button.btn.btn-primary', { type: 'submit' }, 'Make my certificate')));
  };

  const finished = () => {
    const st = s(), local = isLocalId(st.credId), earlier = onV20(course, st);
    // A completion under version 2.0 is printed as that version, in the words that were true of it.
    const printed = earlier ? { ...course, version: 'v2.0', certificate: { ...course.certificate, statement: course.certificate.statementV20 } } : course; const status = h('p.response', { role: 'status' }); const art = h('div.certificate-frame');
    const ops = async () => layout({ name: st.name, id: st.credId, issuedOn: st.issuedOn, commitment: st.commit.trim(), course: printed, lettering: await logoLettering(), qr: local ? null : await qrMatrix(verifyUrl(st.credId)) });
    document.fonts.load("600 20px 'Source Serif 4'").catch(() => {}).then(() => document.fonts.ready).then(ops).then(o => fill(art, toSvg(o, `Certificate of completion for ${st.name}, ${course.title}, issued ${st.issuedOn}, ${local ? 'not registered online' : `credential ID ${st.credId}`}. Their safe-use commitment: ${st.commit.trim()}`)));
    const run = (busy, done, job) => async e => {
      const b = e.currentTarget; b.setAttribute('aria-disabled', 'true'); status.textContent = busy;
      try { await job(); status.textContent = done; } catch { status.textContent = 'That did not work. Check your connection and try again from this page.'; }
      b.removeAttribute('aria-disabled');
    };
    return h('section', { 'data-focus': 'certificate', 'aria-label': 'Your certificate' }, art,
      h('div.actions', null,
        h('button.btn.btn-primary', { type: 'button', onclick: run('Making your PDF…', 'Certificate PDF ready.', async () => saveFile(`BLOOM-${course.slug}-certificate${local ? '' : `-${st.credId}`}.pdf`, await toPdf(await ops(), { title: `Certificate of completion: ${st.name}` }))) }, 'Download certificate (PDF)'),
        h('button.btn', { type: 'button', onclick: run('Making your badge…', 'Badge ready.', async () => saveFile(`BLOOM-${course.slug}-badge.png`, await badgePng(course))) }, 'Download badge (PNG)')),
      status,
      h('p.quiet', null, 'The certificate and badge record course completion. They are not accredited CPD, carry no CPD points and are not evidence of professional competence. The course does not replace statutory safeguarding training.'),
      earlier && h('p.notice', null, h('strong', null, 'You completed version 2.0, and that completion stands. '), `Version ${course.version.slice(1)} adds a fresh fictional case in lesson 9 and a pass mark of 4 of 5. `, h('a', { href: `#${course.slug}-boundary` }, 'Try the new case'), '. If you pass both checks, your certificate will show the new version.'),
      local ? h('p', null, h('button.btn-text', { type: 'button', onclick: () => { editing = true; draw(); root.querySelector('#learner-name').focus(); } }, 'Correct the name')) : '',
      registration(st, local),
      h('details.disclosure', null, h('summary', null, 'What you completed'), checklist(course, st)),
      h('section.finish', null, h('h2', null, 'Before you go'), h('p', null, 'Tell us how the course was and which one we should make next. It takes about a minute.'), h('p', null, 'On a shared device, clear your name, notes and answers when you have saved your certificate.'),
        h('div.actions', null, h('a.btn', { href: `#${course.slug}-feedback` }, 'Give feedback'), h('a.btn', { href: '#privacy' }, 'Clear this device'))));
  };

  const registration = (st, local) => {
    if (!local) return h('section', null, h('h2', null, 'Registered online'), h('p', null, 'Anyone with your credential ID can confirm this certificate at:'), h('p.verify-link', null, h('a', { href: verifyUrl(st.credId) }, verifyUrl(st.credId))));
    if (!registrationOpen) return '';
    const status = h('p.response', { role: 'status' });
    const btn = h('button.btn', { type: 'button', onclick: async () => {
      if (btn.getAttribute('aria-disabled')) return; btn.setAttribute('aria-disabled', 'true'); status.textContent = 'Registering…';
      const r = await registerCertificate({ name: st.name, date: st.issuedOn }); btn.removeAttribute('aria-disabled');
      if (r.status === 'sent') { store.set({ credId: r.id }); draw('certificate'); return; }
      status.textContent = r.status === 'preview' ? 'This is a preview, so registration is switched off. Nothing was sent.' : 'Registration did not go through. Your local certificate still stands, and you can try again.';
    } }, 'Register my certificate');
    return h('details.disclosure', null, h('summary', null, 'Register it online so others can verify it (optional)'),
      h('p', null, 'Registering adds a QR code and a web page where an employer can confirm the certificate. You do not need it to complete the course.'),
      h('dl.facts', null, [['What is sent', 'Your name as printed, and the issue date'], ['Who receives it', `${REGISTER.operator}, on the website host, Netlify`], ['Who can see it', 'Anyone who has your credential ID'], ['How long it is kept', 'Until you ask for it to be removed'], ['To have it removed', `Contact ${REGISTER.contact}`]].map(([k, v]) => h('div', null, h('dt', null, k), h('dd', null, v)))),
      h('div.actions', null, btn), status);
  };
  draw(); return root;
}

async function badgePng(course) {
  const r = await fetch(new URL(`../../labs/${course.slug}/badge.svg`, import.meta.url)); if (!r.ok) throw new Error('badge');
  const url = URL.createObjectURL(new Blob([await r.text()], { type: 'image/svg+xml' }));
  try {
    const img = new Image(); await new Promise((ok, no) => { img.onload = ok; img.onerror = no; img.src = url; });
    const c = document.createElement('canvas'); c.width = c.height = 1200; c.getContext('2d').drawImage(img, 0, 0, 1200, 1200);
    return await new Promise((ok, no) => c.toBlob(b => (b ? ok(b) : no()), 'image/png'));
  } finally { URL.revokeObjectURL(url); }
}
