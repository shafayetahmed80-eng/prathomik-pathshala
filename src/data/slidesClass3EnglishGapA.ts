import type { SlideDeck } from "./slidesTypes";
import { buildClass3EnglishGapDeck } from "./slidesClass3EnglishShared";

// =========================================================================
// CLASS 3 ENGLISH FOR TODAY (NCTB 2026) — UNITS 2 & 3 GAP LESSONS (8 DECKS)
// Pages 21–47
// =========================================================================

const U2_L1_TALKING_WITH_FRIENDS: SlideDeck = buildClass3EnglishGapDeck({
  id: "u2l1-talking-with-friends",
  unit: "Unit 2: My Friends, Family and Numbers",
  lesson: "Lesson 1: Talking with friends",
  topic: "Inviting to play (Rishat & Sujana) and welcoming new friends (Faria & Farzana) (pp. 21–22)",
  thumbnailEmoji: "👋",
  themeAccent: "sky",

  subtitle1: "শুরুতে কুশল বিনিময়, খেলার আমন্ত্রণ ও নতুন সহপাঠীর সাথে পরিচিত হওয়া (পৃ. ২১–২২)",
  introLines: [
    "Good friends greet each other politely, ask 'How are you?', and invite classmates to play together.",
    "In Activity A, Rishat invites Sujana with cricket bat and ball: 'Would you like to play with me?'",
    "In Activity B, Faria from Sylhet welcomes Farzana, a new student from Rajshahi.",
  ],
  introBangla:
    "Unit 2 Lesson 1-এ শিক্ষার্থীরা বন্ধু রিশাত ও সুজানার খেলার আমন্ত্রণ এবং সিলেটের ফারিয়া ও রাজশাহী থেকে আসা নতুন ছাত্রী ফারজানার বিনয়ী কথোপকথন শিখবে।",
  introTask: "Ask your partner: 'Where are you from?' and 'Would you like to play with me?'",
  introNotes: "নতুন সহপাঠী এলে কীভাবে হাসিমুখে স্বাগত জানাতে হয় তা জোড়ায় অভিনয়ের মাধ্যমে শেখান।",
  introSteps: [
    "ধাপ ১: 'Would you like to play with me?' বাক্যটির ভদ্র ব্যবহার অনুশীলন করান।",
    "ধাপ ২: ফারিয়া (Sylhet) ও ফারজানা (Rajshahi)-র নিজ এলাকা বলার কাঠামো বোর্ডে লিখুন।",
  ],

  readTitle: "Dialogues: Rishat & Sujana + Faria & Farzana",
  readSubtitle: "পাঠ্যবই পৃষ্ঠা ২১–২২: দুটি শ্রেণিকক্ষ ও খেলার মাঠের কথোপকথন",
  readLines: [
    "Rishat: Hello, Sujana! How are you? | Sujana: Fine, thanks. And you?",
    "Rishat: I'm fine too. Would you like to play with me? | Sujana: Yes, I'd like that, thank you.",
    "Faria: Hello! I'm Faria. | Farzana: Hi, I'm Farzana. I'm a new student here.",
    "Faria: Where are you from, Farzana? | Farzana: I'm from Rajshahi. And you? | Faria: I'm from Sylhet. My family lives near the school.",
  ],
  readBangla:
    "রিশাত সুজানাকে খেলার জন্য ডাকে, সুজানা আনন্দে রাজি হয়। অন্যদিকে বিদ্যালয়ের মাঠে ফারিয়া নতুন ছাত্রী ফারজানার সাথে পরিচিত হয়ে জানতে পারে ফারজানা রাজশাহী থেকে এসেছে এবং তার পরিবারও এখন স্কুলের কাছে থাকে।",
  dialogue: [
    {
      speaker: "Rishat",
      text: "Hello, Sujana! How are you? Would you like to play with me?",
    },
    {
      speaker: "Sujana",
      text: "Fine, thanks. Yes, I'd like that, thank you.",
    },
    {
      speaker: "Faria",
      text: "Where are you from, Farzana? I'm from Sylhet. My family lives near the school.",
    },
    {
      speaker: "Farzana",
      text: "Hi, I'm Farzana. I'm a new student here. I'm from Rajshahi. My family also lives here.",
    },
  ],
  readNotes: "Activity A ও B-এর চরিত্রে চারজন শিক্ষার্থীকে দাঁড় করিয়ে অভিনয় করান।",

  vocabSubtitle: "নতুন শব্দ: invite, new student, family, near, Sylhet, Rajshahi",
  vocabLines: [
    "Learn the spelling, syllable break, and real use of the key words in Unit 2 Lesson 1.",
  ],
  vocabBangla: "বন্ধু ও নতুন সহপাঠীর সাথে কথা বলার গুরুত্বপূর্ণ শব্দসমূহ উচ্চারণসহ অনুশীলন করো।",
  vocabulary: [
    {
      word: "Would you like",
      syllables: ["Would", "you", "like"],
      phonetic: "/wʊd juː laɪk/",
      meaning: "ভদ্রভাবে কাউকে আমন্ত্রণ বা প্রস্তাব জানাতে ব্যবহৃত হয় ('আপনি/তুমি কি... পছন্দ করবে?')।",
      partOfSpeech: "Polite Phrase",
      example: "Would you like to play with me?",
      icon: "🤝",
    },
    {
      word: "Student",
      syllables: ["Stu", "dent"],
      phonetic: "/ˈstjuː.dənt/",
      meaning: "ছাত্র বা ছাত্রী / শিক্ষার্থী।",
      partOfSpeech: "Noun",
      example: "I'm a new student here.",
      icon: "🎒",
    },
    {
      word: "Family",
      syllables: ["Fam", "i", "ly"],
      phonetic: "/ˈfæm.əl.i/",
      meaning: "পরিবার (মা, বাবা, ভাই, বোন মিলে)।",
      partOfSpeech: "Noun",
      example: "My family lives near the school.",
      icon: "👨‍👩‍👧",
    },
    {
      word: "Near",
      syllables: ["Near"],
      phonetic: "/nɪər/",
      meaning: "কাছে / নিকটে।",
      partOfSpeech: "Preposition",
      example: "Her family lives near the school.",
      icon: "🏫",
    },
  ],
  vocabNotes: "Rajshahi ও Sylhet শহরের নাম বড় হাতের অক্ষরে (Capital Letter) লিখতে হয় তা স্মরণ করিয়ে দিন।",

  patternTitle: "Sentence Patterns: Inviting & Asking Hometown",
  patternSubtitle: "ভদ্র আমন্ত্রণ ('Would you like to...?') ও এলাকা জানতে চাওয়া ('Where are you from?')",
  patternLines: [
    "Pattern 1 — Inviting: 'Would you like to play with me?' -> Response: 'Yes, I'd like that, thank you.'",
    "Pattern 2 — Hometown: 'Where are you from?' -> Response: 'I'm from Rajshahi / Sylhet.'",
    "Contraction note: 'I'd like' means 'I would like', and 'I'm' means 'I am'.",
  ],
  patternBangla:
    "'Where are you from?' প্রশ্নের উত্তরে 'I am from + স্থানের নাম' ব্যবহার করতে হয়।",
  patternTask: "Complete aloud: 'I'm a new ___ here. My family lives ___ the school.'",
  patternNotes: "শিক্ষার্থীরা যেন 'I am from [নিজের জেলা]' সঠিকভাবে বলতে পারে তা যাচাই করুন।",

  sortSubtitle: "Match Phrases for Play Invitation vs Introduction",
  sortIntroLine: "Sort each expression into either Play Invitation or New Friend Introduction.",
  sortBangla: "খেলার আমন্ত্রণ ও নতুন বন্ধুর পরিচয়ের বাক্যগুলো সঠিক দলে সাজাও।",
  sortingGame: {
    cat1: { id: "invite", label: "Play Invitation (খেলার আমন্ত্রণ)", icon: "🏏", theme: "emerald" },
    cat2: { id: "intro", label: "Introducing & Hometown (পরিচয়)", icon: "🏫", theme: "amber" },
    items: [
      { id: "c3e-21-1", label: "Would you like to play with me?", category: "invite", icon: "🏏" },
      { id: "c3e-21-2", label: "Yes, I'd like that, thank you.", category: "invite", icon: "😊" },
      { id: "c3e-21-3", label: "How are you? — Fine, thanks.", category: "invite", icon: "👋" },
      { id: "c3e-21-4", label: "I'm a new student here.", category: "intro", icon: "🎒" },
      { id: "c3e-21-5", label: "Where are you from? — I'm from Rajshahi.", category: "intro", icon: "📍" },
      { id: "c3e-21-6", label: "My family lives near the school.", category: "intro", icon: "🏡" },
    ],
  },
  sortNotes: "একজন শিক্ষার্থী কার্ড টানবে, অন্যজন উত্তর পড়ে শোনাবে।",

  speakSubtitle: "Welcoming a New Classmate on the School Field",
  speakLines: [
    "Friendly words help new students feel happy and safe at school.",
  ],
  speakBangla: "স্কুলে নতুন কেউ এলে তার নাম ও এলাকা জিজ্ঞেস করে খেলায় ডাকলে বন্ধুত্ব গড়ে ওঠে।",
  debatePrompt: {
    question: "How can we help a new classmate like Farzana on her first day at school?",
    sideA: {
      title: "Warm Greeting & Talking",
      points: [
        "Say 'Hello! I'm ... Where are you from?' with a smile.",
        "Show the classroom, library, and drinking water tap.",
      ],
    },
    sideB: {
      title: "Inviting to Play Together",
      points: [
        "Ask kindly: 'Would you like to play with me?'",
        "Include everyone in group work and break-time games.",
      ],
    },
  },
  speakNotes: "জোড়ায় জোড়ায় (Pairwork) Activity C অভিনয় করে দেখাতে বলুন।",

  quizSubtitle: "Unit 2 Lesson 1: Talking with friends — Quick Check",
  quiz: {
    question: "In Unit 2, Lesson 1, where is Farzana from?",
    options: ["Dhaka", "Sylhet", "Rajshahi", "Kushtia"],
    answer: "Rajshahi",
    hint: "Farzana says 'I'm from Rajshahi', and Faria says 'I'm from Sylhet'.",
  },
  quizNotes: "কুইজের পর পাতা ২৫-এর অনুশীলনী ও ২০ নম্বরের ওয়ার্কশিট সম্পন্ন করতে দিন।",

  mcq: [
    {
      q: "Who asks Sujana: 'Would you like to play with me?'",
      options: ["Rishat", "Faria", "Farzana", "Rahat"],
      answer: "Rishat",
    },
    {
      q: "How does Sujana reply politely to Rishat's invitation?",
      options: [
        "No, go away.",
        "Yes, I'd like that, thank you.",
        "I am from Sylhet.",
        "Goodbye!",
      ],
      answer: "Yes, I'd like that, thank you.",
    },
    {
      q: "Who is a new student in Activity B?",
      options: ["Faria", "Sujana", "Farzana", "Sabiha"],
      answer: "Farzana",
    },
    {
      q: "Where is Faria from?",
      options: ["Rajshahi", "Sylhet", "Khulna", "Cumilla"],
      answer: "Sylhet",
    },
    {
      q: "Where does Faria's family live?",
      options: [
        "Far from the town",
        "Near the school",
        "In another country",
        "Near the river",
      ],
      answer: "Near the school",
    },
  ],
  fillInTheBlanks: [
    "1. Farzana is a new ________ here. (student)",
    "2. Farzana is from ________. (Rajshahi)",
    "3. Faria is from ________. (Sylhet)",
    "4. Her family lives ________ the school. (near)",
    "5. Would you like to ________ with me? (play)",
  ],
  matching: [
    { a: "Would you like to play?", b: "I'm from Sylhet." },
    { a: "Where are you from? (Faria)", b: "New student from Rajshahi." },
    { a: "Farzana", b: "My family lives near the school." },
    { a: "How are you?", b: "Yes, I'd like that, thank you." },
    { a: "Near the school", b: "Fine, thanks. And you?" },
  ],
  shortQuestions: [
    "1. Write two sentences introducing yourself and telling where you are from.",
    "2. How did Rishat invite Sujana to play, and what did Sujana reply?",
  ],
});

