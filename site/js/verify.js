import { h, fill, focusOn } from './lib/dom.js';
import { logo, siteFooter } from './components/shell.js';
import { LABS } from '../labs/index.js';
import { verifyCertificate } from './lib/services.js';
import { isLocalId } from './lib/certificate.js';

const lab = LABS[0].manifest; const app = document.getElementById('app');
const out = h('div', { role: 'status' }); const err = h('p.field-error', { id: 'id-error', role: 'alert' });
const input = h('input', { id: 'cred', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false', 'aria-describedby': 'cred-help id-error', value: (new URLSearchParams(location.search).get('id') || '').toUpperCase() });
const say = (title, text) => fill(out, h('h2', null, title), h('p', null, text));

async function check() {
  const id = input.value.trim().toUpperCase(); err.textContent = ''; input.removeAttribute('aria-invalid'); fill(out);
  if (isLocalId(id)) return say('Not registered online', 'An ID with “-L” marks a certificate made on the learner’s own device. It records completion, but there is no online record to check it against.');
  if (!/^BLL\d{2}-[A-Z2-9]{6}$/.test(id)) { err.textContent = 'Enter an ID in the form BLL01-ABC234. You will find it on the certificate.'; input.setAttribute('aria-invalid', 'true'); input.focus(); return; }
  fill(out, h('p', null, 'Checking…')); const { status, record: r } = await verifyCertificate(id);
  if (status === 'valid') fill(out, h('h2', null, 'This certificate is registered'), h('dl.facts', null, [['Name', r.recipient], ['Course', r.course], ['Course code', r.courseCode], ['Issued', r.issueDate], ['Issued by', r.issuer], ['Credential ID', r.id]].map(([k, v]) => h('div', null, h('dt', null, k), h('dd', null, v)))), h('p.quiet', null, 'Records course completion only. It is not accredited CPD and does not confer clinical, counselling, safeguarding-specialist or regulated professional competence. The name is as entered by the learner.'));
  else if (status === 'revoked') say('This certificate has been withdrawn', `${r.id} was issued to ${r.recipient} and has since been revoked by the issuer.`);
  else if (status === 'unknown') say('No certificate found', 'No certificate with this ID has been registered. Check the ID against the certificate.');
  else if (status === 'preview') say('Checking is switched off in this preview', 'No request was made.');
  else say('The register could not be reached', 'Check your connection and try again.');
}
fill(app, h('header.site-header', null, h('div.wrap', null, logo('./'))),
  h('main', { id: 'main', tabindex: -1 }, h('div.wrap.page.narrow', null, h('h1', null, 'Verify a certificate'),
    h('form', { novalidate: true, onsubmit: e => { e.preventDefault(); check(); } }, h('div.field', null, h('label', { for: 'cred' }, 'Credential ID'), h('p.field-privacy', { id: 'cred-help' }, 'Printed on the certificate, for example BLL01-ABC234.'), input, err), h('div.actions', null, h('button.btn.btn-primary', { type: 'submit' }, 'Check'))), out)), siteFooter(lab, './'));
if (input.value) check();
