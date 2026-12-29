// Turns the shared BLOOM ecosystem kit (tools/ecosystem/kit, version 1.0.1, built in the AISG repository) into a module the site can load.
// The kit's HTML is used exactly as supplied. To update: replace the kit files and the two style sheets in site/css, then run this.
import { readFileSync, writeFileSync } from 'node:fs';
const kit = f => readFileSync(new URL(`./kit/${f}`, import.meta.url), 'utf8').replace(/<!--[\s\S]*?-->\s*/g, '').trim();
const out = `// Built by tools/ecosystem/build.mjs from the shared BLOOM ecosystem kit 1.0.1. Do not edit by hand.
export const ECOSYSTEM_BAND = ${JSON.stringify(kit('ecosystem-bloom.html'))};
export const ECOSYSTEM_FOOTER = ${JSON.stringify(kit('footer-mini-bloom.html'))};
`;
writeFileSync(new URL('../../site/js/ecosystem.js', import.meta.url), out);
console.log('site/js/ecosystem.js', out.length);
