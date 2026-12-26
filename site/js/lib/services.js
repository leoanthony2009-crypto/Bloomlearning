// The only two places this site sends learner information. Each runs only when the learner
// presses a button next to a list of exactly what will be sent.
import { isLive } from '../config.js';

const withTimeout = (url, options, ms = 12000) => {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), ms);
  return fetch(url, { ...options, signal: ctl.signal }).finally(() => clearTimeout(t));
};

export async function registerCertificate({ name, date }) {
  if (!isLive) return { status: 'preview' };
  try {
    const r = await withTimeout('/api/issue', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name, date }) });
    const { id } = r.ok ? await r.json() : {};
    return id ? { status: 'sent', id } : { status: 'failed' };
  } catch { return { status: 'failed' }; }
}

export async function sendFeedback({ stars, useful, next, text, course }) {
  if (!isLive) return { status: 'preview' };
  try {
    const body = new URLSearchParams({ 'form-name': 'course-rating', stars: String(stars), useful, next, text, course });
    const r = await withTimeout('/', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: body.toString() });
    return { status: r.ok ? 'sent' : 'failed' };
  } catch { return { status: 'failed' }; }
}

export async function verifyCertificate(id) {
  if (!isLive) return { status: 'preview' };
  try {
    const r = await withTimeout('/api/verify?id=' + encodeURIComponent(id), { cache: 'no-store' });
    if (r.status === 404) return { status: 'unknown' };
    if (!r.ok) return { status: 'failed' };
    const record = await r.json();
    return { status: record.status === 'revoked' ? 'revoked' : 'valid', record };
  } catch { return { status: 'failed' }; }
}
