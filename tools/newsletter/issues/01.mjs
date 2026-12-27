// Issue 01. This one file makes the web page, the email and the plain-text email.
// status: 'draft' puts a draft bar on the page and keeps search engines out. Change it to 'published' only after approval.
const link = (text, href) => ({ text, href });
export default {
  number: '01', status: 'published', slug: '2027-01-who-stays-in-control', date: 'January 2027', iso: '2027-01', minutes: 4,
  pillar: 'Agency', question: 'Who decides?',
  subject: 'AI in schools: who stays in control?',
  preheader: 'What two new studies found, and one decision to make with your team this term.',
  title: 'AI is already in schools. Who stays in control?',
  summary: 'What two new studies tell us about AI in schools, and a way to agree which parts of a task stay with people.',
  founder: ['Many of us work with colleagues who have already tried AI in their jobs. Before we talk about tools, I would like us to agree which parts of the job stay with people. Children need adults who know them, listen to them and take responsibility for decisions.'],
  evidence: [
    ['In early 2026, 10,715 state school teachers and leaders in England answered the Department for Education’s ', link('Working lives of teachers and leaders survey', 'https://www.gov.uk/government/publications/working-lives-of-teachers-and-leaders-wave-5'), '. Of these, 79% said they had used AI tools in their role. The survey did not report how well or how safely.'],
    ['In October the Education Endowment Foundation (EEF) published a ', link('ten-week trial of Aila', 'https://educationendowmentfoundation.org.uk/projects-and-evaluation/projects/aila-teacher-choices-trial'), ', Oak National Academy’s AI lesson assistant, with Key Stage 2 teachers. Both groups could use other AI tools. Those offered Aila recorded about 24% less time preparing lessons (likely range 11% to 36%).'],
    ['Reviewers scored 42 lessons and judged the Aila group’s no worse overall. Aila was used for only about 7% of lessons, and views were mixed. Pupils’ learning was not measured. This is one trial of one tool, so your results may differ.'],
  ],
  chart: { title: 'Weekly time spent preparing lessons and resources', rows: [['Teachers offered Aila', '2 hours 30 minutes', 150], ['Teachers not offered Aila', '3 hours 19 minutes', 199]], note: 'Average from teachers’ own weekly records. Based on 416 Key Stage 2 teachers. The likely range for the saving is 11% to 36%.' },
  // Used by the graphics and tables on the page and in the PDF. Every figure is also in the text or the sources.
  share79: { value: 79, big: '79%', label: 'of teachers and leaders said they had used AI tools in their role', note: 'Survey of 10,715 teachers and leaders in state schools in England, January to May 2026. Each square is one in every hundred.' },
  range: { title: 'Time saved by teachers offered Aila', low: 11, mid: 24, high: 36, max: 40, note: 'The best estimate is about 24%. The true figure is likely to be somewhere between 11% and 36%.' },
  studies: {
    title: 'What the two studies can and cannot tell you',
    head: ['Study', 'Who took part', 'What it found', 'What it cannot tell you'],
    rows: [
      ['Working lives of teachers and leaders, wave 5 (Department for Education)', '10,715 teachers and leaders in state schools in England', '79% said they had used AI tools in their role.', 'How well or how safely they used them.'],
      ['Aila Teacher Choices trial (EEF and NFER)', '464 Key Stage 2 teachers in 108 schools, with 416 analysed', 'Teachers offered Aila recorded about 24% less time preparing lessons. Lesson quality was judged no worse overall.', 'Whether pupils learned more, or whether other tools would do the same.'],
    ],
  },
  decision: {
    title: 'Sort the task before you choose a tool',
    intro: 'Choose one task your team might use AI for. Use the three headings to agree who does what. Write down the decision, who is responsible and when you will review it.',
    parts: [
      ['H', 'Human', 'Know the pupil. Weigh up what matters. Make the decision.'],
      ['A', 'Assist', 'Use a tool your school has approved to draft general material or suggest options. A person checks and adapts the result.'],
      ['S', 'Stop', 'Do not enter information about a real child, or any real pupil work. Do not ask AI to assess a safeguarding concern.'],
    ],
    example: ['Example: a letter about a class trip.', 'The teacher decides what families need to know. An approved tool drafts general wording, and the teacher checks it. No pupil names, medical details or family information go into the tool.'],
    table: { title: 'Worked example: a letter about a class trip', head: ['Human', 'Assist', 'Stop'], row: ['The teacher decides what families need to know.', 'An approved tool drafts general wording, and the teacher checks it.', 'No pupil names, medical details or family information go into the tool.'] },
    note: 'These are BLOOM’s rules, and they are stricter than the Department for Education’s guidance. Follow your school’s policy too.',
  },
  tryIt: {
    title: 'Compare three explanations',
    text: ['Ask an approved AI tool the question below about equivalent fractions, then compare its answers with your own explanation. Check that they are accurate, fit your curriculum and work for every pupil. Reject anything that does not help. You can change the topic and year group.'],
    prompt: 'Suggest three different ways to explain to a Year 5 class why three fifths and six tenths are equal. Include one that uses a drawing.',
    without: 'No approved tool? Use our prepared example.',
  },
  example: {
    title: 'Prepared example, no AI tool needed',
    intro: 'These three explanations were written for this exercise. One contains a mistake. Decide which you would use, change or reject.',
    items: [
      'Draw a bar and split it into five equal parts. Shade three. Now split each part in half. Six of the ten parts are shaded, and the shaded amount has not changed.',
      'Multiply the top and bottom of the fraction by the same number. Three fifths becomes six tenths, because 3 × 2 = 6 and 5 × 2 = 10.',
      'Add the same number to the top and bottom of the fraction. If you add 1 to each, three fifths becomes four sixths, so they are equal.',
    ],
    answerTitle: 'What to look for',
    answers: [
      'The first is accurate and shows why the fractions are equal. A pupil who cannot see the drawing would need another way in, such as folding paper.',
      'The second is accurate, but it gives a rule without a reason. You might use it after the drawing.',
      'The third is wrong. Four sixths is more than three fifths. It sounds as confident as the other two, which is why a person has to check.',
    ],
  },
  pdf: 'BLOOM-AI-in-Schools-01-who-stays-in-control.pdf', planner: 'BLOOM-sort-the-task-planner.pdf',
  safeguarding: ['If a real concern about a child comes up, stop the exercise and act immediately. Follow your school’s child protection policy and speak to your designated safeguarding lead (DSL) or a deputy. If a child is in immediate danger, call 999. ', link('Keeping children safe in education 2026', 'https://www.gov.uk/government/publications/keeping-children-safe-in-education--2'), ' is statutory guidance for schools and colleges in England. All staff must read ', link('part one in full (PDF)', 'https://assets.publishing.service.gov.uk/media/6a9088e19a177a1decf97b01/Keeping_children_safe_in_education_2026_Part_one.pdf'), '. The Department for Education also has a ', link('shorter overview of part one', 'https://www.gov.uk/government/publications/keeping-children-safe-in-education--2/part-one-overview-for-all-staff'), ', which does not replace it.'],
  lab: { text: 'Lab 01 is our free course on using AI in pastoral work. It takes about 30 to 40 minutes, uses fictional cases, and needs no account or AI tool.', button: 'Explore Lab 01', href: 'https://bloomlearninglabs.netlify.app/#lab-01' },
  discuss: 'Which responsibility in your school should never be handed to AI?',
  reply: 'Which responsibility should never be handed to AI? Reply with a general answer, and leave out details of any child, family or colleague.',
  next: 'Next issue: how to test whether AI saves you time on a planning task.',
  signature: ['Wendell Gopaul', 'BLOOM Learning Labs'],
  // Shown only when status is 'published'. It must be true by then.
  made: 'AI helped to draft this issue. Wendell Gopaul checked the sources and approved the final text.',
  checked: '27 December 2026',
  corrections: ['27 December 2026: the guidance link was labelled as part one of Keeping children safe in education, but it opens the shorter overview. This page now links to the full guidance, part one and the overview.'],
  share: { file: 'share-01.png', alt: 'AI in Schools, issue 01: AI is already in schools. Who stays in control?' },
  sources: [
    ['Department for Education', 'Working lives of teachers and leaders: wave 5', '26 November 2026', 'https://www.gov.uk/government/publications/working-lives-of-teachers-and-leaders-wave-5', 'Survey of 10,715 teachers and leaders in state schools in England, January to May 2026. The AI question asked whether they had used AI tools in their role.'],
    ['Education Endowment Foundation and NFER', 'Aila Teacher Choices trial', 'October 2026', 'https://educationendowmentfoundation.org.uk/projects-and-evaluation/projects/aila-teacher-choices-trial', '464 Key Stage 2 teachers in 108 schools took part, and 416 teachers were analysed. Quality was judged on 42 lessons, 21 from each group.'],
    ['Department for Education', 'Generative artificial intelligence (AI) in education', 'Updated 12 August 2025', 'https://www.gov.uk/government/publications/generative-artificial-intelligence-in-education/generative-artificial-intelligence-ai-in-education', 'Recommends that personal data is not used in generative AI tools, and says pupils’ original work must not be used to train AI without permission. Our Stop rule is stricter.'],
    ['Department for Education', 'Keeping children safe in education 2026', 'In force from 1 September 2026, updated 17 November 2026', 'https://www.gov.uk/government/publications/keeping-children-safe-in-education--2', 'Statutory guidance for schools and colleges in England. The page has the full guidance and part one.'],
    ['Department for Education', 'Part one: overview for all staff', 'Updated 17 November 2026', 'https://www.gov.uk/government/publications/keeping-children-safe-in-education--2/part-one-overview-for-all-staff', 'A short overview for England. It says that it complements part one and does not replace it.'],
  ],
};
