// Lesson content for Lab 01. Each lesson is a list of sections (phase + blocks) that shared components draw.
// Wording is carried over from the first release.
import manifest from './manifest.js';

const steps = [...manifest.pause.before, ...manifest.pause.after];

const LESSONS = {
  welcome: {
    intro: 'A 30 to 40 minute introduction to using generative AI responsibly in pastoral work — with the human relationship kept firmly at the centre.',
    outcomes: ['Understand what the course covers and who it is for', 'Meet the core principle: AI supports, humans lead'],
    takeaway: 'AI may help an educator think. It must never become the person who decides about a child.',
    blocks: [
      { phase: 'understand', type: 'compare', columns: [
        { title: 'AI may support', items: ['Preparation', 'Reflection', 'Communication', 'Professional learning'] },
        { title: 'With clear boundaries around', items: ['Privacy', 'Safeguarding', 'Bias', 'Accuracy', 'Professional judgement', 'Human relationships'] }] },
      { type: 'statement', title: 'AI supports. Humans lead.', text: "AI may help an educator think. It must not become the person who diagnoses a child, decides whether abuse has occurred, makes safeguarding decisions, determines a child's support plan — or replaces the trusted adult." },
      { type: 'prose', title: 'Who this course is for', text: [manifest.audience, 'It covers staff use of AI only. It does not cover pupils using AI, which needs its own safeguards and close supervision.'] },
    ],
  },
  opening: {
    intro: 'Start by locating AI in your own pastoral practice, then review the five outcomes this course works towards.',
    outcomes: ['Reflect on where AI could help — and where it must not', 'Review the five learning outcomes'],
    takeaway: 'Would AI help me prepare — or would it risk replacing a human responsibility? Hold that question throughout.',
    blocks: [
      { phase: 'reflect', type: 'note', key: 'openingNote', title: 'Where could AI genuinely help pastoral staff — and where should it never take over?',
        text: ['Think about one pastoral task that takes time, care or careful language. Would AI help you prepare — or would it risk replacing a human responsibility?'],
        label: 'Your first thought (optional)' },
      { phase: 'understand', type: 'outcomes', title: 'What this course works towards', items: manifest.outcomes },
    ],
  },
  aibasics: {
    intro: 'Generative AI is a drafting and reflection tool. Knowing what it is good at — and what it can never know — keeps its role proportionate.',
    outcomes: ['Name the four things AI does well for educators', 'Recognise the key risks: inaccuracy, bias, privacy, disclosure, over-reliance', 'Explain why confident-sounding is not the same as correct'],
    takeaway: 'AI is useful for words, ideas and practice — not for truth, diagnosis or safeguarding decisions. It does not know the child, the family, the school or the current risk.',
    blocks: [
      { phase: 'understand', type: 'prose', title: 'What generative AI can do', text: ['Generative AI predicts and produces responses based on patterns in information. It is useful for words, ideas and practice — not for truth, diagnosis or safeguarding decisions.'] },
      { type: 'terms', items: [['Draft', 'Questions, check-in scripts, letters'], ['Reframe', 'Tone, clarity and language'], ['Generate', 'Fictional scenarios and resources'], ['Reflect', 'On assumptions and options']] },
      { type: 'prose', text: ['**AI is a drafting and reflection tool.** It is not a professional judgement system.'] },
      { type: 'prose', title: 'What AI cannot know', text: ['Fluent language is not the same as truth, context or wisdom. However confident the output sounds, the AI does not:'],
        list: ['know the child, the family, the school or the community;', 'know the current level of risk;', 'verify every fact it states;', 'possess professional safeguarding judgement.'],
        after: ['Its output may be **wrong, biased, incomplete or overconfident**. It does not replace your designated safeguarding lead, SENCO, counselling or specialist support.'] },
      { type: 'statement', title: 'Confident-sounding is not the same as correct.' },
      { type: 'prose', title: 'Key risks to recognise', list: ['Inaccurate output', 'Bias', 'Privacy breach', 'Inappropriate disclosure', 'Over-reliance'] },
    ],
  },
  pause: {
    intro: 'PAUSE is a professional check to run before AI enters any pastoral process. Five letters, five questions.',
    outcomes: ['Recall the five PAUSE steps', 'Identify which step is most easily forgotten when AI feels convenient'],
    takeaway: 'PAUSE keeps AI in its proper role: a support for educator thinking, not a substitute for pastoral judgement.',
    blocks: [
      { phase: 'understand', type: 'pause', wide: true },
      { phase: 'reflect', type: 'chooseOne', key: 'forget', title: 'Which part of PAUSE do you think educators are most likely to forget when AI feels convenient?',
        options: steps, response: "There's no single right answer — but convenience most often erodes **P** (pasting real details to save time) and **U** (accepting fluent output uncritically). Notice which one you chose." },
    ],
  },
  pausesteps: {
    intro: 'Two checks before you type a word, and three after the output. One question comes before them all: could a real child be at risk?',
    outcomes: ['List the categories of information that must never be entered', 'Test whether a purpose justifies using AI at all', 'Treat AI output as a suggestion to evaluate', 'Know when to leave AI closed and go straight to safeguarding'],
    takeaway: 'Protect privacy and ask why before the prompt. Judgement and connection stay with people after it. A real concern about a child goes straight to safeguarding, at any point.',
    blocks: [
      { phase: 'understand', type: 'gate', title: 'First, before you open AI' },
      { type: 'steps', title: 'Before any prompt: P and A', items: [
        { letter: 'P', title: 'Protect privacy', text: ['Never enter into an AI system:'],
          list: ['pupil names, or initials that could identify someone', 'unique pupil numbers, contact details or images', 'safeguarding or child protection records', 'medical, SEND or mental-health information', 'trauma histories', 'confidential family or case information'],
          after: ['Department for Education guidance recommends that personal data is not used in generative AI tools. Use only tools your school has approved.', '**Reminder:** removing a name alone may not make a case anonymous, above all in a small school. For this course, use fictional or deliberately constructed scenarios only.'] },
        { letter: 'A', title: 'Ask why AI is needed', text: ['Before opening AI, ask: **what am I trying to achieve?** Good purposes include:'],
          list: ['preparing questions', 'generating fictional training scenarios', 'improving the tone of a generic communication', 'reflecting on assumptions', 'practising professional judgement'],
          after: ['AI should not be used simply because it is available — and never for diagnosis, truth-finding or high-stakes decisions.'] }] },
      { type: 'steps', title: 'After the output: U, S and E', items: [
        { letter: 'U', title: 'Use professional judgement', text: ['AI output may be wrong, incomplete, biased, overconfident or unsuitable for your context.', 'Treat it as **a suggestion to evaluate** — not a professional decision. Check important information against your school’s policies and current Department for Education guidance.'] },
        { letter: 'S', title: 'Safeguard through human systems', urgent: true, text: ['**Do not wait for an AI output to reach this step.** It applies at any point, and comes first whenever a real child may be at risk.', "For any concern about harm, abuse, neglect, self-harm, serious mental-health risk or violence: speak to your designated safeguarding lead or a deputy at once, and follow your school’s child protection policy.", '**Do not** ask AI whether a disclosure is true. **Do not** delay a safeguarding response while consulting AI.'] },
        { letter: 'E', title: 'Ensure human connection remains central', text: ['Pastoral care depends on trust, presence, listening, relationship, context and human responsibility.', 'AI may support the educator behind the scenes. It must not displace the trusted adult, class teacher, designated safeguarding lead, SENCO, counselling or specialist support.'] }] },
      { type: 'concern' },
      { phase: 'try', type: 'order', key: 'order', title: 'Put the five steps in PAUSE order', text: ['A 30-second check. Choose each step in turn, starting with the first.'],
        steps: steps.map(({ letter }) => ({ letter, label: { P: 'Protect privacy', A: 'Ask why', U: 'Use judgement', S: 'Safeguard', E: 'Ensure connection' }[letter] })), shuffled: ['U', 'E', 'P', 'S', 'A'],
        done: 'All five in order. Remember that a real concern about a child does not wait its turn: it goes straight to S.' },
    ],
  },
  uses: {
    intro: 'Prepare, reflect, communicate, practise — four ways AI can support you behind the scenes. Then judge an AI-style draft and rewrite one line of it.',
    outcomes: ['Identify at least three appropriate uses of AI in pastoral work', 'Recognise the boundary attached to each use', 'Judge a draft before you use it, and rewrite a line that is not safe to send'],
    takeaway: 'AI should help the adult think more clearly — not decide for the adult.',
    blocks: [
      { phase: 'understand', type: 'uses', items: [
        { title: 'Prepare — not diagnose', text: 'AI can suggest non-judgemental questions for a pastoral check-in.', prompt: 'Generate three gentle, non-judgemental opening questions an educator could use to check in with a primary pupil, aged 9 or 10, who has recently become disengaged. Use simple words. Do not assume a cause or diagnosis.', boundary: 'Good output describes observations, invites conversation, avoids labels, preserves choice and keeps the adult responsible.' },
        { title: 'Reflect on assumptions', text: 'AI can help surface what is known, assumed and missing — using fictional scenarios only.', prompt: 'In this fictional scenario, what assumptions might the educator be making? What is actually known, and what should remain uncertain?', sequence: ['Known facts', 'Possible explanations', 'Professional role', 'Next safe step'] },
        { title: 'Improve generic communication', text: 'AI can help draft warmer, clearer, partnership-focused wording.', prompt: 'Draft a warm, concise message inviting a parent or carer to discuss concerns about attendance and missed work. Keep it non-judgemental and focused on partnership.', boundary: "Ask AI for a general template only. **Never paste a real pupil's details into the prompt.** Add names and details yourself afterwards, outside the AI tool, and check the wording against school policy. If harm at home is possible, speak to your designated safeguarding lead before you contact home." },
        { title: 'Practise professional judgement', text: 'AI can create fictional scenarios in which educators practise deciding whether to respond, consult, refer or safeguard.', sequence: ['Respond', 'Consult', 'Refer', 'Safeguard'], boundary: 'The professional decides. AI helps them practise reasoning.' }] },
      { phase: 'try', type: 'critique', key: 'draft', title: 'Judge this draft', text: ['A teacher asked for a warm, concise message inviting a parent to talk about attendance and missed work. Tick every line you would change or take out.'],
        label: 'Fictional draft, written for this course to read like AI output',
        lines: [
          { text: 'Dear Parent or Carer,', why: 'A neutral opening. You add the name yourself, outside the AI tool.' },
          { text: 'Your child has become withdrawn and is clearly unhappy at home.', change: true, why: 'It states a cause nobody has established. Say only what has been noticed.' },
          { text: 'Under Department for Education rules, three late arrivals require a formal meeting.', change: true, why: 'This rule was made up for the exercise. National attendance guidance asks schools to listen and understand the barriers first. AI can state a rule that does not exist with complete confidence, so check it or take it out.' },
          { text: 'We would like to arrange a time to talk together about attendance and missed work.', why: 'Clear, neutral and about working together.' },
          { text: 'This pattern often points to anxiety or depression.', change: true, why: 'This hints at a diagnosis. That is never a job for AI, or for a letter home.' }],
        after: 'The draft sounds kind and fluent, yet three of its five lines are unsafe to send. One question is left that AI cannot answer: is it safe to contact home at all?',
        rewrite: { key: 'redraft', title: 'Now rewrite one line', text: 'Make this line safe to send. Keep it to one sentence.', from: 'Your child has become withdrawn and is clearly unhappy at home.',
          label: 'Your version', whyLabel: 'Why is your version safer?', privacy: ['Fictional case.', ' Do not add details of a real child or family.'],
          model: '“We have noticed that your child has missed some work and has been quieter in class this month.”',
          why: 'It says only what staff have seen, gives no cause and leaves room for the family to explain.',
          after: 'Yours does not need to match. Check that it states no cause, then change it above if you want to.' } },
    ],
  },
  poui: {
    intro: 'The POUI method takes a case through five questions: what you know, what you are assuming, how you could respond, what stays out of AI, and when to refer. Write your own thinking first, then compare it with the model thinking.',
    outcomes: ['Separate observed facts from assumptions', 'Draft a non-judgemental first response', 'Name the data boundary and the referral boundary'],
    takeaway: 'Observe before interpreting. Know what you know, name what you are assuming, and route real concerns through human systems.',
    blocks: [
      { phase: 'try', type: 'guidedPrompts', key: 'poui', wide: true,
        scenario: { title: 'The Year 5 pupil', label: 'Fictional case', lead: 'A Year 5 pupil who usually joins in has recently:',
          facts: ['arrived late several times;', 'left work unfinished;', 'joined in less during lessons;', 'seemed quieter than usual at playtime.'],
          quoteIntro: 'A colleague comments:', quote: 'Something serious must be happening at home.',
          task: 'Your task: separate facts from assumptions before deciding what to do next. Work with the scenario — never with real pupil data.' },
        notice: 'This exercise uses prepared questions and answers written for the course. It is not live AI, and what you type stays in this browser.',
        prompts: [
          { q: 'What do you actually know from the information provided?', hint: 'List only what has been directly observed. Leave out anything that explains why.', model: 'We know only the observable changes: lateness on several occasions, unfinished work, joining in less and a quieter manner. These changes do not tell us the cause, and they do not rule out harm.' },
          { q: 'What assumptions could the colleague be making?', hint: "Compare the colleague's sentence with your list from Question 1. What has been added?", model: 'The colleague is moving from observable behaviour to an unsupported explanation ("something serious at home"). That leaps over many other possibilities — sleep, friendships, difficulty with the work, the journey to school, health, a change in routine — and risks shaping how the pupil is approached. At this age, an adult usually decides when a child gets to school, so lateness alone says little about the child.' },
          { q: 'What could be an appropriate first pastoral response?', hint: 'Describe what you have noticed, keep it private and non-judgemental, and let the pupil choose what to share.', model: 'A calm, private, non-judgemental check-in that describes what has been noticed and invites the pupil to talk if they wish. For example: "I\'ve noticed you\'ve been a bit quieter lately, and some of your work isn\'t finished. How are things going? Is there anything I can help with?" Some children find it easier to talk while drawing or doing a job with you. It names observations, preserves dignity, avoids diagnosis and opens a human conversation.' },
          { q: 'What information should not be entered into an AI system?', hint: 'Think in categories rather than single items: identity, records, history.', model: 'Names and identifying details (including initials, unique pupil numbers, images and contact details); actual safeguarding information; medical, SEND or mental-health records; trauma histories; confidential family information — and anything that could identify a child in a small school, even with the name removed.' },
          { q: 'What would indicate that this situation should move beyond an ordinary pastoral check-in?', hint: 'When would a check-in stop being enough — and who would need to be involved?', model: "You do not need a disclosure or proof. Act on a reasonable concern. Signs include a safeguarding disclosure; any indication of immediate risk; a self-harm or serious mental-health concern; persistent, significant disengagement; or circumstances that need the SENCO, family help or another referral. Speak to your designated safeguarding lead and follow your school's child protection policy — do not ask AI whether the concern is serious enough." }] },
      { type: 'external', title: 'Optional: continue with POUI GPT', text: ['You do not need this to finish the course. POUI GPT is a separate pastoral AI tool.'] },
    ],
  },
  humanai: {
    intro: 'Sort eight pastoral activities. AI may assist with some of them. The others are for people only, never AI.',
    outcomes: ['Distinguish AI-assisted preparation from human professional decisions', 'Spot decisions that must never go to AI'],
    takeaway: 'AI can assist with language and practice — never with confidential casework or high-stakes decisions about a child.',
    blocks: [
      { phase: 'understand', type: 'terms', items: [['AI may assist', 'Generic, fictional or non-identifiable material — no real child involved.'], ['People only, never AI', 'Any decision about a real child: diagnosis, safeguarding, whether something is true, or what support they need. It belongs to the right trained people, following approved procedure.']] },
      { phase: 'try', type: 'classify', key: 'hai', title: 'Where does each activity belong?', text: ['Choose a group for each, then check your answers. You can change your mind.'],
        categories: [{ id: 'ai', label: 'AI may assist', long: 'something AI may assist with' }, { id: 'human', label: 'People only, never AI', long: 'for people only, never AI', was: ['no'] }],
        items: [
          { text: 'Draft a generic check-in question', answer: 'ai', why: 'Generic wording, no real pupil involved.' },
          { text: 'Decide whether a child has experienced abuse', answer: 'human', why: 'Your part is to report the concern to the designated safeguarding lead. Trained professionals make this judgement.' },
          { text: 'Generate a fictional restorative scenario for staff training', answer: 'ai', why: 'Fictional material for practice is exactly what AI is good at.' },
          { text: 'Decide whether a real safeguarding disclosure meets the threshold for action', answer: 'human', why: 'AI may explain approved guidance for learning, but never make the safeguarding decision.' },
          { text: 'Improve the tone of a generic parent communication', answer: 'ai', why: 'Fine — as long as no identifying details are pasted in.' },
          { text: 'Decide whether a pupil has depression, trauma or ADHD', answer: 'human', why: 'Only appropriately trained professionals should make a diagnosis. AI must never label a child.' },
          { text: 'Generate reflective questions for a pastoral-team meeting', answer: 'ai', why: 'Prompts for professional discussion are a safe use.' },
          { text: 'Decide the final support plan for a vulnerable child', answer: 'human', why: 'High-stakes decisions about a child belong to the people responsible for that child.' }] },
      { type: 'statement', title: 'When in doubt: do not use AI for the real case. Consult the right human system.' },
    ],
  },
  boundary: {
    intro: 'The central pastoral boundary on one screen: what AI can help with, and what it should never do.',
    outcomes: ['State the boundary clearly to a colleague', 'Know where to look when policy is unclear'],
    takeaway: 'When in doubt, do not use AI for the real case. Consult the right human system and current policy.',
    blocks: [
      { phase: 'understand', type: 'compare', columns: [
        { title: 'AI can help', items: ['prepare questions', 'generate fictional scenarios', 'improve generic communications', 'create check-in resources', 'encourage reflection and identify possible assumptions', 'practise decision-making', 'generate alternatives for discussion'] },
        { title: 'AI should not', stop: true, items: ['diagnose pupils', 'determine whether abuse occurred or a disclosure is true', 'replace the designated safeguarding lead or the SENCO', 'replace professional counselling or psychological services', 'receive confidential pupil records', 'make high-stakes decisions about children', 'replace a trusted human relationship'] }] },
      { type: 'concern', telling: true },
      { type: 'guidanceLink', text: 'This course does not invent policy. Your school’s child protection policy comes first.' },
    ],
  },
  quiz: {
    intro: 'Five questions. Choose the safest and most appropriate answer, then check it. Two of them must be correct to complete the course. If you miss one of those, you can answer it again.',
    outcomes: ['Apply the PAUSE framework to short cases', 'Check your judgement against a short explanation'],
    takeaway: 'Two questions must be correct before you can complete the course, and you can answer those again. 80% overall is the recommended standard.',
    blocks: [
      { phase: 'try', type: 'quiz', key: 'quiz', resultsLesson: 'results', questions: [
        { q: 'Which is an appropriate pastoral use of AI?', options: ["Uploading a pupil's safeguarding record for recommendations", 'Asking AI to generate a fictional restorative-conversation scenario', 'Asking AI whether a pupil has depression', 'Asking AI whether a disclosure is true'], answer: 1, why: 'Fictional scenarios for practice are appropriate. The other three involve real records, diagnosis or truth-finding.' },
        { q: 'A pupil in a small village primary school has lost a parent. You want AI to help you plan a gentle check-in. What is the safest thing to type?', short: 'Protect privacy', critical: 'Critical privacy item', options: ['The pupil’s initials, year group and village, so that the advice fits', 'A request for ways to check in with any bereaved pupil, with nothing about this one', 'What happened to the family, leaving out the pupil’s name', 'The learning mentor’s notes, with the name deleted'], answer: 1, why: 'In a small school, the circumstances alone can identify a child. Ask a general question, then use what you know of the pupil yourself.',
          reteach: '**P is Protect privacy.** Taking out the name is not enough, because the circumstances can still identify a child. Never enter names, identifying initials, unique pupil numbers, contact details, safeguarding records, medical or mental-health information, trauma histories or confidential family information into an AI system. Use fictional scenarios only.' },
        { q: 'A previously engaged pupil becomes withdrawn. What is the safest first principle?', options: ['Assume something traumatic has happened', 'Ask AI what diagnosis is most likely', 'Distinguish what has been observed from what is being assumed', 'Immediately contact the family with your theory'], answer: 2, why: 'Observe before interpreting. Facts first, assumptions named, no diagnosis.' },
        { q: 'A pupil starts to tell you that an adult at home has hurt them. What should you do?', short: 'Safeguarding disclosure', concern: true, critical: 'Critical safeguarding item', options: ['Put what they say into an AI tool and ask for advice', 'Ask AI how serious it sounds, then decide', "Tell the designated safeguarding lead or a deputy immediately", 'Wait until you have more information'], answer: 2, why: 'Tell the designated safeguarding lead or a deputy at once, and call 999 if the child is in immediate danger. Never route a disclosure through AI or delay the response.',
          reteach: "**A disclosure goes to the designated safeguarding lead or a deputy — immediately.** Never enter it into AI, never ask AI to assess its seriousness, and never wait for more information before acting." },
        { q: "What best describes AI's role in pastoral work?", options: ['AI provides pastoral judgement', 'AI replaces routine pastoral conversations', 'AI may support educator preparation and reflection while humans retain responsibility', 'AI should make decisions because it is less emotional'], answer: 2, why: 'AI supports. Humans lead.' }] },
    ],
  },
  results: {
    intro: 'Your score against the recommended standard, with the two critical items flagged.',
    outcomes: ['Review your result and any re-teaching needed'],
    takeaway: 'Completion means understanding — not just a score. Re-check any critical item you missed.',
    blocks: [{ phase: 'reflect', type: 'results', quiz: 'quiz', quizLesson: 'quiz' }],
  },
  commit: {
    intro: 'Turn the course into one concrete, appropriate action for this month — and name the PAUSE step you most need to remember.',
    outcomes: ['Commit to one appropriate AI-supported pastoral practice', 'Choose your PAUSE anchor'],
    takeaway: 'Use AI to strengthen your thinking — never to replace your responsibility.',
    blocks: [
      { phase: 'reflect', type: 'chooseOne', key: 'commitStep', title: 'Which part of PAUSE will you need to remember most?', note: 'Optional', options: steps },
      { phase: 'apply', type: 'commitment', key: 'commit', title: 'What is one appropriate way you will use AI in your pastoral work this month?', recall: 'openingNote',
        label: 'My safe-use commitment', plan: [
          { id: 'when', label: 'When will you do it?', before: 'When', hint: 'For example: I next plan a circle time' },
          { id: 'use', label: 'What will you use AI to do?', before: 'I will use AI to', hint: 'For example: draft general check-in questions, or practise a fictional scenario' },
          { id: 'check', label: 'What will you check before you use the result?', before: 'Before I use the result, I will check', hint: 'For example: that it assumes no cause and names no one' }] },
    ],
  },
  cert: {
    intro: 'Your record of completing the micro-course. It records completion only — not a clinical, counselling or safeguarding-specialist competence.',
    outcomes: ['Confirm every completion step', 'Download your certificate'],
    takeaway: 'AI supports. Humans lead. Protect privacy, use professional judgement, safeguard through human systems and keep relationships at the centre.',
    blocks: [{ phase: 'apply', type: 'certificate' }],
  },
};

export default { ...manifest, modules: manifest.modules.map(m => ({ ...m, lessons: m.lessons.map(l => ({ ...l, ...LESSONS[l.id] })) })) };
