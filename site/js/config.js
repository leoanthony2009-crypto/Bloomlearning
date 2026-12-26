// Site-wide settings. Nothing here is course-specific.
export const SITE = {
  name: 'BLOOM Learning Labs',
  mission: 'Building education communities where adults flourish and children bloom.',
  principle: 'AI supports. Humans lead.',
};

// The certificate register and the feedback form are only contacted from these hosts.
// Anywhere else (local files, deploy previews) the interface works but sends nothing.
// Add a custom domain here when one is connected.
export const LIVE_HOSTS = ['bloomlearninglab.netlify.app', 'bloomlearninglabs.netlify.app'];
export const isLive = LIVE_HOSTS.includes(location.hostname);
