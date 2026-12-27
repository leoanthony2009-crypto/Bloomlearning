// What the catalogue and course overview need. Lesson content loads separately, when a learner starts.
export default {
  slug: 'lab-01',
  number: 'Lab 01',
  strand: 'Pastoral practice',
  code: 'BRFS-AI-PAST-01',
  version: 'v1.0',
  credentialPrefix: 'BLL01',
  storageKey: 'poui-lab-01-v1', // unchanged from the first release: see js/lib/store.js
  title: 'Exploring AI as a Pastoral Resource',
  subtitle: 'Opportunities, boundaries & safeguarding for educators',
  question: 'How can AI support pastoral work without replacing the relationship between adult and child?',
  summary: 'Explore practical uses of generative AI for preparation, reflection, communication and professional learning, and the boundaries that keep children safe.',
  audience: 'Teachers, pastoral leads, heads of year/form, guidance officers, school leaders and any educator with pastoral responsibilities in Trinidad & Tobago and the wider Caribbean.',
  audienceShort: 'Educators with pastoral responsibilities',
  minutes: '30 to 40',
  outcomes: [
    'Identify at least three appropriate ways generative AI can support pastoral work.',
    'Recognise key risks: inaccurate output, bias, privacy, inappropriate disclosure and over-reliance on AI.',
    'Apply the PAUSE framework before using AI for a pastoral-related activity.',
    'Distinguish AI-assisted preparation from situations requiring human professional judgement, safeguarding or specialist support.',
    'Use the POUI method to work through a fictional pastoral scenario without entering identifiable or sensitive student information.',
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
    { title: 'Practice', minutes: 19, lessons: [
      { id: 'uses', minutes: 6, title: 'Four appropriate uses' },
      { id: 'poui', minutes: 9, title: 'POUI practice: a fictional Form 3 scenario', requires: ['poui'] },
      { id: 'humanai', minutes: 3, title: 'Human or AI? Decision challenge' },
      { id: 'boundary', minutes: 1, title: 'The boundary' }] },
    { title: 'Assessment', minutes: 7, lessons: [
      { id: 'quiz', minutes: 3, title: 'Knowledge check', requires: ['quiz'] },
      { id: 'results', minutes: 1, title: 'Your results', requires: ['quiz'] },
      { id: 'commit', minutes: 2, title: 'One safe practice', requires: ['commit'] },
      { id: 'cert', minutes: 1, title: 'Completion certificate', final: true }] },
  ],
  // Every rule must be met before a certificate can be made. js/lib/completion.js evaluates them.
  completion: [
    { type: 'lessons', label: 'Reach the end of lessons 1 to 12' },
    { type: 'activity', key: 'poui', label: 'Complete the fictional Form 3 scenario' },
    { type: 'activity', key: 'quiz', label: 'Finish the knowledge check, with both critical items correct' },
    { type: 'activity', key: 'commit', label: 'Write one safe-use commitment' },
  ],
  recommended: '80% overall in the knowledge check is the recommended standard. It is not a condition of completion.',
  downloads: [
    { id: 'poster', title: 'PAUSE poster', file: 'BLOOM-PAUSE-poster.pdf', preview: 'poster.webp', format: 'A4 PDF, one page', text: 'The five checks for a staffroom or office wall.' },
    { id: 'handout', title: 'Participant handout', file: 'BLOOM-PAUSE-handout.pdf', preview: 'handout.webp', format: 'A4 PDF, two sides', text: 'PAUSE in full, what AI can and should not do, and space to write your commitment by hand.' },
  ],
  external: {
    name: 'POUI GPT', url: 'https://chatgpt.com/g/g-696d4b9b682c8191b00cce3da28a61bc-poui-gpt-1-3', host: 'chatgpt.com, run by OpenAI',
  },
  // Shown wherever the course reaches a real concern: lessons 5, 9 and 10, the poster and the handout.
  // `draft` prints a label until a safeguarding authority in Trinidad and Tobago has approved the wording. Remove it only then.
  concern: {
    draft: 'Draft wording, awaiting local safeguarding approval',
    title: 'Real concern about a child? Stop. Do not use AI.',
    steps: ['In immediate danger, call the police.', 'Tell your principal now, and follow your school’s procedure.'],
    place: 'In Trinidad and Tobago',
    contacts: [['Police', ['999']], ['Children’s Authority', ['996', '800-2014']]],
    duty: 'A teacher with reasonable grounds to believe that a sexual offence has been committed against a child must report it to the police as soon as reasonably practicable. Telling a colleague may not be enough.',
    source: 'Sexual Offences Act, section 31. Numbers checked in December 2026.',
    telling: {
      title: 'If a child starts to tell you something',
      items: ['Listen calmly, and let them use their own words.', 'Do not promise to keep it secret. Say that you must tell someone who can help.', 'Do not press for details or ask leading questions.', 'Write down what they said, in their own words, as soon as you can.', 'Report it now. You do not need proof.'],
    },
    elsewhere: 'Elsewhere in the Caribbean, follow your own country’s law and reporting route.',
  },
  // What this lab puts on the home page and on its certificate. Another lab brings its own.
  home: { title: 'AI supports. Humans lead.', text: 'PAUSE is the five-step check taught in Lab 01. Two steps come before you write a prompt, and three come after AI has answered.' },
  certificate: {
    badge: 'PAUSE',
    statement: 'They reached the end of all lessons, responded to a guided fictional scenario and finished a knowledge check. Both critical privacy and safeguarding questions were answered correctly, with a re-check allowed.',
  },
  pause: {
    gate: { question: 'Is a real child possibly at risk?', answer: 'Do not open AI. Go straight to S.' },
    before: [
      { letter: 'P', name: 'Protect privacy', short: 'Never enter identifiable or sensitive information. In a small community, removing a name is not enough.' },
      { letter: 'A', name: 'Ask why AI is needed', short: 'What am I actually trying to achieve?' }],
    after: [
      { letter: 'U', name: 'Use professional judgement', short: 'Treat the output as a suggestion and check it.' },
      { letter: 'S', name: 'Safeguard through human systems', short: 'At any point, follow approved procedure immediately.' },
      { letter: 'E', name: 'Ensure human connection remains central', short: 'Use AI to prepare. Talk to the child yourself.' }],
  },
};
