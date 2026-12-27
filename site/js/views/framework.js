import { h } from '../lib/dom.js';
import { SITE } from '../config.js';
import { FRAMEWORK as F } from '../../framework/content.js';
import { frameworkFrame, letterBlock, partsDrawing } from '../components/framework-frame.js';

const pairs = (rows, cls) => h(`dl${cls ? '.' + cls : ''}`, null, rows.map(([k, v]) => h('div', null, h('dt', null, k), h('dd', null, v))));
const section = (title, lead, ...kids) => h('section.wrap.fw-section', null, h('div.fw-head', null, h('h2', null, title), lead && h('p', null, lead)), kids);
const source = x => h('a', { href: x.url, rel: 'noopener noreferrer' }, x.name);

export function framework() {
  const total = F.stages.reduce((n, s) => n + s.minutes, 0);
  const downloads = () => h('ul.fw-downloads', null, F.downloads.map((d, i) => h('li', null, h(`a.btn${i ? '' : '.btn-primary'}`, { href: `framework/${d.file}`, download: d.file }, d.label), h('span', null, d.format))));
  const stages = h('ol.stages', null, F.stages.map(s => { const li = h('li', null, h('p.stage-time', null, h('b', null, s.minutes), ' minutes'), h('div', null, h('h3', null, s.name), h('p', null, s.text), h('p.quiet', null, s.uses))); li.style.setProperty('--share', s.minutes); return li; }));
  return { title: 'Learning Framework', at: 'framework', main: [
    h('section.stage.fw-top', null, h('div.wrap', null, h('div.stage-head', null, h('h1', null, F.title), h('div', null, h('p.lead', null, F.lead), h('p.fw-status', null, F.status))), frameworkFrame(F), h('p.fw-copyright', null, SITE.copyright))),
    section('The four pillars', 'Responsibility applies to the other three pillars, so the diagram shows it as a frame around them.',
      h('div.pillars', null, F.pillars.map(p => h('article', null, letterBlock(p.name[0]), h('div', null, h('h3', null, p.name), h('p.pillar-question', null, p.question), h('p', null, p.purpose)),
        pairs([['Teach', p.teach], ['Practise', p.practise], ['Look for', p.look], ['Red lines', p.lines]]))))),
    section('Four red lines', 'These rules apply to every lab, video, post and prompt. We do not release a draft that breaks one.',
      h('ol.red-lines', null, F.redLines.map(r => h('li', null, h('div', null, h('h3', null, r.name), h('p', null, r.text)), h('p.passes', null, h('b', null, 'It passes if: '), r.passes))))),
    section('How a lab runs', `A lab is planned around ${total} core minutes. Practice takes the longest.`,
      stages, h('p.quiet', null, 'The smaller line in each stage names the EEF professional development mechanisms it is designed to use.'),
      pairs(F.labRules, 'lab-rules')),
    section('How learning is recognised', 'There are three levels. We report them separately for each pillar and do not add them into one score.',
      h('div.levels', null, F.levels.map(([name, ...levels]) => h('section', null, h('h3', null, name), pairs(['Recognise', 'Rehearse', 'Transfer'].map((l, i) => [l, levels[i]]))))),
      h('div.fw-notes.is-pair', null, h('p', null, h('strong', null, 'Scores are for the learner.'), ' They are not used for appraisal, performance management or comparing schools. A pillar the lab did not test is marked “not tested”.'),
        h('p.quiet', null, 'These are BLOOM’s levels, not UNESCO’s. Recognise is roughly Acquire, Rehearse roughly Deepen and Transfer roughly Create. These matches are approximate.'))),
    section('How the parts fit together', null, h('div.parts-wrap', null, partsDrawing(F), partsDrawing(F, true)), pairs(F.parts, 'lab-rules.is-three')),
    section('What the framework draws on', 'We used published work to design the framework. That does not prove BLOOM works, and none of these organisations has reviewed or endorsed it.',
      h('ul.sources', null, F.sources.map(s => h('li', null, h('div', null, h('p.quiet', null, s.pillar), h('p', null, source(s))), pairs([['Contributes', s.gives], ['Its limit here', s.limit]])))),
      h('p.quiet', null, `All sources checked on ${F.checked}. These links open other organisations’ websites.`)),
    section('What applies in England', 'BLOOM labs are written for primary schools in England. The pillars could be used elsewhere, but policy differs, so each lab must be checked for the country where it is used.',
      F.draft && h('p.concern-draft', null, F.draft),
      pairs(F.local.map(([k, v]) => [k, v.map(x => (x.url ? source(x) : x))]), 'lab-rules')),
    section('What happens next', null, h('div.fw-next', null, h('div.fw-notes', null, h('p', null, 'Five primary school staff in England will test Lab 01, on pastoral practice, before we build another lab. The test will show us what to fix. It will not show whether pupils benefit.')),
      h('div', null, h('h3.fw-take', null, 'Downloads'), downloads(), h('p.quiet', null, 'Everything in the booklet is also on this page, which works better with a screen reader.')))),
  ] };
}
