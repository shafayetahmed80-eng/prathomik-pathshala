import type { SlideDeck } from "./slidesTypes";
import { buildClass3EnglishGapDeck } from "./slidesClass3EnglishShared";

// =========================================================================
// CLASS 3 ENGLISH FOR TODAY (NCTB 2026) — UNITS 4–7 GAP LESSONS (8 DECKS)
// Pages 48–60, 81–82, 93–96, 107–108
// =========================================================================

const U4_L1_MIDDLE_AE_E: SlideDeck = buildClass3EnglishGapDeck({
  id: "u4l1-middle-sounds-ae-e",
  unit: "Unit 4: Let's Play with Sounds and Numbers",
  lesson: "Lesson 1: Say the middle sounds /æ/ and /e/",
  topic: "CVC middle vowel sounds /æ/ (bag, mat, hat, cat) vs /e/ (pen, hen, red, net) & 'A den and a hen' (pp. 48–51)",
  thumbnailEmoji: "🐱",
  themeAccent: "sky",

  subtitle1: "মাঝখানের স্বরধ্বনি /æ/ (bag, cat) ও /e/ (pen, hen) উচ্চারণ এবং 'A den and a hen' ছড়া (পৃ. ৪৮–৫১)",
  introLines: [
    "Listen closely to the middle vowel sound in short CVC words: 'bag, mat, hat, cat' share /æ/!",
    "Now compare with 'pen, hen, red, net': these share the crisp middle sound /e/.",
    "Chant phrases together: 'a cat on a mat', 'a hat on a cat', 'a bag on a mat', and 'A den and a hen'.",
  ],
  introBangla:
    "Unit 4 Lesson 1-এ শিক্ষার্থীরা বাংলা 'অ্যা'-সদৃশ ইংরেজি স্বরধ্বনি /æ/ (bag, mat, hat, cat, man, pan, cap, happy, bad) এবং 'এ'-সদৃশ ধ্বনি /e/ (pen, hen, red, net, den, bed, pet, leg, ten, men) আলাদা করে শুনতে ও বলতে শিখবে।",
  introTask: "Listen to each pair (pen–pan, man–men, bag–mat, pen–ten, bed–cat) and say S (Same) or D (Different).",
  introNotes: "/æ/ উচ্চারণের সময় মুখ তুলনামূলক বেশি খোলে (cat, man) আর /e/ ধ্বনিতে কম খোলে (pen, men)—প্রত্যক্ষভাবে দেখান।",
  introSteps: [
    "ধাপ ১: 'bag -> /æ/ -> bag' এবং 'pen -> /e/ -> pen' ধাঁচে মাঝখানের ধ্বনি ভেঙে শোনান।",
    "ধাপ ২: পৃষ্ঠা ৫০-এর ছড়া 'A den and a hen' আবৃত্তি করে S/D জোড়া যাচাই করান।",
  ],

  readTitle: "Phonics Words, Phrases & 'A den and a hen'",
  readSubtitle: "পাঠ্যবই পৃষ্ঠা ৪৮–৫১: /æ/ ও /e/ ধ্বনির শব্দ, বাক্যাংশ ও ছড়া",
  readLines: [
    "Middle /æ/ words: bag, mat, hat, cat, can, man, happy, bad, pan, cap, fan.",
    "Middle /e/ words: pen, hen, red, net, den, bed, pet, leg, ten, men.",
    "Phrases (p. 49): 'a cat on a mat', 'a hat on a cat', 'a bag on a mat'.",
    "Rhyme (p. 50): 'A den and a hen / Ten men look into / A tiger's den. / They see no tiger, / But a fat red hen.'",
  ],
  readBangla:
    "পৃষ্ঠা ৫০-এ ছড়াটিতে দশ জন মানুষ বাঘের গুহায় (den) উঁকি দিয়ে কোনো বাঘ দেখতে পায় না, বরং দেখে একটি মোটা লাল মুরগি (fat red hen)। এখানে den, hen, ten, men, red শব্দে /e/ ধ্বনি ও fat শব্দে /æ/ ধ্বনি রয়েছে।",
  readNotes: "পৃষ্ঠা ৫১-এর বৃত্তের শব্দগুলো (cat, pen, man, bed, pan, ten, red, hen, hat, cap) /æ/-তে গোল দাগ ও /e/-তে নিচে দাগ দিয়ে অনুশীলন করান।",

  vocabSubtitle: "Minimal Pairs: cat–pen, man–men, pan–pen, den–hen",
  vocabLines: [
    "Changing only the middle vowel from 'a' (/æ/) to 'e' (/e/) creates two completely different words!",
  ],
  vocabBangla: "মাঝখানের মাত্র একটি বর্ণ ('a' বনাম 'e') বদলে শব্দের অর্থ কীভাবে বদলে যায় তা লক্ষ্য করো।",
  vocabulary: [
    {
      word: "Mat / Cat",
      syllables: ["Mat", "Cat"],
      phonetic: "/mæt/ • /kæt/",
      meaning: "মাদুর ও বিড়াল (মাঝখানে দীর্ঘ/খোলা /æ/ ধ্বনি)।",
      partOfSpeech: "Noun (/æ/ Sound)",
      example: "A cat on a mat.",
      icon: "🐱",
    },
    {
      word: "Pen / Pan",
      syllables: ["Pen", "Pan"],
      phonetic: "/pen/ • /pæn/",
      meaning: "কলম (/e/) ও কড়াই/তাওয়া (/æ/) — ভিন্ন মধ্যধ্বনির জোড়া।",
      partOfSpeech: "Minimal Pair",
      example: "pen and pan have Different (D) middle sounds.",
      icon: "🖊️",
    },
    {
      word: "Den / Hen",
      syllables: ["Den", "Hen"],
      phonetic: "/den/ • /hen/",
      meaning: "বন্য পশুর গুহা ও মুরগি (উভয়েই /e/ ধ্বনি)।",
      partOfSpeech: "Noun (/e/ Sound)",
      example: "They see no tiger, but a fat red hen in the den.",
      icon: "🐔",
    },
    {
      word: "Man / Men",
      syllables: ["Man", "Men"],
      phonetic: "/mæn/ • /men/",
      meaning: "একজন মানুষ (/æ/) ও একাধিক মানুষ (/e/)।",
      partOfSpeech: "Singular / Plural Pair",
      example: "One man looks in, ten men look into a den.",
      icon: "👥",
    },
  ],
  vocabNotes: "'pan vs pen' ও 'man vs men' বারবার উচ্চারণ করিয়ে কানে ধ্বনি-পার্থক্য ধরান।",

  patternTitle: "Activity G Sound Test: Same (S) vs Different (D)",
  patternSubtitle: "শব্দজোড়ার মধ্যধ্বনি এক (S) না ভিন্ন (D) তা যাচাই (পৃ. ৫০–৫১)",
  patternLines: [
    "1. pen — pan -> D (Different: /e/ vs /æ/)",
    "2. man — men -> D (/æ/ vs /e/) | 3. bag — mat -> S (Same: both /æ/)",
    "4. pen — ten -> S (Same: both /e/) | 5. bed — cat -> D (/e/ vs /æ/)",
  ],
  patternBangla:
    "Activity 3 (পৃ. ৫১): বৃত্তের শব্দগুলো থেকে /æ/ (cat, man, pan, hat, cap) এবং /e/ (pen, bed, ten, red, hen) আলাদা করতে হবে।",
  patternTask: "Circle the 5 words with /æ/ sound: cat, pen, man, bed, pan, ten, red, hen, hat, cap.",
  patternNotes: "দুটি সমান দল (৫টি /æ/ ও ৫টি /e/) যাচাই করে শিক্ষার্থীরা উত্তর মিলাতে পারবে।",

  sortSubtitle: "Sort Words by Middle Sound: /æ/ (cat) vs /e/ (pen)",
  sortIntroLine: "Group each textbook word under /æ/ (a) or /e/ (e).",
  sortBangla: "মাঝখানের ধ্বনি /æ/ (bag, cat, pan) এবং /e/ (pen, bed, ten) আলাদা বাক্সে রাখো।",
  sortingGame: {
    cat1: { id: "sound_ae", label: "Middle Sound /æ/ (bag, cat)", icon: "🐱", theme: "emerald" },
    cat2: { id: "sound_e", label: "Middle Sound /e/ (pen, hen)", icon: "🐔", theme: "amber" },
    items: [
      { id: "c3e-41-1", label: "bag, mat, hat, cat (/æ/)", category: "sound_ae", icon: "🎒" },
      { id: "c3e-41-2", label: "can, man, happy, bad (/æ/)", category: "sound_ae", icon: "😊" },
      { id: "c3e-41-3", label: "pan & cap (/æ/)", category: "sound_ae", icon: "🧢" },
      { id: "c3e-41-4", label: "pen, hen, red, net (/e/)", category: "sound_e", icon: "🖊️" },
      { id: "c3e-41-5", label: "den, bed, pet, leg (/e/)", category: "sound_e", icon: "🛏️" },
      { id: "c3e-41-6", label: "ten & men (/e/)", category: "sound_e", icon: "🔟" },
    ],
  },
  sortNotes: "'happy' শব্দটির প্রথম শ্বাসাঘাতেও /æ/ ধ্বনি রয়েছে তা পৃষ্ঠা ৫১ অনুযায়ী দেখান।",

  speakSubtitle: "Teacher–Student Chain Drill (Activity B, E & H)",
  speakLines: [
    "Teacher says 'bag', class breaks it to 'a (/æ/)', then repeats 'bag'; next try 'fan' and 'ten'!",
  ],
  speakBangla: "শিক্ষক বোর্ডে শব্দ লিখলে শিক্ষার্থীরা মাঝখানের ধ্বনি /æ/ না /e/ তা জোরে বলে শোনাবে।",
  debatePrompt: {
    question: "Why must we hear the difference between /æ/ (man, pan) and /e/ (men, pen)?",
    sideA: {
      title: "Correct Meaning",
      points: [
        "'A man' is one person while 'ten men' are plural people.",
        "'A pen' writes words while 'a pan' cooks food.",
      ],
    },
    sideB: {
      title: "Clear Pronunciation",
      points: [
        "Practising minimal pairs sharpens English listening.",
        "Chanting 'A den and a hen' makes speaking smooth and rhythmic.",
      ],
    },
  },
  speakNotes: "শিক্ষার্থীরা যেন /æ/ ও /e/ গুলিয়ে না ফেলে তা কানের অনুশীলনে ঝালাই করুন।",

  quizSubtitle: "Unit 4 Lesson 1: Middle sounds /æ/ and /e/ — Quick Check",
  quiz: {
    question: "Which pair of words has the SAME middle vowel sound?",
    options: ["pen — pan", "man — men", "bag — mat", "bed — cat"],
    answer: "bag — mat",
    hint: "'bag' and 'mat' both have the middle /æ/ sound; all others differ (/e/ vs /æ/).",
  },
  quizNotes: "কুইজ শেষে ওয়ার্কশিটে S/D ও শব্দ বিভাজন অনুশীলন করান।",

  mcq: [
    {
      q: "Which group of words has ONLY the middle sound /æ/?",
      options: [
        "pen, hen, red, net",
        "bag, mat, hat, cat",
        "bed, ten, men, den",
        "leg, pet, hat, cap",
      ],
      answer: "bag, mat, hat, cat",
    },
    {
      q: "In Activity G (page 50), what do we write for the pair 'man — men'?",
      options: ["S (same)", "D (different)", "N (none)", "M (middle)"],
      answer: "D (different)",
    },
    {
      q: "In the rhyme 'A den and a hen', who looks into a tiger's den?",
      options: ["A cat", "Ten men", "Four hens", "A hat"],
      answer: "Ten men",
    },
    {
      q: "What do the ten men actually see inside the den?",
      options: ["A big tiger", "A fat red hen", "A black bag", "A brown pan"],
      answer: "A fat red hen",
    },
    {
      q: "Which word from page 51 has the middle sound /e/?",
      options: ["cap", "pan", "bed", "cat"],
      answer: "bed",
    },
  ],
  fillInTheBlanks: [
    "1. A ________ on a mat. (cat / bag)",
    "2. A ________ on a cat. (hat)",
    "3. Ten men look into a tiger's ________. (den)",
    "4. They see no tiger, but a fat ________ hen. (red)",
    "5. 'pen' and 'ten' have the ________ (Same / Different) middle sound. (Same)",
  ],
  matching: [
    { a: "bag, mat, hat, cat", b: "Different middle sounds (D)" },
    { a: "pen, hen, red, net", b: "Same middle sound /e/ (S)" },
    { a: "pen — ten", b: "middle sound /æ/" },
    { a: "man — men", b: "No tiger, fat red hen inside" },
    { a: "A tiger's den", b: "middle sound /e/" },
  ],
  shortQuestions: [
    "1. Write 4 words with the middle /æ/ sound and 4 words with the middle /e/ sound.",
    "2. Write S (Same) or D (Different) for: (a) pen — pan, (b) bag — mat, (c) bed — cat.",
  ],
});

