// Site-wide settings. Nothing here is course-specific.
export const SITE = {
  name: 'BLOOM Learning Labs',
  mission: 'Building education communities where adults flourish and children bloom.',
  principle: 'AI supports. Humans lead.',
  copyright: '© 2027 The BLOOM Foundation',
  // The fuller line for the foot of each page. Drawings and PDFs carry the short one above.
  footerCopyright: '© 2027 The BLOOM Foundation. All rights reserved.',
  // Who is responsible for information sent through the site. The privacy page shows this only when both are set.
  operator: 'Wendell Gopaul',
  contact: 'hello@bloomlearninglabs.co.uk',
};

// The newsletter issue shown on the home page. tools/newsletter/build.mjs stops if this is not the newest one.
export const LATEST_ISSUE = { slug: '2027-01-who-stays-in-control', number: '01', date: 'January 2027', minutes: 4, title: 'AI is already in schools. Who stays in control?' };

// The certificate register and the feedback form are only contacted from these hosts.
// Anywhere else (local files, deploy previews) the interface works but sends nothing.
// Add a custom domain here when one is connected.
export const LIVE_HOSTS = ['bloomlearninglab.netlify.app', 'bloomlearninglabs.netlify.app', 'www.bloomlearninglabs.co.uk', 'bloomlearninglabs.co.uk'];
export const isLive = LIVE_HOSTS.includes(globalThis.location?.hostname);

// Registering a certificate stores a learner's name, so it is offered only when the site can say
// who runs BLOOM and who will act on a request to remove a record. Fill in both to open it,
// and set REGISTRATION_OPEN to true in Netlify, or the server will refuse.
export const REGISTER = { operator: '', contact: '' };
// Newsletter sign-up stores email addresses, so it opens only when both of these are filled in.
// After a change here, run: node tools/newsletter/build.mjs
export const NEWSLETTER = { operator: 'Wendell Gopaul', contact: 'hello@bloomlearninglabs.co.uk' };
export const newsletterOpen = !!(NEWSLETTER.operator && NEWSLETTER.contact);
export const registrationOpen = !!(REGISTER.operator && REGISTER.contact);