const U2_L2_NUMBERS_31_50: SlideDeck = buildClass3EnglishGapDeck({
  id: "u2l2-numbers-31-50",
  unit: "Unit 2: My Friends, Family and Numbers",
  lesson: "Lesson 2: Numbers 31-50",
  topic: "Counting in tens and ones (31, 38, 47), frog stepping stones & previous/next numbers 31–50 (pp. 23–25)",
  thumbnailEmoji: "🔢",
  themeAccent: "sky",

  subtitle1: "৩১ থেকে ৫০ পর্যন্ত ইংরেজি সংখ্যা গণনা, শূন্যস্থান ও পূর্ববর্তী-পরবর্তী সংখ্যা (পৃ. ২৩–২৫)",
  introLines: [
    "Let's count tens and extra ones together: 3 tens + 1 = 31, 3 tens + 8 = 38, 4 tens + 7 = 47.",
    "Read and say every number cleanly from thirty-one (31) up to fifty (50).",
    "Help the frog jump on the stepping stones from 31 to 50 without missing any step.",
  ],
  introBangla:
    "Unit 2 Lesson 2-এ শিক্ষার্থীরা ১০-এর গুচ্ছ গুনে ৩১, ৩৮, ৪৭ নির্ণয় করা, ৩১–৫০ সংখ্যা পড়া, ব্যাঙের পাথরে হারানো সংখ্যা পূরণ এবং আগে ও পরের সংখ্যা ('previous and next numbers') বের করা শিখবে।",
  introTask: "Say the numbers from 31 to 40 aloud, then count backwards from 50 to 46.",
  introNotes: "১০টি করে দল বেঁধে ৩৮ (১০+১০+১০+৮) ও ৪৭ (১০+১০+১০+১০+৭) বোঝানো সহজ হয়।",
  introSteps: [
    "ধাপ ১: ১০-এর দল গণনা করে ৩১ ত্রিভুজ, ৩৮ বৃত্ত ও ৪৭ ঘনক দেখিয়ে দিন।",
    "ধাপ ২: ০–৯ সংখ্যার কার্ড দিয়ে জোড়ায় ৩১–৫০ এর যেকোনো দুই অঙ্কের সংখ্যা তৈরি করান।",
  ],

  readTitle: "Activity A–E: Counting 31–50 & Frog Path",
  readSubtitle: "পাঠ্যবই পৃষ্ঠা ২৩–২৫: দলবদ্ধ গণনা ও ধারাবাহিক সংখ্যা",
  readLines: [
    "31: three groups of 10 triangles + 1 extra triangle = 31 (thirty-one).",
    "38: three groups of 10 circles + 8 extra circles = 38 (thirty-eight).",
    "47: four groups of 10 green blocks + 7 extra blocks = 47 (forty-seven).",
    "Missing numbers (Activity E): 31, 32, 33, 34, 35, 36, 37, 38, 39, 40 | 41, 42, 43, 44, 45, 46, 47, 48, 49, 50.",
  ],
  readBangla:
    "পাঠ্যবইয়ের পৃষ্ঠা ২৪-এ সবুজ ও গোলাপি ব্যাঙের মধ্যবর্তী ২০টি পাথরখণ্ডে ৩১ থেকে ৫০ পর্যন্ত ক্রমানুসারে লিখতে হবে; এবং পৃষ্ঠা ২৫-এ জোড়া ও বিজোড় ঘর এবং ৩৩, ৩৬, ৩৯, ৪৪ ও ৪৮-এর আগের ও পরের সংখ্যা বসাতে হবে।",
  readNotes: "পৃষ্ঠা ২৫-এর 32, 33, 34 এবং 47, 48, 49 মতো পূর্ব-পর সংখ্যা অনুশীলন করান।",

  vocabSubtitle: "Number Words & Order Terms: thirty, forty, fifty, previous, next",
  vocabLines: [
    "Note spelling carefully: 'forty' has NO 'u' (not fourty), and 'thirty-one' uses a hyphen.",
  ],
  vocabBangla: "৩১–৫০ সংখ্যার ইংরেজি বানান ও 'previous / next' শব্দ দুটি ভালোভাবে চিনে নাও।",
  vocabulary: [
    {
      word: "Thirty-one",
      syllables: ["Thir", "ty", "one"],
      phonetic: "31",
      meaning: "একত্রিশ (৩ দশ ১ = ৩১)।",
      partOfSpeech: "Cardinal Number",
      example: "There are thirty-one triangles in the first row.",
      icon: "🔺",
    },
    {
      word: "Forty-seven",
      syllables: ["For", "ty", "sev", "en"],
      phonetic: "47",
      meaning: "সাতচল্লিশ (৪ দশ ৭ = ৪৭); লক্ষ্য করো 'forty' বানানে u নেই।",
      partOfSpeech: "Cardinal Number",
      example: "Forty-seven is right after forty-six.",
      icon: "🟩",
    },
    {
      word: "Fifty",
      syllables: ["Fif", "ty"],
      phonetic: "50",
      meaning: "পঞ্চাশ (৫ দশ = ৫০)।",
      partOfSpeech: "Cardinal Number",
      example: "The frog stops at stepping stone 50.",
      icon: "🐸",
    },
    {
      word: "Previous & Next",
      syllables: ["Pre", "vi", "ous"],
      phonetic: "/ˈpriː.vi.əs/",
      meaning: "আগের সংখ্যা (previous) ও পরের সংখ্যা (next)।",
      partOfSpeech: "Adjective",
      example: "The previous number of 33 is 32, and the next is 34.",
      icon: "↔️",
    },
  ],
  vocabNotes: "'forty' বানানের সাধারণ ভুল এড়াতে বোর্ডে 'four' vs 'forty' লিখে দেখান।",

  patternTitle: "Place Value: 30s, 40s and Step-by-Step Order",
  patternSubtitle: "দশক ও একক গঠন এবং ৩১–৫০ সিরিজের শূন্যস্থান",
  patternLines: [
    "30 + 1..9 gives 31 to 39 (thirty-one to thirty-nine); 40 + 1..9 gives 41 to 49 (forty-one to forty-nine).",
    "Next number patterns from page 25: 31 -> 32, 33 -> 34, 35 -> 36, 37 -> 38, 39 -> 40.",
    "Previous and next around 36: (35) [36] (37); around 44: (43) [44] (45); around 48: (47) [48] (49).",
  ],
  patternBangla:
    "প্রত্যেক সংখ্যার আগের সংখ্যা ১ কম (n - 1) এবং পরের সংখ্যা ১ বেশি (n + 1)।",
  patternTask: "Say the previous and next numbers for 39 and 44 aloud.",
  patternNotes: "দুই শিক্ষার্থী হাতে ০–৯ কার্ড নিয়ে ৩৫ বা ৪৮ সংখ্যা গঠন করে খেলা খেলবে (Activity C)।",

  sortSubtitle: "Sort Numbers into 31–40 Group vs 41–50 Group",
  sortIntroLine: "Place each number card into its correct tens range (31–40 or 41–50).",
  sortBangla: "৩১–৪০ এবং ৪১–৫০ দল অনুযায়ী সংখ্যা ও বানানগুলো আলাদা করো।",
  sortingGame: {
    cat1: { id: "g31_40", label: "Range 31 to 40 (ত্রিশের ঘর)", icon: "🔵", theme: "emerald" },
    cat2: { id: "g41_50", label: "Range 41 to 50 (চল্লিশের ঘর)", icon: "🟠", theme: "amber" },
    items: [
      { id: "c3e-22-1", label: "31 — thirty-one (after 30)", category: "g31_40", icon: "1️⃣" },
      { id: "c3e-22-2", label: "38 — thirty-eight (3 tens + 8 ones)", category: "g31_40", icon: "🔴" },
      { id: "c3e-22-3", label: "40 — forty (next after 39)", category: "g31_40", icon: "🎯" },
      { id: "c3e-22-4", label: "44 — forty-four (between 43 and 45)", category: "g41_50", icon: "🐸" },
      { id: "c3e-22-5", label: "47 — forty-seven (4 tens + 7 green blocks)", category: "g41_50", icon: "🟩" },
      { id: "c3e-22-6", label: "50 — fifty (final stepping stone)", category: "g41_50", icon: "🏆" },
    ],
  },
  sortNotes: "40 সংখ্যাটি ৩১–৪০ দলে শেষ সংখ্যা হিসেবে ধরা হয়েছে, কারণ পরবর্তী ধাপ ৪১–৫০।",

  speakSubtitle: "Pairwork Card Game: Build Two-Digit Numbers 31–50",
  speakLines: [
    "Partner A holds a tens digit (3 or 4) and Partner B holds a ones digit (0 to 9).",
  ],
  speakBangla: "জোড়ায় ৩ ও ৪ কার্ডের সাথে অন্য কার্ড বসিয়ে ইংরেজিতে সংখ্যা পড়া অনুশীলন করো।",
  debatePrompt: {
    question: "How do tens and ones help us count 31 to 50 much faster?",
    sideA: {
      title: "Grouping by Tens",
      points: [
        "Counting 4 full rows of 10 makes 40 right away.",
        "Adding 7 extra blocks gives 47 in one second.",
      ],
    },
    sideB: {
      title: "Checking Previous & Next",
      points: [
        "Knowing 35 helps us place 34 before it and 36 after it.",
        "Spelling 'forty' without u prevents common writing mistakes.",
      ],
    },
  },
  speakNotes: "শিক্ষার্থীদের ৩৭, ৪২ ও ৪৯ বানান করে বলতে বলুন।",

  quizSubtitle: "Unit 2 Lesson 2: Numbers 31-50 — Quick Check",
  quiz: {
    question: "Which number comes just before 44 and just after 44?",
    options: ["42 and 46", "43 and 45", "34 and 54", "45 and 46"],
    answer: "43 and 45",
    hint: "Previous number = 44 - 1 = 43, Next number = 44 + 1 = 45.",
  },
  quizNotes: "কুইজ শেষে ওয়ার্কশিটের শূন্যস্থান ও ক্রমবিন্যাস খাতায় লিখতে দিন।",

  mcq: [
    {
      q: "In Activity A (page 23), 4 groups of 10 blocks and 7 extra blocks equal which number?",
      options: ["31", "38", "47", "50"],
      answer: "47",
    },
    {
      q: "What is the correct English spelling of 40 and 48?",
      options: ["fourty-eight", "forty-eight", "forty-eigt", "fifteen-eight"],
      answer: "forty-eight",
    },
    {
      q: "Which number sits directly between 35 and 37?",
      options: ["34", "36", "38", "39"],
      answer: "36",
    },
    {
      q: "What are the previous and next numbers of 39?",
      options: ["37 and 41", "38 and 40", "29 and 49", "39 and 41"],
      answer: "38 and 40",
    },
    {
      q: "Which number ends the frog's stepping-stone path on page 24?",
      options: ["31", "40", "45", "50"],
      answer: "50",
    },
  ],
  fillInTheBlanks: [
    "1. 31, 32, ______, 34, 35. (33)",
    "2. 36, 37, ______, 39, 40. (38)",
    "3. 41, ______, 43, 44, 45. (42)",
    "4. 46, ______, 48, 49, 50. (47)",
    "5. Three groups of ten and eight ones make ______. (38)",
  ],
  matching: [
    { a: "31", b: "forty-four" },
    { a: "38", b: "fifty" },
    { a: "44", b: "thirty-one" },
    { a: "47", b: "thirty-eight" },
    { a: "50", b: "forty-seven" },
  ],
  shortQuestions: [
    "1. Write the missing numbers in words: 31 = ______, 40 = ______, 50 = ______.",
    "2. Write the previous and next numbers for: (a) ___ 33 ___, (b) ___ 48 ___.",
  ],
});