const U4_L2_MIDDLE_I: SlideDeck = buildClass3EnglishGapDeck({
  id: "u4l2-middle-sounds-i",
  unit: "Unit 4: Let's Play with Sounds and Numbers",
  lesson: "Lesson 2: Say the middle sounds /ɪ/ and /i:/",
  topic: "Short /ɪ/ (tin, pin, hill, pill) vs long /i:/ (bean, sleep, sheep, feed) & minimal pairs (pp. 52–53)",
  thumbnailEmoji: "🐑",
  themeAccent: "sky",

  subtitle1: "হ্রস্ব /ɪ/ (tin, pin, hill) বনাম দীর্ঘ /i:/ (bean, sleep, sheep) ধ্বনির পার্থক্য (পৃ. ৫২–৫৩)",
  introLines: [
    "Short /ɪ/ sounds quick and crisp: 'tin, pin, hill, pill, bin, ship, nil, fill, slip, fin'.",
    "Long /i:/ (often spelled 'ea' or 'ee') stretches longer: 'bean, sleep, sheep, feed, steel, heat'.",
    "Listen to minimal pairs on page 53: 'slip vs sleep', 'still vs steel', 'bean vs bin', 'ship vs sheep', 'hit vs heat'!",
  ],
  introBangla:
    "Unit 4 Lesson 2-এ শিক্ষার্থীরা বাংলা 'হ্রস্ব ই'-এর মতো দ্রুত /ɪ/ ধ্বনি এবং 'দীর্ঘ ঈ'-এর মতো টেনে পড়া /i:/ (ea, ee) ধ্বনি চিনে পাতা ৫৩-এর ৬টি শব্দজোড়ার মধ্যে কোনগুলো Same (S) ও কোনগুলো Different (D) তা নির্ণয় করবে।",
  introTask: "Compare loudly: 'ship' (জাহাজ, হ্রস্ব /ɪ/) vs 'sheep' (ভেড়া, দীর্ঘ /i:/).",
  introNotes: "জোড়াগুলোতে কেবল 'bin — fin' (পৃ. ৫৩ নং ৬) হলো Same (/ɪ/), বাকি ১–৫ সব Different!",
  introSteps: [
    "ধাপ ১: ছবি সহ 'tin, pin, hill, pill' (হ্রস্ব /ɪ/) এবং 'bean, sleep, sheep, feed' (দীর্ঘ /i:/) পড়ে শোনান।",
    "ধাপ ২: 'ea' ও 'ee' যুক্ত হলে ধ্বনি টেনে /i:/ হয় তা দেখিয়ে দিন।",
  ],

  readTitle: "Activity A–G: /ɪ/ vs /i:/ Words & Pair Test",
  readSubtitle: "পাঠ্যবই পৃষ্ঠা ৫২–৫৩: হ্রস্ব ও দীর্ঘ ই-কারের ধ্বনি এবং জোড়া যাচাই",
  readLines: [
    "Activity A (/ɪ/ short): tin, pin, hill, pill | Practice box: nil, fill, ship, slip.",
    "Activity D (/i:/ long): bean, sleep, sheep, feed | Pair list: steel, heat.",
    "Activity F pairs: 1. slip — sleep (D), 2. still — steel (D), 3. bean — bin (D), 4. ship — sheep (D), 5. hit — heat (D), 6. bin — fin (S!).",
    "Let's practise (p. 53): Circle /i/ -> nil, fill, tin, ship, slip | Underline /i:/ -> feed, sheep, bean.",
  ],
  readBangla:
    "লক্ষ্য করো পৃষ্ঠা ৫৩-এর F অংশের ৬টি জোড়ার মধ্যে প্রথম ৫টিতে হ্রস্ব /ɪ/ ও দীর্ঘ /i:/ থাকায় সেগুলো Different (D); কেবল ৬ নং জোড়া 'bin — fin'-এ দুটির মধ্যধ্বনিই হ্রস্ব /ɪ/ হওয়ায় সেটি Same (S)।",
  readNotes: "'slip' (পিছলে যাওয়া) বনাম 'sleep' (ঘুমানো) অর্থের পার্থক্যও ছোটদের জানান।",

  vocabSubtitle: "Minimal Pair Words: ship–sheep, hit–heat, still–steel, slip–sleep",
  vocabLines: [
    "Stretching the vowel changes both sound length and meaning!",
  ],
  vocabBangla: "একটি টেনে পড়ার ফলে শব্দের অর্থ কীভাবে বদলে যায় তা জেনে নাও।",
  vocabulary: [
    {
      word: "Tin / Pin",
      syllables: ["Tin", "Pin"],
      phonetic: "/tɪn/ • /pɪn/",
      meaning: "টিন (ধাতব পাত) ও আলপিন — দ্রুত হ্রস্ব /ɪ/ ধ্বনি।",
      partOfSpeech: "Noun (/ɪ/)",
      example: "The pin is on the tin.",
      icon: "📌",
    },
    {
      word: "Bean / Bin",
      syllables: ["Bean", "Bin"],
      phonetic: "/biːn/ • /bɪn/",
      meaning: "শিম (/i:/ দীর্ঘ) ও ময়লার ঝুড়ি (/ɪ/ হ্রস্ব)।",
      partOfSpeech: "Minimal Pair",
      example: "Bean has long 'ea' (/i:/), bin has short 'i' (/ɪ/).",
      icon: "🫘",
    },
    {
      word: "Sheep / Ship",
      syllables: ["Sheep", "Ship"],
      phonetic: "/ʃiːp/ • /ʃɪp/",
      meaning: "ভেড়া (/i:/ দীর্ঘ ee) ও জাহাজ (/ɪ/ হ্রস্ব i)।",
      partOfSpeech: "Minimal Pair",
      example: "A sheep does not sail a ship alone.",
      icon: "🐑",
    },
    {
      word: "Feed / Sleep",
      syllables: ["Feed", "Sleep"],
      phonetic: "/fiːd/ • /sliːp/",
      meaning: "খাওয়ানো ও ঘুমানো (উভয়েই দীর্ঘ 'ee' -> /i:/)।",
      partOfSpeech: "Verb (/i:/)",
      example: "A boy feeds birds before his little sister goes to sleep.",
      icon: "🕊️",
    },
  ],
  vocabNotes: "'hit' (আঘাত করা) বনাম 'heat' (তাপ)—উচ্চারণের সময়কাল হাতের ইশারায় (ছোট বনাম লম্বা) দেখান।",

  patternTitle: "Spelling Clues: 'i' (/ɪ/) vs 'ee / ea' (/i:/)",
  patternSubtitle: "বানানের সংকেত: একা i দিলে হ্রস্ব /ɪ/, আর ee বা ea থাকলে দীর্ঘ /i:/",
  patternLines: [
    "Single 'i' in CVC words -> short /ɪ/: tin, pin, hill, pill, bin, fin, ship, slip, hit, nil, fill.",
    "Vowel team 'ee' -> long /i:/: sleep, sheep, feed, steel.",
    "Vowel team 'ea' -> long /i:/: bean, heat.",
  ],
  patternBangla:
    "সহজ নিয়ম: ইংরেজি ছোট শব্দে মাঝখানে 'ee' বা 'ea' দেখলে দীর্ঘস্বর /i:/ হবে, আর শুধু 'i' থাকলে হ্রস্বস্বর /ɪ/ হবে।",
  patternTask: "Sort these 8 words aloud: feed, nil, fill, sheep, tin, ship, slip, bean.",
  patternNotes: "পৃষ্ঠা ৫৩-এর বৃত্তে থাকা ৮টি শব্দে ৫টি /ɪ/ এবং ৩টি /i:/ রয়েছে তা যাচাই করান।",

  sortSubtitle: "Short /ɪ/ ('i') vs Long /i:/ ('ee', 'ea')",
  sortIntroLine: "Place short /ɪ/ words on the left and long /i:/ words on the right.",
  sortBangla: "হ্রস্ব /ɪ/ যুক্ত শব্দ এবং দীর্ঘ /i:/ ('ee' / 'ea') যুক্ত শব্দগুলো আলাদা করো।",
  sortingGame: {
    cat1: { id: "short_i", label: "Short /ɪ/ (tin, pin, hill)", icon: "📌", theme: "emerald" },
    cat2: { id: "long_ii", label: "Long /i:/ (bean, sheep, feed)", icon: "🐑", theme: "amber" },
    items: [
      { id: "c3e-42-1", label: "tin, pin, hill, pill (/ɪ/)", category: "short_i", icon: "📌" },
      { id: "c3e-42-2", label: "nil, fill, slip, still (/ɪ/)", category: "short_i", icon: "💧" },
      { id: "c3e-42-3", label: "bin, fin, ship, hit (/ɪ/)", category: "short_i", icon: "🚢" },
      { id: "c3e-42-4", label: "bean & heat ('ea' /i:/)", category: "long_ii", icon: "🫘" },
      { id: "c3e-42-5", label: "sleep, sheep, feed ('ee' /i:/)", category: "long_ii", icon: "🐑" },
      { id: "c3e-42-6", label: "steel ('ee' long /i:/)", category: "long_ii", icon: "🔩" },
    ],
  },
  sortNotes: "'fill' এবং 'pill'-এ শেষে দ্বৈত ll থাকলেও স্বরধ্বনি হ্রস্ব /ɪ/ থাকে—তা মনে করিয়ে দিন।",

  speakSubtitle: "Audio Mirror Drill: Teacher Word -> Middle Sound",
  speakLines: [
    "Teacher says 'pin' -> Class calls '/ɪ/' | Teacher says 'bean' -> Class calls 'ea /i:/'!",
  ],
  speakBangla: "শিক্ষক বা সঙ্গী শব্দ বললে মাঝখানের স্বরধ্বনি দ্রুত না দীর্ঘ তা ধরে উত্তর দাও।",
  debatePrompt: {
    question: "Why can confusing short /ɪ/ with long /i:/ cause funny mistakes when speaking?",
    sideA: {
      title: "Picture Examples",
      points: [
        "Calling a 'sheep' a 'ship' makes a woolly animal sound like a boat!",
        "Saying 'slip' instead of 'sleep' turns resting in bed into falling!",
      ],
    },
    sideB: {
      title: "Clear Vowel Teams",
      points: [
        "Two letters ('ee', 'ea') remind us to stretch the /i:/ sound.",
        "Single 'i' reminds us to keep it quick and short.",
      ],
    },
  },
  speakNotes: "সকল শিক্ষার্থী যেন 'bin — fin' (Same) আলাদা করতে পারে।",

  quizSubtitle: "Unit 4 Lesson 2: Middle sounds /ɪ/ and /i:/ — Quick Check",
  quiz: {
    question: "Which pair from Activity F (page 53) has the SAME middle vowel sound?",
    options: ["slip — sleep", "still — steel", "bean — bin", "bin — fin"],
    answer: "bin — fin",
    hint: "'bin' and 'fin' both use the short /ɪ/ sound.",
  },
  quizNotes: "কুইজের পর ২০ নম্বরের ওয়ার্কশিটে S/D ও শব্দ বিভাজন সম্পন্ন করতে দিন।",

  mcq: [
    {
      q: "Which of these words has the LONG vowel sound /i:/?",
      options: ["tin", "hill", "bean", "pill"],
      answer: "bean",
    },
    {
      q: "In Activity F (p. 53), what is the correct label for 'ship — sheep'?",
      options: ["S (Same)", "D (Different)", "Short", "Plural"],
      answer: "D (Different)",
    },
    {
      q: "Which group contains ONLY short /ɪ/ words from page 53?",
      options: [
        "feed, sheep, bean",
        "nil, fill, tin, ship, slip",
        "sleep, pill, feed",
        "steel, hill, heat",
      ],
      answer: "nil, fill, tin, ship, slip",
    },
    {
      q: "What two vowel spellings commonly make the long /i:/ sound in Lesson 2?",
      options: ["oa and ou", "ee and ea", "ai and ay", "ar and ur"],
      answer: "ee and ea",
    },
    {
      q: "Which word pairs with 'hit' in Activity F to show /ɪ/ vs /i:/?",
      options: ["hat", "hot", "heat", "hut"],
      answer: "heat",
    },
  ],
  fillInTheBlanks: [
    "1. 'tin' and 'pin' have the short middle sound ________. (/ɪ/)",
    "2. 'bean' and 'feed' have the long middle sound ________. (/i:/)",
    "3. 'still — steel' has ________ (Same / Different) middle sounds. (Different)",
    "4. 'bin — fin' has the ________ (Same / Different) middle sound. (Same)",
    "5. A big ________ (sheep / ship) sails on the sea. (ship)",
  ],
  matching: [
    { a: "tin, pin, hill", b: "long /i:/ written with ea" },
    { a: "sleep, sheep, feed", b: "Same short /ɪ/ pair (S)" },
    { a: "bean, heat", b: "short /ɪ/ middle sound" },
    { a: "bin — fin", b: "Different sounds (D): /ɪ/ vs /i:/" },
    { a: "ship — sheep", b: "long /i:/ written with ee" },
  ],
  shortQuestions: [
    "1. From page 53 ('feed, nil, fill, sheep, tin, ship, slip, bean'), list the 3 words with /i:/ and 5 words with /ɪ/.",
    "2. Write S or D for: (a) slip — sleep, (b) hit — heat, (c) bin — fin.",
  ],
});

