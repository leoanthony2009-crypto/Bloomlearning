// Builds the pages that work without JavaScript and can be found by search engines: the Lab 01 syllabus, the
// "page not found" page, the site map and robots.txt. Usage: node tools/pages/build.mjs
// The words come from the course manifest, so run this again after changing it.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { page } from '../newsletter/build.mjs';
import lab from '../../site/labs/lab-01/manifest.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../site'), LIVE = 'https://bloomlearninglabs.netlify.app';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const write = (file, text) => { fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true }); fs.writeFileSync(path.join(root, file), text); };
const mins = n => `${n} ${n === 1 ? 'minute' : 'minutes'}`, taught = lab.modules.flatMap(m => m.lessons).filter(l => !l.final).length;
const part = (id, title, body) => `<section class="ov-part" aria-labelledby="${id}"><h2 id="${id}">${title}</h2><div class="ov-body">${body}</div></section>`;
const facts = [['Time', `About ${lab.minutes} minutes`], ['Lessons', `${taught} short lessons, then your certificate`], ['Study', 'Online, at your own pace'], ['Cost', 'Free, with no account or AI tool needed']];

const syllabus = `<section class="course-top"><div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Learning</a></li><li aria-current="page">${lab.number} syllabus</li></ol></nav>
<p class="course-id"><b>${lab.number}</b><span aria-hidden="true"> / </span>${esc(lab.strand)}</p><h1>${esc(lab.title)}</h1><p class="lead">${esc(lab.summary)}</p>
<div class="course-start"><a class="btn btn-primary btn-large" href="/#${lab.slug}">Open the course</a><p class="start-note">The lessons need JavaScript. This page does not.</p></div>
<dl class="fact-strip">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div></section>
<div class="wrap overview">
<div class="ov-pair">${part('who', 'Who it is for', `<p>${esc(lab.audience)}</p>`)}
${part('able', 'What you will be able to do', `<ul class="outcome-list">${lab.outcomes.map(o => `<li>${esc(o)}</li>`).join('')}</ul>`)}</div>
${part('content', 'Learning content', `<div class="syllabus-modules">${lab.modules.map(m => `<div><h3>${esc(m.title)}, ${mins(m.minutes)}</h3><ul class="syllabus">${m.lessons.map(l => `<li><a href="/#${lab.slug}-${l.id}">${esc(l.title)}</a></li>`).join('')}</ul></div>`).join('\n')}</div>`)}
${part('complete', 'To complete it', `<ul class="needs">${lab.completion.map(c => `<li>${esc(c.label)}</li>`).join('')}</ul><p>The certificate records course completion. It is not accredited CPD.</p>`)}
<section id="guidance"><details class="fold"><summary><h2>The guidance it follows</h2><span>${lab.guidance.items.length} national documents</span></summary><div class="fold-body"><p>${esc(lab.guidance.note)}</p><ul class="guidance">${lab.guidance.items.map(g => `<li><h3><a href="${esc(g.url)}">${esc(g.name)}</a></h3><p>${esc(g.use)}</p><p class="quiet">${esc(g.status)}</p></li>`).join('')}</ul><p class="quiet">Checked on ${esc(lab.guidance.checked)}.</p></div></details></section>
${part('downloads', 'Resources to download', `<ul class="syllabus">${lab.downloads.map(d => `<li><a href="/labs/${lab.slug}/downloads/${d.file}">${esc(d.title)}</a>, ${esc(d.format)}. ${esc(d.text)}</li>`).join('')}</ul>`)}
</div>`;
write(`${lab.slug}/index.html`, page({ title: `${lab.title}, ${lab.number} syllabus`, description: `A free course of ${lab.minutes} minutes for staff in primary schools in England. No account or AI tool needed.`, url: `/${lab.slug}/`, at: 'Learning', main: syllabus }));

const missing = `<div class="wrap page narrow"><h1>That page is not here</h1><p>The address may be old or mistyped.</p><ul class="syllabus"><li><a href="/">Go to the home page</a></li><li><a href="/${lab.slug}/">See the ${lab.number} syllabus</a></li><li><a href="/newsletter/">Read the newsletter</a></li><li><a href="/verify">Check a certificate</a></li></ul></div>`;
write('404.html', page({ title: 'Page not found', description: 'This address does not lead to a page.', url: '/', draft: false, at: '', main: missing }).replace(/<link rel="canonical".*\n/, '<meta name="robots" content="noindex">\n').replace(/<meta property="og:.*\n/g, '').replace(/<meta name="twitter:.*\n/, ''));

const issues = fs.readdirSync(path.join(root, 'newsletter'), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => `/newsletter/${d.name}/`).filter(u => !fs.readFileSync(path.join(root, u, 'index.html'), 'utf8').includes('content="noindex"'));
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['/', `/${lab.slug}/`, '/newsletter/', ...issues].map(u => `  <url><loc>${LIVE}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${LIVE}/sitemap.xml\n`);
console.log('Syllabus, 404 page, site map and robots.txt written.');
