// What the catalogue and course overview need. Lesson content loads separately, when a learner starts.
export default {
  slug: 'lab-01',
  number: 'Lab 01',
  strand: 'Pastoral practice',
  code: 'BRFS-AI-PAST-01',
  version: 'v2.1',
  released: 'Draft, not yet released',
  credentialPrefix: 'BLL01',
  storageKey: 'poui-lab-01-v1', // unchanged from the first release: see js/lib/store.js
  title: 'Exploring AI as a Pastoral Resource',
  subtitle: 'Opportunities, boundaries & safeguarding for primary schools',
  question: 'How can AI support pastoral work without replacing the relationship between adult and child?',
  summary: 'Explore practical uses of generative AI for preparation, reflection, communication and professional learning, and the boundaries that keep children safe.',
  audience: 'Teachers, teaching assistants, pastoral and phase leads, SENCOs, safeguarding leads, headteachers and other staff with pastoral responsibilities in primary schools in England.',
  audienceShort: 'Primary school staff in England',
  minutes: '30 to 40',
  outcomes: [
    'Identify at least three appropriate ways generative AI can support pastoral work.',
    'Recognise key risks: inaccurate output, bias, privacy, inappropriate disclosure and over-reliance on AI.',
    'Apply the PAUSE framework before using AI for a pastoral-related activity.',
    'Distinguish AI-assisted preparation from situations requiring human professional judgement, safeguarding or specialist support.',
    'Use the POUI method to work through a fictional pastoral scenario without entering identifiable or sensitive pupil information.',
  ],
  modules: [
    { title: 'Welcome', minutes: 3, lessons: [
      { id: 'welcome', minutes: 1, title: 'Welcome & course promise' },
      { id: 'opening', minutes: 2, title: 'Opening question & learning outcomes' }] },
    { title: 'AI basics', minutes: 3, lessons: [
      { id: 'aibasics', minutes: 3, title: 'What AI can do and what it cannot know' }] },
    { title: 'PAUSE', minutes: 4, lessons: [
      { id: 'pause', minutes: 1, title: 'PAUSE: the five-step check' },
      { id: 'pausesteps', minutes: 3, title: 'PAUSE step by step' }] },
    { title: 'Practice', minutes: 22, lessons: [
      { id: 'uses', minutes: 6, title: 'Four appropriate uses' },
      { id: 'poui', minutes: 9, title: 'POUI practice: a fictional Year 5 case', requires: ['poui'] },
      { id: 'humanai', minutes: 3, title: 'Human or AI? Decision challenge' },
      { id: 'boundary', minutes: 4, title: 'The boundary', requires: ['transfer'] }] },
    { title: 'Assessment', minutes: 7, lessons: [
      { id: 'quiz', minutes: 3, title: 'Knowledge check', requires: ['quiz'] },
      { id: 'results', minutes: 1, title: 'Your results', requires: ['quiz'] },
      { id: 'commit', minutes: 2, title: 'One safe practice', requires: ['commit'] },
      { id: 'cert', minutes: 1, title: 'Completion certificate', final: true }] },
  ],
  // Every rule must be met before a certificate can be made. js/lib/completion.js evaluates them.
  completion: [
    { type: 'lessons', label: 'Reach the end of lessons 1 to 12' },
    { type: 'activity', key: 'poui', label: 'Complete the fictional Year 5 case' },
    { type: 'activity', key: 'transfer', label: 'Pass the fresh fictional case in lesson 9: 4 of 5, with all three critical items correct' },
    { type: 'activity', key: 'quiz', label: 'Pass the knowledge check: 4 of 5, with both critical items correct' },
    { type: 'activity', key: 'commit', label: 'Write one safe-use commitment' },
  ],
  recommended: 'Each check allows a second attempt with equivalent questions. A missed critical item blocks completion, whatever the score.',
  downloads: [
    { id: 'poster', title: 'PAUSE poster', file: 'BLOOM-PAUSE-poster.pdf', preview: 'poster.webp', format: 'A4 PDF, one page', text: 'The five checks for a staffroom or office wall.' },
    { id: 'handout', title: 'Participant handout', file: 'BLOOM-PAUSE-handout.pdf', preview: 'handout.webp', format: 'A4 PDF, two sides', text: 'PAUSE in full, what AI can and should not do, and space to write your commitment by hand.' },
  ],
  external: {
    name: 'POUI GPT', url: 'https://chatgpt.com/g/g-696d4b9b682c8191b00cce3da28a61bc-poui-gpt-1-3', host: 'chatgpt.com, run by OpenAI',
    logo: { src: 'labs/lab-01/poui-gpt.svg', width: 599, height: 110 },
  },
  // Shown wherever the course reaches a real concern: lessons 5, 9 and 10, the poster and the handout.
  // Approved by a designated safeguarding lead on 26 December 2026. After any change to the wording, add
  // draft: 'Draft wording, awaiting review by a designated safeguarding lead' until it is approved again.
  concern: {
    title: 'Real concern about a child? Stop. Do not use AI.',
    steps: ['In immediate danger, call 999.', 'Speak to your designated safeguarding lead (DSL) or a deputy now, and follow your school’s child protection policy.', 'If you cannot reach them, do not wait. Speak to a senior leader or your council’s children’s social care, then tell the DSL as soon as you can.'],
    place: 'Numbers to know in England',
    contacts: [['Police, in an emergency', ['999']], ['NSPCC helpline, for advice', ['0808 800 5000']]],
    duty: 'A teacher who discovers that female genital mutilation appears to have been carried out on a girl under 18 must report it to the police. Telling the DSL does not replace that duty.',
    source: 'Based on Keeping children safe in education 2026, part one. Checked on 26 December 2026.',
    sourceLinks: [{ name: 'Keeping children safe in education 2026 (part one is for all staff)', url: 'https://www.gov.uk/government/publications/keeping-children-safe-in-education--2' }, { name: 'Generative AI in education, Department for Education', url: 'https://www.gov.uk/government/publications/generative-artificial-intelligence-in-education/generative-artificial-intelligence-ai-in-education' }],
    telling: {
      title: 'If a child starts to tell you something',
      items: ['Listen calmly, and let them use their own words.', 'Tell them you are taking it seriously and that they will be supported.', 'Do not promise to keep it secret. Say that you must tell someone who can help.', 'Do not press for details or ask leading questions.', 'Tell the DSL now. You do not need proof.', 'Write down what they said, in their own words, as soon as you can.'],
    },
    colleague: {
      title: 'If the concern is about an adult in school',
      text: 'Tell the headteacher. If it is about the headteacher, tell the chair of governors or the proprietor. If you cannot raise it in school, the NSPCC whistleblowing advice line is',
      number: '0800 028 0285',
    },
    elsewhere: 'This wording is for England. Scotland, Wales and Northern Ireland have their own guidance.',
  },
  // The guidance the course follows, listed on the course page. Open every link again before each release, then change `checked`.
  guidance: {
    checked: '26 December 2026',
    items: [
      { name: 'Keeping children safe in education 2026', url: 'https://www.gov.uk/government/publications/keeping-children-safe-in-education--2', status: 'Statutory guidance, Department for Education. In force from 1 September 2026, updated 17 November 2026.', use: 'What to do about a concern, what to say to a child, record keeping and concerns about staff.' },
      { name: 'Working together to safeguard children 2026', url: 'https://www.gov.uk/government/publications/working-together-to-safeguard-children--2', status: 'Statutory guidance, HM Government. Updated 13 November 2026.', use: 'How schools, social care, health and police work together, and what family help means.' },
      { name: 'Generative artificial intelligence in education', url: 'https://www.gov.uk/government/publications/generative-artificial-intelligence-in-education/generative-artificial-intelligence-ai-in-education', status: 'Policy paper, Department for Education. Updated 12 August 2025.', use: 'Keeping personal data out of AI tools, checking output and using professional judgement.' },
      { name: 'Generative AI: product safety standards', url: 'https://www.gov.uk/government/publications/generative-ai-product-safety-standards/generative-ai-product-safety-standards', status: 'Standards, Department for Education. Updated 19 January 2026.', use: 'What a school can look for when it decides which AI tools staff may use.' },
      { name: 'Working together to improve school attendance', url: 'https://assets.publishing.service.gov.uk/media/6a4f9ec6a6586e258d371bd0/Working_together_to_improve_school_attendance_2026.pdf', status: 'Statutory guidance, Department for Education. July 2026.', use: 'Listening to families and understanding what lies behind absence or lateness, as in lesson 6.' },
    ],
    coming: { text: 'A wider legal duty to report child sexual abuse to the police or the local authority was passed in the Crime and Policing Act 2026. We found no start date when we checked. Your school’s policy already expects you to act at once.', name: 'Government factsheet on the new duty', url: 'https://www.gov.uk/government/publications/crime-and-policing-act-2026-factsheets/crime-and-policing-act-2026-independent-inquiry-into-child-sexual-abuse-recommendations-factsheet' },
    note: 'These documents informed the course. The Department for Education has not reviewed or endorsed it. Lab 01 complements the statutory safeguarding training your school provides, and does not replace it.',
  },
  // Shown on the course page. Add an entry for every release, newest first.
  history: [
    { version: '2.1', date: 'draft for the January 2027 pilot, not yet released', changes: [
      'A fresh fictional Year 4 case in lesson 9, with five decisions and a parallel case for a second attempt.',
      'The knowledge check now needs 4 of 5 correct, including both critical items, with a second attempt on five equivalent questions.',
      'A missed critical item blocks completion, whatever the score.',
      'After each model answer in the Year 5 case, a place to say what you would change and why.',
      'Three lines added on 28 December 2026: approval is for a named use, what to do if personal information is entered by mistake, and AI companion apps.',
      'A page for school leaders, with a session plan, a readiness checklist and a follow-up sheet.',
      'Completions and certificates from version 2.0 stand, and are shown as version 2.0.'] },
    { version: '2.0', date: '26 December 2026', changes: ['The first England edition: five modules, 12 lessons, the PAUSE check, the Year 5 case and a five-question knowledge check with two critical items.'] }],
  limits: [
    'The time of 30 to 40 minutes is an estimate. It will be measured with five primary school staff in the January 2027 pilot.',
    'The wording added in version 2.1 is waiting for review by an independent designated safeguarding lead.',
    'The course is not accredited and carries no CPD points. No accrediting body has assessed it.',
    'It has not been independently audited for accessibility, and no claim of conformance is made.',
    'Nothing here shows an effect on pupils. A short course cannot show that.'],
  // What this lab puts on the home page and on its certificate. Another lab brings its own.
  home: { title: 'AI supports. Humans lead.', text: 'PAUSE is the five-step check taught in Lab 01. Two steps come before you write a prompt, and three come after AI has answered.' },
  certificate: {
    badge: 'PAUSE',
    statement: 'They reached the end of all lessons, responded to a guided fictional scenario, and passed a fresh fictional case and a knowledge check at 4 of 5 or better. Every critical privacy and safeguarding item was correct, with a second attempt on equivalent questions allowed.',
    // The wording of version 2.0, for certificates of people who completed under it.
    statementV20: 'They reached the end of all lessons, responded to a guided fictional scenario and finished a knowledge check. Both critical privacy and safeguarding questions were answered correctly, with a re-check allowed.',
  },
  pause: {
    gate: { question: 'Is a real child possibly at risk?', answer: 'Do not open AI.', go: 'Go straight to S', now: 'Speak to your designated safeguarding lead or a deputy now.' },
    before: [
      { letter: 'P', name: 'Protect privacy', short: 'Never enter identifiable or sensitive information. In a small community, removing a name is not enough.' },
      { letter: 'A', name: 'Ask why AI is needed', short: 'What am I actually trying to achieve?' }],
    after: [
      { letter: 'U', name: 'Use professional judgement', short: 'Treat the output as a suggestion and check it.' },
      { letter: 'S', name: 'Safeguard through human systems', short: 'At any point, follow approved procedure immediately.' },
      { letter: 'E', name: 'Ensure human connection remains central', short: 'Use AI to prepare. Talk to the child yourself.' }],
  },
};