const U4_L3_ROW_YOUR_BOAT: SlideDeck = buildClass3EnglishGapDeck({
  id: "u4l3-row-your-boat",
  unit: "Unit 4: Let's Play with Sounds and Numbers",
  lesson: "Lesson 3: Rhyme — Row, Row, Row Your Boat",
  topic: "4-stanza boat rhyme (crocodile/shriek, polar bear/shiver, lion/roar) & 6 vocabulary meanings (pp. 54–55)",
  thumbnailEmoji: "🚣",
  themeAccent: "sky",

  subtitle1: "নৌকা বাওয়ার ছড়া 'Row, Row, Row Your Boat', ৩ প্রাণী ও ৬টি শব্দার্থ (পৃ. ৫৪–৫৫)",
  introLines: [
    "Let's row down the stream, up the creek, down the river, and to the shore!",
    "Watch out for the three wild animals in Activity A: Crocodile, Polar bear, and Lion!",
    "When you hear each animal name in the rhyme (Activity B), clap three times and act it out: shriek, shiver, roar!",
  ],
  introBangla:
    "Unit 4 Lesson 3-এ শিক্ষার্থীরা ৪ স্তবকের আনন্দময় ছড়া 'Row, Row, Row Your Boat' তাল-লয়ের সাথে পড়বে, তিনটি প্রাণীর (Crocodile, Polar bear, Lion) আচরণ (shriek, shiver, roar) এবং পৃষ্ঠা ৫৫-এর ৬টি শব্দার্থ শিখবে।",
  introTask: "Match the sound to the animal: Crocodile -> ______, Polar bear -> ______, Lion -> ______.",
  introNotes: "তিনটি প্রাণী এলে তিনবার হাততালি (Activity B) দেওয়ার খেলা শ্রেণিতে আনন্দ তৈরি করবে।",
  introSteps: [
    "ধাপ ১: 'Row, row, row your boat' ছড়ার ৪ স্তবক সুরে সুরে আবৃত্তি করান।",
    "ধাপ ২: পৃষ্ঠা ৫৫-এর Vocabulary টেবিলের ৬টি শব্দের ইংরেজি অর্থ অনুশীলন করান।",
  ],

  readTitle: "Full Rhyme & Activity A Animal Matches",
  readSubtitle: "পাঠ্যবই পৃষ্ঠা ৫৪–৫৫: সম্পূর্ণ ৪ স্তবকের ছড়া ও শব্দার্থ",
  readLines: [
    "Stanza 1: Row, row, row your boat / Gently down the stream / Merrily, merrily, merrily, merrily / Life is but a dream.",
    "Stanza 2: Row, row, row your boat / Gently up the creek. / If you see a crocodile / Don't forget to shriek!",
    "Stanza 3: Row, row, row your boat / Gently down the river. / If you see a polar bear / Don't forget to shiver!",
    "Stanza 4: Row, row, row your boat / Gently to the shore / If you see a lion there / Don't forget to roar!",
  ],
  readBangla:
    "বইঠা বেয়ে শান্ত নদীর ধারা (stream), খাঁড়ি (creek), নদী (river) ও তীরে (shore) পৌঁছাতে হয়। কুমির (crocodile) দেখলে চিৎকার (shriek), মেরু ভালুক (polar bear) দেখলে শীতে কাঁপা (shiver) ও সিংহ (lion) দেখলে গর্জন (roar) করার মজার অভিনয় আছে ছড়ায়।",
  readNotes: "পৃষ্ঠা ৫৫-এর 'Do you have a similar rhyme in your own language?' অনুযায়ী বাংলার নৌকা বাওয়া বা মাঝির ছড়া শুনতে পারেন।",

  vocabSubtitle: "Page 55 Vocabulary Box: stream, merrily, creek, shiver, shriek, shore",
  vocabLines: [
    "All definitions below match the exact Vocabulary table on page 55.",
  ],
  vocabBangla: "পৃষ্ঠা ৫৫-এর নীল-সোনালি ছকের ৬টি শব্দ ও ইংরেজি ব্যাখ্যা ভালোভাবে শিখে নাও।",
  vocabulary: [
    {
      word: "Stream & Creek",
      syllables: ["Stream", "Creek"],
      phonetic: "/striːm/ • /kriːk/",
      meaning: "stream = ছোট নদী (small river); creek = খাঁড়ি বা ছোট উপসাগর (bay)।",
      partOfSpeech: "Noun",
      example: "Row your boat gently down the stream and up the creek.",
      icon: "🌊",
    },
    {
      word: "Merrily",
      syllables: ["Mer", "ri", "ly"],
      phonetic: "/ˈmer.əl.i/",
      meaning: "আনন্দে বা খুশিতে (happily)।",
      partOfSpeech: "Adverb",
      example: "Merrily, merrily, merrily, merrily, Life is but a dream.",
      icon: "🎶",
    },
    {
      word: "Shriek",
      syllables: ["Shriek"],
      phonetic: "/ʃriːk/",
      meaning: "তীব্র চিৎকার (a loud high shout) — কুমির দেখলে।",
      partOfSpeech: "Verb / Noun",
      example: "If you see a crocodile, don't forget to shriek.",
      icon: "🐊",
    },
    {
      word: "Shiver & Shore",
      syllables: ["Shiv", "er", "Shore"],
      phonetic: "/ˈʃɪv.ər/ • /ʃɔːr/",
      meaning: "shiver = ঠান্ডায় কাঁপা (to shake in cold); shore = নদী বা সাগরের তীর (land bordering sea/river)।",
      partOfSpeech: "Verb & Noun",
      example: "Polar bears live in snow (shiver); the boat reaches the shore.",
      icon: "🐻‍❄️",
    },
  ],
  vocabNotes: "ছড়ায় ধন্যবাদসূচক অন্ত্যমিল (Rhyming pairs): stream–dream, creek–shriek, river–shiver, shore–roar!",

  patternTitle: "Rhyming Pairs & Water Places Journey",
  patternSubtitle: "ছড়ার ৪টি অন্ত্যমিল (Rhyming Pairs) ও পানির ৪ পথ",
  patternLines: [
    "Pair 1: stream <-> dream (Stanza 1) | Pair 2: creek <-> shriek (Stanza 2).",
    "Pair 3: river <-> shiver (Stanza 3) | Pair 4: shore <-> roar (Stanza 4).",
    "Animal clues: Crocodile lives in creeks/rivers; Polar bear lives in snowy ice (shiver); Lion is on land/shore (roar).",
  ],
  patternBangla:
    "খেয়াল করো মেরু অঞ্চলের সাদা মেরু ভালুকের সাথে শীতে কাঁপা (shiver) আর উপকূলের ডাঙায় থাকা সিংহের সাথে গর্জন (roar) সুন্দরভাবে মিলিয়ে ছড়াটি লেখা হয়েছে।",
  patternTask: "Recite the rhyming pairs without looking: stream/___, creek/___, river/___, shore/___.",
  patternNotes: "শ্রেণিতে চারটি স্তবকে ৪ দল ভাগ করে রিলে আবৃত্তি করান।",

  sortSubtitle: "Water & Land Places vs Animal Sounds / Actions",
  sortIntroLine: "Separate places from the rhyme and animal actions/vocabulary definitions.",
  sortBangla: "ছড়ার জলপথ ও তীরের নাম এবং প্রাণীর প্রতিক্রিয়াগুলো আলাদা ঝুড়িতে রাখো।",
  sortingGame: {
    cat1: { id: "places", label: "Water & Land Places (স্থান)", icon: "⛵", theme: "emerald" },
    cat2: { id: "actions", label: "Feelings, Sounds & Actions", icon: "🦁", theme: "amber" },
    items: [
      { id: "c3e-43-1", label: "stream — small river", category: "places", icon: "🏞️" },
      { id: "c3e-43-2", label: "creek — bay / small inlet", category: "places", icon: "🌊" },
      { id: "c3e-43-3", label: "shore — land bordering sea/river", category: "places", icon: "🏖️" },
      { id: "c3e-43-4", label: "merrily — happily", category: "actions", icon: "😊" },
      { id: "c3e-43-5", label: "shriek — loud high shout (crocodile)", category: "actions", icon: "🐊" },
      { id: "c3e-43-6", label: "shiver (polar bear) & roar (lion)", category: "actions", icon: "🦁" },
    ],
  },
  sortNotes: "অর্থগুলো যেন একদম পৃষ্ঠা ৫৫-এর Vocabulary বক্স অনুযায়ী মুখস্থ থাকে।",

  speakSubtitle: "Group Singing with 3 Claps on Every Animal (Activity B & D)",
  speakLines: [
    "Sing together and clap 3 times each time you hear 'crocodile', 'polar bear', or 'lion'!",
  ],
  speakBangla: "দলে দলে ছড়াটি গাও এবং প্রাণীর নাম শুনলেই ৩ বার হাততালি দাও; চাইলে বাংলার নদী-নৌকার ছড়াও শোনাও।",
  debatePrompt: {
    question: "Why do action rhymes help us learn new vocabulary like 'creek', 'shriek', and 'shiver'?",
    sideA: {
      title: "Clapping & Acting",
      points: [
        "Shivering with our shoulders shows what 'to shake in cold' means.",
        "Clapping 3 times trains us to listen closely for keywords.",
      ],
    },
    sideB: {
      title: "Memorable Rhymes",
      points: [
        "Words like 'creek / shriek' and 'river / shiver' stick together.",
        "Connecting Bangladeshi rivers with rhymes makes English joyful.",
      ],
    },
  },
  speakNotes: "বাংলার 'আয় আয় চাঁদ মামা' বা মাঝির নৌকা বাওয়ার গানের সাথে তুলনা করতে দিন (Activity D)।",

  quizSubtitle: "Unit 4 Lesson 3: Row, Row, Row Your Boat — Quick Check",
  quiz: {
    question: "According to the Vocabulary table on page 55, what does 'shiver' mean?",
    options: ["small river", "to shake in cold", "a loud high shout", "happily"],
    answer: "to shake in cold",
    hint: "We shiver when we see a polar bear in snow and cold.",
  },
  quizNotes: "কুইজ শেষে ওয়ার্কশিটের শব্দার্থ ও শূন্যস্থান খাতায় লিখতে দিন।",

  mcq: [
    {
      q: "Which animal do we meet 'up the creek' in Stanza 2?",
      options: ["Lion", "Polar bear", "Crocodile", "Tiger"],
      answer: "Crocodile",
    },
    {
      q: "What does the word 'merrily' mean in the page 55 Vocabulary box?",
      options: ["slowly", "happily", "loudly", "sadly"],
      answer: "happily",
    },
    {
      q: "What does 'shore' mean in Lesson 3?",
      options: [
        "to shake in cold",
        "land bordering sea/river",
        "small river",
        "happily",
      ],
      answer: "land bordering sea/river",
    },
    {
      q: "Which action matches the Lion in Stanza 4?",
      options: ["shriek", "shiver", "roar", "sleep"],
      answer: "roar",
    },
    {
      q: "How many times should students clap when hearing an animal name in Activity B?",
      options: ["Two times", "Three times", "Four times", "Five times"],
      answer: "Three times",
    },
  ],
  fillInTheBlanks: [
    "1. Gently down the ________; Life is but a dream. (stream)",
    "2. If you see a crocodile, don't forget to ________. (shriek)",
    "3. If you see a polar bear, don't forget to ________. (shiver)",
    "4. Gently to the ________; If you see a lion there. (shore)",
    "5. A 'creek' means a ________. (bay)",
  ],
  matching: [
    { a: "stream", b: "to shake in cold" },
    { a: "merrily", b: "a loud high shout" },
    { a: "creek", b: "small river" },
    { a: "shiver", b: "happily" },
    { a: "shriek", b: "bay" },
  ],
  shortQuestions: [
    "1. Write the meanings of: (a) stream, (b) merrily, (c) shore.",
    "2. Complete the animal pairs in the rhyme: Crocodile -> ___, Polar bear -> ___, Lion -> ___.",
  ],
});

