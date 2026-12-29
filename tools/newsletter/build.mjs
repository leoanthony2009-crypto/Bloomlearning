// Builds the newsletter from the files in tools/newsletter/issues. Usage: node tools/newsletter/build.mjs
// Web pages go to site/newsletter. Emails go to newsletter-email, outside the published folder.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { LETTERS } from './letters.mjs'; import { hundred, range, table } from './graphics.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../..');
const issues = await Promise.all(fs.readdirSync(path.join(here, 'issues')).filter(f => f.endsWith('.mjs')).sort().reverse().map(async f => (await import(`./issues/${f}`)).default));
const LIVE = 'https://www.bloomlearninglabs.co.uk', SERIES = 'AI in Schools', STRAP = ['AI supports. Humans lead.', 'Practical professional learning for England’s primary schools.'];
const { operator, contact } = ((s) => ({ operator: s[1], contact: s[2] }))(fs.readFileSync(path.join(root, 'site/js/config.js'), 'utf8').match(/NEWSLETTER = \{ operator: '(.*?)', contact: '(.*?)' \}/));
// The ecosystem strip is supplied as a file and used as it is.
const ECO_FOOTER = fs.readFileSync(path.join(root, 'tools/ecosystem/kit/footer-mini-bloom.html'), 'utf8').trim();
const SITE_CONTACT = (fs.readFileSync(path.join(root, 'site/js/config.js'), 'utf8').match(/SITE = \{[^}]*?contact: '(.*?)'/s) || [])[1] || '';
// The web footer uses the longer line when config.js has one; otherwise the short copyright.
const FOOTER_COPYRIGHT = (cfg => (cfg.match(/footerCopyright: '(.*)'/) || cfg.match(/copyright: '(.*)'/))[1])(fs.readFileSync(path.join(root, 'site/js/config.js'), 'utf8'));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = (parts, style = '') => [].concat(parts).map(p => (typeof p === 'string' ? esc(p) : `<a href="${p.href}"${style}>${esc(p.text)}</a>`)).join('');
const plain = parts => [].concat(parts).map(p => (typeof p === 'string' ? p : `${p.text} (${p.href})`)).join('');
const made = i => (i.status === 'published' ? i.made : 'Draft. AI helped to write it. Wendell Gopaul has not yet checked or approved it.');
const write = (file, text) => { const to = path.join(root, file); fs.mkdirSync(path.dirname(to), { recursive: true }); fs.writeFileSync(to, text); };