const U2_L4_HAPPY_HOUSE: SlideDeck = buildClass3EnglishGapDeck({
  id: "u2l4-happy-house",
  unit: "Unit 2: My Friends, Family and Numbers",
  lesson: "Lesson 4: Rhyme — It's a Happy House",
  topic: "Reciting 'It's a Happy House', parts of a house, contractions It's/Here's & pronouns you, me, it (p. 28)",
  thumbnailEmoji: "🏠",
  themeAccent: "sky",

  subtitle1: "ছড়া 'It's a Happy House', বাড়ির অংশসমূহের নাম ও Pronoun পরিচিতি (পৃ. ২৮)",
  introLines: [
    "Look at the cosy house surrounded by green trees on page 28.",
    "Every home has key parts: a window, a door, a roof, and a floor!",
    "When we recite rhymes with rhythm and point to parts of a house, English words stay in our memory effortlessly.",
  ],
  introBangla:
    "Unit 2 Lesson 4-এ শিক্ষার্থীরা আনন্দময় ছড়া 'It's a Happy House' আবৃত্তি করবে, ঘরের ৪টি অংশ (window, door, roof, floor) চিনবে এবং 'It's = It is', 'Here's = Here is' ও Pronoun (you, me, it) শিখবে।",
  introTask: "Point to a window, a door, the roof/ceiling, and the floor in your classroom while saying their names.",
  introNotes: "আবৃত্তির সময় ছন্দে হাততালি ও ঘরের অংশের দিকে নির্দেশ করতে উৎসাহ দিন।",
  introSteps: [
    "ধাপ ১: 'Here's a window, Here's a door, Here's a roof, And here's a floor' অংশটি অভিনয়সহ পড়ান।",
    "ধাপ ২: 'It's' ও 'Here's'-এর পূর্ণরূপ (It is / Here is) বোর্ডে ভেঙে দেখান।",
  ],

  readTitle: "Rhyme: It's a Happy House (Full Poem)",
  readSubtitle: "পাঠ্যবই পৃষ্ঠা ২৮: সম্পূর্ণ ছড়া ও উচ্চারণ",
  readLines: [
    "It's a house, / It's a happy house, / It's a happy house, / Can you see?",
    "Here's a window, / Here's a door, / Here's a roof, / And here's a floor!",
    "It's a house, / It's a happy house, / It's a happy house, / For you and me!",
  ],
  readBangla:
    "এটি একটি বাড়ি, এটি একটি সুখী বাড়ি—তুমি কি দেখতে পাচ্ছ? এই যে জানালা, এই যে দরজা, এই যে ছাদ, আর এই যে মেঝে! তোমার ও আমার জন্য এটি একটি আনন্দময় সুখী বাড়ি।",
  readNotes: "ক্লাসে দুটি দল করে এক দল প্রথম স্তবক ও পরের দল দ্বিতীয় স্তবক সমস্বরে পড়বে।",

  vocabSubtitle: "Parts of a House & Feeling: window, door, roof, floor, house, happy",
  vocabLines: [
    "All six vocabulary words come directly from the page 28 Vocabulary box.",
  ],
  vocabBangla: "পৃষ্ঠা ২৮-এর Vocabulary বক্সের ৬টি শব্দ উচ্চারণ ও অর্থসহ শিখে নাও।",
  vocabulary: [
    {
      word: "Window",
      syllables: ["Win", "dow"],
      phonetic: "/ˈwɪn.doʊ/",
      meaning: "জানালা (আলো ও বাতাস আসার পথ)।",
      partOfSpeech: "Noun",
      example: "Here's a window in the happy house.",
      icon: "🪟",
    },
    {
      word: "Door",
      syllables: ["Door"],
      phonetic: "/dɔːr/",
      meaning: "দরজা বা প্রবেশদ্বার।",
      partOfSpeech: "Noun",
      example: "Open the door and come inside.",
      icon: "🚪",
    },
    {
      word: "Roof",
      syllables: ["Roof"],
      phonetic: "/ruːf/",
      meaning: "ছাদ বা চাল (ঘরের ওপরের আচ্ছাদন)।",
      partOfSpeech: "Noun",
      example: "The roof protects us from rain and sun.",
      icon: "🏠",
    },
    {
      word: "Floor",
      syllables: ["Floor"],
      phonetic: "/flɔːr/",
      meaning: "মেঝে (ঘরের নিচের তল)।",
      partOfSpeech: "Noun",
      example: "We keep our classroom floor clean.",
      icon: "🧱",
    },
  ],
  vocabNotes: "ছবি এঁকে আরও দুটি বাড়ির অংশ (wall, garden/veranda) যোগ করতে বলুন (Activity C)।",

  patternTitle: "Grammar Focus: Contractions & Pronouns",
  patternSubtitle: "সংক্ষিপ্ত রূপ (It's = It is, Here's = Here is) এবং Pronoun (you, me, it)",
  patternLines: [
    "Contractions: 'It's' is the short form of 'It is'; 'Here's' is the short form of 'Here is'.",
    "Pronouns taught in this lesson: you (তুমি/তোমরা), me (আমাকে/আমার), it (এটি/ইহা).",
    "Rhyming pairs in the poem: see / me, door / floor!",
  ],
  patternBangla:
    "ছড়ায় দুটি পদের মিল (rhyme): 'see' ও 'me', এবং 'door' ও 'floor' ছন্দ তৈরি করে।",
  patternTask: "Expand these into full words: (1) It's a house. (2) Here's a roof.",
  patternNotes: "অ্যাপোস্ট্রোফি (') কোথায় বসে ('It's' vs 'Here's') তা স্পষ্ট দেখিয়ে দিন।",

  sortSubtitle: "Parts of a House vs Grammar & Pronoun Words",
  sortIntroLine: "Separate words that name parts of a house from pronouns/contractions in the rhyme.",
  sortBangla: "বাড়ির অংশসমূহ এবং ব্যাকরণ ও সর্বনাম শব্দগুলো আলাদা করো।",
  sortingGame: {
    cat1: { id: "house_parts", label: "Parts of a House (বাড়ির অংশ)", icon: "🏠", theme: "emerald" },
    cat2: { id: "grammar", label: "Contractions & Pronouns", icon: "🔤", theme: "amber" },
    items: [
      { id: "c3e-24-1", label: "window — জানালা", category: "house_parts", icon: "🪟" },
      { id: "c3e-24-2", label: "door — দরজা", category: "house_parts", icon: "🚪" },
      { id: "c3e-24-3", label: "roof and floor — ছাদ ও মেঝে", category: "house_parts", icon: "🧱" },
      { id: "c3e-24-4", label: "It's = It is", category: "grammar", icon: "✨" },
      { id: "c3e-24-5", label: "Here's = Here is", category: "grammar", icon: "📍" },
      { id: "c3e-24-6", label: "Pronouns: you, me, it", category: "grammar", icon: "💬" },
    ],
  },
  sortNotes: "শিক্ষার্থীরা বাড়ির অংশ ছাড়াও দেয়াল (wall), বারান্দা (veranda) নাম বলতে পারছে কি না দেখুন।",

  speakSubtitle: "Draw a House & Point While Reciting (Activity B & C)",
  speakLines: [
    "Draw a simple house in your notebook, add a window, door, roof, and floor, and share extra parts!",
  ],
  speakBangla: "নিজের খাতায় একটি সুখী বাড়ির ছবি এঁকে ছড়াটি পড়ো ও বাড়ির অন্য কী কী অংশ থাকে বন্ধুর সাথে আলোচনা করো।",
  debatePrompt: {
    question: "What makes a house a truly 'happy house' for our family?",
    sideA: {
      title: "Strong Parts & Clean Space",
      points: [
        "A good roof, clean floor, bright windows, and safe door.",
        "Keeping every corner neat and planted with trees outside.",
      ],
    },
    sideB: {
      title: "Love & Kindness Inside",
      points: [
        "Family members sharing love, care, and happy smiles ('For you and me').",
        "Helping parents with small tasks at home.",
      ],
    },
  },
  speakNotes: "শিক্ষার্থীদের খাতায় আঁকা বাড়িতে ইংরেজি লেবেল (window, door, roof, floor) লিখতে দিন।",

  quizSubtitle: "Unit 2 Lesson 4: Rhyme: It's a Happy House — Quick Check",
  quiz: {
    question: "What is the full form of 'Here's' in the Grammar focus box?",
    options: ["Here are", "Here is", "He is", "Her house"],
    answer: "Here is",
    hint: "It's = It is, and Here's = Here is.",
  },
  quizNotes: "কুইজ শেষে ওয়ার্কশিটে rhyming words ও ছড়ার শূন্যস্থান সম্পন্ন করতে দিন।",

  mcq: [
    {
      q: "Which of these are the four parts of the house mentioned in the rhyme?",
      options: [
        "wall, fan, bed, desk",
        "window, door, roof, floor",
        "tree, river, boat, kite",
        "book, pen, bag, hat",
      ],
      answer: "window, door, roof, floor",
    },
    {
      q: "What is the full form of 'It's'?",
      options: ["It has", "It was", "It is", "It are"],
      answer: "It is",
    },
    {
      q: "Which word in the rhyme rhymes with 'door'?",
      options: ["see", "house", "floor", "happy"],
      answer: "floor",
    },
    {
      q: "Which word is listed under 'Pronoun' in page 28 Grammar focus?",
      options: ["window", "you, me, it", "happy", "roof"],
      answer: "you, me, it",
    },
    {
      q: "Who is the happy house for in the last line?",
      options: ["Only the birds", "For you and me", "For the trees", "Only for teachers"],
      answer: "For you and me",
    },
  ],
  fillInTheBlanks: [
    "1. It's a ________ house, Can you see? (happy)",
    "2. Here's a ________, Here's a door. (window)",
    "3. Here's a ________, And here's a floor! (roof)",
    "4. Short form 'Here's' stands for Here ________. (is)",
    "5. It's a happy house, For you and ________! (me)",
  ],
  matching: [
    { a: "It's", b: "rhymes with floor" },
    { a: "Here's", b: "It is" },
    { a: "window", b: "Pronouns in the rhyme" },
    { a: "door", b: "Here is" },
    { a: "you, me, it", b: "lets fresh air and light in" },
  ],
  shortQuestions: [
    "1. Write 4 lines from the rhyme 'It's a Happy House' naming the parts of the house.",
    "2. Write two more parts of a house besides window, door, roof, and floor (e.g., wall, veranda).",
  ],
});