const U4_L4_MIDDLE_A_U: SlideDeck = buildClass3EnglishGapDeck({
  id: "u4l4-middle-sounds-a-u",
  unit: "Unit 4: Let's Play with Sounds and Numbers",
  lesson: "Lesson 4: Say the middle sounds /ɑː/ and /ʌ/",
  topic: "Long /ɑː/ (cart, heart, bard, card, barn, start) vs short /ʌ/ (cut, hut, bud, hush, bun, mug, jug, nut, shut) (pp. 56–58)",
  thumbnailEmoji: "🛒",
  themeAccent: "sky",

  subtitle1: "দীর্ঘ স্বরধ্বনি /ɑː/ (cart, heart, card) এবং হ্রস্ব ধ্বনি /ʌ/ (cut, hut, bud) অনুশীলন (পৃ. ৫৬–৫৮)",
  introLines: [
    "Stretch the open back /ɑː/ sound: 'cart, heart, bard, card, hard, barn, start, part, far, mart'.",
    "Keep the short /ʌ/ crisp and brief: 'cut, hut, bud, hush, bun, mug, jug, tub, nut, shut'.",
    "Notice spelling: 'a' before 'r' (ar) or 'ear' in 'heart' makes long /ɑː/, while single 'u' in CVC words makes short /ʌ/!",
  ],
  introBangla:
    "Unit 4 Lesson 4-এ শিক্ষার্থীরা দীর্ঘ স্বরধ্বনি /ɑː/ (আ-কার টেনে বলা: cart, heart, bard, card, barn) এবং হ্রস্ব ধ্বনি /ʌ/ (ছোট 'আ': cut, hut, bud, hush, bun, mug, jug) আলাদা করতে ও পৃষ্ঠা ৫৭-এর বাক্য পড়তে শিখবে।",
  introTask: "Compare the pair on page 58 picture: 'barn' (/ɑː/) vs 'bun' (/ʌ/).",
  introNotes: "'card' ও 'cut', 'heart' ও 'hut', 'bard' ও 'bud', 'barn' ও 'bun' পাশাপাশি বলে মুখের খোলার পার্থক্য দেখান।",
  introSteps: [
    "ধাপ ১: 'cart, heart, bard, card' (/ɑː/) এবং 'cut, hut, bud, hush' (/ʌ/) উচ্চারণ অনুশীলন করান।",
    "ধাপ ২: পৃষ্ঠা ৫৭-এর ৫টি বাক্য ('The bard sings.', 'The flower is in bud.') অর্থসহ পড়ান।",
  ],

  readTitle: "Activity A–G & Sentences: /ɑː/ vs /ʌ/",
  readSubtitle: "পাঠ্যবই পৃষ্ঠা ৫৬–৫৮: ধ্বনি, ছবি-বাক্য ও জোড়া যাচাই",
  readLines: [
    "Long /ɑː/ words: cart, heart, bard, card, hard, barn, start, part, far, mart.",
    "Short /ʌ/ words: cut, hut, bud, hush, bun, mug, jug, tub, nut, shut.",
    "Activity E Sentences (p. 57): 'The bard sings.' / 'The flower is in bud.' / 'The cut in his finger is bad.' / 'They live in a hut.' / 'Show me your ID card.'",
    "Activity F pairs (p. 58): 1. heart — hut (D), 2. bud — bun (S), 3. cut — cart (D), 4. mug — jug (S), 5. bard — bud (D), 6. barn — bun (D).",
  ],
  readBangla:
    "পৃষ্ঠা ৫৮-এর F অংশে ৬টি শব্দজোড়ার মধ্যে শুধু 'bud — bun' (উভয় /ʌ/) এবং 'mug — jug' (উভয় /ʌ/) হলো Same (S); বাকি ৪টি জোড়া (heart–hut, cut–cart, bard–bud, barn–bun) হলো Different (D)।",
  readNotes: "পৃষ্ঠা ৫৮ Let's practise-এ ৮টি শব্দের (start, part, nut, cut, shut, far, mart, cart) মধ্যে ৫টি /ɑː/ এবং ৩টি /ʌ/ রয়েছে।",

  vocabSubtitle: "Key Lesson Words: cart, heart, bard, cut, hut, bud, barn, bun",
  vocabLines: [
    "Learn exact meanings of 'bard', 'bud', 'barn', and 'bun' from page 56–58 pictures.",
  ],
  vocabBangla: "নতুন শব্দ 'bard' (চারণকবি/বাউল), 'bud' (ফুলের কুঁড়ি), 'barn' (গোলাঘর) ও 'bun' (বনরুটি)-এর অর্থ জেনে নাও।",
  vocabulary: [
    {
      word: "Cart & Card",
      syllables: ["Cart", "Card"],
      phonetic: "/kɑːrt/ • /kɑːrd/",
      meaning: "হাতে ঠেলা গাড়ি (cart) ও পরিচয়পত্র/কার্ড (card) — দীর্ঘ /ɑː/ ধ্বনি।",
      partOfSpeech: "Noun (/ɑː/)",
      example: "Show me your ID card.",
      icon: "🪪",
    },
    {
      word: "Bard",
      syllables: ["Bard"],
      phonetic: "/bɑːrd/",
      meaning: "চারণকবি বা গীতিকার (পাঠ্যবইয়ের ছবিতে একতারা/দোতারা হাতে সাধক গায়ক)।",
      partOfSpeech: "Noun (/ɑː/)",
      example: "The bard sings.",
      icon: "🎶",
    },
    {
      word: "Bud & Hut",
      syllables: ["Bud", "Hut"],
      phonetic: "/bʌd/ • /hʌt/",
      meaning: "ফুলের কুঁড়ি (bud) ও ছোট কুঁড়েঘর (hut) — হ্রস্ব /ʌ/ ধ্বনি।",
      partOfSpeech: "Noun (/ʌ/)",
      example: "The flower is in bud. / They live in a hut.",
      icon: "🌷",
    },
    {
      word: "Barn & Bun",
      syllables: ["Barn", "Bun"],
      phonetic: "/bɑːrn/ • /bʌn/",
      meaning: "শস্য রাখার খড়ের ঘর/গোলা (barn, /ɑː/) ও মিষ্টি বনরুটি (bun, /ʌ/)।",
      partOfSpeech: "Minimal Pair",
      example: "The barn holds grain (/ɑː/), while a bun is food (/ʌ/).",
      icon: "🥖",
    },
  ],
  vocabNotes: "'heart' বানানে 'ear' থাকলেও উচ্চারণ /hɑːrt/—এটি শিক্ষার্থীদের বিশেষভাবে দেখিয়ে দিন।",

  patternTitle: "Spelling vs Sound: 'ar / ear' (/ɑː/) vs 'u' (/ʌ/)",
  patternSubtitle: "দীর্ঘ /ɑː/ (ar / ear) বনাম হ্রস্ব /ʌ/ (u) নিয়ম ও ৫টি বাক্য",
  patternLines: [
    "'ar' (cart, bard, card, hard, barn, start, part, far, mart) & 'heart' -> long /ɑː/.",
    "Short 'u' in CVC words (cut, hut, bud, hush, bun, mug, jug, tub, nut, shut) -> short /ʌ/.",
    "Remember: 'cut — cart' (D) and 'bard — bud' (D), whereas 'mug — jug' (S) and 'bud — bun' (S)!",
  ],
  patternBangla:
    "শব্দের মাঝে 'ar' থাকলে সাধারণত দীর্ঘ /ɑː/ এবং শুধু 'u' থাকলে হ্রস্ব /ʌ/ ধ্বনি হয়।",
  patternTask: "Clap once for /ɑː/ and tap desk for /ʌ/: start, part, nut, cut, shut, far, mart, cart.",
  patternNotes: "পৃষ্ঠা ৫৮-এর Activity G-তে 'hut, cart, jug, bard, tub, heart, nut' লিখে অনুশীলন করান।",

  sortSubtitle: "Sort Words: Long /ɑː/ ('ar/ear') vs Short /ʌ/ ('u')",
  sortIntroLine: "Place each textbook word into the correct middle sound group (/ɑː/ or /ʌ/).",
  sortBangla: "দীর্ঘ /ɑː/ ও হ্রস্ব /ʌ/ স্বরধ্বনি অনুযায়ী শব্দগুলো সাজাও।",
  sortingGame: {
    cat1: { id: "long_aa", label: "Long /ɑː/ (cart, heart, bard)", icon: "🪪", theme: "emerald" },
    cat2: { id: "short_uh", label: "Short /ʌ/ (cut, hut, bud)", icon: "🌷", theme: "amber" },
    items: [
      { id: "c3e-44-1", label: "cart, card, bard, hard (/ɑː/)", category: "long_aa", icon: "🛒" },
      { id: "c3e-44-2", label: "heart & barn (/ɑː/)", category: "long_aa", icon: "❤️" },
      { id: "c3e-44-3", label: "start, part, far, mart (/ɑː/)", category: "long_aa", icon: "🏪" },
      { id: "c3e-44-4", label: "cut, hut, bud, hush (/ʌ/)", category: "short_uh", icon: "🛖" },
      { id: "c3e-44-5", label: "mug, jug, tub, bun (/ʌ/)", category: "short_uh", icon: "🥛" },
      { id: "c3e-44-6", label: "nut & shut (/ʌ/)", category: "short_uh", icon: "🌰" },
    ],
  },
  sortNotes: "সব কটি শব্দই সরাসরি পৃষ্ঠা ৫৬–৫৮ থেকে নেওয়া হয়েছে।",

  speakSubtitle: "Picture Sentences & Listen-Write Dictation",
  speakLines: [
    "Read aloud page 57 sentences cleanly: 'The bard sings.' / 'The flower is in bud.' / 'Show me your ID card.'",
  ],
  speakBangla: "পৃষ্ঠা ৫৭-এর বাক্যগুলো অর্থসহ পড়ে শোনাও ও ডিকটেশন শব্দ লেখার চেষ্টা করো।",
  debatePrompt: {
    question: "How does knowing 'ar' = /ɑː/ and 'u' = /ʌ/ help us read unseen words cleanly?",
    sideA: {
      title: "Faster Reading",
      points: [
        "Seeing 'ar' helps us read 'barn', 'start', 'mart' right away.",
        "Seeing single 'u' helps us read 'mug', 'tub', 'shut' quickly.",
      ],
    },
    sideB: {
      title: "Better Listening & Spelling",
      points: [
        "We hear that 'heart' (/ɑː/) and 'hut' (/ʌ/) are different.",
        "Dictation practice (hut, cart, jug, bard, tub) boosts accuracy.",
      ],
    },
  },
  speakNotes: "শিক্ষার্থীদের পৃষ্ঠা ৫৮-এর Activity G-এর ৭টি শব্দ বলে খাতায় লেখান (dictation)।",

  quizSubtitle: "Unit 4 Lesson 4: Middle sounds /ɑː/ and /ʌ/ — Quick Check",
  quiz: {
    question: "Which pair on page 58 has the SAME middle vowel sound?",
    options: ["heart — hut", "cut — cart", "mug — jug", "barn — bun"],
    answer: "mug — jug",
    hint: "Both 'mug' and 'jug' share the short /ʌ/ sound.",
  },
  quizNotes: "কুইজ শেষে ২০ নম্বরের ওয়ার্কশিট অনুশীলন করতে দিন।",

  mcq: [
    {
      q: "Which sentence matches the picture of a singer on page 57?",
      options: [
        "The bard sings.",
        "The flower is in bud.",
        "They live in a hut.",
        "Show me your ID card.",
      ],
      answer: "The bard sings.",
    },
    {
      q: "Which of these words has the long middle sound /ɑː/?",
      options: ["cut", "hut", "heart", "nut"],
      answer: "heart",
    },
    {
      q: "In Activity F (p. 58), what is the label for 'bud — bun'?",
      options: ["D (Different)", "S (Same)", "Long /ɑː/", "Silent"],
      answer: "S (Same)",
    },
    {
      q: "Complete the page 57 sentence: 'The ______ in his finger is bad.'",
      options: ["card", "cut", "hut", "cart"],
      answer: "cut",
    },
    {
      q: "Which list contains ONLY /ɑː/ words from page 58?",
      options: [
        "start, part, far, mart, cart",
        "nut, cut, shut, far",
        "mug, jug, barn, bun",
        "bud, card, hush, hut",
      ],
      answer: "start, part, far, mart, cart",
    },
  ],
  fillInTheBlanks: [
    "1. The ________ sings. (bard)",
    "2. The flower is in ________. (bud)",
    "3. They live in a ________. (hut)",
    "4. Show me your ID ________. (card)",
    "5. 'heart' and 'hut' have ________ (Same / Different) middle sounds. (Different)",
  ],
  matching: [
    { a: "The bard sings.", b: "Different middle sounds (D)" },
    { a: "The flower is in bud.", b: "Picture of an ID badge (/ɑː/)" },
    { a: "Show me your ID card.", b: "Short /ʌ/ middle sound pair (S)" },
    { a: "mug — jug", b: "Middle sound /ʌ/ ('bud')" },
    { a: "barn — bun", b: "Middle sound /ɑː/ ('bard')" },
  ],
  shortQuestions: [
    "1. Write 4 textbook words with the /ɑː/ sound and 4 words with the /ʌ/ sound.",
    "2. Write S (Same) or D (Different) for: (a) heart — hut, (b) bud — bun, (c) bard — bud.",
  ],
});

