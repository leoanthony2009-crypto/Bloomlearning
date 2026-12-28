// Draws the leaders' readiness checklist and facilitator guide from the words the site shows.
import course from '../../site/labs/lab-01/manifest.js';
import { LEADERS as L } from '../../site/leaders/content.js';
const page = document.body.className;
const mark = x => `<div class="mark"><img src="../../site/logo-light.svg" alt="BLOOM Learning Labs"><em>${x}</em></div>`;
const foot = l => `<div class="foot"><span>${l}</span><span>${course.code} ${course.version}</span></div>`;
const head = (t, lead) => `<h1>${t}</h1><p class="lede">${lead}</p>`;
const lines = n => '<div class="write"></div>'.repeat(n);
const SHEETS = {
  checklist: () => `<div class="sheet lead-sheet">${mark(`${course.number}: for school leaders`)}${head(L.checklist.title, L.checklist.lead)}
    <div class="groups">${L.checklist.groups.map(g => `<section><h2>${g.name}</h2><ul class="ticks">${g.items.map(t => `<li>${t}</li>`).join('')}</ul></section>`).join('')}</div>
    <section class="owner"><h2>Who will deal with what is not yet in place, and by when?</h2>${lines(3)}</section>
    <p class="small">${L.checklist.note}</p>${foot('Your school’s child protection policy comes first.')}</div>`,
  facilitator: () => `<div class="sheet lead-sheet">${mark(`${course.number}: for school leaders`)}${head(L.plan.title, L.plan.note)}
    <table class="plan"><thead><tr><th scope="col">Minutes</th><th scope="col">Part</th><th scope="col">What happens</th></tr></thead>
    <tbody>${L.plan.steps.map(s => `<tr><td>${s.minutes}</td><th scope="row">${s.name}</th><td>${s.text}</td></tr>`).join('')}</tbody></table>
    <p>${L.plan.after}</p>
    <section class="bring"><h2>Have ready</h2><ul class="dots"><li>The PAUSE poster on screen, and a participant handout for each person.</li><li>Lessons 6, 7 and 8 of ${course.title} open on a shared screen.</li><li>The name of your designated safeguarding lead and deputies, where everyone can see it.</li></ul></section>
    <p class="small">${L.fits[0]} ${L.fits[1]}</p>${foot('Fictional cases only. A real concern goes to the designated safeguarding lead, never to AI.')}</div>
    <div class="sheet lead-sheet">${mark('Two-week follow-up')}${head(L.followUp.title, 'Four questions about your own practice since the session.')}
    ${L.followUp.questions.map(q => `<section class="ask-write"><h2>${q}</h2>${lines(4)}</section>`).join('')}
    <p class="small">${L.followUp.note}</p>${foot('These notes are yours. They are not collected.')}</div>`,
};
document.querySelector('main').innerHTML = SHEETS[page]();
await document.fonts.ready; document.body.dataset.ready = '1';
