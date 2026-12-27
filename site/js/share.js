// Adds two buttons to the share list on a newsletter issue: copy the link, and the device's own share sheet.
// Without this file the links to the PDF, email, LinkedIn and WhatsApp still work.
const box = document.querySelector('[data-share]');
if (box) {
  const { url, title } = box.dataset, list = box.querySelector('ul'), status = document.createElement('p');
  status.className = 'nl-copied'; status.setAttribute('role', 'status'); box.querySelector('.nl-link').after(status);
  const add = (label, run, first) => { const li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = label; b.addEventListener('click', run); li.append(b); first ? list.prepend(li) : list.append(li); };
  if (navigator.clipboard) add('Copy the link', async () => { const say = t => { status.textContent = ''; setTimeout(() => { status.textContent = t; }, 50); }; try { await navigator.clipboard.writeText(url); say('Link copied.'); } catch { say('The link could not be copied. Select the link above instead.'); } }, true);
  if (navigator.share) add('More ways to share', () => navigator.share({ title, url }).catch(() => {}));
}
