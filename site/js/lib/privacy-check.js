// A supplementary nudge, never a guarantee: it runs in the page and only spots obvious patterns.
const KNOWN = /\b(Trinidad and Tobago|Student Support(?: Services)?|Human Support|Form (?:One|Two|Three|Four|Five|Six)|Learning Labs?|POUI GPT)\b/g;
const PATTERNS = [/\b\d{5,}\b/, /\S@\S/, /\b\d{3}[- ]\d{4}\b/, /\b(?:Mr|Mrs|Ms|Miss|Dr)\.? [A-Z]/, /\b[A-Z][a-z]+ [A-Z][a-z]+\b/];
export const mayIdentify = text => { const t = text.replace(KNOWN, ''); return PATTERNS.some(p => p.test(t)); };
