// The course catalogue. To add a lab: create labs/lab-02/ and add one line here.
import lab01 from './lab-01/manifest.js';

export const LABS = [
  { manifest: lab01, load: () => import('./lab-01/content.js').then(m => m.default) },
];