const U2_L6_NUMBERS_51_70: SlideDeck = buildClass3EnglishGapDeck({
  id: "u2l6-numbers-51-70",
  unit: "Unit 2: My Friends, Family and Numbers",
  lesson: "Lesson 6: Numbers 51-70",
  topic: "Counting 52, 59, 70, even & odd numbers from 51 to 70, and the turtle shell puzzle (pp. 31–33)",
  thumbnailEmoji: "🐢",
  themeAccent: "sky",

  subtitle1: "৫১ থেকে ৭০ সংখ্যা গণনা, জোড় (Even) ও বিজোড় (Odd) সংখ্যা চেনা ও কচ্ছপ ধাঁধা (পৃ. ৩১–৩৩)",
  introLines: [
    "Count large groups neatly by tens: 52 red balls (50 + 2), 59 yellow tennis balls, and 70 beach balls!",
    "Numbers from 51 to 70 split into two clear teams: Odd numbers and Even numbers.",
    "Look at the turtle on page 32: its shell starts with 52 and collects all even numbers up to 70!",
  ],
  introBangla:
    "Unit 2 Lesson 6-এ শিক্ষার্থীরা ৫১ থেকে ৭০ পর্যন্ত সংখ্যা পড়া ও বানান জানা, এবং জোড় সংখ্যা (Even: 52, 54, ..., 70) ও বিজোড় সংখ্যা (Odd: 51, 53, ..., 69) আলাদা করতে শিখবে।",
  introTask: "Look at Activity E (p. 32): spot which numbers in 62, 51, 70, 56, 69 are Even.",
  introNotes: "শেষ অঙ্কে ০, ২, ৪, ৬, ৮ থাকলে Even (জোড়) আর ১, ৩, ৫, ৭, ৯ থাকলে Odd (বিজোড়)—সহজ সূত্রটি শেখান।",
  introSteps: [
    "ধাপ ১: ৫১–৭০ সংখ্যাগুলো ধারাবাহিকভাবে পড়া ও জোড়-বিজোড়ের নিয়ম বলুন।",
    "ধাপ ২: কচ্ছপের খোলসে (52 থেকে 70) ১০টি জোড় সংখ্যা কী কী তা চিহ্নিত করান।",
  ],

  readTitle: "Activity A–F: Numbers 51–70 & Even/Odd Tables",
  readSubtitle: "পাঠ্যবই পৃষ্ঠা ৩১–৩৩: গোষ্ঠী গণনা, বৃত্ত সংখ্যা ও জোড়-বিজোড় ছক",
  readLines: [
    "Activity A counts: 52 red-black balls (13×4 = 52), 59 yellow tennis balls, 70 beach balls (14×5 = 70).",
    "Next numbers (Activity D): 50 -> 51, 58 -> 59, 54 -> 55, 68 -> 69, 62 -> 63, 66 -> 67, 64 -> 65, 60 -> 61, 52 -> 53.",
    "Odd numbers (51–70): 51, 53, 55, 57, 59, 61, 63, 65, 67, 69 (10 odd numbers).",
    "Even numbers (51–70, turtle shell): 52, 54, 56, 58, 60, 62, 64, 66, 68, 70 (10 even numbers).",
  ],
  readBangla:
    "৫১ থেকে ৭০-এর মধ্যে মোট ২০টি সংখ্যার ১০টি হলো বিজোড় (Odd) এবং ১০টি হলো জোড় (Even)। পাতা ৩২-এর বৃত্তের ১৫টি সংখ্যার মধ্যে জোড় আছে মাত্র ৬টি: ৬২, ৭০, ৫৬, ৫২, ৬৬ ও ৬৮; বাকি ৯টি বিজোড়।",
  readNotes: "পৃষ্ঠা ৩৩-এর টেবিলে ৫১, ৫৩, ৫৫, ৫৭, ৫৯ ও ৬১, ৬৩, ৬৫, ৬৭, ৬৯ পূরণ করিয়ে দিন।",

  vocabSubtitle: "Key Math-English Words: fifty, sixty, seventy, even number, odd number",
  vocabLines: [
    "Every even number ends with 0, 2, 4, 6, or 8. Every odd number ends with 1, 3, 5, 7, or 9.",
  ],
  vocabBangla: "জোড় ও বিজোড় সংখ্যার ইংরেজি পরিভাষা ও ৫১–৭০-এর মূল সংখ্যাশব্দ শিখে নাও।",
  vocabulary: [
    {
      word: "Even number",
      syllables: ["E", "ven", "num", "ber"],
      phonetic: "/ˈiː.vən/",
      meaning: "জোড় সংখ্যা (যে সংখ্যার শেষে ২, ৪, ৬, ৮ বা ০ থাকে—যেমন ৫২, ৬০, ৭০)।",
      partOfSpeech: "Math Term",
      example: "52, 54, 56, 58 and 60 are even numbers.",
      icon: "🐢",
    },
    {
      word: "Odd number",
      syllables: ["Odd", "num", "ber"],
      phonetic: "/ɒd/",
      meaning: "বিজোড় সংখ্যা (যে সংখ্যার শেষে ১, ৩, ৫, ৭ বা ৯ থাকে—যেমন ৫১, ৬৩, ৬৯)।",
      partOfSpeech: "Math Term",
      example: "51, 53, 55, 57 and 59 are odd numbers.",
      icon: "⚡",
    },
    {
      word: "Sixty-five",
      syllables: ["Six", "ty", "five"],
      phonetic: "65",
      meaning: "পঁয়ষট্টি (৬ দশ ৫ = ৬৫, একটি বিজোড় সংখ্যা)।",
      partOfSpeech: "Cardinal Number",
      example: "Sixty-five is an odd number between 64 and 66.",
      icon: "🔢",
    },
    {
      word: "Seventy",
      syllables: ["Sev", "en", "ty"],
      phonetic: "70",
      meaning: "সত্তর (৭ দশ = ৭০, একটি জোড় সংখ্যা)।",
      partOfSpeech: "Cardinal Number",
      example: "There are 70 colourful beach balls in Activity A.",
      icon: "🎈",
    },
  ],
  vocabNotes: "'fifty', 'sixty', 'seventy' শব্দের প্রথম অংশ 'five -> fif' লক্ষণীয়—তা বলুন।",

  patternTitle: "Even vs Odd Rule & Skip Counting by 2s",
  patternSubtitle: "জোড়-বিজোড়ের শেষ অঙ্কের নিয়ম ও ২ করে এগিয়ে যাওয়া",
  patternLines: [
    "Look only at the ONES digit: ends in 0, 2, 4, 6, 8 -> Even; ends in 1, 3, 5, 7, 9 -> Odd.",
    "Skip count by 2s (Odd line): 51, 53, 55, 57, 59, 61, 63, 65, 67, 69.",
    "Skip count by 2s (Even turtle shell): 52, 54, 56, 58, 60, 62, 64, 66, 68, 70.",
  ],
  patternBangla:
    "৫৩ ও ৫৫-এর মাঝে ৫৪ নেই কেন? কারণ ১ করে বাদ দিলে সব জোড় সংখ্যা আলাদা হয় এবং কেবল বিজোড়গুলো থাকে।",
  patternTask: "Say all even numbers from 60 to 70 in English in 5 seconds.",
  patternNotes: "পৃষ্ঠা ৩৩-এর Activity 1 (52, 54, 56, 58, 60, 62, 64, 66, 68) অনুশীলন করান।",

  sortSubtitle: "Turtle Shell Challenge: Even vs Odd (51–70)",
  sortIntroLine: "Put the even numbers on the Turtle Shell (Even) and odd numbers into the Odd Team.",
  sortBangla: "জোড় (Even) ও বিজোড় (Odd) সংখ্যাগুলো সঠিক দলে সাজাও।",
  sortingGame: {
    cat1: { id: "even", label: "Even Numbers (Turtle Shell)", icon: "🐢", theme: "emerald" },
    cat2: { id: "odd", label: "Odd Numbers (51–69)", icon: "🔢", theme: "amber" },
    items: [
      { id: "c3e-26-1", label: "52 & 56 (ends in 2, 6)", category: "even", icon: "🟢" },
      { id: "c3e-26-2", label: "62 & 68 (ends in 2, 8)", category: "even", icon: "🐢" },
      { id: "c3e-26-3", label: "70 (ends in 0)", category: "even", icon: "🎯" },
      { id: "c3e-26-4", label: "51 & 55 (ends in 1, 5)", category: "odd", icon: "🟠" },
      { id: "c3e-26-5", label: "63 & 67 (ends in 3, 7)", category: "odd", icon: "⚡" },
      { id: "c3e-26-6", label: "69 (ends in 9)", category: "odd", icon: "⭐" },
    ],
  },
  sortNotes: "শিক্ষার্থীরা ০ দিয়ে শেষ হওয়া ৬০ ও ৭০ যে Even তা যেন ভুল না করে।",

  speakSubtitle: "Activity E Circle Check & Pair Card Game",
  speakLines: [
    "In Activity E (page 32), there are 15 numbers: 6 Even numbers and 9 Odd numbers.",
  ],
  speakBangla: "পৃষ্ঠা ৩২-এর বৃত্তগুলোতে মোট ৬টি জোড় সংখ্যা (৬২, ৭০, ৫৬, ৫২, ৬৬, ৬৮) রঙ করতে হবে এবং বাকি ৯টি বিজোড়।",
  debatePrompt: {
    question: "What is the quickest way to tell if a 2-digit number from 51 to 70 is Odd or Even?",
    sideA: {
      title: "Check the Last Digit",
      points: [
        "Even numbers end only in 0, 2, 4, 6, or 8 (like 52, 60, 68).",
        "Odd numbers end only in 1, 3, 5, 7, or 9 (like 51, 59, 65).",
      ],
    },
    sideB: {
      title: "Skip Count by Two",
      points: [
        "Start at 52 and add 2 each time for all turtle-shell even numbers.",
        "Start at 51 and add 2 each time for all odd numbers.",
      ],
    },
  },
  speakNotes: "জোড়ায় ০–৯ কার্ড নিয়ে ৫১ থেকে ৭০ সংখ্যা বানিয়ে বলতে দিন।",

  quizSubtitle: "Unit 2 Lesson 6: Numbers 51-70 — Quick Check",
  quiz: {
    question: "How many EVEN numbers are there in the 15 circles in Activity E (62, 51, 70, 56, 69 / 55, 67, 52, 63, 66 / 65, 53, 57, 68, 61)?",
    options: ["4 even numbers", "6 even numbers", "8 even numbers", "9 even numbers"],
    answer: "6 even numbers",
    hint: "Count the ones ending in 0, 2, 6, 8: 62, 70, 56, 52, 66, 68 = 6 even numbers.",
  },
  quizNotes: "উত্তর যাচাই করে ক–ঘ বিভাগের ২০ নম্বরের ওয়ার্কশিট খাতায় লিখতে দিন।",

  mcq: [
    {
      q: "Which of the following is an EVEN number?",
      options: ["51", "59", "64", "67"],
      answer: "64",
    },
    {
      q: "What number comes right after 68?",
      options: ["67", "69", "70", "66"],
      answer: "69",
    },
    {
      q: "In Activity A (page 31), how many beach balls are shown?",
      options: ["52", "59", "65", "70"],
      answer: "70",
    },
    {
      q: "Which number completes the even sequence: 52, 54, ___, 58, 60?",
      options: ["55", "56", "57", "59"],
      answer: "56",
    },
    {
      q: "Which number is an ODD number?",
      options: ["52", "60", "66", "63"],
      answer: "63",
    },
  ],
  fillInTheBlanks: [
    "1. ______, 53, ______, 55, 56. (52, 54)",
    "2. 57, ______, 59, ______, 61. (58, 60)",
    "3. Odd numbers after 61: 63, ______, 67, ______. (65, 69)",
    "4. The number 70 is an ______ number. (even)",
    "5. Five groups of ten plus two ones equals ______. (52)",
  ],
  matching: [
    { a: "52, 54, 56", b: "sixty-nine (odd)" },
    { a: "51, 53, 55", b: "seventy" },
    { a: "59", b: "even numbers" },
    { a: "69", b: "odd numbers" },
    { a: "70", b: "fifty-nine" },
  ],
  shortQuestions: [
    "1. Write all five even numbers between 61 and 70 (from the turtle shell).",
    "2. Write the odd numbers from 51 to 59 in figures and any two in words.",
  ],
});