const U4_L5_NUMBERS_91_100: SlideDeck = buildClass3EnglishGapDeck({
  id: "u4l5-numbers-91-100",
  unit: "Unit 4: Let's Play with Sounds and Numbers",
  lesson: "Lesson 5: Numbers 91-100",
  topic: "Counting 91, 96, 100, lilypad path 81–100, and -teen vs -ty pairs (13/30 to 19/90) (pp. 59–60)",
  thumbnailEmoji: "💯",
  themeAccent: "sky",

  subtitle1: "৯১–১০০ সংখ্যা গণনা, শাপলা পাতার পথ ও '-teen / -ty' (13–30 থেকে 19–90) তুলনা (পৃ. ৫৯–৬০)",
  introLines: [
    "Look at the fruits on page 59: 91 red fruits, 96 mangoes, and 100 green fruits (a full hundred)!",
    "Complete the lilypad frog path on page 60 starting at 81 and stepping cleanly up to 100.",
    "Activity E Basket Challenge: say '-teen' vs '-ty' pairs clearly — 13/30, 14/40, 15/50, 16/60, 17/70, 18/80, 19/90!",
  ],
  introBangla:
    "Unit 4 Lesson 5-এ শিক্ষার্থীরা ৯১ থেকে ১০০ (one hundred) পর্যন্ত গণনা ও বানান, ৮১–১০০ পুকুরের পদ্মপাতার পথ পূরণ এবং 13 বনাম 30, 14 বনাম 40 ইত্যাদি কাছাকাছি উচ্চারণের সংখ্যাগুলো পরিষ্কারভাবে বলতে শিখবে।",
  introTask: "Say each -teen / -ty pair clearly: 13–30, 14–40, 15–50, 16–60, 17–70, 18–80, 19–90.",
  introNotes: "'thirteen' (শেষে ভারী ও লম্বা স্ট্রেস) বনাম 'thirty' (প্রথম অংশে স্ট্রেস) স্পষ্ট পার্থক্য শোনান।",
  introSteps: [
    "ধাপ ১: ৯১ থেকে ১০০ পর্যন্ত প্রতিটি সংখ্যা ইংরেজি শব্দে পড়ান ('ninety-one' থেকে 'one hundred')।",
    "ধাপ ২: ৮১–১০০ পদ্মপাতার শূন্যস্থান ও ঝুড়ির ১৪টি সংখ্যার ('teen' বনাম 'ty') জোড়া অনুশীলন করান।",
  ],

  readTitle: "Activity A–F: 91–100, Lilypad 81–100 & Teen vs Tens",
  readSubtitle: "পাঠ্যবই পৃষ্ঠা ৫৯–৬০: ফল গণনা, শাপলা পাতার ক্রম ও ঝুড়ির কার্ড",
  readLines: [
    "91 (ninety-one), 92 (ninety-two), 93 (ninety-three), 94 (ninety-four), 95 (ninety-five).",
    "96 (ninety-six), 97 (ninety-seven), 98 (ninety-eight), 99 (ninety-nine), 100 (one hundred).",
    "Activity D pond path: 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100.",
    "Activity E Basket Contrast: 13 vs 30 | 14 vs 40 | 15 vs 50 | 16 vs 60 | 17 vs 70 | 18 vs 80 | 19 vs 90.",
  ],
  readBangla:
    "পৃষ্ঠা ৬০-এর E অংশের ঝুড়িটি খুব গুরুত্বপূর্ণ: ১৩ (thirteen) ও ৩০ (thirty), ১৫ (fifteen) ও ৫০ (fifty)-এর মতো সংখ্যাগুলো প্রায়ই শুনতে একই রকম লাগে—তাই বানান ও উচ্চারণে সতর্ক থাকতে হয়।",
  readNotes: "শ্রেণিকক্ষে ১ থেকে ১০০ (Activity F) পর্যন্ত সমস্বরে গণনা করিয়ে সংখ্যা-যাত্রা সম্পূর্ণ করান।",

  vocabSubtitle: "Key Number Words: ninety-one, ninety-six, one hundred, -teen, -ty",
  vocabLines: [
    "Keep the 'e' in 'ninety', drop the 'u' in 'forty', and add 'one hundred' for 100.",
  ],
  vocabBangla: "৯১–১০০ ও '-teen / -ty' যুক্ত মূল সংখ্যাশব্দগুলোর বানান দেখে নাও।",
  vocabulary: [
    {
      word: "Ninety-one",
      syllables: ["Nine", "ty", "one"],
      phonetic: "91",
      meaning: "একানব্বই (৯ দশ ১ = ৯১)।",
      partOfSpeech: "Cardinal Number",
      example: "Ninety-one comes right after ninety.",
      icon: "🍎",
    },
    {
      word: "Ninety-six",
      syllables: ["Nine", "ty", "six"],
      phonetic: "96",
      meaning: "ছিয়ানব্বই (৯ দশ ৬ = ৯৬ আম)।",
      partOfSpeech: "Cardinal Number",
      example: "Ninety-six mangoes are shown in Activity A.",
      icon: "🥭",
    },
    {
      word: "One hundred",
      syllables: ["One", "hun", "dred"],
      phonetic: "100",
      meaning: "এক শত (১০ দশ = ১০০)।",
      partOfSpeech: "Cardinal Number",
      example: "100 is the final number after 99.",
      icon: "💯",
    },
    {
      word: "Thirteen / Thirty",
      syllables: ["Thir", "teen", "Thir", "ty"],
      phonetic: "13 / 30",
      meaning: "তেরো (thirteen, শেষে -teen) বনাম ত্রিশ (thirty, শেষে -ty)।",
      partOfSpeech: "Contrast Pair",
      example: "Always stress '-teen' clearly so 13 is not heard as 30.",
      icon: "🆚",
    },
  ],
  vocabNotes: "'fifteen / fifty' ও 'nineteen / ninety' জোড়াগুলোও বোর্ডে লিখে উচ্চারণ অনুশীলন করান।",

  patternTitle: "Hearing the Difference: -teen (13–19) vs -ty (30–90)",
  patternSubtitle: "দশক পার্থক্য ও ১ থেকে ১০০ মাইলফলক",
  patternLines: [
    "-teen means '+ ten' (13 = 3+10, 14 = 4+10, ..., 19 = 9+10).",
    "-ty means '× ten' (30 = 3 tens, 40 = 4 tens, ..., 90 = 9 tens).",
    "Lilypad jump 90 -> 91 ... 99 -> 100 completes all 1 to 100 counting!",
  ],
  patternBangla:
    "শব্দের শেষে '-teen' থাকলে সংখ্যাটি ১০–১৯-এর মধ্যে এবং '-ty' থাকলে সংখ্যাটি ৩০, ৪০, ৫০... অর্থাৎ দশের গুণিতক।",
  patternTask: "Say the pair aloud: I see 19 birds, not 90!",
  patternNotes: "১৯ vs ৯০ ও ১৫ vs ৫০ শোনার ছোট কুইজ ক্লাসে মুখে মুখে নিতে পারেন।",

  sortSubtitle: "Sort -teen Numbers (13–19) vs Tens -ty (30–100)",
  sortIntroLine: "Separate the -teen numbers from the -ty / 100 multiples.",
  sortBangla: "'-teen' সংখ্যা (১৩–১৯) এবং '-ty' বা ১০০ সংখ্যাগুলো আলাদা ঝুড়িতে রাখো।",
  sortingGame: {
    cat1: { id: "teens", label: "Teens (13–19: -teen)", icon: "🎴", theme: "emerald" },
    cat2: { id: "tens", label: "Tens & Hundred (30–100)", icon: "💯", theme: "amber" },
    items: [
      { id: "c3e-45-1", label: "13 (thirteen) & 14 (fourteen)", category: "teens", icon: "1️⃣" },
      { id: "c3e-45-2", label: "15 (fifteen) & 16 (sixteen)", category: "teens", icon: "5️⃣" },
      { id: "c3e-45-3", label: "17, 18, 19 (nineteen)", category: "teens", icon: "9️⃣" },
      { id: "c3e-45-4", label: "30 (thirty), 40 (forty), 50 (fifty)", category: "tens", icon: "🔵" },
      { id: "c3e-45-5", label: "60, 70, 80, 90 (ninety)", category: "tens", icon: "🟢" },
      { id: "c3e-45-6", label: "91–99 up to 100 (one hundred)", category: "tens", icon: "💯" },
    ],
  },
  sortNotes: "সব শিক্ষার্থী যেন ১৪ (fourteen) vs ৪০ (forty) বানান ও উচ্চারণের তফাত মনে রাখে।",

  speakSubtitle: "Basket Pairwork: Pick & Pronounce Clearly (Activity C & E)",
  speakLines: [
    "Partner A picks a card like '15' or '50', says it aloud, and Partner B writes the figure!",
  ],
  speakBangla: "সঙ্গী '19' বা '90' বললে শুনে খাতায় সঠিক সংখ্যা লিখে দেখাও।",
  debatePrompt: {
    question: "Why does stressing '-teen' vs '-ty' protect us from big number mix-ups?",
    sideA: {
      title: "Clear Listening",
      points: [
        "In a shop or test, 15 and 50 are very different amounts.",
        "Drawing out the 'n' in 'fifteen' separates it from 'fifty'.",
      ],
    },
    sideB: {
      title: "Reaching 100 Confidently",
      points: [
        "Counting by tens (10, 20... 90, 100) links Units 1–4 together.",
        "The lilypad path helps us check every number from 81 to 100.",
      ],
    },
  },
  speakNotes: "শিক্ষার্থীদের দিয়ে ১ থেকে ১০০ পর্যন্ত রোল কল স্টাইলে সংখ্যা বলিয়ে নিতে পারেন।",

  quizSubtitle: "Unit 4 Lesson 5: Numbers 91-100 — Quick Check",
  quiz: {
    question: "Which number comes right after 99 on the lilypad pond path (page 60)?",
    options: ["90", "98", "100", "101"],
    answer: "100",
    hint: "99 + 1 = 100 (one hundred).",
  },
  quizNotes: "উত্তর যাচাই করে ক–ঘ বিভাগের ২০ নম্বরের ওয়ার্কশিট খাতায় লিখতে দিন।",

  mcq: [
    {
      q: "In Activity A (page 59), how many green fruits equal 10 tens?",
      options: ["91", "96", "99", "100"],
      answer: "100",
    },
    {
      q: "What is the correct spelling of 96 in English words?",
      options: ["ninty-six", "ninety-six", "nineteen-six", "ninety sixx"],
      answer: "ninety-six",
    },
    {
      q: "Which pair correctly contrasts a '-teen' number and a '-ty' number?",
      options: ["13 and 14", "17 and 70", "91 and 99", "81 and 82"],
      answer: "17 and 70",
    },
    {
      q: "Which number sits between 94 and 96 on the lilypad path?",
      options: ["93", "95", "97", "90"],
      answer: "95",
    },
    {
      q: "How many mangoes are shown in the middle row of Activity A (p. 59)?",
      options: ["91", "96", "100", "90"],
      answer: "96",
    },
  ],
  fillInTheBlanks: [
    "1. 91, 92, ______, 94, 95. (93)",
    "2. 96, ______, 98, ______, 100. (97, 99)",
    "3. The English word for 100 is one ______. (hundred)",
    "4. The '-ty' partner of 18 (eighteen) is ______. (80)",
    "5. 88, 89, ______, 91. (90)",
  ],
  matching: [
    { a: "91", b: "ninety and nineteen" },
    { a: "96", b: "one hundred" },
    { a: "100", b: "fifteen and fifty" },
    { a: "15 / 50", b: "ninety-one" },
    { a: "90 / 19", b: "ninety-six" },
  ],
  shortQuestions: [
    "1. Write all numbers from 91 to 100 in figures and any three in words.",
    "2. Write four -teen / -ty contrast pairs from Activity E (p. 60).",
  ],
});

