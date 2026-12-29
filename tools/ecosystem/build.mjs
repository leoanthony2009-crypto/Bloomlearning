// Turns the shared BLOOM ecosystem kit (tools/ecosystem/kit, version 1.0.1, built in the AISG repository) into a module the site can load.
// The kit's HTML is used exactly as supplied. To update: replace the kit files and the two style sheets in site/css, then run this.
import { readFileSync, writeFileSync } from 'node:fs';
const kit = f => readFileSync(new URL(`./kit/${f}`, import.meta.url), 'utf8').replace(/<!--[\s\S]*?-->\s*/g, '').replace(/<metadata>[\s\S]*?<\/metadata>/g, '').trim(); // comments and a drawing's embedded file record are not shown, so they are left out
const out = `// Built by tools/ecosystem/build.mjs from the shared BLOOM ecosystem kit (compact panel 1.2.0, footer list 1.0.1). Do not edit by hand.
export const ECOSYSTEM_BAND = ${JSON.stringify(kit('ecosystem-compact-bloom.html'))};
export const ECOSYSTEM_FOOTER = ${JSON.stringify(kit('footer-mini-bloom.html'))};
`;
writeFileSync(new URL('../../site/js/ecosystem.js', import.meta.url), out);
console.log('site/js/ecosystem.js', out.length);