const U3_L1_SIMPLE_COMMANDS: SlideDeck = buildClass3EnglishGapDeck({
  id: "u3l1-simple-commands",
  unit: "Unit 3: Commands, Instructions, Requests and Numbers",
  lesson: "Lesson 1: Simple commands",
  topic: "Drill & PT commands: Attention posture, Breathing exercise, Exercises 1, 2 & 3 (pp. 34–37)",
  thumbnailEmoji: "🧍",
  themeAccent: "sky",

  subtitle1: "প্রাত্যহিক সমাবেশ ও শরীরচর্চার সহজ ইংরেজি আদেশ এবং অঙ্গবিন্যাস (পৃ. ৩৪–৩৭)",
  introLines: [
    "In school assembly and PT (drill class), teachers give crisp commands like 'Do this. Do that.'",
    "Look at the Attention position on page 35: head upright, look to the front, arms down, heels together!",
    "Breathing exercise and Exercises 1–3 build strong posture, calm lungs, and attentive listening.",
  ],
  introBangla:
    "Unit 3 Lesson 1-এ শিক্ষার্থীরা 'Attention' অবস্থানের ৮টি নির্দেশনা, শ্বাস-প্রশ্বাসের ব্যায়াম (Breathe in / Breathe out) এবং Exercise 1, 2 ও 3-এর (sideways, upward, hands on waist, left leg forward) ইংরেজি আদেশ শুনে কাজ করতে শিখবে।",
  introTask: "Stand in Attention position and check: 'heels together', 'head upright', 'arms down'.",
  introNotes: "আদেশ দেওয়ার সাথে সাথে শিক্ষার্থীদের অঙ্গভঙ্গিতে কাজটি অনুশীলন করান—তাতেই শব্দ মনে থাকবে।",
  introSteps: [
    "ধাপ ১: 'Do this. Do that' খেলা দিয়ে শ্রেণিকক্ষে সতর্ক মনোযোগ তৈরি করুন।",
    "ধাপ ২: 'Attention' এবং শ্বাস-প্রশ্বাসের ('Breathe in / out') কমান্ডগুলো অভিনয়সহ বলান।",
  ],

  readTitle: "Attention, Breathing & Exercise Commands 1–3",
  readSubtitle: "পাঠ্যবই পৃষ্ঠা ৩৫–৩৭: সমাবেশ ও শরীরচর্চার সম্পূর্ণ আদেশাবলি",
  readLines: [
    "Attention: Keep your head upright. Look to the front. Keep your body straight. Keep your arms down. Keep your palms facing in. Keep your hands and fingers straight. Keep your knees straight. Keep your heels together.",
    "Breathing: Keep your mouth closed. Place your hands on lower chest. Breathe in. Breathe out. Keep your heels together.",
    "Exercise 1 & 2: Keep your head still. Face your palms outward. Keep your arms forward / sideways / upward / downward. Keep your feet apart (Ex. 2).",
    "Exercise 3 (p. 37 blanks): Keep your head upright. Look at the front. Keep your back straight. Place/Keep your hands on waist. Raise/Move your left leg forward. Keep your right knee still.",
  ],
  readBangla:
    "পৃষ্ঠা ৩৭-এর Exercise 3-এ ছবি দেখে শূন্যস্থানে সঠিক আদেশ-ক্রিয়া (Keep, Look, Place, Raise/Put) বসাতে হবে: মাথা সোজা রাখো, সামনে তাকাও, পিঠ সোজা রাখো, কোমরে হাত রাখো, বাম পা সামনে তোলো এবং ডান হাঁটু স্থির রাখো।",
  readNotes: "পৃষ্ঠা ৩৫ ও ৩৭-এ 'upright', 'palms', 'heels', 'waist', 'apart' শব্দগুলোর মানে দেখিয়ে দিন।",

  vocabSubtitle: "Drill Words: upright, palms, heels, waist, breathe in, sideways",
  vocabLines: [
    "Body and direction words tell us exactly how to stand and move during drill.",
  ],
  vocabBangla: "শরীরচর্চার কমান্ডে ব্যবহৃত গুরুত্বপূর্ণ অঙ্গ ও দিক-নির্দেশক শব্দগুলো শিখে নাও।",
  vocabulary: [
    {
      word: "Upright",
      syllables: ["Up", "right"],
      phonetic: "/ˈʌp.raɪt/",
      meaning: "সোজা / খাড়া অবস্থা (মাথা ও শরীর খাড়া রাখা)।",
      partOfSpeech: "Adjective / Adverb",
      example: "Keep your head upright.",
      icon: "🧍",
    },
    {
      word: "Heels",
      syllables: ["Heels"],
      phonetic: "/hiːlz/",
      meaning: "পায়ের গোড়ালি।",
      partOfSpeech: "Noun (Plural)",
      example: "Keep your heels together in Attention position.",
      icon: "👟",
    },
    {
      word: "Sideways",
      syllables: ["Side", "ways"],
      phonetic: "/ˈsaɪd.weɪz/",
      meaning: "পাশের দিকে / দু'পাশে প্রসারিত।",
      partOfSpeech: "Adverb",
      example: "Keep your arms sideways in Exercise 1.",
      icon: "🤸",
    },
    {
      word: "Waist",
      syllables: ["Waist"],
      phonetic: "/weɪst/",
      meaning: "কোমর।",
      partOfSpeech: "Noun",
      example: "Place your hands on waist in Exercise 3.",
      icon: "💪",
    },
  ],
  vocabNotes: "'inward / outward', 'upward / downward', 'together / apart' বিপরীত শব্দজোড়া বুঝিয়ে দিন।",

  patternTitle: "Command Structure: Base Verb + Body Part + Direction",
  patternSubtitle: "আদেশমূলক বাক্যের গঠন (Keep / Look / Place / Face / Breathe)",
  patternLines: [
    "Keep + body part + position: 'Keep your body straight.' / 'Keep your heels together.' / 'Keep your feet apart.'",
    "Place + body part + place: 'Place your hands on lower chest.' / 'Place your hands on waist.'",
    "Breathe in (শ্বাস নাও) <-> Breathe out (শ্বাস ছাড়ো); Arms upward <-> Arms downward.",
  ],
  patternBangla:
    "ইংরেজি আদেশ বা command সবসময় মূল ক্রিয়ার base form ('Keep', 'Look', 'Place', 'Face', 'Breathe') দিয়ে শুরু হয়।",
  patternTask: "Complete p. 37 Exercise 3: '___ your hands on waist. ___ your back straight.'",
  patternNotes: "Exercise 1-এ 'heels together' এবং Exercise 2-এ 'feet apart' পার্থক্যটি স্পষ্ট করুন।",

  sortSubtitle: "Attention Position vs Breathing & Exercise Commands",
  sortIntroLine: "Match each command to Attention Position or Breathing / Exercise Movements.",
  sortBangla: "অ্যাটেনশন অবস্থান এবং শ্বাস-প্রশ্বাস ও ব্যায়ামের নির্দেশগুলো আলাদা ঝুড়িতে রাখো।",
  sortingGame: {
    cat1: { id: "attention", label: "Attention Position (সতর্ক অবস্থা)", icon: "🧍", theme: "emerald" },
    cat2: { id: "exercise", label: "Breathing & Exercises 1–3", icon: "🤸", theme: "amber" },
    items: [
      { id: "c3e-31-1", label: "Keep your head upright & look to the front", category: "attention", icon: "👀" },
      { id: "c3e-31-2", label: "Keep your palms facing in & arms down", category: "attention", icon: "🖐️" },
      { id: "c3e-31-3", label: "Keep your knees straight & heels together", category: "attention", icon: "👟" },
      { id: "c3e-31-4", label: "Place your hands on lower chest & breathe in", category: "exercise", icon: "🌬️" },
      { id: "c3e-31-5", label: "Keep arms sideways, upward & feet apart (Ex. 1–2)", category: "exercise", icon: "🙌" },
      { id: "c3e-31-6", label: "Place hands on waist & left leg forward (Ex. 3)", category: "exercise", icon: "🦵" },
    ],
  },
  sortNotes: "একজন শিক্ষার্থী কমান্ড পড়বে এবং শ্রেণির সবাই কাজটি করে দেখাবে।",

  speakSubtitle: "Game: Play 'Do This, Do That' in Pairs (Activity A & D)",
  speakLines: [
    "In pairs, take turns being the drill leader and the student following commands safely.",
  ],
  speakBangla: "জোড়ায় একজন দলনেতা হয়ে 'Keep your arms...' নির্দেশ দাও ও অন্যজন তা অনুসরণ করো।",
  debatePrompt: {
    question: "Why do clear English drill commands help us stay healthy and united in assembly?",
    sideA: {
      title: "Discipline & Listening",
      points: [
        "Everyone moves together when commands are short and clear.",
        "Good posture keeps our spine and knees straight.",
      ],
    },
    sideB: {
      title: "Fresh Energy & Breathing",
      points: [
        "Breathing in and out deeply gives our body fresh oxygen.",
        "Exercises 1–3 stretch our arms, waist, and legs before study.",
      ],
    },
  },
  speakNotes: "অতিরিক্ত দ্রুত নয়—পরিষ্কার ও ধীর কমান্ড দেওয়ার অনুশীলন করান।",

  quizSubtitle: "Unit 3 Lesson 1: Simple commands — Quick Check",
  quiz: {
    question: "Where do you place your hands during the breathing exercise on page 35?",
    options: ["On your head", "On your knees", "On your lower chest", "Behind your back"],
    answer: "On your lower chest",
    hint: "Breathing exercise command 2: 'Place your hands on lower chest.'",
  },
  quizNotes: "কুইজ শেষে ওয়ার্কশিটের কমান্ড পূরণ ও মিলকরণ সম্পন্ন করতে দিন।",

  mcq: [
    {
      q: "In the 'attention' position, how should your heels be kept?",
      options: ["Wide apart", "Crossed", "Together", "Raised high"],
      answer: "Together",
    },
    {
      q: "What should be closed during the breathing exercise on page 35?",
      options: ["Eyes", "Mouth", "Hands", "Books"],
      answer: "Mouth",
    },
    {
      q: "In Exercise 1 (arms stretched out), which direction do your palms face?",
      options: ["Inward", "Outward", "Backward", "Down into pocket"],
      answer: "Outward",
    },
    {
      q: "In Exercise 2, with arms upward, how do you keep your feet?",
      options: ["Together", "Apart", "Lifted up", "In a circle"],
      answer: "Apart",
    },
    {
      q: "In Exercise 3 (page 37), where does the girl place her hands?",
      options: ["On her lower chest", "On her waist", "Upward", "Behind her head"],
      answer: "On her waist",
    },
  ],
  fillInTheBlanks: [
    "1. Keep your head ________. (upright / still)",
    "2. Look to the ________. (front)",
    "3. Place your hands on lower ________. (chest)",
    "4. Keep your ________ together in attention position. (heels)",
    "5. Breathe in. Breathe ________. (out)",
  ],
  matching: [
    { a: "Keep your palms", b: "out (breathing exercise)" },
    { a: "Place your hands", b: "facing in (attention)" },
    { a: "Keep your arms", b: "on lower chest" },
    { a: "Keep your feet", b: "sideways (Exercise 1)" },
    { a: "Breathe", b: "apart (Exercise 2)" },
  ],
  shortQuestions: [
    "1. Write any three commands for the 'attention' position.",
    "2. Complete the Exercise 3 commands from page 37: '___ your back straight. ___ your left leg forward.'",
  ],
});

