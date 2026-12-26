// The BLOOM Learning Framework, version 0.2. The words match the booklet in this folder: change both together.
export const FRAMEWORK = {
  title: 'The BLOOM Learning Framework',
  lead: 'Before AI enters your work, ask four questions.',
  status: 'Draft version 0.2, December 2026. It will be revised after the Lab 01 pilot.',
  // Responsibility is drawn as the frame that holds the other three.
  pillars: [
    { id: 'agency', name: 'Agency', question: 'Who decides?', purpose: 'Strengthen human judgement when AI is available.',
      teach: 'Which decisions belong to people, and why fluent output is not a judgement.', practise: 'Form your own view first. Then accept, change or reject an AI draft.', look: 'A decision in the learner’s own words, with a reason.', lines: 'People decide, and think first.' },
    { id: 'design', name: 'Design', question: 'What problem are we solving?', purpose: 'Start with a human need, not a tool.',
      teach: 'How to define a need, who is affected, and whether AI is needed at all.', practise: 'Write the problem in one sentence. Compare an AI route with a no-AI route.', look: 'A justified choice, which may be not to use AI.', lines: 'No tool for its own sake.' },
    { id: 'learning', name: 'Learning', question: 'How are we becoming better?', purpose: 'Build capability through practice, feedback and refinement.',
      teach: 'What good practice looks like, shown through a worked example.', practise: 'Attempt the task, compare it with a model, then revise.', look: 'A first attempt and a revision, with what changed and why.', lines: 'Think first.' },
    { id: 'responsibility', name: 'Responsibility', question: 'Is this safe and fair, and who answers for it?', purpose: 'Build in safeguarding, privacy, fairness, openness and accountability.',
      teach: 'What must never be entered, where concerns go, and who might be treated unfairly.', practise: 'Spot the risk in a fictional case and choose the right human route.', look: 'Every critical safety item correct, and the local route named.', lines: 'People decide, and no real data.' },
  ],
  redLines: [
    { name: 'People decide', text: 'AI never makes or ranks a safeguarding, special educational needs, health, discipline, staffing or other high-stakes decision. A real concern about a child goes straight to the human route, before any AI tool is opened.', passes: 'No activity asks AI what to do about a child or colleague. The human route is visible wherever a concern could arise.' },
    { name: 'No real data', text: 'No real or recognisable information about a child, family or colleague goes into an AI tool. Removing a name is not enough in a small community. Labs use fictional cases.', passes: 'Every case is labelled fictional. Every text box says not to enter real details.' },
    { name: 'Think first', text: 'The learner makes an attempt before seeing AI output or a model answer. AI never writes the learner’s reflection, judgement or commitment.', passes: 'Each AI draft or model answer appears only after the learner has responded.' },
    { name: 'No tool for its own sake', text: 'Every use of AI answers a stated need. If a simpler route works as well, use it.', passes: 'The need is stated before the tool. A no-AI route reaches the same outcome.' },
  ],
  stages: [
    { name: 'Orientate', minutes: 3, text: 'Meet a real problem, set a goal, see the red lines.', uses: 'Goal setting, credible source' },
    { name: 'Explore', minutes: 6, text: 'Study one key idea and one worked example.', uses: 'Managing cognitive load, revisiting prior learning, modelling' },
    { name: 'Practise', minutes: 10, text: 'Attempt a fictional case. Then judge a prepared AI draft, or take the no-AI route.', uses: 'Instruction, rehearsal' },
    { name: 'Review', minutes: 7, text: 'Compare, revise and justify the change.', uses: 'Feedback, reinforcement' },
    { name: 'Apply', minutes: 4, text: 'Plan one action: when, what for, and what to check.', uses: 'Action planning, prompts and cues, self-monitoring' },
  ],
  labRules: [
    ['No live AI is required', 'A prepared, labelled draft gives everyone the same practice.'],
    ['Time is measured', 'If the median passes 40 minutes, cut content. Never lengthen the label.'],
    ['One lab, one judgement', 'If there are two, make two labs.'],
    ['Learning goes on', 'Talk to a colleague, then return to your plan two weeks later.'],
  ],
  levels: [
    ['Agency', 'Identifies which decisions belong to people', 'Changes or rejects an AI draft and explains why', 'Does this at work and can describe one decision'],
    ['Design', 'Tells a need from a tool', 'Justifies AI or no AI for a fictional case', 'Defines a real, non-confidential need and chooses a route'],
    ['Learning', 'Sees what differs from a good example', 'Improves a first attempt and says what changed', 'Reviews the planned action later and adjusts it'],
    ['Responsibility', 'Names the red lines and the local route', 'Applies both correctly to a fictional case', 'Checks local policy before using AI at work'],
  ],
  parts: [
    ['The pillars are the lens.', 'Agency, Design, Learning and Responsibility have no order. Every lab uses all four.'],
    ['The stages are the lesson flow.', 'Orientate, Explore, Practise, Review and Apply run in order, inside each lab.'],
    ['The cycle is the method.', 'Listen, Understand, Improve and Flourish is how BLOOM works with a school.'],
  ],
  sources: [
    { pillar: 'Agency', name: 'OECD Learning Compass 2030, concept note, 2019', url: 'https://search.oecd.org/education/2030-project/teaching-and-learning/learning/learning-compass-2030/OECD_Learning_Compass_2030_concept_note.pdf', gives: 'Agency is finding direction responsibly, with others.', limit: 'About students. Use with adults is BLOOM’s design transfer.' },
    { pillar: 'Agency', name: 'Lee and others, CHI 2025', url: 'https://www.microsoft.com/en-us/research/?p=1135061', gives: 'Higher confidence in AI was associated with less critical thinking.', limit: 'Self-reported by 319 knowledge workers, and not proof of cause.' },
    { pillar: 'Agency and Responsibility', name: 'UNESCO AI competency framework for teachers, 2024', url: 'https://www.unesco.org/en/articles/ai-competency-framework-teachers', gives: 'Human agency and accountability as teacher competencies.', limit: 'A global reference, not a course.' },
    { pillar: 'Design', name: 'Design Council, Framework for Innovation', url: 'https://www.designcouncil.org.uk/resources/framework-for-innovation', gives: 'Put people first and understand the problem before the solution.', limit: 'A design method, not education research.' },
    { pillar: 'Design', name: 'CAST, UDL Guidelines 3.0, 2024', url: 'https://udlguidelines.cast.org/more/frequently-asked-questions/', gives: 'Plan for differences in how people engage and respond.', limit: 'Does not guarantee access.' },
    { pillar: 'Learning', name: 'EEF, Effective Professional Development, 2021', url: 'https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/effective-professional-development', gives: 'Build knowledge, motivate, develop techniques, embed practice.', limit: 'A short lab cannot claim the effects of a full programme.' },
    { pillar: 'Responsibility', name: 'UNESCO Recommendation on the Ethics of AI, 2021', url: 'https://www.unesco.org/ethics-ai/en/recommendation', gives: 'Human oversight, privacy, fairness and accountability.', limit: 'Addressed mainly to governments.' },
    { pillar: 'All four', name: 'The AI Fluency Framework, Dakan, Feller and Anthropic, 2025', url: 'https://assets.claude.com/334975cdec18f744b4fa511dc8518bd8d119d29d.pdf', gives: 'A supporting reference for working well with AI.', limit: 'BLOOM is informed by it and does not follow its structure.' },
  ],
  checked: '26 December 2026',
  // Remove `draft` only when a named local reviewer has approved the safeguarding wording.
  draft: 'Draft safeguarding wording. A named local reviewer must approve it before any lab relies on it.',
  countries: [
    { name: 'Trinidad and Tobago', rows: [
      ['Policy source', [{ name: 'National School Code of Conduct 2026', url: 'https://storage.moe.gov.tt/wpdevelopment/2026/03/NSCC-2026.pdf' }, ', AI section, pages 46 to 48.']],
      ['If you are worried about a child', ['Tell the principal and follow school procedure. Teachers have a legal reporting duty, including to the police for suspected sexual offences. Police 999. Children’s Authority 996 or 800-2014.']],
      ['Personal data', ['The Code requires AI systems to comply with the Data Protection Act 2011.']],
      ['Permitted tools', ['No approved list found in the Code’s AI section. Ask the principal.']],
      ['Everyday terms', ['Form 3, principal, Student Support Services.']],
      ['Local reviewer', ['Not yet named.']]] },
    { name: 'England', rows: [
      ['Policy source', ['DfE, ', { name: 'Generative AI in education', url: 'https://www.gov.uk/government/publications/generative-artificial-intelligence-in-education/generative-artificial-intelligence-ai-in-education' }, ', updated 12 August 2025.']],
      ['If you are worried about a child', ['Act immediately. Speak to the designated safeguarding lead or a deputy. Police 999. ', { name: 'Keeping children safe in education 2026', url: 'https://assets.publishing.service.gov.uk/media/6a9081309a177a1decf97b00/Keeping_children_safe_in_education_2026.pdf' }, '.']],
      ['Personal data', ['DfE recommends not using personal data in generative AI tools.']],
      ['Permitted tools', ['Use tools the school has approved. Check with its data protection or IT lead.']],
      ['Everyday terms', ['Year 9, headteacher, designated safeguarding lead.']],
      ['Local reviewer', ['Not yet named.']]] },
  ],
  downloads: [
    { file: 'BLOOM-Learning-Framework-booklet.pdf', label: 'Download the booklet', format: 'PDF, 9 pages, A4' },
    { file: 'BLOOM-Learning-Framework-poster.pdf', label: 'Download the poster', format: 'PDF, 1 page, A4' },
    { file: 'BLOOM-Learning-Framework-graphic.png', label: 'Download the graphic', format: 'Image for slides, 1600 by 900' },
  ],
};