const U5_L5_RAIN_RAIN_GO_AWAY: SlideDeck = buildClass3EnglishGapDeck({
  id: "u5l5-rain-rain-go-away",
  unit: "Unit 5: Their Days",
  lesson: "Lesson 5: Rhyme — Rain Rain Go Away",
  topic: "Reciting 'Rain Rain Go Away', 6 family stanzas (daddy, mommy, brother, sister, baby, family) & history note (pp. 81–82)",
  thumbnailEmoji: "☔",
  themeAccent: "sky",

  subtitle1: "বৃষ্টি তাড়ানোর জনপ্রিয় ছড়া 'Rain Rain Go Away' ও পরিবারের ৬টি স্তবক (পৃ. ৮১–৮২)",
  introLines: [
    "Look at the colourful picture on pages 81–82: children holding an umbrella in the rain while a green frog jumps!",
    "In this classic nursery rhyme, every family member wants to go outside and play.",
    "Count the family members across the six stanzas: Our daddy, Sweet mommy, Dear brother, Lovely sister, Little baby, and All the family!",
  ],
  introBangla:
    "Unit 5 Lesson 5-এ শিক্ষার্থীরা পরিবারের সদস্যদের নাম (daddy, mommy, brother, sister, baby) উল্লেখ করে 'Rain Rain Go Away' ছড়াটি ৬ স্তবকে আবৃত্তি করবে এবং ছড়াটির ঐতিহাসিক তথ্য (১৭শ শতকের জনপ্রিয় ইংরেজি ছড়া) জানবে।",
  introTask: "Clap once every time you hear a family member in Activity B!",
  introNotes: "পৃষ্ঠা ৮১ Activity B অনুসারে পরিবারের নাম শুনলেই হাততালি দেওয়ার খেলা শ্রেণিতে করান।",
  introSteps: [
    "ধাপ ১: 'Rain, rain, go away, Come again another day' সুরে ও তালে আবৃত্তি করান।",
    "ধাপ ২: প্রতিটি স্তবকের পরিবার-বিশেষণ (Our daddy, Sweet mommy, Dear brother, Lovely sister, Little baby) বোর্ডে দেখান।",
  ],

  readTitle: "Full Rhyme: Rain Rain Go Away (6 Stanzas)",
  readSubtitle: "পাঠ্যবই পৃষ্ঠা ৮১–৮২: পরিবারের সবার খেলার ইচ্ছা ও ঐতিহাসিক টীকা",
  readLines: [
    "Stanzas 1–3: 'Rain, rain, go away / Come again another day. / Our daddy [Sweet mommy / Dear brother] wants to play / Rain, rain, go away.'",
    "Stanzas 4–6: 'Rain, rain, go away / Come again another day. / Lovely sister [Little baby / All the family] wants to play / Rain, rain, go away.'",
    "Textbook Note (p. 82): 'Rain Rain Go Away' is a popular English language nursery rhyme published in the 17th century or earlier.",
  ],
  readBangla:
    "বৃষ্টি, বৃষ্টি চলে যাও, অন্য কোনো দিন আবার এসো—আমাদের বাবা, মিষ্টি মা, প্রিয় ভাই, আদরের বোন, ছোট্ট সোনামণি এবং পরিবারের সবাই খেলতে চায়।",
  readNotes: "পৃষ্ঠা ৮২-এর শেষ নোটটি শিক্ষার্থীদের পড়ে শোনান যে এই ছড়াটি ১৭শ শতক বা তারও আগে প্রকাশিত হয়েছিল।",

  vocabSubtitle: "Family & Rhyme Words: daddy, mommy, lovely, another, wants",
  vocabLines: [
    "Notice the warm describing words paired with each family member.",
  ],
  vocabBangla: "ছড়ায় পরিবারের সদস্যদের সাথে ব্যবহৃত বিশেষণ ও মূল শব্দগুলো অর্থসহ শিখে নাও।",
  vocabulary: [
    {
      word: "Go away",
      syllables: ["Go", "a", "way"],
      phonetic: "/ɡoʊ əˈweɪ/",
      meaning: "চলে যাওয়া / দূরে সরে যাওয়া।",
      partOfSpeech: "Verb Phrase",
      example: "Rain, rain, go away.",
      icon: "🌧️",
    },
    {
      word: "Another day",
      syllables: ["An", "oth", "er", "day"],
      phonetic: "/əˈnʌð.ər deɪ/",
      meaning: "অন্য কোনো দিন (আবার আসার অনুরোধ)।",
      partOfSpeech: "Time Phrase",
      example: "Come again another day.",
      icon: "☀️",
    },
    {
      word: "Sweet mommy / Dear brother",
      syllables: ["Sweet", "mom", "my"],
      phonetic: "/swiːt ˈmɒm.i/",
      meaning: "স্নেহময়ী মা ও প্রিয় ভাই (আদরের সম্বোধন)।",
      partOfSpeech: "Family Phrase",
      example: "Sweet mommy wants to play.",
      icon: "👨‍👩‍👧‍👦",
    },
    {
      word: "Wants to play",
      syllables: ["Wants", "to", "play"],
      phonetic: "/wɒnts tuː pleɪ/",
      meaning: "খেলতে চায় (3rd person singular '-s' যুক্ত ক্রিয়া)।",
      partOfSpeech: "Verb Structure",
      example: "Little baby wants to play.",
      icon: "⚽",
    },
  ],
  vocabNotes: "'daddy', 'mommy', 'brother', 'sister', 'baby'—সবগুলো একবচন নাম হওয়ায় 'wants' (s যোগে) বসেছে, এমনকি 'All the family'-এর পরেও 'wants' বসেছে তা দেখান!",

  patternTitle: "Grammar Clue: Singular Family + 'wants to play' & Rhymes",
  patternSubtitle: "ছন্দময় অন্ত্যমিল (away / day / play) এবং 'wants to' গঠন",
  patternLines: [
    "Rhyming trio in every stanza: away <-> day <-> play!",
    "Subject + wants to play: 'Our daddy wants...', 'Lovely sister wants...', 'All the family wants to play.'",
    "Adjective + Family Member: Our daddy, Sweet mommy, Dear brother, Lovely sister, Little baby.",
  ],
  patternBangla:
    "ছড়ার প্রতিটি স্তবকের প্রথম, দ্বিতীয় ও তৃতীয় লাইনের শেষে 'away — day — play' এই তিনটি শব্দের একই সুর বা অন্ত্যমিল রয়েছে।",
  patternTask: "Name all 5 adjectives used before family members: Our, ___, ___, ___, ___.",
  patternNotes: "শিক্ষার্থীরা নিজের পরিবারের সদস্যদের তালিকা (Activity A) তৈরি করে সঙ্গীর সাথে মিলিয়ে নেবে।",

  sortSubtitle: "Family Phrases vs Rhyme & Weather Words",
  sortIntroLine: "Separate family member phrases from rain/time/rhyme words.",
  sortBangla: "পরিবারের সদস্যদের নাম এবং ছড়া-আবহাওয়া বিষয়ক শব্দগুচ্ছগুলো আলাদা করো।",
  sortingGame: {
    cat1: { id: "family", label: "Family Members (পরিবার)", icon: "👨‍👩‍👧‍👦", theme: "emerald" },
    cat2: { id: "rhyme_weather", label: "Weather, Time & Action", icon: "☔", theme: "amber" },
    items: [
      { id: "c3e-55-1", label: "Our daddy & Sweet mommy", category: "family", icon: "👨" },
      { id: "c3e-55-2", label: "Dear brother & Lovely sister", category: "family", icon: "👧" },
      { id: "c3e-55-3", label: "Little baby & All the family", category: "family", icon: "👶" },
      { id: "c3e-55-4", label: "Rain, rain, go away", category: "rhyme_weather", icon: "🌧️" },
      { id: "c3e-55-5", label: "Come again another day", category: "rhyme_weather", icon: "📅" },
      { id: "c3e-55-6", label: "17th century nursery rhyme note", category: "rhyme_weather", icon: "📜" },
    ],
  },
  sortNotes: "'another day' মানে আজ বৃষ্টি থামলেও অন্য দিন আবার বৃষ্টিকে স্বাগত জানানো—প্রকৃতির প্রতি ভালোবাসা বোঝায়।",

  speakSubtitle: "List Your Family & Perform in Pairs (Activity A–C)",
  speakLines: [
    "Share your family member list with a partner, then recite the 6 stanzas in chorus and pairs.",
  ],
  speakBangla: "বৃষ্টিমুখর দিনে পরিবারের সাথে ঘরে বা মাঠে কী কী খেলা যায় তা বন্ধুদের সাথে ইংরেজিতে বলো।",
  debatePrompt: {
    question: "Even though the rhyme says 'go away', why do we ask rain to 'Come again another day'?",
    sideA: {
      title: "Outdoor Playtime Now",
      points: [
        "The family wants dry weather for outdoor games together.",
        "Children enjoy running cleanly outside after rain stops.",
      ],
    },
    sideB: {
      title: "Nature Still Needs Rain",
      points: [
        "Rain gives fresh water for crops, trees, rivers, and frogs.",
        "Asking rain to 'come again another day' respects nature.",
      ],
    },
  },
  speakNotes: "বাংলাদেশ ষড়ঋতুর দেশ—বর্ষার বৃষ্টি আমাদের ফসলের জন্য দরকার তাও মনে করিয়ে দিন।",

  quizSubtitle: "Unit 5 Lesson 5: Rhyme: Rain Rain Go Away — Quick Check",
  quiz: {
    question: "In which century (or earlier) was the nursery rhyme 'Rain Rain Go Away' first published according to page 82?",
    options: ["12th century", "15th century", "17th century", "20th century"],
    answer: "17th century",
    hint: "Look at the bracketed [Note:] at the bottom of page 82.",
  },
  quizNotes: "উত্তর যাচাই করে ক–ঘ বিভাগের ২০ নম্বরের ওয়ার্কশিট অনুশীলন করান।",

  mcq: [
    {
      q: "Who wants to play in the first stanza of 'Rain Rain Go Away'?",
      options: ["Sweet mommy", "Our daddy", "Dear brother", "Little baby"],
      answer: "Our daddy",
    },
    {
      q: "Which describing word is used before 'sister' on page 82?",
      options: ["Sweet", "Dear", "Lovely", "Little"],
      answer: "Lovely",
    },
    {
      q: "Who wants to play in the final stanza?",
      options: ["Only baby", "Only frog", "All the family", "Teachers"],
      answer: "All the family",
    },
    {
      q: "Which three words rhyme at the end of lines 1, 2, and 3 in every stanza?",
      options: [
        "rain, frog, play",
        "away, day, play",
        "daddy, mommy, baby",
        "come, go, want",
      ],
      answer: "away, day, play",
    },
    {
      q: "In Activity B (page 81), when should students clap?",
      options: [
        "Every time they hear the word 'rain'",
        "Every time they hear a family member",
        "Only at the end of the poem",
        "When they see the sun",
      ],
      answer: "Every time they hear a family member",
    },
  ],
  fillInTheBlanks: [
    "1. Rain, rain, ________ away. (go)",
    "2. Come again ________ day. (another)",
    "3. Sweet ________ wants to play. (mommy)",
    "4. ________ brother wants to play. (Dear)",
    "5. All the ________ wants to play. (family)",
  ],
  matching: [
    { a: "Our daddy", b: "stanza 6 ending" },
    { a: "Sweet mommy", b: "stanza 1 (wants to play)" },
    { a: "Lovely sister", b: "stanza 5 (baby)" },
    { a: "Little baby", b: "stanza 2 (mother)" },
    { a: "All the family", b: "stanza 4 (sister)" },
  ],
  shortQuestions: [
    "1. List all six family references mentioned in 'Rain Rain Go Away' (including 'All the family').",
    "2. Write any one full stanza of four lines from 'Rain Rain Go Away'.",
  ],
});