const U3_L3_HELLO_HELLO: SlideDeck = buildClass3EnglishGapDeck({
  id: "u3l3-hello-hello",
  unit: "Unit 3: Commands, Instructions, Requests and Numbers",
  lesson: "Lesson 3: Rhyme — Hello Hello",
  topic: "Action rhyme 'Hello Hello' & making polite requests with 'Can you + verb + ... + please?' (pp. 40–41)",
  thumbnailEmoji: "👏",
  themeAccent: "sky",

  subtitle1: "অ্যাকশন ছড়া 'Hello Hello' এবং ভদ্র অনুরোধ 'Can you + verb + please?' (পৃ. ৪০–৪১)",
  introLines: [
    "Sing and move along with 'Hello, hello. Can you clap your hands?' and 'Can you stamp your feet?'",
    "Look at the four lively actions in the middle: stretch up high, touch your toes, turn around, and say 'Hello'!",
    "On page 41, we turn action phrases into polite classroom requests using 'Can you + verb + ... + please?'",
  ],
  introBangla:
    "Unit 3 Lesson 3-এ শিক্ষার্থীরা আনন্দের সাথে শারীরিক অঙ্গভঙ্গিসহ 'Hello Hello' ছড়া আবৃত্তি করবে এবং 'Can you ...?' দিয়ে সামর্থ্য জানতে চাওয়া ও 'Can you ... please?' দিয়ে ভদ্র অনুরোধ করতে শিখবে।",
  introTask: "Recite stanza 1 with actions: clap hands, stretch up high, touch toes, turn around.",
  introNotes: "শিক্ষার্থীরা ছড়ার প্রতিটি কাজ (clap, stamp, stretch, touch, turn) অভিনয় করে দেখালে পাঠ প্রাণবন্ত হবে।",
  introSteps: [
    "ধাপ ১: 'clap your hands' ও 'stamp your feet'-এর পার্থক্য হাতে-পায়ে করে দেখান।",
    "ধাপ ২: পৃষ্ঠা ৪১-এর Grammar focus: 'Can you + verb + ... + please?' অনুশীলন করান।",
  ],

  readTitle: "Rhyme: Hello Hello & Request Grammar",
  readSubtitle: "পাঠ্যবই পৃষ্ঠা ৪০–৪১: সম্পূর্ণ ছড়া ও উদাহরণ",
  readLines: [
    "Hello, hello. Can you clap your hands? (×2) / Can you stretch up high? / Can you touch your toes? / Can you turn around? / Can you say, 'Hello'?",
    "Hello, hello. Can you stamp your feet? (×2) / Can you stretch up high? / Can you touch your toes? / Can you turn around? / Can you say, 'Hello'?",
    "Ending: Hello, hello. Can you clap your hands? / Hello, hello. Can you stamp your feet?",
    "Grammar focus (p. 41): A: Can you clap your hand? B: Yes, I can. | Request: 'Can you open the door, please?' / 'Can you move your seat, please?'",
  ],
  readBangla:
    "হ্যালো হ্যালো, তুমি কি হাততালি দিতে পারো? উঁচু হয়ে শরীর টান টান করতে পারো? পায়ের আঙুল ছুঁতে ও চারপাশে ঘুরতে পারো? তুমি কি পা ঠুকতে (stamp feet) ও 'হ্যালো' বলতে পারো?",
  readNotes: "শ্রেণিকক্ষে প্রশ্ন ও উত্তর অনুশীলনে 'Yes, I can.' উত্তর বলা নিশ্চিত করুন।",

  vocabSubtitle: "Action Verbs: clap, stamp, stretch, touch, turn around, please",
  vocabLines: [
    "Every action verb can also be used inside a polite 'Can you + verb + ... + please?' request.",
  ],
  vocabBangla: "ছড়ায় ব্যবহৃত প্রধান ক্রিয়া ও অনুরোধের শব্দগুলো বানানসহ শিখে নাও।",
  vocabulary: [
    {
      word: "Clap",
      syllables: ["Clap"],
      phonetic: "/klæp/",
      meaning: "হাততালি দেওয়া।",
      partOfSpeech: "Action Verb",
      example: "Can you clap your hands?",
      icon: "👏",
    },
    {
      word: "Stamp",
      syllables: ["Stamp"],
      phonetic: "/stæmp/",
      meaning: "মাটিতে পা ঠোকা বা আওয়াজ করে পা ফেলা।",
      partOfSpeech: "Action Verb",
      example: "Can you stamp your feet?",
      icon: "🦶",
    },
    {
      word: "Stretch",
      syllables: ["Stretch"],
      phonetic: "/stretʃ/",
      meaning: "হাত-পা প্রসারিত বা টানটান করে ওপরে তোলা।",
      partOfSpeech: "Action Verb",
      example: "Can you stretch up high?",
      icon: "🙆",
    },
    {
      word: "Touch your toes",
      syllables: ["Touch", "toes"],
      phonetic: "/tʌtʃ jɔːr toʊz/",
      meaning: "নিচু হয়ে নিজের পায়ের আঙুল স্পর্শ করা।",
      partOfSpeech: "Action Phrase",
      example: "Can you touch your toes gently?",
      icon: "🤸",
    },
  ],
  vocabNotes: "'toes' অর্থ পায়ের আঙুল এবং 'please' একটি ভদ্র অনুরোধসূচক শব্দ তা স্পষ্ট করুন।",

  patternTitle: "Grammar Focus: Can you + verb + ... + please?",
  patternSubtitle: "ভদ্র অনুরোধ গঠনের সূত্র (পৃষ্ঠা ৪১ Grammar Focus)",
  patternLines: [
    "Formula: Can you + verb (action word) + object/place + please ?",
    "Textbook examples: 'Can you open the door, please?' / 'Can you move your seat, please?'",
    "Answer pattern: Question 'Can you clap your hands?' -> Reply 'Yes, I can.'",
  ],
  patternBangla:
    "কারো কাছে ভদ্রভাবে কোনো কাজ করে দেওয়ার অনুরোধ করতে হলে শেষে 'please' যোগ করে 'Can you + ক্রিয়া + ... + please?' গঠন ব্যবহার করতে হয়।",
  patternTask: "Make 2 new polite requests with 'clean the board' and 'pass the chalk'.",
  patternNotes: "প্রশ্ন শেষে প্রশ্নবোধক চিহ্ন (?) এবং কমা ', please?' বসানো শেখান।",

  sortSubtitle: "Body Actions in the Rhyme vs Polite Classroom Requests",
  sortIntroLine: "Separate physical rhyme actions from polite classroom 'please' requests.",
  sortBangla: "ছড়ার শারীরিক কাজ এবং 'please' যুক্ত ভদ্র অনুরোধগুলো আলাদা করো।",
  sortingGame: {
    cat1: { id: "rhyme_actions", label: "Rhyme Actions (ছড়ার অঙ্গভঙ্গি)", icon: "👏", theme: "emerald" },
    cat2: { id: "polite_requests", label: "Polite Requests (Can you... please?)", icon: "🙋", theme: "amber" },
    items: [
      { id: "c3e-33-1", label: "Clap your hands & stamp your feet", category: "rhyme_actions", icon: "👏" },
      { id: "c3e-33-2", label: "Stretch up high & touch your toes", category: "rhyme_actions", icon: "🙆" },
      { id: "c3e-33-3", label: "Turn around and say, 'Hello'", category: "rhyme_actions", icon: "🔄" },
      { id: "c3e-33-4", label: "Can you open the door, please?", category: "polite_requests", icon: "🚪" },
      { id: "c3e-33-5", label: "Can you move your seat, please?", category: "polite_requests", icon: "🪑" },
      { id: "c3e-33-6", label: "Can you close the window, please?", category: "polite_requests", icon: "🪟" },
    ],
  },
  sortNotes: "'turn around' অর্থ ঘুরে দাঁড়ানো তা অভিনয়ে দেখান।",

  speakSubtitle: "Chain Action Ask & Answer (Activity B)",
  speakLines: [
    "Pair A asks 'Can you ...?' and Pair B acts it out and replies 'Yes, I can.'",
  ],
  speakBangla: "একজন 'Can you...?' প্রশ্ন করবে এবং অন্যজন কাজটি করে 'Yes, I can.' বলবে।",
  debatePrompt: {
    question: "Why does adding the word 'please' make 'Can you open the door?' sound so much kinder?",
    sideA: {
      title: "Politeness & Respect",
      points: [
        "Saying 'please' shows respect for our friend or teacher.",
        "People gladly help us when we speak kindly.",
      ],
    },
    sideB: {
      title: "Clear Action Words",
      points: [
        "Using action verbs like 'open', 'move', and 'turn' makes the request clear.",
        "Replying 'Yes, I can' builds friendly classroom teamwork.",
      ],
    },
  },
  speakNotes: "সকল শিক্ষার্থী যেন অনুরোধের সময় 'please' বলার অভ্যাস করে।",

  quizSubtitle: "Unit 3 Lesson 3: Rhyme: Hello Hello — Quick Check",
  quiz: {
    question: "Which verb correctly completes the rhyme line: 'Can you ______ your feet?'",
    options: ["clap", "stamp", "open", "touch"],
    answer: "stamp",
    hint: "Hands -> clap your hands; Feet -> stamp your feet.",
  },
  quizNotes: "কুইজের পর ২০ নম্বরের ওয়ার্কশিট অনুশীলন করতে দিন।",

  mcq: [
    {
      q: "In the rhyme 'Hello Hello', what do you stretch up high?",
      options: ["Only your shoes", "Your body / arms", "Your bag", "Your notebook"],
      answer: "Your body / arms",
    },
    {
      q: "What do we clap and what do we stamp in the poem?",
      options: [
        "Clap toes, stamp hands",
        "Clap hands, stamp feet",
        "Clap doors, stamp seats",
        "Clap heads, stamp knees",
      ],
      answer: "Clap hands, stamp feet",
    },
    {
      q: "Which structure matches page 41 Grammar focus for polite requests?",
      options: [
        "Go + you + please.",
        "Can you + verb (action word) + ... + please?",
        "Touch + feet + now.",
        "What + is + please?",
      ],
      answer: "Can you + verb (action word) + ... + please?",
    },
    {
      q: "What does Speaker B say after clapping hands in Activity B?",
      options: ["No, I am sad.", "Yes, I can.", "Goodbye, teacher.", "Stamp feet."],
      answer: "Yes, I can.",
    },
    {
      q: "Which example sentence is given on page 41?",
      options: [
        "Can you open the door, please?",
        "Can you buy a train?",
        "Can you draw a house?",
        "Can you count to fifty?",
      ],
      answer: "Can you open the door, please?",
    },
  ],
  fillInTheBlanks: [
    "1. Can you ________ your hands? (clap)",
    "2. Can you ________ your toes? (touch)",
    "3. Can you ________ around? (turn)",
    "4. Can you ________ your feet? (stamp)",
    "5. Can you move your seat, ________? (please)",
  ],
  matching: [
    { a: "clap", b: "up high" },
    { a: "stamp", b: "around" },
    { a: "stretch", b: "your hands" },
    { a: "touch", b: "your feet" },
    { a: "turn", b: "your toes" },
  ],
  shortQuestions: [
    "1. Write 4 lines from the rhyme 'Hello Hello' including stretching and turning.",
    "2. Make two polite requests using 'Can you + verb + ... + please?'",
  ],
});

