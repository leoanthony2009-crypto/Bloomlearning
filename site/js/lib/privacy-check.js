// A supplementary nudge, never a guarantee: it runs in the page and only spots obvious patterns.
const KNOWN = /\b(Designated Safeguarding Lead|Safeguarding Lead|Family Help|Early Help|Social Care|Key Stage(?: (?:One|Two))?|Year (?:One|Two|Three|Four|Five|Six)|Learning Labs?|POUI GPT)\b/g;
const PATTERNS = [/\d{5,}/, /\S@\S/, /\b\d{3,4}[- ]\d{3,4}\b/, /\b[A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2}\b/, /\b(?:Mr|Mrs|Ms|Miss|Dr)\.? [A-Z]/, /\b[A-Z][a-z]+ [A-Z][a-z]+\b/];
export const mayIdentify = text => { const t = text.replace(KNOWN, ''); return PATTERNS.some(p => p.test(t)); };