const U6_L3_WHEN_TO_WASH_HANDS: SlideDeck = buildClass3EnglishGapDeck({
  id: "u6l3-when-to-wash-hands",
  unit: "Unit 6: Cleanliness",
  lesson: "Lesson 3: When to wash our hands",
  topic: "Before & after situations for washing hands (eating, toilet, wound, sneezing, pets, garbage) (pp. 93–96)",
  thumbnailEmoji: "🧼",
  themeAccent: "sky",

  subtitle1: "কখন ও কেন হাত ধুতে হবে—Before ও After তালিকা ও স্বাস্থ্যবিধি অনুশীলন (পৃ. ৯৩–৯৬)",
  introLines: [
    "Knowing HOW to wash hands (Lesson 2) is only half of hygiene; we must also know WHEN to wash!",
    "Look at the 8 golden moments on page 94: some require washing BEFORE & AFTER, and others AFTER!",
    "Before & after eating food, before & after touching a wound or face, and after using toilet, sneezing, touching pets or garbage!",
  ],
  introBangla:
    "Unit 6 Lesson 3-এ শিক্ষার্থীরা পরিষ্কার-পরিচ্ছন্ন থাকার জন্য ঠিক কোন কোন কাজের আগে ও পরে (Before & After) সাবান দিয়ে হাত ধুতে হবে তা ছবি দেখে ও ছকে সাজিয়ে শিখবে।",
  introTask: "Say two situations where we wash hands BEFORE and AFTER, and three AFTER only.",
  introNotes: "'touching a wound' ও 'touching garbage'-এর সঠিক অর্থ ছবি দেখে বুঝিয়ে দিন।",
  introSteps: [
    "ধাপ ১: পৃষ্ঠা ৯৩-এর ৫টি ছবির সাথে 'eating food, touching a wound, using a toilet, sneezing, touching garbage' মিলিয়ে দিন।",
    "ধাপ ২: পৃষ্ঠা ৯৪-এর ৮টি বুলেট পয়েন্ট 'Before & after' বনাম 'After' অংশে ভাগ করে দেখান।",
  ],

  readTitle: "Activity A–D: 8 Critical Moments for Handwashing",
  readSubtitle: "পাঠ্যবই পৃষ্ঠা ৯৩–৯৬: হাত ধোয়ার ৮টি গুরুত্বপূর্ণ সময় ও পূরণ ছক",
  readLines: [
    "Before AND after (3 situations): (1) eating food, (2) touching the nose, the mouth and the eyes, (3) touching a wound.",
    "After (5 situations): (4) using the toilet, (5) coughing or sneezing, (6) touching a pet or an animal, (7) playing outside, (8) touching garbage.",
    "Sentence pattern (p. 95 C): 'We should wash our hands after using toilet.' / '...before and after eating food.'",
    "Let's practise (p. 96): 'Washing hands is a good habit. You should wash hands before and after eating food. Do not forget to wash your hands after using the toilet. You must wash your hands after touching an animal. Wash your hands regularly to stay healthy.'",
  ],
  readBangla:
    "রোগজীবাণু থেকে বাঁচতে হলে খাবার খাওয়ার, চোখ-নাক-মুখ বা ক্ষতস্থান (wound) স্পর্শ করার আগে ও পরে এবং টয়লেট ব্যবহার, হাঁচি-কাশি, পোষা প্রাণী, ময়লা বা বাইরে খেলার পরে সাবান ও পানি দিয়ে হাত ধুতে হবে।",
  readNotes: "পৃষ্ঠা ৯৫ Activity D-এর ছকে Before কলামে প্রথম ৩টি ('eating food', 'touching nose/mouth/eyes', 'touching a wound') ও After কলামে সব ৮টি লেখা যাবে।",

  vocabSubtitle: "Hygiene Words: wound, sneezing, coughing, garbage, pet, habit",
  vocabLines: [
    "Learn exact spelling and meanings from page 93–96 hygiene habits.",
  ],
  vocabBangla: "স্বাস্থ্যবিধি সংক্রান্ত নতুন ইংরেজি শব্দগুলো সঠিক উচ্চারণসহ শিখে নাও।",
  vocabulary: [
    {
      word: "Wound",
      syllables: ["Wound"],
      phonetic: "/wuːnd/",
      meaning: "ক্ষতস্থান বা কাটা জায়গা (ব্যান্ডেজ বা স্পর্শের আগে ও পরে হাত ধুতে হয়)।",
      partOfSpeech: "Noun",
      example: "Wash hands before and after touching a wound.",
      icon: "🩹",
    },
    {
      word: "Sneezing & Coughing",
      syllables: ["Sneez", "ing"],
      phonetic: "/ˈsniː.zɪŋ/",
      meaning: "হাঁচি দেওয়া (sneezing) ও কাশি দেওয়া (coughing)।",
      partOfSpeech: "Noun / Verb-ing",
      example: "We should wash our hands after coughing or sneezing.",
      icon: "🤧",
    },
    {
      word: "Garbage",
      syllables: ["Gar", "bage"],
      phonetic: "/ˈɡɑːr.bɪdʒ/",
      meaning: "আবর্জনা বা ময়লা-নর্দমা।",
      partOfSpeech: "Noun",
      example: "Always wash your hands after touching garbage.",
      icon: "🗑️",
    },
    {
      word: "Habit & Healthy",
      syllables: ["Hab", "it", "Heal", "thy"],
      phonetic: "/ˈhæb.ɪt/ • /ˈhel.θi/",
      meaning: "সুঅভ্যাস (good habit) ও সুস্থ-নিরোগ থাকা (stay healthy)।",
      partOfSpeech: "Noun & Adjective",
      example: "Wash your hands regularly to stay healthy.",
      icon: "💚",
    },
  ],
  vocabNotes: "'wound' বানানে 'o-u' থাকলেও উচ্চারণ /wuːnd/ ('উন্ড')—তা স্পষ্ট করুন।",

  patternTitle: "Sentence Pattern: We should wash our hands before/after ...",
  patternSubtitle: "Before এবং After-এর পর Verb+ing (eating, using, touching, playing) ব্যবহার",
  patternLines: [
    "Structure: 'We should wash our hands' + before / after / before and after + (verb + ing)...",
    "Before & after + eating food / touching a wound / touching the nose, mouth and eyes.",
    "After + using the toilet / coughing or sneezing / touching a pet or an animal / playing outside / touching garbage.",
  ],
  patternBangla:
    "লক্ষ্য করো ইংরেজিতে 'before' বা 'after'-এর ঠিক পরে মূল ক্রিয়ার সাথে '-ing' (যেমন: eating, using, touching, playing) যোগ হয়।",
  patternTask: "Make 3 full sentences using pictures from page 95: eating, playing, touching a pet.",
  patternNotes: "পৃষ্ঠা ৯৬-এর পোস্টার তৈরির ক্লু (Activity F) দিয়ে শিক্ষার্থীদের ছোট স্বাস্থ্যবিধি পোস্টার বানাতে দিন।",

  sortSubtitle: "Wash 'Before & After' vs Wash 'After Only'",
  sortIntroLine: "Classify each activity into 'Before & After' or 'After' handwashing.",
  sortBangla: "কোন কাজে আগে ও পরে হাত ধুতে হয় আর কোন কাজে পরে হাত ধুলেই চলে তা বাছাই করো।",
  sortingGame: {
    cat1: { id: "before_after", label: "Before & After Washing", icon: "🔁", theme: "emerald" },
    cat2: { id: "after_only", label: "After Activity Washing", icon: "🧼", theme: "amber" },
    items: [
      { id: "c3e-63-1", label: "Eating food", category: "before_after", icon: "🍽️" },
      { id: "c3e-63-2", label: "Touching nose, mouth and eyes", category: "before_after", icon: "👀" },
      { id: "c3e-63-3", label: "Touching a wound", category: "before_after", icon: "🩹" },
      { id: "c3e-63-4", label: "Using the toilet", category: "after_only", icon: "🚽" },
      { id: "c3e-63-5", label: "Coughing, sneezing & touching garbage", category: "after_only", icon: "🤧" },
      { id: "c3e-63-6", label: "Playing outside & touching a pet/animal", category: "after_only", icon: "🐕" },
    ],
  },
  sortNotes: "একজন শিক্ষার্থী বলবে কখন, আরেকজন বলবে কেন—এই প্রশ্নোত্তর করুন।",

  speakSubtitle: "Poster Presentation: Keep Germs Away (Activity E & F)",
  speakLines: [
    "Use the clues on page 96 ('Use clean water and...', 'Rub your hands...') to speak about staying germ-free.",
  ],
  speakBangla: "পৃষ্ঠা ৯৬-এর পোস্টারের নিয়ম অনুযায়ী কখন ও কীভাবে হাত ধোয়া জরুরি বন্ধুদের বোঝাও।",
  debatePrompt: {
    question: "Why should we wash our hands BEFORE touching a wound or eating food, not just AFTER?",
    sideA: {
      title: "Stop Germs Entering Body",
      points: [
        "Germs on dirty hands enter food or open cuts if not washed first.",
        "Touching eyes or mouth with unwashed fingers spreads illness.",
      ],
    },
    sideB: {
      title: "Clean Hands After Dirty Tasks",
      points: [
        "Playing outside, touching garbage, or petting animals leaves germs on hands.",
        "Soap and 20-second rubbing keeps us and our family healthy.",
      ],
    },
  },
  speakNotes: "শিক্ষার্থীদের খাতায় পোস্টার তৈরি করে শ্রেণির দেয়ালে টানানোর উৎসাহ দিন।",

  quizSubtitle: "Unit 6 Lesson 3: When to wash our hands — Quick Check",
  quiz: {
    question: "Which word correctly completes page 96 Let's practise: 'You must wash your hands after touching an ______.'",
    options: ["umbrella", "animal", "elephant", "orange"],
    answer: "animal",
    hint: "Word box on p. 96: 'food, animal, habit, healthy, toilet'.",
  },
  quizNotes: "উত্তর যাচাই করে ২০ নম্বরের ওয়ার্কশিট অনুশীলন করতে দিন।",

  mcq: [
    {
      q: "When should we wash our hands regarding food (page 94)?",
      options: [
        "Never wash",
        "Before and after eating food",
        "Only once a week",
        "Only before sleeping",
      ],
      answer: "Before and after eating food",
    },
    {
      q: "What should we always do BEFORE and AFTER touching a wound?",
      options: [
        "Touch garbage",
        "Wash our hands",
        "Run outside",
        "Rub our eyes",
      ],
      answer: "Wash our hands",
    },
    {
      q: "From page 96 word box, fill the blank: 'Washing hands is a good ______.'",
      options: ["toilet", "food", "habit", "animal"],
      answer: "habit",
    },
    {
      q: "Which of these is an AFTER-activity handwashing rule on page 94?",
      options: [
        "After coughing or sneezing",
        "After opening a storybook",
        "After reading a poem",
        "After looking at a calendar",
      ],
      answer: "After coughing or sneezing",
    },
    {
      q: "Why should we wash our hands regularly during all these times (p. 94)?",
      options: ["To waste soap", "To stay healthy", "To play longer", "To skip homework"],
      answer: "To stay healthy",
    },
  ],
  fillInTheBlanks: [
    "1. Washing hands is a good ________. (habit)",
    "2. You should wash hands before and after eating ________. (food)",
    "3. Do not forget to wash your hands after using the ________. (toilet)",
    "4. You must wash your hands after touching an ________. (animal)",
    "5. Wash your hands regularly to stay ________. (healthy)",
  ],
  matching: [
    { a: "Before & after eating", b: "to stay clean after sneezing" },
    { a: "Before & after touching a wound", b: "after playing outside" },
    { a: "After using the toilet", b: "before and after food" },
    { a: "After coughing or sneezing", b: "always wash hands first too" },
    { a: "After playing with a pet or outside", b: "wash right after the toilet" },
  ],
  shortQuestions: [
    "1. Write 3 situations when we must wash hands BEFORE and AFTER.",
    "2. Write 3 situations when we must wash hands AFTER.",
  ],
});