const U3_L5_MAKING_REQUESTS: SlideDeck = buildClass3EnglishGapDeck({
  id: "u3l5-making-requests",
  unit: "Unit 3: Commands, Instructions, Requests and Numbers",
  lesson: "Lesson 5: Making requests and responding properly",
  topic: "Orange juice, pencil, library book, Zainul Park directions & 5 polite responses (pp. 44–45)",
  thumbnailEmoji: "🙋",
  themeAccent: "sky",

  subtitle1: "ভদ্রভাবে কিছু চাওয়া, পথ জিজ্ঞাসা করা এবং বিনয়ের সাথে হ্যাঁ বা না উত্তর দেওয়া (পৃ. ৪৪–৪৫)",
  introLines: [
    "In everyday life, we make requests to friends, shopkeepers, librarians, and people on the street.",
    "Look at the 4 scenes on page 44: asking for a book in a library, ordering orange juice, asking the way to Zainul Park, and borrowing a pencil.",
    "We learn both how to say YES ('Of course', 'Sure') and how to refuse politely ('Sorry, this book is not for borrowing', 'Sorry, but I am reading it now').",
  ],
  introBangla:
    "Unit 3 Lesson 5-এ শিক্ষার্থীরা 'Can I...?', 'Excuse me. Can you...?' এবং 'Could you please...?' ব্যবহার করে অনুরোধ করা এবং পরিস্থিতিতে 'Sure', 'Of course', 'Yes, please' কিংবা 'Sorry...' বলে ভদ্র উত্তর দেওয়া শিখবে।",
  introTask: "Match Zainul Park (Kachari road) and the orange juice shopkeeper dialogue in pairs.",
  introNotes: "কাউকে না বলতে হলেও 'Sorry' বলে কারণ জানালে সম্পর্ক সুন্দর থাকে—তা শেখান।",
  introSteps: [
    "ধাপ ১: পৃষ্ঠা ৪৪-এর ৪টি ছবির সাথে ৪টি ডায়ালগ মিলিয়ে পড়ান।",
    "ধাপ ২: পৃষ্ঠা ৪৫-এর টেবিলে ৫টি অনুরোধ (Call at 6:00, Repeat, Newspaper, Pen, Library) মিলিয়ে দিন।",
  ],

  readTitle: "Activity A & C: Real-Life Requests & Responses",
  readSubtitle: "পাঠ্যবই পৃষ্ঠা ৪৪–৪৫: অনুরোধ ও উপযুক্ত উত্তর",
  readLines: [
    "Juice shop: 'Hi! Can I have an orange juice, please?' -> 'Of course. I will make you one.'",
    "Classroom: 'Hello, can I borrow your pencil, please?' -> 'Sure.' | Library: 'Excuse me. Can I borrow this book, please?' -> 'Sorry, this book is not for borrowing.'",
    "Street direction: 'Excuse me. Can you tell me the way to the Zainul Park, please?' -> 'It's on Kachari road, next to the big playground.'",
    "Activity C matches: (1) Call me this evening -> Of course. I will call you around 6:00. (2) Repeat that -> Sure. I am saying it again. (3) Newspaper -> Sorry, but I am reading it now. (4) Pen -> Sorry. I have only one pen. (5) Meet at library -> Yes, please. I will see you at the library.",
  ],
  readBangla:
    "রাস্তায় বা লাইব্রেরিতে অপরিচিত কারো দৃষ্টি আকর্ষণের আগে 'Excuse me' বলতে হয়। পাতা ৪৪-এ মেয়েটি ময়মনসিংহের কাচারি রোডে বড় খেলার মাঠের পাশের জয়নুল পার্কের পথ জানতে চায়।",
  dialogue: [
    {
      speaker: "Girl",
      text: "Hi! Can I have an orange juice, please? / Excuse me. Can you tell me the way to the Zainul Park, please?",
    },
    {
      speaker: "Shopkeeper & Passerby",
      text: "Of course. I will make you one. / It's on Kachari road, next to the big playground.",
    },
    {
      speaker: "Student",
      text: "Hello, can I borrow your pencil, please? / Excuse me. Can I borrow this book, please?",
    },
    {
      speaker: "Classmate & Librarian",
      text: "Sure. / Sorry, this book is not for borrowing.",
    },
  ],
  readNotes: "জয়নুল পার্ক ও কাচারি রোডের উদাহরণটি বাস্তব জীবনের দিকনির্দেশনা হিসেবে গুরুত্ব দিন।",

  vocabSubtitle: "Key Request Words: borrow, excuse me, repeat, newspaper, playground",
  vocabLines: [
    "Master the polite request verbs and response words from pages 44 and 45.",
  ],
  vocabBangla: "অনুরোধ করা ও উত্তর দেওয়ার মূল ইংরেজি শব্দগুলো অর্থসহ অনুশীলন করো।",
  vocabulary: [
    {
      word: "Excuse me",
      syllables: ["Ex", "cuse", "me"],
      phonetic: "/ɪkˈskjuːz miː/",
      meaning: "ভদ্রভাবে কারো মনোযোগ আকর্ষণ করতে ব্যবহৃত শব্দগুচ্ছ ('মাফ করবেন / শুনছেন')।",
      partOfSpeech: "Polite Opener",
      example: "Excuse me. Can you tell me the way to the Zainul Park?",
      icon: "🗣️",
    },
    {
      word: "Borrow",
      syllables: ["Bor", "row"],
      phonetic: "/ˈbɒr.oʊ/",
      meaning: "সাময়িক ব্যবহারের জন্য ধার নেওয়া।",
      partOfSpeech: "Verb",
      example: "Can I borrow your pencil, please?",
      icon: "✏️",
    },
    {
      word: "Repeat",
      syllables: ["Re", "peat"],
      phonetic: "/rɪˈpiːt/",
      meaning: "আবার বলা / পুনরাবৃত্তি করা।",
      partOfSpeech: "Verb",
      example: "Can you repeat that, please? — Sure. I am saying it again.",
      icon: "🔁",
    },
    {
      word: "Of course / Sure",
      syllables: ["Of", "course"],
      phonetic: "/əv ˈkɔːrs/",
      meaning: "অবশ্যই / নিশ্চয়ই (সম্মতি প্রকাশে ব্যবহৃত)।",
      partOfSpeech: "Polite Response",
      example: "Of course. I will call you around 6:00.",
      icon: "✅",
    },
  ],
  vocabNotes: "'borrow' (ধার নেওয়া) vs 'lend' (ধার দেওয়া)-এর মধ্যে 'Can I borrow...?' রূপটি ফোকাস করুন।",

  patternTitle: "Request Starters & Matching Responses",
  patternSubtitle: "অনুরোধ করার ৩ রূপ ও 'হ্যাঁ/না' উত্তরের সঠিক জোড়া",
  patternLines: [
    "1) Can I + have/borrow + ... + please? ('Can I borrow your pen, please?')",
    "2) Can / Could you + tell/call/repeat + ... + please? ('Could you please call me this evening?')",
    "3) Saying Yes: 'Sure.' / 'Of course.' / 'Yes, please.' | Polite Refusal: 'Sorry, ...' + clear reason!",
  ],
  patternBangla:
    "অনুরোধ প্রত্যাখ্যান করার সময় কেবল 'No' না বলে 'Sorry, I have only one pen.' বা 'Sorry, but I am reading it now.' বলা উচিত।",
  patternTask: "Answer politely if your friend asks for your newspaper while you are reading it.",
  patternNotes: "মাইম গেম (Activity D: কথাহীন ইশারায় অনুরোধ) শ্রেণিতে ১ মিনিট খেলান।",

  sortSubtitle: "Positive Replies (Yes/Sure) vs Polite Refusals (Sorry)",
  sortIntroLine: "Sort each response from pages 44–45 into Agreeing vs Politely Refusing.",
  sortBangla: "সম্মতি জানানো উত্তর ও 'Sorry' বলে ভদ্রভাবে অসম্মতি জানানোর উত্তরগুলো আলাদা করো।",
  sortingGame: {
    cat1: { id: "agree", label: "Polite Agreement (সম্মতি)", icon: "✅", theme: "emerald" },
    cat2: { id: "refuse", label: "Polite Refusal (ভদ্র অসম্মতি)", icon: "🙏", theme: "amber" },
    items: [
      { id: "c3e-35-1", label: "Of course. I will make you one.", category: "agree", icon: "🍊" },
      { id: "c3e-35-2", label: "Sure. I am saying it again.", category: "agree", icon: "🔁" },
      { id: "c3e-35-3", label: "Yes, please. I will see you at the library.", category: "agree", icon: "📚" },
      { id: "c3e-35-4", label: "Sorry, this book is not for borrowing.", category: "refuse", icon: "📖" },
      { id: "c3e-35-5", label: "Sorry, but I am reading it now.", category: "refuse", icon: "📰" },
      { id: "c3e-35-6", label: "Sorry. I have only one pen.", category: "refuse", icon: "🖊️" },
    ],
  },
  sortNotes: "সবগুলো অসম্মতিসূচক বাক্যেই 'Sorry' শব্দটি প্রথমে এসেছে—তা লক্ষ করান।",

  speakSubtitle: "Activity D: Mime Guessing Game & Role-Play",
  speakLines: [
    "Use gestures (no speaking!) to show borrowing a pen, book, or khata while your partner guesses.",
  ],
  speakBangla: "অঙ্গভঙ্গি বা ইশারায় কলম/বই/খাতা চাওয়ার অভিনয় করো এবং সঙ্গী বাক্যটি বলুক।",
  debatePrompt: {
    question: "Why is it better to say 'Sorry, I have only one pen' instead of a plain 'No!'?",
    sideA: {
      title: "Kindness & Reason",
      points: [
        "Adding 'Sorry' keeps your friend happy even when you cannot share.",
        "Giving a true reason avoids misunderstandings.",
      ],
    },
    sideB: {
      title: "Polite Words Build Trust",
      points: [
        "'Excuse me', 'please', and 'Sure' make classroom life pleasant.",
        "Clear replies like 'at 6:00' or 'on Kachari road' truly help others.",
      ],
    },
  },
  speakNotes: "কাচারি রোডের পথ বলার ডায়ালগটি জোড়ায় অভিনয় করতে বলুন।",

  quizSubtitle: "Unit 3 Lesson 5: Making requests & responding — Quick Check",
  quiz: {
    question: "In Activity C, what is the proper response to 'Can you repeat that, please?'",
    options: [
      "Sorry, I have only one pen.",
      "Sure. I am saying it again.",
      "It's on Kachari road.",
      "Of course, I will make you one.",
    ],
    answer: "Sure. I am saying it again.",
    hint: "To repeat means to say something again.",
  },
  quizNotes: "কুইজ শেষে ওয়ার্কশিটের ক–ঘ বিভাগ খাতায় সম্পন্ন করতে দিন।",

  mcq: [
    {
      q: "According to page 44, where is Zainul Park located?",
      options: [
        "Near the river",
        "On Kachari road, next to the big playground",
        "Behind the library",
        "At Mohonpur school",
      ],
      answer: "On Kachari road, next to the big playground",
    },
    {
      q: "Why couldn't the student borrow the library book in Activity A?",
      options: [
        "The library was closed.",
        "Sorry, this book is not for borrowing.",
        "The book was lost.",
        "He had no pencil.",
      ],
      answer: "Sorry, this book is not for borrowing.",
    },
    {
      q: "What is the suitable reply to 'Can I borrow your pen, please?' in Activity C?",
      options: [
        "Sorry, but I am reading it now.",
        "Sorry. I have only one pen.",
        "Of course. I will make you one.",
        "It's on Kachari road.",
      ],
      answer: "Sorry. I have only one pen.",
    },
    {
      q: "Which phrase politely calls someone's attention before asking for directions?",
      options: ["Go away", "Repeat that", "Excuse me", "Never mind"],
      answer: "Excuse me",
    },
    {
      q: "What will the speaker do around 6:00 in Activity C?",
      options: [
        "Make orange juice",
        "Call this evening",
        "Read a newspaper",
        "Borrow a pencil",
      ],
      answer: "Call this evening",
    },
  ],
  fillInTheBlanks: [
    "1. Hi! Can I have an ________ juice, please? (orange)",
    "2. Excuse me. Can you tell me the ________ to the Zainul Park, please? (way)",
    "3. Could you please ________ me this evening? (call)",
    "4. Could I have a look at your ________? (newspaper)",
    "5. Yes, please. I will see you at the ________. (library)",
  ],
  matching: [
    { a: "Can I have an orange juice?", b: "Sorry. I have only one pen." },
    { a: "Can you tell me the way?", b: "Sure. I am saying it again." },
    { a: "Can you repeat that?", b: "Yes, please. See you at the library." },
    { a: "Can I borrow your pen?", b: "Of course. I will make you one." },
    { a: "Can we meet at the library?", b: "It's on Kachari road." },
  ],
  shortQuestions: [
    "1. How do you ask someone politely for a pencil and how can they reply?",
    "2. Write a suitable polite refusal for: 'Could I have a look at your newspaper?'",
  ],
});

