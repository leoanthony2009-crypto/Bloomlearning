// The page for school leaders, and the two printed sheets made from it (tools/print/leaders.js).
// Nothing here collects information: the sheets are printed or saved, and stay with the school.
export const LEADERS = {
  title: 'For school leaders',
  lead: 'How to use Lab 01 with your staff: a 45-minute session plan, a readiness checklist and a two-week follow-up. Everything is free, and nobody signs in.',
  // One line under each stop on the route at the top of the page.
  route: ['Five areas to have in place', '45 minutes, with fictional cases', '30 to 40 minutes, each person alone', 'Four questions for each person'],
  fits: ['Lab 01 is a short introduction for adults who work with primary pupils in England. It complements the safeguarding training your school must provide and does not replace it.',
    'The certificate records that someone completed the course. It is not accredited CPD. BLOOM Learning Labs does not see who has taken the course, and gives schools no report on their staff.'],
  plan: {
    title: 'A 45-minute staff session', sheet: 'The session plan and the follow-up sheet.', note: 'Use fictional cases only. Before you start, say where a real concern goes: to the designated safeguarding lead or a deputy, at once, and never into AI.',
    steps: [
      { minutes: 5, name: 'Introduction', text: 'Why the school is looking at AI in pastoral work. The principle: AI supports, humans lead. Agree that nobody will describe a real pupil, family or colleague.' },
      { minutes: 8, name: 'The framework and PAUSE', text: 'Walk through the five PAUSE checks with the poster on screen. Stress that S, safeguard through human systems, applies at any point.', link: ['poster', 'Open the PAUSE poster'] },
      { minutes: 10, name: 'Critique a draft', text: 'Use the parent letter in lesson 6. Each person marks the lines they would change and rewrites one, before the group compares.', link: ['uses', 'Open lesson 6'] },
      { minutes: 10, name: 'A fictional case', text: 'Take the Year 5 case in lesson 7 in pairs: what is known, what is assumed, a first response, what stays out of AI, and when to refer.', link: ['poui', 'Open lesson 7'] },
      { minutes: 7, name: 'Human or AI?', text: 'Sort the eight activities from lesson 8 as a group. Spend the time on the ones people disagree about.', link: ['humanai', 'Open lesson 8'] },
      { minutes: 5, name: 'Commitment', text: 'Each person writes one safe practice for the month, with or without AI. Set the date for the two-week follow-up.' }],
    after: 'Staff can then take the full course on their own, in 30 to 40 minutes, including the fresh case and the knowledge check.',
  },
  checklist: {
    title: 'Readiness checklist', sheet: 'The five areas on one page, with room to note who will deal with each.', lead: 'Five things to have in place before staff use AI for any pastoral task. Tick what is true today and note who will deal with the rest.',
    groups: [
      { name: 'School policy', items: ['Our AI or acceptable-use policy says what staff may and may not use AI for.', 'Staff know where to find it.', 'Pupils’ use of AI is covered separately. Lab 01 is about staff use only.'] },
      { name: 'Approved tools', items: ['We keep a list of the AI tools staff may use, and what each may be used for.', 'Staff know that a tool or a use that is not on the list is not approved.'] },
      { name: 'Data protection', items: ['Our data protection lead has advised on staff use of AI.', 'Staff know that no personal information about pupils, families or colleagues goes into an AI tool unless the school has approved that use.', 'Staff know who to tell if personal information is entered by mistake.'] },
      { name: 'Safeguarding routes', items: ['Every member of staff can name the designated safeguarding lead and the deputies.', 'Staff know that a concern about a child goes to them at once, and never into AI.', 'Statutory safeguarding training is up to date. Lab 01 does not replace it.'] },
      { name: 'Named accountability', items: ['A named senior leader is responsible for how staff use AI.', 'Governors or trustees have been told how staff use AI.', 'We have set a date to look at this checklist again.'] }],
    note: 'A prompt for discussion in your own school. It is not an audit and does not show that a school meets any legal duty.',
  },
  followUp: {
    title: 'Two weeks later', lead: 'Four questions for each member of staff, two weeks after the session. Use them in a short meeting or leave people to answer in private.',
    questions: ['What did I try?', 'What did I decide not to delegate to AI?', 'What did I check before I used a result?', 'What will I change?'],
    note: 'These notes belong to the person who writes them. Do not collect them for appraisal or to compare staff, and do not write about a real pupil, family or colleague.',
  },
  downloads: [
    { file: 'BLOOM-Lab-01-readiness-checklist.pdf', label: 'Download the readiness checklist', format: 'PDF, 1 page, A4' },
    { file: 'BLOOM-Lab-01-facilitator-guide.pdf', label: 'Download the facilitator guide', format: 'PDF, 2 pages, A4' }],
  workshop: { title: 'Ask about a facilitated workshop', text: 'If you would like someone to lead the session with your staff, write to us. You do not need to contact us to use anything on this site.', privacy: 'If you write, we use your address only to reply to you.', subject: 'Facilitated workshop on Lab 01' },
};