const U7_L4_SING_A_RAINBOW: SlideDeck = buildClass3EnglishGapDeck({
  id: "u7l4-sing-a-rainbow",
  unit: "Unit 7: Save Our Water",
  lesson: "Lesson 4: Rhyme — Sing a Rainbow",
  topic: "7 rainbow colours (red, yellow, indigo, green, violet, orange, blue), modal verb 'Can' & song note (pp. 107–108)",
  thumbnailEmoji: "🌈",
  themeAccent: "sky",

  subtitle1: "রংধনুর ৭ রঙের ছড়া 'Sing a Rainbow', Modal Verb 'Can' ও রঙের তালিকা (পৃ. ১০৭–১০৮)",
  introLines: [
    "After rain stops and sunlight shines through water drops, we see a bright rainbow in the sky!",
    "Name the 7 colours in the textbook poem: red, yellow, indigo, green, violet, orange, blue!",
    "Notice the Grammar focus on page 108: 'Can' is a modal verb used to express ability ('I can sing. I can listen.').",
  ],
  introBangla:
    "Unit 7 Lesson 4-এ শিক্ষার্থীরা 'Sing a Rainbow' ছড়া থেকে রংধনুর ৭টি রঙের ইংরেজি নাম, সামর্থ্য প্রকাশক Modal verb 'Can'-এর ব্যবহার এবং ১৯৫৫ সালের মূল গান থেকে কেন 'pink ও purple' বদলে 'indigo ও violet' নেওয়া হয়েছে সেই বৈজ্ঞানিক ও পাঠ্যবইয়ের তথ্য জানবে।",
  introTask: "List all 7 rainbow colours from the rhyme, then say one thing you can do ('I can ...').",
  introNotes: "রংধনুর আসল ৭ রঙ (VIBGYOR: Violet, Indigo, Blue, Green, Yellow, Orange, Red)-এর সাথে ছড়ার রঙগুলো মিলিয়ে দেখান।",
  introSteps: [
    "ধাপ ১: 'Red and yellow and indigo and green, Violet and orange and blue' গেয়ে ৭ রঙের নাম চিহ্নিত করান।",
    "ধাপ ২: পৃষ্ঠা ১০৮-এর Grammar focus ('Can' = modal verb for ability) এবং ১৯৫৫-এর নোটটি পড়ান।",
  ],

  readTitle: "Full Song/Rhyme: Sing a Rainbow & Cultural Note",
  readSubtitle: "পাঠ্যবই পৃষ্ঠা ১০৭–১০৮: সম্পূর্ণ ছড়া ও ঐতিহাসিক টীকা",
  readLines: [
    "Verse 1 & 3: 'Red and yellow and indigo and green / Violet and orange and blue / I can sing a rainbow / Sing a rainbow / Sing a rainbow too.'",
    "Verse 2: 'Listen with your eyes / Listen with your eyes / And sing everything you see / You can sing a rainbow / Sing a rainbow / Sing along with me.'",
    "Page 108 Note: Popular song written by Arthur Hamilton and sung by Peggy Lee in 1955 (film: Pete Kelly's Blues). Pink & purple in the original were replaced here with indigo and violet to match actual rainbow colours!",
  ],
  readBangla:
    "লাল, হলুদ, নীল (indigo), সবুজ, বেগুনি (violet), কমলা ও আসমানি নীল (blue)—এই সাত রঙে আমি রংধনুর গান গাইতে পারি; চোখ দিয়ে চারপাশের প্রকৃতি দেখে সবার সাথে রংধনু গাও।",
  readNotes: "পৃষ্ঠা ১০৮ Activity D অনুযায়ী খাতায় ৭ রঙের রংধনু এঁকে প্রতিটি রঙের নাম ইংরেজিতে লিখতে বলুন।",

  vocabSubtitle: "7 Rainbow Colours + Modal 'Can': red, yellow, indigo, green, violet, orange, blue",
  vocabLines: [
    "All seven colour words are listed right in page 108 Vocabulary.",
  ],
  vocabBangla: "ছড়ার ৭টি রঙের নাম ও বাংলা অর্থ বানানসহ শিখে নাও।",
  vocabulary: [
    {
      word: "Indigo",
      syllables: ["In", "di", "go"],
      phonetic: "/ˈɪn.dɪ.ɡoʊ/",
      meaning: "গাঢ় নীল বা নীল-বেগুনি মিশ্রিত নীল (রংধনুর ৬ষ্ঠ/২য় স্তরের আসল রঙ)।",
      partOfSpeech: "Noun / Adjective",
      example: "Red and yellow and indigo and green.",
      icon: "🫐",
    },
    {
      word: "Violet",
      syllables: ["Vi", "o", "let"],
      phonetic: "/ˈvaɪə.lət/",
      meaning: "বেগুনি রঙ (মূল গানের purple বদলে আসল রংধনু রঙ হিসেবে ব্যবহৃত)।",
      partOfSpeech: "Noun / Adjective",
      example: "Violet and orange and blue.",
      icon: "🪻",
    },
    {
      word: "Rainbow",
      syllables: ["Rain", "bow"],
      phonetic: "/ˈreɪn.boʊ/",
      meaning: "বৃষ্টি ও রোদের মিলনে আকাশে দেখা ৭ রঙের ধনুক (রংধনু)।",
      partOfSpeech: "Noun",
      example: "How many colours are there in a rainbow? Seven.",
      icon: "🌈",
    },
    {
      word: "Can (Modal Verb)",
      syllables: ["Can"],
      phonetic: "/kæn/",
      meaning: "পারা (সামর্থ্য প্রকাশক Modal Verb): 'I can sing. I can listen.'",
      partOfSpeech: "Modal Verb",
      example: "You can sing a rainbow along with me.",
      icon: "🎵",
    },
  ],
  vocabNotes: "'rainbow' শব্দটি 'rain + bow' দুটি শব্দ মিলে তৈরি হয়েছে—তা ভেঙে দেখান।",

  patternTitle: "Grammar Focus: Modal Verb 'Can' + Science of 7 Colours",
  patternSubtitle: "সামর্থ্য বোঝাতে 'Can'-এর ব্যবহার এবং গোলাপি-বেগুনির পরিবর্তে Indigo ও Violet",
  patternLines: [
    "Modal verb rule: Subject + can + base verb -> 'I can sing.' / 'I can listen.' / 'You can sing a rainbow.'",
    "7 True Rainbow Colours in textbook order: Red, Yellow, Indigo, Green, Violet, Orange, Blue.",
    "Why did the textbook replace 'pink' & 'purple'? Because real rainbows have indigo and violet!",
  ],
  patternBangla:
    "ব্যাকরণ বক্স অনুযায়ী 'Can' একটি Modal Verb এবং এটি দিয়ে কোনো কাজ করার সামর্থ্য বা সক্ষমতা ('পারি') প্রকাশ করা হয়।",
  patternTask: "Underline all 7 colours in the rhyme and make 2 sentences with 'I can...'.",
  patternNotes: "Arthur Hamilton ও Peggy Lee (1955)-এর নাম সংক্ষিপ্ত কুইজের জন্য মনে করিয়ে দিন।",

  sortSubtitle: "True Rainbow Colours (In Text) vs Other Words / Non-Rainbow Note",
  sortIntroLine: "Separate the 7 rainbow colours in the poem from modal verbs/actions & replaced original colours.",
  sortBangla: "পাঠ্যবইয়ের আসল ৭ রংধনু রঙ এবং গান-সংশ্লিষ্ট ব্যাকরণ ও পরিবর্তিত রঙের তথ্য আলাদা করো।",
  sortingGame: {
    cat1: { id: "rainbow_colours", label: "7 Rainbow Colours (পৃ. ১০৮ তালিকা)", icon: "🌈", theme: "emerald" },
    cat2: { id: "grammar_notes", label: "'Can' Ability & 1955 Song Note", icon: "🎵", theme: "amber" },
    items: [
      { id: "c3e-74-1", label: "Red, orange, yellow (warm trio)", category: "rainbow_colours", icon: "🟠" },
      { id: "c3e-74-2", label: "Green and blue", category: "rainbow_colours", icon: "🟢" },
      { id: "c3e-74-3", label: "Indigo and violet (true prism shades)", category: "rainbow_colours", icon: "🟣" },
      { id: "c3e-74-4", label: "'Can' expresses ability (I can sing / listen)", category: "grammar_notes", icon: "🗣️" },
      { id: "c3e-74-5", label: "Written by Arthur Hamilton; sung by Peggy Lee (1955)", category: "grammar_notes", icon: "🎶" },
      { id: "c3e-74-6", label: "Pink & purple replaced by indigo & violet", category: "grammar_notes", icon: "📝" },
    ],
  },
  sortNotes: "'Listen with your eyes' মানে চোখ মেলে চারপাশের সৌন্দর্য দেখে অনুভব করা—তা ব্যাখ্যা করুন।",

  speakSubtitle: "Draw & Sing Your 7-Colour Rainbow (Activity C & D)",
  speakLines: [
    "Draw a rainbow with red, orange, yellow, green, blue, indigo, and violet, and sing together!",
  ],
  speakBangla: "দলীয় ও একক আবৃত্তির পর খাতায় ৭টি সঠিক রঙ দিয়ে রংধনু আঁকো ও কী করতে পারো বলো।",
  debatePrompt: {
    question: "Why was replacing 'pink & purple' with 'indigo & violet' a smart textbook choice?",
    sideA: {
      title: "Science Accuracy",
      points: [
        "Sunlight splits into red, orange, yellow, green, blue, indigo, and violet.",
        "Pink is not in the visible rainbow spectrum.",
      ],
    },
    sideB: {
      title: "Expressing Ability with 'Can'",
      points: [
        "Every student learns 'I can sing' and 'I can paint a rainbow.'",
        "'Can' is easy to reuse for swimming, reading, and saving water!",
      ],
    },
  },
  speakNotes: "Unit 7 'Save Our Water'-এর সাথে বৃষ্টির ফোঁটায় রংধনু সৃষ্টির সুন্দর সংযোগ তুলে ধরুন।",

  quizSubtitle: "Unit 7 Lesson 4: Rhyme: Sing a Rainbow — Quick Check",
  quiz: {
    question: "Which two original colours were replaced by 'indigo' and 'violet' in our textbook version of 'Sing a Rainbow'?",
    options: ["Black and white", "Pink and purple", "Brown and grey", "Gold and silver"],
    answer: "Pink and purple",
    hint: "Page 108 note: pink and purple are not actually colours of the rainbow, so they are replaced with indigo and violet.",
  },
  quizNotes: "উত্তর যাচাই করে ক–ঘ বিভাগের ২০ নম্বরের ওয়ার্কশিট খাতায় সম্পন্ন করতে দিন।",

  mcq: [
    {
      q: "How many colours are there in a rainbow?",
      options: ["5", "6", "7", "8"],
      answer: "7",
    },
    {
      q: "According to page 108 Grammar focus, what is 'Can' and why is it used?",
      options: [
        "A pronoun for names",
        "A modal verb used to express ability",
        "A rain word",
        "A colour of the sky",
      ],
      answer: "A modal verb used to express ability",
    },
    {
      q: "Who wrote the original song 'Sing a Rainbow' (sung in 1955 by Peggy Lee)?",
      options: ["Robert Louis", "Arthur Hamilton", "William Blake", "Rabindranath Tagore"],
      answer: "Arthur Hamilton",
    },
    {
      q: "Which colour pair is added in the current textbook version instead of pink and purple?",
      options: ["black and grey", "indigo and violet", "silver and brown", "cream and cyan"],
      answer: "indigo and violet",
    },
    {
      q: "Complete the line: 'Listen with your ______ / And sing everything you see.'",
      options: ["ears", "eyes", "hands", "feet"],
      answer: "eyes",
    },
  ],
  fillInTheBlanks: [
    "1. Red and yellow and ________ and green. (indigo)",
    "2. ________ and orange and blue. (Violet)",
    "3. I can ________ a rainbow. (sing)",
    "4. Listen with your ________. (eyes)",
    "5. 'Can' is a modal verb used to express ________. (ability)",
  ],
  matching: [
    { a: "Rainbow colours count", b: "used to express ability (I can sing)" },
    { a: "Indigo and violet", b: "replaced in this textbook version" },
    { a: "Pink and purple", b: "Arthur Hamilton (sung by Peggy Lee, 1955)" },
    { a: "Modal verb 'Can'", b: "Seven colours" },
    { a: "Original song writer", b: "actual rainbow colours in lines 1–2" },
  ],
  shortQuestions: [
    "1. Write the names of all seven colours mentioned in 'Sing a Rainbow'.",
    "2. What is 'Can' in grammar, and write two sentences starting with 'I can...'?",
  ],
});

export const CLASS3_ENGLISH_GAP_B_DECKS: Record<string, SlideDeck> = {
  [U4_L1_MIDDLE_AE_E.id]: U4_L1_MIDDLE_AE_E,
  [U4_L2_MIDDLE_I.id]: U4_L2_MIDDLE_I,
  [U4_L3_ROW_YOUR_BOAT.id]: U4_L3_ROW_YOUR_BOAT,
  [U4_L4_MIDDLE_A_U.id]: U4_L4_MIDDLE_A_U,
  [U4_L5_NUMBERS_91_100.id]: U4_L5_NUMBERS_91_100,
  [U5_L5_RAIN_RAIN_GO_AWAY.id]: U5_L5_RAIN_RAIN_GO_AWAY,
  [U6_L3_WHEN_TO_WASH_HANDS.id]: U6_L3_WHEN_TO_WASH_HANDS,
  [U7_L4_SING_A_RAINBOW.id]: U7_L4_SING_A_RAINBOW,
};