const U3_L6_NUMBERS_71_90: SlideDeck = buildClass3EnglishGapDeck({
  id: "u3l6-numbers-71-90",
  unit: "Unit 3: Commands, Instructions, Requests and Numbers",
  lesson: "Lesson 6: Numbers 71-90",
  topic: "Counting 75 pens, 83 pencils, 90 markers, previous/next numbers & rearranging 71–90 (pp. 46–47)",
  thumbnailEmoji: "🖍️",
  themeAccent: "sky",

  subtitle1: "৭১ থেকে ৯০ পর্যন্ত সংখ্যা গণনা, পূর্ববর্তী-পরবর্তী সংখ্যা ও সাজিয়ে লেখা (পৃ. ৪৬–৪৭)",
  introLines: [
    "Look at page 46: 75 blue pens (7 tens + 5), 83 yellow pencils (8 tens + 3), and 90 red markers (9 tens)!",
    "Read and say all numbers cleanly from seventy-one (71) through ninety (90).",
    "On page 47, check basket number cards (15, 31, 50, 71, 89) and rearrange mixed cards 71 to 90 in rising order!",
  ],
  introBangla:
    "Unit 3 Lesson 6-এ শিক্ষার্থীরা ৭১ থেকে ৯০ সংখ্যা গণনা, পড়া ও লেখা, ৭২, ৮০, ৮৯, ৮৩, ৭৭ ও ৮৬-এর পূর্ব ও পরের সংখ্যা নির্ণয় এবং এলোমেলো ৭১–৯০ কার্ড সাজিয়ে লেখা (Rearrange) শিখবে।",
  introTask: "Read the 5 cards in the basket on page 47 in rising order (lowest to highest).",
  introNotes: "'eighty' ও 'ninety' বানানের মধ্যে ৭০ ('seventy'), ৮০ ('eighty') ও ৯০ ('ninety') কীভাবে গঠিত তা বোর্ডে দেখান।",
  introSteps: [
    "ধাপ ১: ১০-এর দল গুনে ৭৫ কলম, ৮৩ পেন্সিল ও ৯০ মার্কার স্পষ্ট করে দেখান।",
    "ধাপ ২: পৃষ্ঠা ৪৭-এর Activity F-এর ২০টি এলোমেলো কার্ড ৭১ থেকে ৯০ পর্যন্ত সাজিয়ে পড়ান।",
  ],

  readTitle: "Activity A–F: Counting, Missing Numbers & Rearrange",
  readSubtitle: "পাঠ্যবই পৃষ্ঠা ৪৬–৪৭: ৭১–৯০ গণনা ও ক্রমবিন্যাস",
  readLines: [
    "75 pens (seventy-five), 83 pencils (eighty-three), 90 red markers (ninety).",
    "Activity D boxes: (71) 72 (73) | (79) 80 (81) | (88) 89 (90) | (82) 83 (84) | (76) 77 (78) | (85) 86 (87).",
    "Basket cards (Activity E): 15 (fifteen), 31 (thirty-one), 50 (fifty), 71 (seventy-one), 89 (eighty-nine).",
    "Activity F rearranged order: 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90.",
  ],
  readBangla:
    "পৃষ্ঠা ৪৭-এর F বিভাগে এলোমেলো থাকা সংখ্যাগুলো (যেমন ৭১, ৭৪, ৮৬, ৭৮, ৭৭, ৮১...) ছোট থেকে বড় ক্রমে ৭১ থেকে ৯০ পর্যন্ত গুছিয়ে লিখতে হবে।",
  readNotes: "'eighty' বানানে 'eight + y' হয় ('eightty' নয়!) এবং 'ninety' বানানে 'nine + ty' (e বাদ যায় না!)—তা জানিয়ে দিন।",

  vocabSubtitle: "Key Number Words: seventy-five, eighty, eighty-three, ninety, rearrange",
  vocabLines: [
    "Notice: ninety keeps the 'e' from nine (n-i-n-e-t-y), while eighty adds just 'y' to eight.",
  ],
  vocabBangla: "৭১–৯০ সংখ্যার ইংরেজি বানান ও 'rearrange' শব্দের অর্থ শিখে নাও।",
  vocabulary: [
    {
      word: "Seventy-five",
      syllables: ["Sev", "en", "ty", "five"],
      phonetic: "75",
      meaning: "পঁচাত্তর (৭ দশ ৫ = ৭৫)।",
      partOfSpeech: "Cardinal Number",
      example: "We count 75 pens in groups of ten and five.",
      icon: "🖊️",
    },
    {
      word: "Eighty-three",
      syllables: ["Eigh", "ty", "three"],
      phonetic: "83",
      meaning: "তিরাশি (৮ দশ ৩ = ৮৩); 'eighty' বানানে e-i-g-h-t-y।",
      partOfSpeech: "Cardinal Number",
      example: "82 is before 83, and 84 is after 83.",
      icon: "✏️",
    },
    {
      word: "Ninety",
      syllables: ["Nine", "ty"],
      phonetic: "90",
      meaning: "নব্বই (৯ দশ = ৯০); 'ninety' বানানে e থাকে।",
      partOfSpeech: "Cardinal Number",
      example: "Ninety markers make 9 tens.",
      icon: "🖍️",
    },
    {
      word: "Rearrange",
      syllables: ["Re", "ar", "range"],
      phonetic: "/ˌriː.əˈreɪndʒ/",
      meaning: "এলোমেলো তথ্য বা সংখ্যা নতুন করে সঠিক ক্রমে সাজানো।",
      partOfSpeech: "Verb",
      example: "Rearrange the cards from 71 up to 90.",
      icon: "🗂️",
    },
  ],
  vocabNotes: "'75, 83, 90' ছাড়াও ৭৯ -> ৮০ এবং ৮৯ -> ৯০ রূপান্তর অনুশীলন করান।",

  patternTitle: "Crossing Tens: 79 -> 80 and 89 -> 90",
  patternSubtitle: "দশকের সীমা অতিক্রম ও ২০টি সংখ্যার ঊর্ধ্বক্রম",
  patternLines: [
    "Watch carefully when the ones digit reaches 9: 79 is followed by 80; 89 is followed by 90!",
    "In Activity D: 80 is between 79 and 81; 89 is between 88 and 90.",
    "Check ordering from Activity E basket: 15 < 31 < 50 < 71 < 89.",
  ],
  patternBangla:
    "৭৯-এর পরের সংখ্যা ৭০-এর ঘরে নয়, ৮০ (eighty)-এর ঘরে যায়; তেমনি ৮৯-এর পরের সংখ্যা ৯০ (ninety)।",
  patternTask: "Say the missing numbers aloud: 79, ___, 81 ... 88, ___, 90.",
  patternNotes: "শিক্ষার্থীরা যেন ৭২, ৭৭, ৮০, ৮৩, ৮৬, ৮৯—সব ৬টি বক্স নির্ভুল বলে।",

  sortSubtitle: "Sort Numbers into 71–80 vs 81–90",
  sortIntroLine: "Place each card into the 71–80 group or the 81–90 group.",
  sortBangla: "সত্তরের দশক (৭১–৮০) ও আশির দশক (৮১–৯০) আলাদা ঝুড়িতে সাজাও।",
  sortingGame: {
    cat1: { id: "g71_80", label: "Numbers 71 to 80", icon: "🖊️", theme: "emerald" },
    cat2: { id: "g81_90", label: "Numbers 81 to 90", icon: "🖍️", theme: "amber" },
    items: [
      { id: "c3e-36-1", label: "72 (between 71 and 73)", category: "g71_80", icon: "🔵" },
      { id: "c3e-36-2", label: "75 blue pens (seventy-five)", category: "g71_80", icon: "🖊️" },
      { id: "c3e-36-3", label: "80 (next after 79)", category: "g71_80", icon: "🎯" },
      { id: "c3e-36-4", label: "83 yellow pencils (eighty-three)", category: "g81_90", icon: "✏️" },
      { id: "c3e-36-5", label: "86 (between 85 and 87)", category: "g81_90", icon: "🟩" },
      { id: "c3e-36-6", label: "90 red markers (ninety)", category: "g81_90", icon: "🖍️" },
    ],
  },
  sortNotes: "৭১–৯০-এর মধ্যে ৯টি বনাম ১০টি করে গণনার অনুশীলন করান।",

  speakSubtitle: "Pairwork Number Builder & Card Pick",
  speakLines: [
    "In pairs, use 0–9 digit cards to build numbers from 71 to 90 and challenge your partner.",
  ],
  speakBangla: "দুটি কার্ড দিয়ে ৮০-র কাছাকাছি সংখ্যা তৈরি করে পরের ও আগের সংখ্যা বলো।",
  debatePrompt: {
    question: "How can you quickly sort the jumbled 71–90 cards in Activity F?",
    sideA: {
      title: "Sort by Tens First",
      points: [
        "Pick all numbers starting with 7 (71–79) first, then 80.",
        "Next place all numbers starting with 8 (81–89), ending with 90.",
      ],
    },
    sideB: {
      title: "Match Words & Spelling",
      points: [
        "Read aloud: seventy-four, eighty-six, eighty-nine.",
        "Check spelling of eighty and ninety carefully.",
      ],
    },
  },
  speakNotes: "শিক্ষার্থীদের পৃষ্ঠা ৪৭-এর Activity F-এর ক্রম খাতায় যাচাই করে দেখুন।",

  quizSubtitle: "Unit 3 Lesson 6: Numbers 71-90 — Quick Check",
  quiz: {
    question: "Which pair shows the correct previous and next numbers of 80?",
    options: ["78 and 82", "79 and 81", "69 and 89", "70 and 90"],
    answer: "79 and 81",
    hint: "80 - 1 = 79 and 80 + 1 = 81.",
  },
  quizNotes: "উত্তর যাচাই করে ক–ঘ বিভাগের ২০ নম্বরের ওয়ার্কশিট অনুশীলন করতে দিন।",

  mcq: [
    {
      q: "In Activity A (page 46), how many red markers are shown?",
      options: ["75", "83", "89", "90"],
      answer: "90",
    },
    {
      q: "Which spelling is right for 90?",
      options: ["ninty", "ninety", "nineteen", "ninteen"],
      answer: "ninety",
    },
    {
      q: "What are the previous and next numbers of 89?",
      options: ["87 and 91", "88 and 90", "79 and 90", "88 and 89"],
      answer: "88 and 90",
    },
    {
      q: "Which list of basket cards (page 47) is in correct ascending order?",
      options: [
        "15, 50, 31, 71, 89",
        "15, 31, 50, 71, 89",
        "89, 71, 50, 31, 15",
        "31, 15, 50, 89, 71",
      ],
      answer: "15, 31, 50, 71, 89",
    },
    {
      q: "Which number comes directly before 77?",
      options: ["75", "76", "78", "86"],
      answer: "76",
    },
  ],
  fillInTheBlanks: [
    "1. ______, 72, ______ (71, 73)",
    "2. ______, 83, ______ (82, 84)",
    "3. ______, 86, ______ (85, 87)",
    "4. Seventy-five in figures is ______. (75)",
    "5. Ninety in figures is ______. (90)",
  ],
  matching: [
    { a: "75", b: "between 85 and 87" },
    { a: "80", b: "ninety" },
    { a: "83", b: "seventy-five" },
    { a: "86", b: "between 79 and 81" },
    { a: "90", b: "eighty-three" },
  ],
  shortQuestions: [
    "1. Rearrange these numbers in ascending order: 86, 72, 90, 75, 81, 79, 88.",
    "2. Write in English words: 75, 83, 89, 90.",
  ],
});

export const CLASS3_ENGLISH_GAP_A_DECKS: Record<string, SlideDeck> = {
  [U2_L1_TALKING_WITH_FRIENDS.id]: U2_L1_TALKING_WITH_FRIENDS,
  [U2_L2_NUMBERS_31_50.id]: U2_L2_NUMBERS_31_50,
  [U2_L4_HAPPY_HOUSE.id]: U2_L4_HAPPY_HOUSE,
  [U2_L6_NUMBERS_51_70.id]: U2_L6_NUMBERS_51_70,
  [U3_L1_SIMPLE_COMMANDS.id]: U3_L1_SIMPLE_COMMANDS,
  [U3_L3_HELLO_HELLO.id]: U3_L3_HELLO_HELLO,
  [U3_L5_MAKING_REQUESTS.id]: U3_L5_MAKING_REQUESTS,
  [U3_L6_NUMBERS_71_90.id]: U3_L6_NUMBERS_71_90,
};