// Web pages. No script: the masthead and footer repeat those in site/js/components/shell.js as plain HTML.
const nav = [['/#lab-01', 'Learning'], ['/#framework', 'Framework'], ['/#lab-01-resources', 'Resources'], ['/#leaders', 'Leaders'], ['/newsletter/', 'Newsletter']];
const SHARE = { file: '/share.png', alt: 'BLOOM Learning Labs. PAUSE, spelled in lettered blocks. Learn where AI can help in school, and where your judgement comes first.' };
export const page = ({ title, description, url, draft, main, type = 'website', share = SHARE, at = 'Newsletter', script = '' }) => `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | BLOOM Learning Labs</title>
<meta name="description" content="${esc(description)}">
${draft ? '<meta name="robots" content="noindex">\n' : ''}<link rel="canonical" href="${LIVE}${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${LIVE}${url}">
<meta property="og:site_name" content="BLOOM Learning Labs">
<meta property="og:locale" content="en_GB">
<meta property="og:type" content="${type}">
<meta property="og:image" content="${LIVE}${share.file}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(share.alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${LIVE}${share.file}">
<meta name="twitter:image:alt" content="${esc(share.alt)}">
<meta name="theme-color" content="#163047">
<link rel="icon" href="/favicon.ico?v=2" sizes="32x32">
<link rel="icon" href="/icon.svg?v=2" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2">
<link rel="preload" href="/fonts/source-serif-4-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/source-sans-3-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/source-sans-3-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/tokens.css">
<link rel="stylesheet" href="/css/base.css">
<link rel="stylesheet" href="/css/components.css">
<link rel="stylesheet" href="/css/pages.css">
<link rel="stylesheet" href="/css/bloom-tokens.css">
<link rel="stylesheet" href="/css/bloom-ecosystem.css">
<link rel="stylesheet" href="/css/newsletter.css">
</head>
<body id="top">
<a class="skip" href="#main">Skip to content</a>
<div id="app">
<header class="site-header"><div class="wrap"><a class="logo" href="/"><img src="/logo.svg" alt="BLOOM Learning Labs home" width="456" height="88"></a>
<nav aria-label="Site"><ul>${nav.map(([href, label]) => `<li><a href="${href}"${label === at ? ` aria-current="${/^\/newsletter\/./.test(url) ? 'true' : 'page'}"` : ''}>${label}</a></li>`).join('')}<li><a href="/#ecosystem"><span class="nav-eco"><span class="nav-long">BLOOM </span>ecosystem</span></a></li></ul></nav></div></header>
<main id="main" tabindex="-1">
${draft ? '<p class="nl-draft"><span class="wrap">Draft for review. Not published.</span></p>\n' : ''}${main}
</main>
<footer class="site-footer" id="site-footer"><div class="wrap"><div class="foot-brand"><img src="/logo.svg" alt="BLOOM Learning Labs" width="228" height="44"><p class="foot-strap">${STRAP[0]}</p><p class="foot-part">Part of The BLOOM Foundation®</p>${SITE_CONTACT ? `<p><a class="foot-mail" href="mailto:${SITE_CONTACT}">${SITE_CONTACT}</a></p>` : ''}</div>
<div class="foot-eco">${ECO_FOOTER}</div>
<p class="foot-note">Never enter identifiable or sensitive pupil information, here or in any AI tool.</p>
<p class="footer-mission">Building education communities where adults flourish and children bloom.</p>
<nav class="foot-links" aria-label="Footer"><ul><li><a href="/#lab-01">Learning</a></li><li><a href="/leaders/">For school leaders</a></li><li><a href="/#privacy">Privacy and your data</a></li><li><a href="/#lab-01-feedback">Give feedback</a></li>${SITE_CONTACT ? `<li><a href="mailto:${SITE_CONTACT}">Contact</a></li>` : ''}</ul></nav>
<p class="footer-base"><span>${FOOTER_COPYRIGHT}</span><a class="foot-top" href="#top">Back to top</a></p></div></footer>
</div>
${script ? `<script type="module" src="${script}"></script>
` : ''}</body>
</html>
`;
const parts = i => `<ul class="nl-parts">${i.decision.parts.map(([l, name, text]) => `<li class="is-${name.toLowerCase()}">${LETTERS[l]}<div><h3>${name}</h3><p>${esc(text)}</p></div></li>`).join('')}</ul>`;
const chart = c => { const max = Math.max(...c.rows.map(r => r[2])); return `<figure class="nl-chart"><figcaption>${esc(c.title)}</figcaption><dl>${c.rows.map(([who, time, n], k) => `<div><dt>${esc(who)}</dt><dd><svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true" focusable="false"><rect class="${k ? 'bar-b' : 'bar-a'}" width="${(100 * n / max).toFixed(1)}" height="10"/></svg><span>${esc(time)}</span></dd></div>`).join('')}</dl><p>${esc(c.note)}</p></figure>`; };

const SECTIONS = [['evidence', 'What the research says'], ['decision', 'One decision for your school'], ['try', 'Try it this month'], ['safe', 'Safeguarding reminder'], ['lab', 'Practise with BLOOM'], ['talk', 'For your next staff meeting'], ['take', 'Download and share'], ['sources', 'Sources and corrections']];
const kb = f => { try { return `${Math.round(fs.statSync(path.join(root, 'site', f)).size / 1024)} KB`; } catch { return ''; } };
// Download and share. Every control is a plain link; site/js/share.js adds the copy and share buttons where the browser can do them.
const tools = i => { const u = url(i), e = encodeURIComponent, dir = `/newsletter/${i.slug}/`, line = `AI in Schools, issue ${i.number}, from BLOOM Learning Labs: ${i.summary}`, more = 'It is free, takes about four minutes to read and has a one-page planner to use with your team.';
  return `<section class="nl-tools" aria-labelledby="take"><div class="nl-tools-main"><img src="${dir}cover.png" alt="" width="794" height="1123"><div><h2 id="take">Download and share</h2><p>The PDF has every chart and table in this issue, a planner for your team and the sources. It prints on six A4 pages. You may print, copy and email it for staff in your school or trust.</p>
<p class="nl-get"><a class="btn btn-primary btn-large" href="${dir}${i.pdf}" download>Download the PDF<span> A4, 6 pages, ${kb(dir + i.pdf)}</span></a></p><p class="nl-get"><a href="${dir}${i.planner}" download>Download the one-page planner (PDF, ${kb(dir + i.planner)})</a></p></div></div>
<div class="nl-share" data-share data-title="${esc(i.title)}" data-url="${u}"><h3>Share this issue</h3><ul><li><a href="mailto:?subject=${e(i.subject)}&amp;body=${e(`${line} ${more}\n\nRead online: ${u}\nPDF: ${LIVE}${dir}${i.pdf}`)}">Email a colleague</a></li><li><a href="https://www.linkedin.com/sharing/share-offsite/?url=${e(u)}" rel="noopener">Share on LinkedIn</a></li><li><a href="https://wa.me/?text=${e(`${line} ${u}`)}" rel="noopener">Share on WhatsApp</a></li></ul><p class="nl-link"><span>Link to this issue</span> <code>${u.replace('https://', '')}</code></p><p class="quiet">LinkedIn and WhatsApp open on their own sites, which have their own privacy rules. This page sends them nothing until you choose one.</p></div></section>`; };
export const issueMain = i => `<article class="nl-issue">
<header class="nl-top"><div class="wrap"><p class="nl-series"><a href="/newsletter/">${SERIES}</a><span>Issue ${i.number}</span><time datetime="${i.iso}">${i.date}</time><span>${i.minutes} minute read</span></p>
<h1>${esc(i.title)}</h1><p class="lead">${esc(i.summary)}</p><p class="nl-top-get"><a class="btn" href="/newsletter/${i.slug}/${i.pdf}" download>Download the PDF</a><a href="#take">Share this issue</a></p></div></header>
<div class="wrap nl-body">
<nav class="nl-jump" aria-labelledby="in-issue"><h2 id="in-issue">In this issue</h2><ul>${SECTIONS.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ul></nav>
<section class="nl-founder" aria-labelledby="from"><h2 id="from">A note from the founder</h2>${i.founder.map(p => `<p>${esc(p)}</p>`).join('')}<p class="nl-sign"><b>${i.signature[0]}</b>, ${i.signature[1]}</p></section>
<section class="nl-evidence" aria-labelledby="evidence"><h2 id="evidence">What the research says</h2><div><div class="nl-text">${i.evidence.map(p => `<p>${inline(p)}</p>`).join('')}</div><div class="nl-figs"><figure class="nl-fig"><p class="nl-big"><b>${i.share79.big}</b> <span>${esc(i.share79.label)}</span></p>${hundred(i.share79)}<figcaption>${esc(i.share79.note)}</figcaption></figure><figure class="nl-fig"><h3>${esc(i.range.title)}</h3>${range(i.range)}<figcaption>${esc(i.range.note)}</figcaption></figure></div>${chart(i.chart)}${table(i.studies, 'nl-studies')}</div></section>
<section class="nl-decision" aria-labelledby="decision"><p class="nl-label">One decision for your school</p><h2 id="decision">${esc(i.decision.title)}</h2><p>${esc(i.decision.intro)}</p>${parts(i)}<table class="g-table nl-worked" role="table"><caption>${esc(i.decision.table.title)}</caption><thead role="rowgroup"><tr role="row">${i.decision.table.head.map(h => `<th role="columnheader" scope="col">${h}</th>`).join('')}</tr></thead><tbody role="rowgroup"><tr role="row">${i.decision.table.row.map((c, k) => `<td role="cell"><span class="g-label" aria-hidden="true">${i.decision.table.head[k]}</span>${esc(c)}</td>`).join('')}</tr></tbody></table><p class="nl-more"><a href="/newsletter/${i.slug}/${i.planner}" download>Download the planner for your team (PDF)</a></p><p class="nl-rule-note">${esc(i.decision.note)}</p><p class="nl-more"><a href="/#pause">See PAUSE, the five checks to make before and after using AI</a></p></section>
<section class="nl-try" aria-labelledby="try"><h2 id="try">Try it this month</h2><div class="nl-text"><h3>${esc(i.tryIt.title)}</h3>${i.tryIt.text.map(p => `<p>${esc(p)}</p>`).join('')}
<figure class="nl-prompt"><figcaption>Question to ask the tool</figcaption><blockquote>${esc(i.tryIt.prompt)}</blockquote></figure>
<div class="nl-example" id="example"><h3>${esc(i.example.title)}</h3><p>${esc(i.example.intro)}</p><ol>${i.example.items.map(t => `<li>${esc(t)}</li>`).join('')}</ol><details><summary>${esc(i.example.answerTitle)}</summary><ol>${i.example.answers.map(t => `<li>${esc(t)}</li>`).join('')}</ol></details></div></div></section>
<section class="nl-safe" aria-labelledby="safe"><h2 id="safe">Safeguarding reminder</h2><p>${inline(i.safeguarding)}</p></section>
<section class="nl-lab" aria-labelledby="lab"><div><h2 id="lab">Practise with BLOOM</h2><p>${esc(i.lab.text)}</p></div><p><a class="btn btn-primary btn-large" href="${i.lab.href.replace(LIVE, '')}">${esc(i.lab.button)}</a></p></section>
<section class="nl-talk" aria-labelledby="talk"><h2 id="talk">For your next staff meeting</h2><div class="nl-text"><p class="lead">${esc(i.discuss)}</p><p>${esc(i.next)}</p></div></section>
${tools(i)}
<section class="nl-sources" aria-labelledby="sources"><h2 id="sources">Sources</h2><div><ol>${i.sources.map(([who, name, date, href, note]) => `<li><a href="${href}">${esc(name)}</a><p>${esc(who)}, ${esc(date.replace(/^(Updated|In)/, m => m.toLowerCase()))}. ${esc(note)}</p></li>`).join('')}</ol>
<p>Sources checked on ${i.checked}. ${i.corrections?.length ? '' : 'Corrections will be listed here.'}</p>${i.corrections?.length ? `<h3>Corrections</h3><ul>${i.corrections.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}<p>${esc(made(i))}</p><p>For adult staff in schools in England. It does not replace your school’s policies, safeguarding procedures or professional advice. The organisations named here have not endorsed it.</p></div></section>
<p class="nl-return"><a href="/newsletter/">All issues of ${SERIES}</a><a href="#main">Back to the top</a></p>
</div></article>`;

// Wendell Gopaul's own words, 27 December 2026. Only the accordion headings were added.
const FOUNDER = {
  intro: 'I’m Wendell Gopaul, a headteacher and education researcher exploring the role of technology in education, and founder of BLOOM Learning Labs.',
  more: [
    ['Why I created AI in Schools', 'I created AI in Schools to explore how artificial intelligence can strengthen education without diminishing the human relationships at its heart.'],
    ['What I share every month', 'Every month, I share one piece of evidence, one school decision and one practical resource to help primary educators in England make informed, responsible choices about AI.'],
  ],
};
const CONTENTS = [['Research', 'Recent evidence, with what it can and cannot tell you.'], ['Decision', 'One choice to make with your team, which may be to leave AI out.'], ['Practice', 'One short activity with fictional or general material.'], ['Safeguarding', 'One reminder, linked to the guidance it comes from.']];
export const CLOSED = '<p>Every issue is free to read on this site. You do not need an account.</p>';
const CONSENT = 'Send me BLOOM Learning Labs’ monthly AI in Schools newsletter, including occasional related course and professional learning updates. I can unsubscribe at any time.';
// A plain form: Netlify stores each entry under Forms, newsletter. It works without script.
export const OPEN = `<form name="newsletter" method="POST" action="/newsletter/thank-you/" data-netlify="true" netlify-honeypot="bot-field"><input type="hidden" name="form-name" value="newsletter"><input type="hidden" name="consent" value="${esc(CONSENT)}"><p hidden><label>Leave this empty <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
<div class="field"><label for="email">Email address</label><input id="email" name="email" type="email" autocomplete="email" maxlength="254" required aria-describedby="consent"></div><p id="consent">${esc(CONSENT)}</p><p class="quiet">Run by ${esc(operator)}. <a href="/#privacy">How we use your information</a></p><div class="actions"><button class="btn btn-primary" type="submit">Join the free newsletter</button></div></form>`;
const thanks = `<section class="wrap page narrow"><h1>Thank you for joining</h1><p class="lead">We have your email address. Before the first newsletter, we will email you to confirm that you want it.</p><p>If you change your mind, write to <a href="mailto:${esc(contact)}">${esc(contact)}</a>.</p><p><a href="/newsletter/">Read the latest issue</a></p></section>`;
export const indexMain = (list, signup = operator && contact ? OPEN : CLOSED) => { const [i] = list; return `<div class="nl-index"><section class="hero wrap"><h1>${SERIES}</h1><p class="nl-strap"><b>${STRAP[0]}</b> ${STRAP[1]}</p><div class="hero-row"><p class="lead">A free newsletter for school staff. Each issue looks at recent research, one decision for your school and one activity you can use.</p><p class="start-note">Issue ${i.number} is out now. We plan one issue a month.</p></div></section>
<section class="wrap" aria-labelledby="latest"><h2 id="latest" class="sr-only">Latest issue</h2><article class="nl-latest"><div class="nl-latest-text"><p class="nl-series"><span>Issue ${i.number}</span><time datetime="${i.iso}">${i.date}</time><span>${i.minutes} minute read</span></p><h3><a href="/newsletter/${i.slug}/">${esc(i.title)}</a></h3><p>${esc(i.summary)}</p><p class="nl-read" aria-hidden="true">Read issue ${i.number}</p></div>
<div class="nl-latest-art" aria-hidden="true">${i.decision.parts.map(([l, name]) => `<p>${LETTERS[l]}<b>${name}</b></p>`).join('')}</div></article></section>
<section class="nl-founder-note" aria-labelledby="founder"><div class="wrap"><div class="nl-founder-lead"><h2 id="founder">A note from the founder</h2><p class="nl-motto">${STRAP[0].split('. ').map(t => `<span>${t.replace(/\.?$/, '.')}</span>`).join(' ')}</p><p class="nl-sign"><b>Wendell Gopaul</b><span>BLOOM Learning Labs</span></p></div>
<div><p class="lead">${esc(FOUNDER.intro)}</p>${FOUNDER.more.map(([q, t]) => `<details open><summary>${esc(q)}</summary><p>${esc(t)}</p></details>`).join('')}</div></div></section>
<section class="wrap nl-contents" aria-labelledby="contents"><h2 id="contents">What is in each issue</h2><dl>${CONTENTS.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></section>
<section class="nl-signup" id="join" aria-labelledby="join-title"><div class="wrap"><h2 id="join-title">${signup === CLOSED ? 'Email sign-up is not open yet' : 'Get it by email'}</h2><div>${signup}</div></div></section>
${list.length > 1 ? `<section class="wrap nl-archive" aria-labelledby="archive"><h2 id="archive">All issues</h2><ul>${list.map(x => `<li><a href="/newsletter/${x.slug}/">${esc(x.title)}</a><span>${x.date}. ${x.pillar}</span></li>`).join('')}</ul></section>` : ''}
<section class="wrap nl-about"><h2>Independence</h2><p>${SERIES} is independent of the Department for Education, the Education Endowment Foundation and any school.</p></section></div>`; };

// Email: tables and inline styles, so that it holds together in Outlook and with images off.
const S = { h2: 'margin:0 0 10px;font:bold 22px/28px Georgia,serif;color:#163047', p: 'margin:0 0 14px;font:17px/27px Arial,sans-serif;color:#163047', small: 'margin:0 0 10px;font:14px/22px Arial,sans-serif;color:#4A5B69', a: ' style="color:#1A6B69;text-decoration:underline"' };
const TODO = t => `<span style="background:#F6EBD0;color:#7A4F10">[${t}]</span>`;
const row = (html, bg = '#FFFFFF', pad = '28px 32px 14px') => `<tr><td class="px" bgcolor="${bg}" style="padding:${pad};background:${bg}">${html}</td></tr>`;
const RULE = { Human: '3px solid #163047', Assist: '3px dashed #7A4F10', Stop: '3px solid #A3271B' };
const url = i => `${LIVE}/newsletter/${i.slug}/`;
const email = i => `<!DOCTYPE html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(i.subject)}</title>
<style>@media (max-width:620px){.box{width:100%!important}.px{padding-left:20px!important;padding-right:20px!important}h1{font-size:28px!important;line-height:34px!important}}</style></head>
<body style="margin:0;padding:0;background:#F4F1EA">
<div style="display:none;max-height:0;overflow:hidden">${esc(i.preheader)}</div>
<table role="presentation" lang="en-GB" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#F4F1EA"><tr><td align="center" style="padding:0 0 32px">
<table role="presentation" class="box" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px">
${row(`<img src="${LIVE}/newsletter/logo-email.png" width="260" height="50" alt="BLOOM Learning Labs" style="display:block;border:0;font:bold 20px/50px Georgia,serif;color:#FFFFFF"><p style="margin:12px 0 0;font:15px/22px Arial,sans-serif;color:#D5DDE2"><b style="color:#FFFFFF">${STRAP[0]}</b><br>${STRAP[1]}</p>`, '#163047', '22px 32px 18px')}
${row(`<p style="margin:0 0 12px;font:15px/22px Arial,sans-serif;color:#4A5B69"><b style="color:#1A6B69">${SERIES}</b> &nbsp; Issue ${i.number} &nbsp; ${i.date}</p><h1 style="margin:0 0 18px;font:bold 34px/40px Georgia,serif;color:#163047">${esc(i.title)}</h1>${i.founder.map(p => `<p style="${S.p}">${esc(p)}</p>`).join('')}`, '#FFFFFF', '30px 32px 14px')}
${row(`<h2 style="${S.h2}">What the research says</h2>${i.evidence.map(p => `<p style="${S.p}">${inline(p, S.a)}</p>`).join('')}`)}
${row(`<h2 style="${S.h2}">${esc(i.decision.title)}</h2><p style="${S.p}">${esc(i.decision.intro)}</p><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${i.decision.parts.map(([, n, t]) => `<tr><td style="padding:12px 0 6px;border-top:${RULE[n]}"><h3 style="margin:0 0 2px;font:bold 19px/26px Georgia,serif;color:${n === 'Stop' ? '#A3271B' : '#163047'}">${n}</h3><p style="${S.p}">${esc(t)}</p></td></tr>`).join('')}</table><p style="${S.p}"><b>${esc(i.decision.example[0])}</b> ${esc(i.decision.example[1])}</p><p style="${S.small}">${esc(i.decision.note)}</p>`, '#EEF4F2')}
${row(`<h2 style="${S.h2}">Try it this month</h2>${i.tryIt.text.map(p => `<p style="${S.p}">${esc(p)}</p>`).join('')}<p style="${S.p};padding:12px 16px;background:#F4F1EA">Question to ask the tool:<br><b>${esc(i.tryIt.prompt)}</b></p><p style="${S.p}"><a href="${url(i)}#example"${S.a}>${esc(i.tryIt.without)}</a></p>`)}
${row(`<h2 style="${S.h2}">Safeguarding reminder</h2><p style="${S.p}">${inline(i.safeguarding, S.a)}</p>`, '#F8E6E2')}
${row(`<h2 style="${S.h2}">Practise with BLOOM</h2><p style="${S.p}">${esc(i.lab.text)}</p><table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:6px 0 16px"><tr><td bgcolor="#1A6B69" style="border-radius:4px"><a href="${i.lab.href}" style="display:inline-block;padding:14px 26px;font:bold 17px/22px Arial,sans-serif;color:#FFFFFF;text-decoration:none">${esc(i.lab.button)}</a></td></tr></table>`)}
${row(`<p style="${S.p}">${esc(i.reply)}</p><p style="${S.p}">${esc(i.next)}</p><p style="${S.p}"><b>${i.signature[0]}</b><br>${i.signature[1]}</p>`)}
${row(`<p style="${S.small}"><a href="${url(i)}"${S.a}>Read this issue on the web</a>, with sources and notes.</p><p style="${S.small}">${esc(made(i))} For adult staff in schools in England. It does not replace your school’s policies, safeguarding procedures or professional advice.</p><p style="${S.small}">You asked for this newsletter at ${TODO('sign-up page and date')}. Sent by ${TODO('legal name of the operator')}, ${TODO('contact address')}.<br>${TODO('Privacy notice link')} &nbsp; ${TODO('Unsubscribe link')}</p>`, '#F4F1EA', '24px 32px 8px')}
</table></td></tr></table></body></html>
`;
const text = i => [`${SERIES}, from BLOOM Learning Labs`, STRAP.join(' '), `Issue ${i.number}, ${i.date}`, '', i.title.toUpperCase(), '', ...i.founder, '', 'WHAT THE RESEARCH SAYS', '', ...i.evidence.flatMap(p => [plain(p), '']), i.decision.title.toUpperCase(), '', i.decision.intro, '', ...i.decision.parts.flatMap(([, n, t]) => [`${n}: ${t}`, '']), i.decision.example.join(' '), '', i.decision.note, '', 'TRY IT THIS MONTH', '', ...i.tryIt.text, '', `Question to ask the tool: ${i.tryIt.prompt}`, '', `${i.tryIt.without} ${url(i)}#example`, '', 'SAFEGUARDING REMINDER', '', plain(i.safeguarding), '', 'PRACTISE WITH BLOOM', '', i.lab.text, `${i.lab.button}: ${i.lab.href}`, '', i.reply, '', i.next, '', ...i.signature, '', '--', `Read on the web: ${url(i)}`, made(i), 'For adult staff in schools in England. It does not replace your school’s policies, safeguarding procedures or professional advice.', 'You asked for this newsletter at [sign-up page and date]. Sent by [legal name of the operator], [contact address].', '[Privacy notice link]  [Unsubscribe link]', ''].join('\n');

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [n] = issues, { LATEST_ISSUE: shown } = await import('../../site/js/config.js').catch(() => ({}));
  if (!shown || shown.slug !== n.slug || shown.title !== n.title || shown.date !== n.date || shown.number !== n.number || shown.minutes !== n.minutes) throw new Error('LATEST_ISSUE in site/js/config.js does not match the newest issue. The home page would show the wrong one.');
  const anyDraft = issues[0].status !== 'published';
  write('site/newsletter/index.html', page({ title: `${SERIES} newsletter`, description: 'A free newsletter on AI for staff in primary schools in England, with recent research, one decision and one activity in each issue.', url: '/newsletter/', draft: anyDraft, main: indexMain(issues) }));
  if (operator && contact) write('site/newsletter/thank-you/index.html', page({ title: 'Thank you for joining', description: 'Your newsletter sign-up.', url: '/newsletter/thank-you/', main: thanks }).replace('<link rel="canonical"', '<meta name="robots" content="noindex">\n<link rel="canonical"'));
  for (const i of issues) {
    write(`site/newsletter/${i.slug}/index.html`, page({ title: i.title, description: i.summary, url: `/newsletter/${i.slug}/`, draft: i.status !== 'published', main: issueMain(i), script: '/js/share.js', type: 'article', share: { file: `/newsletter/${i.share.file}`, alt: i.share.alt } }));
    write(`newsletter-email/issue-${i.number}.html`, email(i)); write(`newsletter-email/issue-${i.number}.txt`, text(i));
    const body = text(i).split('--')[0].replace(/\(https?:[^)]*\)|https?:\S+/g, ''); console.log(`Issue ${i.number}: ${body.split(/\s+/).filter(Boolean).length} words in the email`);
  }
}
