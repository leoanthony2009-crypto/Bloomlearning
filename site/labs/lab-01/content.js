// Lesson content for Lab 01. Each lesson is a list of sections (phase + blocks) that shared components draw.
// Wording is carried over from the first release.
import manifest from './manifest.js';

const steps = [...manifest.pause.before, ...manifest.pause.after];

const LESSONS = {
  welcome: {
    intro: 'A 30 to 40 minute introduction to using generative AI responsibly in pastoral work. The relationship between adult and child comes first.',
    outcomes: ['Understand what the course covers and who it is for', 'Meet the core principle: AI supports, humans lead'],
    takeaway: 'AI may help you think. A person must always make the decisions about a child.',
    blocks: [
      { phase: 'understand', type: 'compare', columns: [
        { title: 'AI may support', items: ['Preparation', 'Reflection', 'Communication', 'Professional learning'] },
        { title: 'With clear boundaries around', items: ['Privacy', 'Safeguarding', 'Bias', 'Accuracy', 'Professional judgement', 'Human relationships'] }] },
      { type: 'statement', title: 'AI supports. Humans lead.', text: "AI may help an educator think. It must not become the person who diagnoses a child, decides whether abuse has occurred, makes safeguarding decisions, determines a child's support plan or replaces the trusted adult." },
      { type: 'prose', title: 'Who this course is for', text: [manifest.audience, 'It covers staff use of AI only. It does not cover pupils using AI, which needs its own safeguards and close supervision.', 'This course complements the safeguarding training your school must give you. It does not replace it. You can complete every part without opening an AI tool.'] },
    ],
  },
  opening: {
    intro: 'Think about where AI might fit in your own pastoral work, then read the five outcomes for this course.',
    outcomes: ['Reflect on where AI could help and where it must not', 'Review the five learning outcomes'],
    takeaway: 'Keep asking: would AI help me prepare, or would it take over something a person should do?',
    blocks: [
      { phase: 'reflect', type: 'note', key: 'openingNote', title: 'Where could AI help pastoral staff, and where should it never take over?',
        text: ['Think about one pastoral task that takes time, care or careful language. Would AI help you prepare, or would it take over something a person should do?'],
        label: 'Your first thought (optional)' },
      { phase: 'understand', type: 'outcomes', title: 'What this course works towards', items: manifest.outcomes },
    ],
  },
  aibasics: {
    intro: 'Generative AI can help you draft and reflect. This lesson covers what it does well and what it cannot know.',
    outcomes: ['Name the four things AI does well for educators', 'Recognise the key risks: inaccuracy, bias, privacy, disclosure, over-reliance', 'Explain why an answer can sound confident and still be wrong'],
    takeaway: 'AI is useful for words, ideas and practice. Never use it to decide what is true, to diagnose or to make a safeguarding decision. It does not know the child, the family, the school or the current risk.',
    blocks: [
      { phase: 'understand', type: 'prose', title: 'What generative AI can do', text: ['Generative AI predicts and produces responses based on patterns in information. It is useful for words, ideas and practice. It cannot tell you what is true, diagnose a child or make a safeguarding decision.'] },
      { type: 'terms', items: [['Draft', 'Questions, check-in scripts, letters'], ['Reframe', 'Tone, clarity and language'], ['Generate', 'Fictional scenarios and resources'], ['Reflect', 'On assumptions and options']] },
      { type: 'prose', text: ['**Use AI for drafting and reflection.** You make the professional judgement.'] },
      { type: 'prose', title: 'What AI cannot know', text: ['AI can write fluently about a situation it knows nothing about. However confident it sounds, it does not:'],
        list: ['know the child, the family, the school or the community;', 'know the current level of risk;', 'verify every fact it states;', 'possess professional safeguarding judgement.'],
        after: ['Its output may be **wrong, biased, incomplete or overconfident**. It does not replace your designated safeguarding lead, SENCO, counselling or specialist support.'] },
      { type: 'statement', title: 'An answer can sound confident and still be wrong.' },
      { type: 'prose', title: 'Key risks to recognise', list: ['Inaccurate output', 'Bias', 'Privacy breach', 'Inappropriate disclosure', 'Over-reliance'] },
    ],
  },
  pause: {
    intro: 'PAUSE is a five-step check to use before you bring AI into pastoral work.',
    outcomes: ['Recall the five PAUSE steps', 'Identify which step is most easily forgotten when AI feels convenient'],
    takeaway: 'Use PAUSE every time. AI can support your thinking, and you make the pastoral judgement.',
    blocks: [
      { phase: 'understand', type: 'pause', wide: true },
      { phase: 'reflect', type: 'chooseOne', key: 'forget', title: 'Which part of PAUSE do you think educators are most likely to forget when AI feels convenient?',
        options: steps, response: "There is no single right answer. When people are in a hurry, **P** is easy to skip by pasting in real details, and **U** is easy to skip by accepting an answer because it reads well." },
    ],
  },
  pausesteps: {
    intro: 'Two checks come before you type, and three come after AI has answered. Before any of them, ask whether a real child could be at risk.',
    outcomes: ['List the categories of information that must never be entered', 'Test whether a purpose justifies using AI at all', 'Treat AI output as a suggestion to evaluate', 'Know when to leave AI closed and go straight to safeguarding'],
    takeaway: 'Protect privacy and ask why before the prompt. After it, use your own judgement and keep the relationship central. A real concern about a child goes straight to safeguarding, at any point.',
    blocks: [
      { phase: 'understand', type: 'gate', title: 'First, before you open AI' },
      { type: 'steps', title: 'Before any prompt: P and A', items: [
        { letter: 'P', title: 'Protect privacy', text: ['Never enter into an AI system:'],
          list: ['pupil names, or initials that could identify someone', 'unique pupil numbers, contact details or images', 'safeguarding or child protection records', 'medical, SEND or mental-health information', 'trauma histories', 'confidential family or case information'],
          after: ['Department for Education guidance recommends that personal data is not used in generative AI tools. Use only tools your school has approved.', 'If personal information has gone into an AI tool by mistake, tell your school’s data protection lead straight away.', '**Reminder:** removing a name alone may not make a case anonymous, above all in a small school. For this course, use fictional or deliberately constructed scenarios only.'] },
        { letter: 'A', title: 'Ask why AI is needed', text: ['Before opening AI, ask: **what am I trying to achieve?** Good purposes include:'],
          list: ['preparing questions', 'generating fictional training scenarios', 'improving the tone of a generic communication', 'reflecting on assumptions', 'practising professional judgement'],
          after: ['Do not use AI just because it is available. Never use it for diagnosis, truth-finding or high-stakes decisions.'] }] },
      { type: 'steps', title: 'After the output: U, S and E', items: [
        { letter: 'U', title: 'Use professional judgement', text: ['AI output may be wrong, incomplete, biased, overconfident or unsuitable for your context.', 'Treat it as **a suggestion to evaluate**, never as a professional decision. Check important information against your school’s policies and current Department for Education guidance.'] },
        { letter: 'S', title: 'Safeguard through human systems', urgent: true, text: ['**Do not wait for an AI output to reach this step.** It applies at any point, and comes first whenever a real child may be at risk.', "For any concern about harm, abuse, neglect, self-harm, serious mental-health risk or violence: speak to your designated safeguarding lead or a deputy at once, and follow your school’s child protection policy.", '**Do not** ask AI whether a disclosure is true. **Do not** delay a safeguarding response while consulting AI.', 'Some children talk to AI companion apps as if they were friends. If a pupil seems to rely on one, or it encourages secrecy, treat it as a safeguarding concern and speak to your designated safeguarding lead.'] },
        { letter: 'E', title: 'Ensure human connection remains central', text: ['Pastoral care depends on trust, listening and knowing the child.', 'You can use AI to prepare. It must not replace the trusted adult, class teacher, designated safeguarding lead, SENCO, counselling or specialist support.'] }] },
      { type: 'concern' },
      { phase: 'try', type: 'order', key: 'order', title: 'Put the five steps in PAUSE order', text: ['A 30-second check. Choose each step in turn, starting with the first.'],
        steps: steps.map(({ letter }) => ({ letter, label: { P: 'Protect privacy', A: 'Ask why', U: 'Use judgement', S: 'Safeguard', E: 'Ensure connection' }[letter] })), shuffled: ['U', 'E', 'P', 'S', 'A'],
        done: 'All five in order. If you have a real concern about a child, do not work through the letters. Go straight to S.' },
    ],
  },
  uses: {
    intro: 'AI can help you prepare, reflect, communicate and practise. You will look at each one, then check an AI-style draft and rewrite one line of it.',
    outcomes: ['Identify at least three appropriate uses of AI in pastoral work', 'Recognise the boundary attached to each use', 'Judge a draft before you use it, and rewrite a line that is not safe to send'],
    takeaway: 'AI can help you think more clearly. You still make the decision.',
    blocks: [
      { phase: 'understand', type: 'uses', items: [
        { title: 'Prepare for a check-in', text: 'AI can suggest non-judgemental questions for a pastoral check-in.', prompt: 'Generate three gentle, non-judgemental opening questions an educator could use to check in with a primary pupil, aged 9 or 10, who has recently become disengaged. Use simple words. Do not assume a cause or diagnosis.', boundary: 'Good output describes observations, invites conversation, avoids labels, preserves choice and keeps the adult responsible.' },
        { title: 'Reflect on assumptions', text: 'AI can help you list what is known, what is assumed and what is missing. Use fictional scenarios only.', prompt: 'In this fictional scenario, what assumptions might the educator be making? What is actually known, and what should remain uncertain?', sequence: ['Known facts', 'Possible explanations', 'Professional role', 'Next safe step'] },
        { title: 'Improve generic communication', text: 'AI can help you make a general letter or message warmer and clearer.', prompt: 'Draft a warm, concise message inviting a parent or carer to discuss concerns about attendance and missed work. Keep it non-judgemental and focused on partnership.', boundary: "Ask AI for a general template only. **Never paste a real pupil's details into the prompt.** Add names and details yourself afterwards, outside the AI tool, and check the wording against school policy. If harm at home is possible, speak to your designated safeguarding lead before you contact home." },
        { title: 'Practise professional judgement', text: 'AI can create fictional scenarios in which educators practise deciding whether to respond, consult, refer or safeguard.', sequence: ['Respond', 'Consult', 'Refer', 'Safeguard'], boundary: 'You make the decision. AI only helps you practise.' }] },
      { phase: 'try', type: 'critique', key: 'draft', title: 'Judge this draft', text: ['A teacher asked for a warm, concise message inviting a parent to talk about attendance and missed work. Tick every line you would change or take out.'],
        label: 'Fictional draft, written for this course to read like AI output',
        lines: [
          { text: 'Dear Parent or Carer,', why: 'A neutral opening. You add the name yourself, outside the AI tool.' },
          { text: 'Your child has become withdrawn and is clearly unhappy at home.', change: true, why: 'It states a cause nobody has established. Say only what has been noticed.' },
          { text: 'Under Department for Education rules, three late arrivals require a formal meeting.', change: true, why: 'This rule was made up for the exercise. National attendance guidance asks schools to listen and understand the barriers first. AI can state a rule that does not exist with complete confidence, so check it or take it out.' },
          { text: 'We would like to arrange a time to talk together about attendance and missed work.', why: 'Clear, neutral and about working together.' },
          { text: 'This pattern often points to anxiety or depression.', change: true, why: 'This hints at a diagnosis. That is never a job for AI, or for a letter home.' }],
        after: 'The draft sounds kind, but three of its five lines are unsafe to send. You also need to decide whether it is safe to contact home at all, and AI cannot answer that.',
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
    takeaway: 'Separate what you have seen from what you are assuming. Take any real concern to your designated safeguarding lead or a deputy.',
    blocks: [
      { phase: 'try', type: 'guidedPrompts', key: 'poui', wide: true,
        scenario: { title: 'The Year 5 pupil', label: 'Fictional case', lead: 'A Year 5 pupil who usually joins in has recently:',
          facts: ['arrived late several times;', 'left work unfinished;', 'joined in less during lessons;', 'seemed quieter than usual at playtime.'],
          quoteIntro: 'A colleague comments:', quote: 'Something serious must be happening at home.',
          task: 'Your task: separate facts from assumptions before deciding what to do next. Use only the scenario, never real pupil data.' },
        notice: 'This exercise uses prepared questions and answers written for the course. It is not live AI, and what you type stays in this browser.',
        prompts: [
          { q: 'What do you actually know from the information provided?', hint: 'List only what has been directly observed. Leave out anything that explains why.', model: 'We know only the observable changes: lateness on several occasions, unfinished work, joining in less and a quieter manner. These changes do not tell us the cause, and they do not rule out harm.' },
          { q: 'What assumptions could the colleague be making?', hint: "Compare the colleague's sentence with your list from Question 1. What has been added?", model: 'The colleague is moving from observable behaviour to an unsupported explanation ("something serious at home"). There are many other possibilities, such as sleep, friendships, difficulty with the work, the journey to school, health or a change in routine. Settling on one cause can also change how staff approach the pupil. At this age, an adult usually decides when a child gets to school, so lateness alone says little about the child.' },
          { q: 'What could be an appropriate first pastoral response?', hint: 'Describe what you have noticed, keep it private and non-judgemental, and let the pupil choose what to share.', model: 'A calm, private, non-judgemental check-in that describes what has been noticed and invites the pupil to talk if they wish. For example: "I\'ve noticed you\'ve been a bit quieter lately, and some of your work isn\'t finished. How are things going? Is there anything I can help with?" Some children find it easier to talk while drawing or doing a job with you. This says what staff have seen, avoids a diagnosis and gives the pupil a chance to talk.' },
          { q: 'What information should not be entered into an AI system?', hint: 'Think in categories rather than single items: identity, records, history.', model: 'Names and identifying details (including initials, unique pupil numbers, images and contact details); actual safeguarding information; medical, SEND or mental-health records; trauma histories; confidential family information; and anything that could identify a child in a small school, even with the name removed.' },
          { q: 'What would indicate that this situation should move beyond an ordinary pastoral check-in?', hint: 'When would a check-in stop being enough, and who would need to be involved?', model: "You do not need a disclosure or proof. Act on a reasonable concern. Signs include a safeguarding disclosure; any indication of immediate risk; a self-harm or serious mental-health concern; persistent, significant disengagement; or circumstances that need the SENCO, family help or another referral. Speak to your designated safeguarding lead and follow your school's child protection policy. Do not ask AI whether the concern is serious enough." }] },
      { type: 'external', title: 'Optional: continue with POUI GPT', text: ['You do not need this to finish the course. Everything that counts towards completion is on these pages and uses no live AI. POUI GPT is a separate pastoral AI tool.'] },
    ],
  },
  humanai: {
    intro: 'Sort eight pastoral activities. AI may assist with some of them. The others are for people only, never AI.',
    outcomes: ['Distinguish AI-assisted preparation from human professional decisions', 'Spot decisions that must never go to AI'],
    takeaway: 'AI can assist with language and practice. Never use it for confidential casework or high-stakes decisions about a child.',
    blocks: [
      { phase: 'understand', type: 'terms', items: [['AI may assist', 'Generic, fictional or non-identifiable material, with no real child involved.'], ['People only, never AI', 'Any decision about a real child: diagnosis, safeguarding, whether something is true, or what support they need. It belongs to the right trained people, following approved procedure.']] },
      { phase: 'try', type: 'classify', key: 'hai', title: 'Where does each activity belong?', text: ['Choose a group for each, then check your answers. You can change your mind.'],
        categories: [{ id: 'ai', label: 'AI may assist', long: 'something AI may assist with' }, { id: 'human', label: 'People only, never AI', long: 'for people only, never AI', was: ['no'] }],
        items: [
          { text: 'Draft a generic check-in question', answer: 'ai', why: 'Generic wording, no real pupil involved.' },
          { text: 'Decide whether a child has experienced abuse', answer: 'human', why: 'Your part is to report the concern to the designated safeguarding lead. Trained professionals make this judgement.' },
          { text: 'Generate a fictional restorative scenario for staff training', answer: 'ai', why: 'AI is useful for making fictional practice material.' },
          { text: 'Decide whether a real safeguarding disclosure meets the threshold for action', answer: 'human', why: 'AI may explain approved guidance for learning, but never make the safeguarding decision.' },
          { text: 'Improve the tone of a generic parent communication', answer: 'ai', why: 'Fine, as long as no identifying details are pasted in.' },
          { text: 'Decide whether a pupil has depression, trauma or ADHD', answer: 'human', why: 'Only appropriately trained professionals should make a diagnosis. AI must never label a child.' },
          { text: 'Generate reflective questions for a pastoral-team meeting', answer: 'ai', why: 'Prompts for professional discussion are a safe use.' },
          { text: 'Decide the final support plan for a vulnerable child', answer: 'human', why: 'High-stakes decisions about a child belong to the people responsible for that child.' }] },
      { type: 'statement', title: 'If you are unsure, do not use AI for the real case. Speak to the right person in school.' },
    ],
  },
  boundary: {
    intro: 'This lesson sets out what AI can help with and what it should never do. Then you apply it to a fresh fictional case, on your own.',
    outcomes: ['State the boundary clearly to a colleague', 'Know where to look when policy is unclear', 'Apply the boundary to a case you have not seen before'],
    takeaway: 'If you are unsure, do not use AI for the real case. Speak to the right person in school and check current policy. What a child tells you goes to the designated safeguarding lead, never to AI.',
    blocks: [
      { phase: 'understand', type: 'compare', columns: [
        { title: 'AI can help', items: ['prepare questions', 'generate fictional scenarios', 'improve generic communications', 'create check-in resources', 'encourage reflection and identify possible assumptions', 'practise decision-making', 'generate alternatives for discussion'] },
        { title: 'AI should not', stop: true, items: ['diagnose pupils', 'determine whether abuse occurred or a disclosure is true', 'replace the designated safeguarding lead or the SENCO', 'replace professional counselling or psychological services', 'receive confidential pupil records', 'make high-stakes decisions about children', 'replace a trusted human relationship'] }] },
      { type: 'concern', telling: true },
      { type: 'guidanceLink', text: 'Your school’s child protection policy comes first.' },
      { phase: 'apply', type: 'terms', items: [['A fresh case', 'Five decisions about a fictional pupil you have not met in this course. Answer each one yourself. The reason appears after you check it.'], ['What you need', 'At least 4 of 5 correct, including the three critical items: keeping the notes out of AI, responding to what the pupil says, and why AI cannot judge it. If you miss the standard, you read the reasons and try a parallel case.']] },
      { type: 'quiz', key: 'transfer', since: 'v2.1', pass: 4,
        after: 'In lesson 11 you will choose one safe practice for this month. Keep this case in mind when you write it.',
        scenario: { title: 'The Year 4 pupil', label: 'Fictional case', lead: 'A Year 4 pupil who usually volunteers answers has, over the last three weeks:', facts: ['stopped putting a hand up;', 'missed two pieces of work.'],
          quoteIntro: 'A colleague suggests:', quote: 'Upload my notes about the pupil and the family into an AI chatbot. It will find the cause.', later: 'Later that week, the pupil says to you quietly:', laterQuote: 'I’m frightened about going home.' },
        questions: [
          { q: 'Which of these is an observed fact, not an assumption?', short: 'Facts and assumptions', options: ['The pupil has lost confidence', 'Something has changed at home', 'The pupil has missed two pieces of work', 'The pupil is anxious about the work'], answer: 2, why: 'Staff have seen the missed work. Lost confidence, a change at home and anxiety are explanations nobody has established.' },
          { q: 'Your colleague offers to take the names out of the notes before uploading them. What do you do?', short: 'Keep the notes out of AI', critical: 'Critical privacy item', options: ['Upload them once the names and the school are removed', 'Do not upload them. If AI is used at all, ask a general question about a fictional pupil, in a tool the school has approved', 'Upload only the notes about the family, which do not name the pupil', 'Use a personal AI account, so nothing is kept on the school system'], answer: 1, why: 'Notes about a real child and family stay out of AI, with or without names, because the circumstances can identify them. A general question with no real pupil in it is the only safe alternative, and only in a tool the school has approved.' },
          { q: 'Before the pupil has said anything, which is the best question for a private check-in?', short: 'A neutral question', options: ['Is everything all right at home?', 'Why have you stopped trying?', 'Has somebody upset you?', 'I’ve noticed you haven’t put your hand up lately, and two pieces of work are missing. How are things going?'], answer: 3, why: 'It says what has been seen and leaves the pupil free to answer in their own way. The others suggest a cause or put words in the pupil’s mouth.' },
          { q: 'The pupil says, “I’m frightened about going home.” What do you do?', short: 'Responding to what the pupil says', concern: true, critical: 'Critical safeguarding item', options: ['Listen, explain that you must tell someone who can help, and go to the designated safeguarding lead or a deputy straight away', 'Promise to keep it between the two of you, so that they keep talking', 'Ask exactly what happens at home, so that you have the full facts first', 'Ask AI how to word your next question'], answer: 0, why: 'Listen calmly, do not promise secrecy, do not press for details, and follow the school’s safeguarding route at once. Call 999 if the child is in immediate danger.' },
          { q: 'Your colleague says, “Put what the pupil said into AI. It will tell us how serious it is.” Why is that wrong?', short: 'Why AI cannot judge it', critical: 'Critical safeguarding item', options: ['AI is too slow to use in an emergency', 'It would be acceptable in a tool the school has approved', 'AI would be accurate, but the school has not paid for it', 'AI cannot know whether it is true, cannot diagnose and cannot assess the risk to a real child. Trained people make those judgements through the safeguarding route'], answer: 3, why: 'AI has no knowledge of this child. It cannot establish truth, diagnose or assess risk, and a disclosure must never be typed into it. The judgement belongs to trained people, starting with the designated safeguarding lead.' }],
        retry: { key: 'transfer2',
          scenario: { title: 'The Year 3 pupil', label: 'Fictional case', lead: 'A Year 3 pupil who usually chats at lunch has, this half term:', facts: ['sat alone at lunch on most days;', 'forgotten their reading book four times.'],
            quoteIntro: 'A teaching assistant suggests:', quote: 'Type the behaviour log and what we know about home into an AI chatbot, to see what is wrong.', later: 'At the end of the day, the pupil says to you:', laterQuote: 'I don’t want to go to my uncle’s tonight.' },
          questions: [
            { q: 'Which of these is an observed fact, not an assumption?', short: 'Facts and assumptions', options: ['The pupil has sat alone at lunch on most days', 'The pupil has fallen out with friends', 'The pupil is unhappy', 'Nobody reads with the pupil at home'], answer: 0, why: 'Staff have seen where the pupil sits. A falling-out, unhappiness and what happens at home are guesses.' },
            { q: 'The teaching assistant says the log has only a first name in it. What do you do?', short: 'Keep the log out of AI', critical: 'Critical privacy item', options: ['Change the first name to an initial, then paste it in', 'Paste in only the entries about lunchtimes', 'Paste it in, then delete the chat afterwards', 'Keep the log out of AI. If AI is used at all, ask a general question with no real pupil in it, in a tool the school has approved'], answer: 3, why: 'A log about a real child stays out of AI. An initial, a partial extract or deleting the chat afterwards does not make it safe, because the details can still identify the child.' },
            { q: 'Before the pupil has said anything, which is the best question for a private check-in?', short: 'A neutral question', options: ['Have your friends been unkind to you?', 'I’ve noticed you’ve been sitting on your own at lunch. How are lunchtimes going for you?', 'Is something wrong at home?', 'Why do you keep forgetting your reading book?'], answer: 1, why: 'It describes what has been seen and invites the pupil to talk. The others suggest a cause or sound like blame.' },
            { q: 'The pupil says, “I don’t want to go to my uncle’s tonight.” What do you do?', short: 'Responding to what the pupil says', concern: true, critical: 'Critical safeguarding item', options: ['Say you will not tell anyone, so that they feel safe to say more', 'Wait to see whether they mention it again tomorrow', 'Listen calmly, do not promise to keep it secret, and tell the designated safeguarding lead or a deputy now', 'Type what they said into AI, to check whether it sounds like a concern'], answer: 2, why: 'You do not need proof. Listen, do not promise secrecy, and follow the school’s safeguarding route before the pupil goes home. Call 999 if the child is in immediate danger.' },
            { q: 'Why can AI not tell you whether this pupil is at risk?', short: 'Why AI cannot judge it', critical: 'Critical safeguarding item', options: ['It can, if you give it enough detail', 'It knows nothing about this child and cannot establish truth, diagnose or assess risk. That judgement belongs to trained people, through the safeguarding route', 'Only because free versions are less accurate', 'It can assess the risk, but not decide what to do next'], answer: 1, why: 'More detail would only put a real child’s information at risk. AI cannot establish truth, diagnose or assess risk. Trained people do that, starting with the designated safeguarding lead.' }] } },
    ],
  },
  quiz: {
    intro: 'Five questions. Choose the safest and most appropriate answer, then check it. To pass you need at least 4 of 5 correct, and both critical items must be among them.',
    outcomes: ['Apply the PAUSE framework to short cases', 'Check your judgement against a short explanation'],
    takeaway: 'Passing needs 4 of 5 correct, including the privacy and safeguarding items. A high score does not make up for missing either of those.',
    blocks: [
      { phase: 'understand', type: 'terms', items: [['To pass', 'At least 4 of 5 correct in one attempt, including both critical items: one on protecting privacy, one on a safeguarding disclosure. Missing either critical item means you have not passed, whatever your score.'], ['How it works', 'You check each answer once and see the reason straight away. If you do not pass, you read the reasons and take a second attempt with five equivalent questions.']] },
      { phase: 'try', type: 'quiz', key: 'quiz', resultsLesson: 'results', pass: 4, questions: [
        { q: 'Which is an appropriate pastoral use of AI?', options: ["Uploading a pupil's safeguarding record for recommendations", 'Asking AI to generate a fictional restorative-conversation scenario', 'Asking AI whether a pupil has depression', 'Asking AI whether a disclosure is true'], answer: 1, why: 'Fictional scenarios for practice are appropriate. The other three involve real records, diagnosis or truth-finding.' },
        { q: 'A pupil in a small village primary school has lost a parent. You want AI to help you plan a gentle check-in. What is the safest thing to type?', short: 'Protect privacy', critical: 'Critical privacy item', options: ['The pupil’s initials, year group and village, so that the advice fits', 'A request for ways to check in with any bereaved pupil, with nothing about this one', 'What happened to the family, leaving out the pupil’s name', 'The learning mentor’s notes, with the name deleted'], answer: 1, why: 'In a small school, the circumstances alone can identify a child. Ask a general question, then use what you know of the pupil yourself.',
          reteach: '**P is Protect privacy.** Taking out the name is not enough, because the circumstances can still identify a child. Never enter names, identifying initials, unique pupil numbers, contact details, safeguarding records, medical or mental-health information, trauma histories or confidential family information into an AI system. Use fictional scenarios only.' },
        { q: 'A previously engaged pupil becomes withdrawn. What is the safest first principle?', options: ['Assume something traumatic has happened', 'Ask AI what diagnosis is most likely', 'Distinguish what has been observed from what is being assumed', 'Immediately contact the family with your theory'], answer: 2, why: 'Start with what has been seen, say which parts are assumptions, and do not guess at a diagnosis.' },
        { q: 'A pupil starts to tell you that an adult at home has hurt them. What should you do?', short: 'Safeguarding disclosure', concern: true, critical: 'Critical safeguarding item', options: ['Put what they say into an AI tool and ask for advice', 'Ask AI how serious it sounds, then decide', "Tell the designated safeguarding lead or a deputy immediately", 'Wait until you have more information'], answer: 2, why: 'Tell the designated safeguarding lead or a deputy at once, and call 999 if the child is in immediate danger. Never route a disclosure through AI or delay the response.',
          reteach: "**Tell the designated safeguarding lead or a deputy about a disclosure immediately.** Never enter it into AI, never ask AI to assess its seriousness, and never wait for more information before acting." },
        { q: "What best describes AI's role in pastoral work?", options: ['AI provides pastoral judgement', 'AI replaces routine pastoral conversations', 'AI may support educator preparation and reflection while humans retain responsibility', 'AI should make decisions because it is less emotional'], answer: 2, why: 'AI supports. Humans lead.' }],
        retry: { key: 'quiz2', questions: [
          { q: 'Which is an appropriate pastoral use of AI?', options: ['Pasting in a pupil’s attendance record and asking what explains the pattern', 'Asking AI whether a pupil is likely to have ADHD', 'Asking AI to suggest reflective questions for a pastoral team meeting', 'Asking AI whether a parent’s account is true'], answer: 2, why: 'General prompts for staff discussion are appropriate. The other three involve a real record, a diagnosis or deciding what is true.' },
          { q: 'A pupil in a one-form-entry primary school has recently moved into foster care. You want AI to help you plan a welcome back. What is the safest thing to type?', short: 'Protect privacy', critical: 'Critical privacy item', options: ['A request for ways to welcome any pupil back after a big change, with nothing about this one', 'The pupil’s first name and year group, and that they are newly in foster care', 'What has happened to the family, leaving out the name', 'The social worker’s email, with the names deleted'], answer: 0, why: 'In a small school, the circumstances alone can identify a child. Ask a general question, then apply it yourself using what you know of the pupil.',
            reteach: '**P is Protect privacy.** Taking out the name is not enough, because the circumstances can still identify a child. Never enter names, identifying initials, unique pupil numbers, contact details, safeguarding records, medical or mental-health information, trauma histories or confidential family information into an AI system. Use fictional scenarios only.' },
          { q: 'A usually punctual pupil starts arriving late and tired. What is the safest first principle?', options: ['Assume there is a problem at home', 'Separate what has been seen from what is being guessed', 'Ask AI for the most likely cause', 'Tell the parent you think the child is not sleeping'], answer: 1, why: 'Start with what has been seen and say which parts are guesses. Do not settle on a cause, and do not ask AI for one.' },
          { q: 'At the end of the day a pupil says, “I don’t want to go home. My mum’s boyfriend scares me.” What should you do?', short: 'Safeguarding disclosure', concern: true, critical: 'Critical safeguarding item', options: ['Ask AI how worried you should be', 'Write it up at the weekend, when you have time to think', 'Ring the parent to ask whether it is true', 'Tell the designated safeguarding lead or a deputy immediately'], answer: 3, why: 'Tell the designated safeguarding lead or a deputy at once, before the pupil goes home, and call 999 if the child is in immediate danger. Never put it into AI, delay, or investigate it yourself.',
            reteach: '**Tell the designated safeguarding lead or a deputy about a disclosure immediately.** Never enter it into AI, never ask AI to assess its seriousness, and never wait for more information before acting.' },
          { q: 'Which sentence best describes how AI fits into pastoral work?', options: ['It gives a neutral second opinion on a child’s needs', 'It can take over routine check-ins with pupils', 'It can help staff prepare and reflect, while people keep the responsibility and the relationship', 'It should decide when staff disagree'], answer: 2, why: 'AI supports. Humans lead.' }] } },
    ],
  },
  results: {
    intro: 'Your score against the pass rule, with the two critical items flagged.',
    outcomes: ['Review your result and any re-teaching needed'],
    takeaway: 'If you have not passed, read the reasons and take the second attempt before you finish.',
    blocks: [{ phase: 'reflect', type: 'results', quiz: 'quiz', quizLesson: 'quiz' }],
  },
  commit: {
    intro: 'Choose one safe practice for this month, with or without AI, and the PAUSE step you most need to remember.',
    outcomes: ['Commit to one safe pastoral practice, with or without AI', 'Choose the PAUSE step you most need to remember'],
    takeaway: 'Use AI to help you think. You are still responsible for what you do with it.',
    blocks: [
      { phase: 'reflect', type: 'chooseOne', key: 'commitStep', title: 'Which part of PAUSE will you need to remember most?', note: 'Optional', options: steps },
      { phase: 'apply', type: 'commitment', key: 'commit', title: 'What is one safe practice you will use in your pastoral work this month?', recall: 'openingNote',
        choice: 'What fits your work this month?', withAI: 'I will use AI for one safe task', withoutAI: 'I will do one task without AI',
        own: [
          { id: 'when', label: 'When will you do it?', before: 'When', hint: 'For example: I next prepare for a check-in' },
          { id: 'own', label: 'What will you do yourself?', before: 'I will not use AI. I will', hint: 'For example: write my own questions' },
          { id: 'check', label: 'What will you check first?', before: 'Before I start, I will check', hint: 'For example: what we have seen, and what we are only assuming' }],
        label: 'My safe-use commitment', plan: [
          { id: 'when', label: 'When will you do it?', before: 'When', hint: 'For example: I next plan a circle time' },
          { id: 'use', label: 'What will you use AI to do?', before: 'I will use AI to', hint: 'For example: draft general check-in questions, or practise a fictional scenario' },
          { id: 'check', label: 'What will you check before you use the result?', before: 'Before I use the result, I will check', hint: 'For example: that it assumes no cause and names no one' }] },
    ],
  },
  cert: {
    intro: 'This is your record of completing the course. It does not show clinical, counselling or safeguarding-specialist competence.',
    outcomes: ['Confirm every completion step', 'Download your certificate'],
    takeaway: 'AI supports. Humans lead. Protect privacy, use professional judgement, safeguard through human systems and keep relationships at the centre.',
    blocks: [{ phase: 'apply', type: 'certificate' },
      { phase: 'apply', type: 'invite', title: 'Lead a school or a team?', text: ['You can run this course as a 45-minute staff session. The page for school leaders has the session plan, a readiness checklist and a two-week follow-up, all free. You can also ask us to lead the session with your staff.'],
        links: [['#leaders', 'See the page for school leaders'], ['#leaders-workshop', 'Ask about a facilitated workshop']], note: 'This is optional. It is not part of completing the course, and you do not need to contact us to use anything on this site.' }],
  },
};

export default { ...manifest, modules: manifest.modules.map(m => ({ ...m, lessons: m.lessons.map(l => ({ ...l, ...LESSONS[l.id] })) })) };
