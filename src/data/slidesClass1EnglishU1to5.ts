import type { SlideDeck } from "./slidesTypes";
import { buildClass1EnglishDeck } from "./slidesClass1EnglishShared";

export const CLASS1_ENGLISH_U1_TO_5_DECKS: Record<string, SlideDeck> = {
  "c1-u1-greetings-farewells": buildClass1EnglishDeck({
    id: "c1-u1-greetings-farewells",
    unit: "Unit 1",
    lesson: "Unit 1 (L1–6): Greetings & Farewells",
    topic: "Good Morning, How Are You, Goodbye & Rhyme 'Two Little Blackbirds' (pp. 2–10)",
    thumbnailEmoji: "👋",
    subtitle1: "সকালের অভিবাদন, কুশল বিনিময়, বিদায় জানানো এবং 'Two Little Blackbirds' ছড়া",
    introLines: [
      "Lessons 1–2 (Good Morning): Tuly, Rafi, Kaiser, Monika, Mala and Arina greet their teacher and friends every morning.",
      "Lessons 3–4 (How Are You?): Raju, Sheela, Alam, Shihab, Sakib, Sara and Rita ask 'How are you?' and answer 'Fine, thank you.'",
      "Lessons 5–6 (Goodbye & Rhyme): Runa, Ratan, Toma, Ranu and Robi say 'It's time to go. Bye, Ranu. Bye bye, Robi.', plus 'Two Little Blackbirds'.",
    ],
    introBangla:
      "১ম শ্রেণির প্রথম ইউনিটে শিশুরা আনন্দময় পরিবেশে সকালে শুভেচ্ছা জানাতে ('Good morning'), খোঁজ নিতে ('How are you?') এবং ছুটির পর সুন্দরভাবে বিদায় নিতে ('Goodbye / Bye') শেখে।",
    introTask:
      "Walk around the classroom with a smile, shake hands politely, and say 'Good morning' and 'How are you?' to two friends.",
    introNotes:
      "আগে থাকা পুরোনো c1-english-greetings-alphabet পাঠের ২০২৬ পাঠ্যবইয়ের পূর্ণাঙ্গ ইউনিট ১ সংস্করণ এটি।",
    introSteps: [
      "Tuly ও Rafi-র ছবির মতো শিক্ষককে 'Good morning, Teacher' এবং বন্ধুকে 'Good morning, Friend' বলতে শেখান।",
      "'Two Little Blackbirds' ছড়ায় আঙুল দিয়ে পাখি উড়ে যাওয়ার ভঙ্গি করান।",
    ],
    readTitle: "Morning Greetings & Two Little Blackbirds",
    readSubtitle: "পাঠ্যবইয়ের সংলাপ এবং 'Peter & Paul' ছড়া",
    readLines: [
      "Teacher: Good morning, students. Students: Good morning, Teacher. Kaiser: Good morning, Monika. Alam: How are you, Shihab? Shihab: I'm fine, thank you.",
      "Runa & Ratan: It's time to go. Goodbye, Toma. Bye, Ranu. Bye bye, Robi.",
      "Rhyme: Two little blackbirds sitting on a wall. One called Peter, one called Paul. Fly away, Peter. Fly away, Paul. Goodbye, Peter. Goodbye, Paul.",
    ],
    readBangla:
      "একটি দেয়ালের ওপর বসে থাকা দুটি ছোট কালো পাখি (Peter ও Paul) উড়ে যাওয়ার মাধ্যমে 'Goodbye' কথাটি মজার ছন্দে শেখানো হয়েছে।",
    dialogue: [
      { speaker: "Tuly", text: "Good morning, Rafi. How are you today?", avatar: "👧" },
      { speaker: "Rafi", text: "Good morning, Tuly. I am fine, thank you. And you?", avatar: "👦" },
      { speaker: "Ranu", text: "It is time to go home. Goodbye, Robi.", avatar: "👧" },
      { speaker: "Robi", text: "Bye, Ranu. See you tomorrow in class.", avatar: "👦" },
    ],
    readNotes:
      "Peter ও Paul পাখি দুটির নাম ধরে উড়ে যাওয়ার ভঙ্গি করলে শিশুরা দ্রুত ছড়াটি মুখস্থ করে।",
    vocabSubtitle: "প্রতিদিনের ইংরেজি অভিবাদন ও ছড়ার শব্দ",
    vocabLines: [
      "Practice saying Morning, Fine, Thank you, Goodbye and Blackbird with clear stress.",
    ],
    vocabBangla:
      "ইংরেজি কথোপকথনে ভদ্র ও মিষ্টি অভিবাদনের ৫টি মূল শব্দ।",
    vocabulary: [
      { word: "Good morning", syllables: ["Good", "morn-ing"], phonetic: "/ɡʊd ˈmɔːrnɪŋ/", meaning: "শুভ সকাল (সকালের অভিবাদন)", example: "Good morning, Mala and Arina." },
      { word: "Fine", syllables: ["Fine"], phonetic: "/faɪn/", meaning: "ভালো বা সুস্থ আছি", example: "I am fine, thank you." },
      { word: "Thank you", syllables: ["Thank", "you"], phonetic: "/θæŋk juː/", meaning: "ধন্যবাদ (কৃতজ্ঞতা প্রকাশ)", example: "Fine, thank you, Sakib." },
      { word: "Goodbye", syllables: ["Good", "bye"], phonetic: "/ɡʊdˈbaɪ/", meaning: "বিদায় (চলে যাওয়ার সময় বলা)", example: "It's time to go. Goodbye." },
      { word: "Blackbird", syllables: ["Black", "bird"], phonetic: "/ˈblækbɜːrd/", meaning: "ছোট কালো পাখি", example: "Two little blackbirds sitting on a wall." },
    ],
    vocabNotes: "'Bye' ও 'Bye bye' ঘরোয়া বা বন্ধুদের মধ্যে ছোট করে বলা হয় তা জানিয়ে দিন।",
    patternTitle: "Question & Response Pattern",
    patternSubtitle: "সাক্ষাৎ, কুশল ও বিদায়ের সহজ বাক্য কাঠামো",
    patternLines: [
      "Greeting in the morning: 'Good morning, [Name].' -> Reply: 'Good morning, [Name].'",
      "Asking politely: 'How are you?' -> Reply: 'I'm fine, thank you.'",
      "Taking leave: 'It's time to go. Goodbye / Bye bye.'",
    ],
    patternBangla:
      "সকালের শুরুতে 'Good morning', দেখা হলে 'How are you?', আর যাওয়ার সময় 'Goodbye' ব্যবহার করতে হয়।",
    patternTask:
      "Match Kaiser with Monika and Alam with Shihab to act out a 3-step greeting-and-goodbye conversation.",
    patternNotes:
      "রোল-প্লে করানোর সময় চোখের দিকে তাকিয়ে (eye contact) হাসিমুখে কথা বলতে উৎসাহ দিন।",
    sortSubtitle: "Meeting Greetings (দেখা হলে) vs Farewells (বিদায় নেওয়ার সময়)",
    sortIntroLine: "Sort these expressions into 'Saying Hello' and 'Saying Goodbye'.",
    sortBangla:
      "কখন কোন ইংরেজি বাক্য বলতে হয় তা সঠিক বাক্সে সাজাও।",
    sortingGame: {
      instruction: "Group the expressions by when we use them",
      cat1: { id: "meet", label: "Meeting & Asking (দেখা হলে)", icon: "☀️", theme: "sky" },
      cat2: { id: "leave", label: "Leaving & Goodbye (বিদায় বেলায়)", icon: "👋", theme: "emerald" },
      items: [
        { id: "c1e1s1", label: "Good morning, Teacher", category: "meet" },
        { id: "c1e1s2", label: "How are you, Raju?", category: "meet" },
        { id: "c1e1s3", label: "I'm fine, thank you", category: "meet" },
        { id: "c1e1s4", label: "Goodbye, Peter and Paul", category: "leave" },
        { id: "c1e1s5", label: "It's time to go", category: "leave" },
        { id: "c1e1s6", label: "Bye bye, Robi", category: "leave" },
      ],
    },
    sortNotes: "শিক্ষার্থীদের দিয়ে একটি 'Meeting' এবং একটি 'Leaving' সংলাপ বলান।",
    speakSubtitle: "Politeness in Daily Class Life",
    speakLines: [
      "Why do Sara, Rita, Tuly and Rafi always add 'thank you' after saying 'I'm fine'?",
    ],
    speakBangla:
      "শুধু উত্তর না দিয়ে 'Thank you' বললে কথায় ভদ্রতা ও আন্তরিকতা প্রকাশ পায়।",
    debatePrompt: {
      title: "Classroom Talk: Greetings at School",
      question: "Which part makes your school day happier: morning greetings or singing rhymes?",
      sideA: {
        title: "Smiling Morning Greetings",
        points: [
          "Tuly, Rafi and Kaiser start the day with friendly 'Good morning' smiles.",
          "Asking 'How are you?' shows we care about friends.",
        ],
      },
      sideB: {
        title: "Rhyme & Action Songs",
        points: [
          "'Two Little Blackbirds' helps us practise 'Goodbye' with finger play.",
          "Rhythm makes English words stick easily.",
        ],
      },
      teacherTip: "Friendly greetings plus playful rhymes build confident English speakers.",
    },
    speakNotes: "শিক্ষার্থীদের একে অপরের নাম ধরে 'How are you?' অনুশীলন করান।",
    quizSubtitle: "Unit 1 Check",
    quiz: {
      question: "In 'Two Little Blackbirds', what are the names of the two birds sitting on the wall?",
      options: ["Peter and Paul", "Ranu and Robi", "Tuly and Rafi", "Kaiser and Alam"],
      answer: "Peter and Paul",
      hint: "Line 2 of the rhyme: 'One called Peter, one called Paul.'",
    },
    quizNotes: "কুইজ শেষে ওয়ার্কশিটে ৪ ধরনের প্রশ্ন খাতায় লিখতে দিন।",
    mcq: [
      { q: "What do we say when we meet our teacher in the morning?", options: ["Good morning, Teacher", "Goodbye, Teacher", "Fly away", "Sit down"], answer: "Good morning, Teacher" },
      { q: "How do Shihab and Sheela answer 'How are you?'", options: ["Fine, thank you", "It's time to go", "Sitting on a wall", "Good morning"], answer: "Fine, thank you" },
      { q: "What did Ranu and Robi say when leaving?", options: ["Bye / Bye bye", "How are you", "One called Peter", "Good morning"], answer: "Bye / Bye bye" },
      { q: "Where were the two little blackbirds sitting?", options: ["On a wall", "In a boat", "On a table", "In a nest"], answer: "On a wall" },
      { q: "What were the two blackbirds named?", options: ["Peter and Paul", "Raju and Sara", "Runa and Ratan", "Shihab and Alam"], answer: "Peter and Paul" },
    ],
    fillInTheBlanks: [
      "Good _____, Teacher.",
      "How are _____?",
      "I am _____, thank you.",
      "It is time to _____. Goodbye.",
      "Two little _____ sitting on a wall.",
    ],
    matching: [
      { a: "Good morning", b: "Sitting on a wall" },
      { a: "How are you?", b: "Peter and Paul" },
      { a: "Two blackbirds", b: "Greeting in morning" },
      { a: "It's time to go", b: "Fine, thank you" },
      { a: "Two birds' names", b: "Goodbye / Bye" },
    ],
    shortQuestions: [
      "Write two sentences showing how Raju asks Sheela how she is and how she replies.",
      "Write the first two lines of the rhyme 'Two Little Blackbirds'.",
    ],
  }),

  "c1-u2-alphabet-and-numbers": buildClass1EnglishDeck({
    id: "c1-u2-alphabet-and-numbers",
    unit: "Unit 2",
    lesson: "Unit 2 (L1–21): Alphabet (aA–zZ) & Numbers 1–10",
    topic: "The Alphabet Song, All 26 Letters aA–zZ, Numbers 1–10 & Counting Rhymes (pp. 12–64)",
    thumbnailEmoji: "🔤",
    subtitle1: "ইংরেজি ২৬টি বর্ণ (aA থেকে zZ), ১ থেকে ১০ সংখ্যা গণনা এবং ৪টি জনপ্রিয় ছড়া",
    introLines: [
      "Lesson 1: The Alphabet Song (A–Z) and joining letters in playful rhythm.",
      "Alphabet aA–zZ Textbook Words: ant/apple, bat/ball, cat/cow, dog/duck, egg/eagle, fish/frog, goat/girl, hen/home, insects/ice, jug/jeep, kite/kingfisher, lotus/leaf, moon/mango, net/nest, ox/oil, pen/pot, quilt/queen, ruler/rat, sun/sky, tomato/turtle, umbrella, van, water, x-ray, yoke, zebra.",
      "Numbers 1–10 & Rhymes: 'Two Little Hands' (L5), 'Counting Cats' (L8: brown, white, black, red cats), and 'One, Two, Three, Four, Five, once I caught a fish alive' (L15).",
    ],
    introBangla:
      "১ম শ্রেণির সবচেয়ে বড় ইউনিট (২১টি পাঠ) এটি। এখানে 'aA' থেকে 'zZ' পর্যন্ত ২৬টি ছোট ও বড় হাতের অক্ষর (small & capital) ছবি-শব্দের মাধ্যমে এবং ১–১০ সংখ্যা ও তিনটি ছড়া শেখানো হয়েছে।",
    introTask:
      "Sing 'The Alphabet Song' slowly, point to each letter from aA to zZ, and count 1 to 10 on your fingers.",
    introNotes:
      "বর্ণমালা শেখানোর সময় বইয়ের ক্রমানুসারে small letter আগে ও Capital letter পরে (aA, bB ... zZ) দেখানো হয়েছে।",
    introSteps: [
      "Class 1-এর নিজস্ব শব্দগুলো (যেমন k=kite/kingfisher, l=lotus/leaf, q=quilt/queen, y=yoke) বিশেষভাবে অনুশীলন করান।",
      "'Two Little Hands' এবং 'Counting Cats' (1 cat, 2 cats, 3 cats, 4 cats) হাতে-তালি ও আঙুল দেখিয়ে পড়ান।",
    ],
    readTitle: "Unit 2 Rhymes: Hands, Cats & Fish Alive",
    readSubtitle: "বইয়ের তিনটি গণনা ও অঙ্গভঙ্গির ছড়া",
    readLines: [
      "Two Little Hands (L5): Two little hands to clap clap clap, two little legs go tap tap tap, two little eyes are open wide, one little head goes side to side.",
      "Counting Cats (L8): 1 cat, 2 cats, Brown cat, white cat. 3 cats, 4 cats, Black cat, red cat. Count the cats at the door: 1, 2, 3, 4.",
      "Fish Song (L15): One, two, three, four, five, once I caught a fish alive. Six, seven, eight, nine, ten, then I let it go again.",
    ],
    readBangla:
      "হাত তালি (clap), পায়ে টোকা (tap), চার রঙের বিড়াল গণনা এবং ১–১০ পর্যন্ত মাছ ধরার ছড়া দিয়ে ইংরেজি সংখ্যা শেখানো হয়েছে।",
    dialogue: [
      { speaker: "Teacher", text: "Let's sing the Alphabet Song and name two words for K and L.", avatar: "👩‍🏫" },
      { speaker: "Mala", text: "K is for kite and kingfisher. L is for lotus and leaf.", avatar: "👧" },
      { speaker: "Arina", text: "Look at the door — 1, 2, 3, 4 cats: brown, white, black and red.", avatar: "👧" },
      { speaker: "Kaiser", text: "One, two, three, four, five — once I caught a fish alive, then six to ten.", avatar: "👦" },
    ],
    readNotes: "শিশুদের ছড়ার তালে হাত ও পা নড়াচড়া করতে দিয়ে পড়াকে আনন্দময় করুন।",
    vocabSubtitle: "পাঠ্যবইয়ের বিশেষ বর্ণ-শব্দ ও সংখ্যার ছড়া",
    vocabLines: [
      "Learn Class 1 textbook words like kingfisher, lotus, quilt, turtle and yoke.",
    ],
    vocabBangla:
      "পাঠ্যবইয়ের ২৬টি বর্ণের মধ্য থেকে ৫টি বিশেষ পরিচিত ও নতুন শব্দ।",
    vocabulary: [
      { word: "Kingfisher", syllables: ["King", "fish-er"], phonetic: "/ˈkɪŋˌfɪʃər/", meaning: "মাছরাঙা পাখি (K বর্ণের শব্দ)", example: "K is for kite and kingfisher." },
      { word: "Lotus", syllables: ["Lo", "tus"], phonetic: "/ˈloʊtəs/", meaning: "পদ্ম ফুল (L বর্ণের শব্দ)", example: "L is for lotus and leaf." },
      { word: "Quilt", syllables: ["Quilt"], phonetic: "/kwɪlt/", meaning: "কাঁথা বা লেপ (Q বর্ণের শব্দ)", example: "Q is for quilt and queen." },
      { word: "Turtle", syllables: ["Tur", "tle"], phonetic: "/ˈtɜːrtl/", meaning: "কচ্ছপ বা কাছিম (T বর্ণের শব্দ)", example: "T is for tomato and turtle." },
      { word: "Yoke", syllables: ["Yoke"], phonetic: "/joʊk/", meaning: "লাঙলের জোয়াল (Y বর্ণের শব্দ)", example: "Y is for yoke." },
    ],
    vocabNotes: "ছোট 'yoke' (জোয়াল — Y) আর 'x-ray' (রঞ্জনরশ্মি — X) ছবি দেখিয়ে চিনিয়ে দিন।",
    patternTitle: "Small-Capital Pairs (aA–zZ) & Numbers 1–10",
    patternSubtitle: "ছোট-বড় বর্ণ জোড়া এবং ১–১০ গণনা",
    patternLines: [
      "Letters Aa–Mm: ant, bat, cat, dog, egg, fish, goat, hen, insects, jug, kite, lotus, moon.",
      "Letters Nn–Zz: net, ox, pen, quilt, ruler, sun, tomato, umbrella, van, water, x-ray, yoke, zebra.",
      "Numbers 1 to 10: 1 one, 2 two, 3 three, 4 four, 5 five, 6 six, 7 seven, 8 eight, 9 nine, 10 ten.",
    ],
    patternBangla:
      "ইংরেজিতে প্রতিটি বর্ণের ছোট রূপ (small) ও বড় রূপ (capital) থাকে; যেমন aA, mM, uU, zZ — আর ১ থেকে ১০ হলো শুরুর দশটি সংখ্যা।",
    patternTask:
      "Open the interactive Alphabet & Number Grid in the studio to tap letters from aA to zZ and count 1–10 aloud.",
    patternNotes:
      "b আর d এবং p আর q লেখার সময় শিশুদের দিক যেন ভুল না হয় তা বোর্ডে দেখিয়ে দিন।",
    sortSubtitle: "Letters A–M vs Letters N–Z",
    sortIntroLine: "Sort these textbook words into First Half (Aa–Mm) and Second Half (Nn–Zz).",
    sortBangla:
      "প্রথম অক্ষর দেখে বর্ণমালার প্রথমার্ধ ও দ্বিতীয়ার্ধে আলাদা করো।",
    sortingGame: {
      instruction: "Group textbook words by starting letter",
      cat1: { id: "first_half", label: "First Half (Aa–Mm)", icon: "🍏", theme: "sky" },
      cat2: { id: "second_half", label: "Second Half (Nn–Zz)", icon: "🦓", theme: "emerald" },
      items: [
        { id: "c1e2s1", label: "ant, apple, eagle, frog", category: "first_half" },
        { id: "c1e2s2", label: "hen, insects, jug, jeep", category: "first_half" },
        { id: "c1e2s3", label: "kite, lotus, mango, moon", category: "first_half" },
        { id: "c1e2s4", label: "net, ox, pen, quilt", category: "second_half" },
        { id: "c1e2s5", label: "ruler, sun, turtle, umbrella", category: "second_half" },
        { id: "c1e2s6", label: "van, water, x-ray, yoke, zebra", category: "second_half" },
      ],
    },
    sortNotes: "একজনকে a–m ও আরেকজনকে n–z পযন্ত শব্দ বলতে দিন।",
    speakSubtitle: "Learning Through Songs & Actions",
    speakLines: [
      "In Unit 2, students use clapping hands, tapping legs and counting coloured cats to remember 1–10.",
    ],
    speakBangla:
      "গান ও অঙ্গভঙ্গি করে পড়লে ছোট-বড় বর্ণ আর ১–১০ সংখ্যা খেলাচ্ছলেই শেখা হয়ে যায়।",
    debatePrompt: {
      title: "Learning Fun: Counting with Rhymes vs Letter Flashcards",
      question: "How do you remember numbers 1 to 10 and letters Aa to Zz fastest?",
      sideA: {
        title: "Singing Action Rhymes",
        points: [
          "'Two Little Hands' and 'Fish Alive' make 1–10 counting lively.",
          "Clapping and tapping involve the whole body.",
        ],
      },
      sideB: {
        title: "Picture & Word Matching",
        points: [
          "Seeing lotus for L and zebra for Z connects sound to meaning.",
          "Matching small 'a' with capital 'A' helps reading books.",
        ],
      },
      teacherTip: "Combining songs with picture words gives complete alphabet mastery.",
    },
    speakNotes: "ক্লাসে 'Two Little Hands' গানটি সবাই মিলে গাইতে বলুন।",
    quizSubtitle: "Unit 2 Check",
    quiz: {
      question: "In Unit 2 ('Counting Cats'), what colours are the 4 cats at the door?",
      options: [
        "Brown, white, black and red",
        "Blue, green, pink and yellow",
        "Orange, grey, purple and blue",
        "Only black and white",
      ],
      answer: "Brown, white, black and red",
      hint: "'1 cat, 2 cats, Brown cat, white cat. 3 cats, 4 cats, Black cat, red cat.'",
    },
    quizNotes: "কুইজের পর ওয়ার্কশিটে A–Z শব্দ ও সংখ্যা ১–১০ লিখতে দিন।",
    mcq: [
      { q: "Which textbook word starts with the letter Kk?", options: ["kite and kingfisher", "lotus and leaf", "quilt and queen", "van and zebra"], answer: "kite and kingfisher" },
      { q: "In 'Two Little Hands', what do two little hands do?", options: ["clap clap clap", "tap tap tap", "open wide", "go side to side"], answer: "clap clap clap" },
      { q: "What did the speaker catch alive in Lesson 15 rhyme?", options: ["a fish", "a frog", "a duck", "a rat"], answer: "a fish" },
      { q: "Which textbook words start with Uu, Vv and Ww?", options: ["umbrella, van, water", "ox, pen, quilt", "sun, tomato, turtle", "x-ray, yoke, zebra"], answer: "umbrella, van, water" },
      { q: "Which number comes right after 6 and before 8?", options: ["7 (seven)", "5 (five)", "9 (nine)", "10 (ten)"], answer: "7 (seven)" },
    ],
    fillInTheBlanks: [
      "Two little hands to _____ clap clap.",
      "Two little _____ go tap tap tap.",
      "Once I caught a _____ alive.",
      "Q is for _____ and queen.",
      "Z is for _____.",
    ],
    matching: [
      { a: "K / k", b: "umbrella & water" },
      { a: "L / l", b: "once I caught a fish" },
      { a: "Q / q", b: "kite & kingfisher" },
      { a: "U & W", b: "quilt & queen" },
      { a: "1 to 5 rhyme", b: "lotus & leaf" },
    ],
    shortQuestions: [
      "Write one textbook word each for the letters K, L, M, Q and Z.",
      "Write all number words from 1 (one) to 10 (ten) in order.",
    ],
  }),

  "c1-u3-classroom-instructions": buildClass1EnglishDeck({
    id: "c1-u3-classroom-instructions",
    unit: "Unit 3",
    lesson: "Unit 3 (L1–3): Classroom Instructions & Body Parts",
    topic: "Polite Classroom Commands (Mouri & Kazi), Simon Says, Body Parts & 'Head, Shoulders, Knees and Toes' (pp. 65–73)",
    thumbnailEmoji: "🪑",
    subtitle1: "শ্রেণিকক্ষের ইংরেজি নির্দেশ (Sit down / Stand up / Open your book), শরীরের অঙ্গ ও গান",
    introLines: [
      "Lesson 1 (Classroom Instructions 1): Mouri & Kazi practise polite instructions: 'Sit down, please; Come in, please; Stand up, please; Listen, please; Come here, please; Go to your seat, please; Show me your book, please.'",
      "Lesson 2 (Classroom Instructions 2): 'Open your book/bag, please; Go to the door, please; Look at the board/picture/number; Say/Write A, please; Clap.'",
      "Lesson 3 (Commands & Body Parts): 'Simon says' game, 15 body parts (head, hair, ear, eye, nose, neck, mouth, shoulders, chest, arm, hand, finger, knee, leg, toes), and song 'Head, Shoulders, Knees and Toes'.",
    ],
    introBangla:
      "শ্রেণিকক্ষে শিক্ষক বা সহপাঠী ভদ্রভাবে 'please' বলে যেসব নির্দেশ দেন সেগুলো শুনে কাজ করা এবং নিজের শরীরের অঙ্গ-প্রত্যঙ্গের ইংরেজি নাম জানা এই ইউনিটের লক্ষ্য।",
    introTask:
      "Play 'Simon says': follow an instruction like 'Touch your nose' only when it starts with 'Simon says', and tap body parts while singing.",
    introNotes:
      "নির্দেশ দেওয়ার সময় 'please' যোগ করলে ভদ্র অনুরোধ হয় — এটি শিশুদের মনে করিয়ে দিন।",
    introSteps: [
      "Mouri ও Kazi-র নির্দেশনাগুলো শ্রেণিতে দাঁড়িয়ে, বসে ও দরজার কাছে গিয়ে হাতে-কলমে করান।",
      "'Head, shoulders, knees and toes' গাওয়ার সময় দুই হাতে প্রতিটি অঙ্গ স্পর্শ করতে বলুন।",
    ],
    readTitle: "Commands, Polite Requests & Body Parts Song",
    readSubtitle: "শ্রেণিকক্ষের নির্দেশনা এবং শরীরের অঙ্গের গান",
    readLines: [
      "Classroom 1: Sit down, please. Stand up, please. Come in, please. Listen, please. Come here, please. Go to your seat, please. Show me your book, please.",
      "Classroom 2: Open your book, please. Open your bag, please. Go to the door, please. Look at the board. Look at the picture. Write 'A', please.",
      "Song (L3): Head, shoulders, knees and toes, knees and toes. And eyes, and ears, and mouth, and nose. Head, shoulders, knees and toes.",
    ],
    readBangla:
      "এই গান ও নির্দেশগুলো অনুশীলন করলে শিশুরা শ্রবণ ও তাৎক্ষণিক সাড়া দেওয়ার ক্ষমতা (Listening & Responding) অর্জন করে।",
    dialogue: [
      { speaker: "Teacher", text: "Come in, Mouri. Go to your seat, please. Now open your book, please.", avatar: "👩‍🏫" },
      { speaker: "Mouri", text: "Yes, Teacher. Kazi, let us look at the board and write 'A'.", avatar: "👧" },
      { speaker: "Kazi", text: "Let's play 'Simon says'. Simon says touch your shoulders and knees.", avatar: "👦" },
      { speaker: "Mouri", text: "Look, here are my eyes, ears, mouth, nose and toes too.", avatar: "👧" },
    ],
    readNotes: "অঙ্গ-প্রত্যঙ্গের ১৫টি নাম ছবিতে আঙুল দিয়ে দেখিয়ে উচ্চারণ করান।",
    vocabSubtitle: "শরীরের অঙ্গ ও শ্রেণিকক্ষের কাজের শব্দ",
    vocabLines: [
      "Tap and pronounce shoulders, knees, toes, finger and elbow/chest clearly.",
    ],
    vocabBangla:
      "পাঠ্যবইয়ের শরীর ও শ্রেণিকক্ষ বিষয়ক ৫টি মূল শব্দ।",
    vocabulary: [
      { word: "Shoulders", syllables: ["Shoul", "ders"], phonetic: "/ˈʃoʊldərz/", meaning: "দুই কাঁধ", example: "Touch your shoulders gently." },
      { word: "Knees", syllables: ["Knees"], phonetic: "/niːz/", meaning: "দুই হাঁটু", example: "Bend your knees slightly." },
      { word: "Toes", syllables: ["Toes"], phonetic: "/toʊz/", meaning: "পায়ের আঙুলগুলো", example: "Point to your toes." },
      { word: "Finger", syllables: ["Fin", "ger"], phonetic: "/ˈfɪŋɡər/", meaning: "হাতের আঙুল", example: "Count 1 to 10 on your finger." },
      { word: "Board", syllables: ["Board"], phonetic: "/bɔːrd/", meaning: "শ্রেণিকক্ষের ব্ল্যাকবোর্ড বা লেখার বোর্ড", example: "Look at the board, please." },
    ],
    vocabNotes: "'Fingers' হাতের আঙুল ও 'Toes' পায়ের আঙুল — এই পার্থক্য শিশুদের চিনিয়ে দিন।",
    patternTitle: "Polite Requests ('..., please') & Body Map",
    patternSubtitle: "অনুরোধ বাক্য গঠন এবং 'Simon says' খেলা",
    patternLines: [
      "Polite structure: [Action Verb] + [object/place] + ', please.' (Open your bag, please.)",
      "Simon Says rule: Do it ONLY if you hear 'Simon says' before the command.",
      "15 Body Parts in Unit 3: head, hair, ear, eye, nose, neck, mouth, shoulders, chest, arm, hand, finger, knee, leg, toes.",
    ],
    patternBangla:
      "ইংরেজিতে ভদ্রভাবে কাউকে কিছু করতে বলতে বাক্যের শেষে বা শুরুতে 'please' বসাতে হয়।",
    patternTask:
      "Use the Body Parts & Simon Says Lab in the studio to click body regions and practise polite instructions.",
    patternNotes:
      "কখন 'Look at the board' আর কখন 'Open your book' বলতে হয় তা উদাহরণ দিয়ে বোঝান।",
    sortSubtitle: "Classroom Commands (নির্দেশ) vs Parts of the Body (শরীরের অঙ্গ)",
    sortIntroLine: "Sort these items into 'Classroom Commands' and 'Body Parts'.",
    sortBangla:
      "কোনগুলো কাজের নির্দেশ এবং কোনগুলো শরীরের অংশ তা আলাদা করো।",
    sortingGame: {
      instruction: "Group commands separately from body parts",
      cat1: { id: "cmd", label: "Classroom Commands", icon: "🪑", theme: "sky" },
      cat2: { id: "body", label: "Body Parts", icon: "🧍", theme: "emerald" },
      items: [
        { id: "c1e3s1", label: "Sit down & Stand up, please", category: "cmd" },
        { id: "c1e3s2", label: "Open your book & bag", category: "cmd" },
        { id: "c1e3s3", label: "Look at the board & Clap", category: "cmd" },
        { id: "c1e3s4", label: "Head, hair, eyes, ears", category: "body" },
        { id: "c1e3s5", label: "Nose, mouth, neck, chest", category: "body" },
        { id: "c1e3s6", label: "Shoulders, hand, knees, toes", category: "body" },
      ],
    },
    sortNotes: "'Go to your seat' এবং 'Come here'-এর বিপরীত ভাব দেখিয়ে দিন।",
    speakSubtitle: "Politeness with 'Please' in Class",
    speakLines: [
      "In Unit 3, Mouri and Kazi always say 'please' when asking a friend to open a book or pass a seat.",
    ],
    speakBangla:
      "সহপাঠী ও শিক্ষককে অনুরোধ করার সময় 'please' বললে বন্ধুত্ব ও শৃঙ্খলা বজায় থাকে।",
    debatePrompt: {
      title: "Classroom Etiquette: Why Say 'Please'?",
      question: "How does saying 'please' change an instruction in the classroom?",
      sideA: {
        title: "Polite & Kind Communication",
        points: [
          "'Show me your book, please' sounds warm and respectful.",
          "Friends feel happy to help when asked politely.",
        ],
      },
      sideB: {
        title: "Learning Through Games",
        points: [
          "'Simon says' teaches children to listen carefully before moving.",
          "Both polite requests and listening games keep class orderly.",
        ],
      },
      teacherTip: "Good listening and polite words make every classroom joyful.",
    },
    speakNotes: "সবার শেষে ৫ মিনিট 'Simon says' খেলিয়ে পাঠ শেষ করুন।",
    quizSubtitle: "Unit 3 Check",
    quiz: {
      question: "Which 4 body parts make up the main chorus of the Unit 3 Lesson 3 song?",
      options: [
        "Head, shoulders, knees and toes",
        "Hair, neck, chest and finger",
        "Arm, hand, leg and ear",
        "Mouth, nose, hair and back",
      ],
      answer: "Head, shoulders, knees and toes",
      hint: "Song title: 'Head, Shoulders, Knees and Toes...'",
    },
    quizNotes: "ওয়ার্কশিটের শূন্যস্থান ও শরীরের অংশ মেলানোর কাজ দিন।",
    mcq: [
      { q: "Which word do Mouri and Kazi add to make a classroom command polite?", options: ["please", "go", "clap", "bye"], answer: "please" },
      { q: "What should you do when Teacher says 'Look at the board'?", options: ["See what is on the board", "Close your eyes", "Go outside", "Put away your bag"], answer: "See what is on the board" },
      { q: "In the song, what comes right after 'eyes, and ears, and mouth'?", options: ["and nose", "and arm", "and bag", "and door"], answer: "and nose" },
      { q: "Which body part is used to write 'A' and hold a book?", options: ["hand & finger", "knee & toes", "ear & nose", "hair & neck"], answer: "hand & finger" },
      { q: "When playing 'Simon says', when do you follow the action?", options: ["Only when it begins with 'Simon says'", "Before anyone speaks", "When you sit silently", "Never at all"], answer: "Only when it begins with 'Simon says'" },
    ],
    fillInTheBlanks: [
      "Sit _____, please.",
      "Stand _____, please.",
      "Open your _____, please.",
      "Look at the _____.",
      "Head, shoulders, _____ and toes.",
    ],
    matching: [
      { a: "Open your bag", b: "Simon says" },
      { a: "Listen, please", b: "Head, shoulders, knees, toes" },
      { a: "Song chorus", b: "Take out books/pens" },
      { a: "Write 'A'", b: "Pay careful attention" },
      { a: "Body game", b: "Use hand and finger" },
    ],
    shortQuestions: [
      "Write any three polite classroom instructions from Unit 3 using 'please'.",
      "Name five body parts you see in Unit 3 Lesson 3.",
    ],
  }),

  "c1-u4-questions-and-answers": buildClass1EnglishDeck({
    id: "c1-u4-questions-and-answers",
    unit: "Unit 4",
    lesson: "Unit 4 (L1–6): Questions & Answers (What's This?)",
    topic: "Self-Introduction (Nue Ching & Nafis) and 'What's this?' in Village, City, Home & Classroom (pp. 75–85)",
    thumbnailEmoji: "❓",
    subtitle1: "নিজের নাম বলা ('What's your name?') এবং গ্রাম, শহর, বাড়ি ও শ্রেণিকক্ষের জিনিস চিনে 'What's this?' উত্তর দেওয়া",
    introLines: [
      "Lesson 1 (Introducing): 'Hi, I'm Nue Ching. What's your name?' -> 'Hi, Nue Ching. I'm Nafis.' (also Rita).",
      "Lesson 2 (In the Village): a river, a field, a boat, a net, a house; Lesson 3 (In the City): a zebra crossing, a foot over-bridge, a building, a footpath, a bus.",
      "Lesson 4–6 (At Village Home & In Classroom + Review): a mat, a cock/hen, a goat, a tube-well, a cow; a table, a bag, a clock, a blackboard, a pen, a book.",
    ],
    introBangla:
      "নতুন বন্ধুর নাম জানা ('What's your name?') এবং আশপাশের পরিবেশ — গ্রাম, শহর, গ্রামের বাড়ি ও শ্রেণিকক্ষের জিনিসের দিকে আঙুল তুলে 'What's this?' -> 'It's a ...' উত্তর দিতে শেখায় এই ইউনিট।",
    introTask:
      "Introduce yourself to a classmate like Nue Ching and Nafis, then point to 3 classroom objects asking 'What's this?'",
    introNotes:
      "শহরে নিরাপদ চলাচলের শব্দ zebra crossing, foot over-bridge এবং footpath শিশুদের বুঝিয়ে বলুন।",
    introSteps: [
      "Nue Ching ও Nafis-এর মতো নিজের আসল নাম বসিয়ে জোড়ায় সংলাপ অনুশীলন করান।",
      "গ্রামের ও শহরের ছবির ৫টি করে নতুন জিনিস 'It's a river / It's a zebra crossing' বলে চিনিয়ে দিন।",
    ],
    readTitle: "Nue Ching & Nafis + Around Village & City",
    readSubtitle: "পরিচিতি সংলাপ এবং চার জায়গার 'What's this?' পাঠ",
    readLines: [
      "Nue Ching: Hi, I'm Nue Ching. What's your name? Nafis: Hi, Nue Ching. I'm Nafis. Nice to meet you, Rita.",
      "In the Village (L2): What's this? It's a river, a field, a boat, a net, a house. At Village Home (L4): a mat, a cock, a hen, a goat, a tube-well, a cow.",
      "In the City (L3): a zebra crossing, a foot over-bridge, a building, a footpath, a bus. In the Classroom (L5): a table, a bag, a clock, a blackboard, a pen, a book.",
    ],
    readBangla:
      "চারটি পরিচিত পরিবেশের মোট ২১টি জিনিস ইংরেজিতে চিনতে ও বলতে পারা এই ইউনিটের বড় সাফল্য।",
    dialogue: [
      { speaker: "Nue Ching", text: "Hi, I'm Nue Ching. What's your name?", avatar: "👧" },
      { speaker: "Nafis", text: "Hi, Nue Ching. I'm Nafis. Look at this picture. What's this?", avatar: "👦" },
      { speaker: "Nue Ching", text: "It's a boat on a river. And in the city picture, I see a zebra crossing.", avatar: "👧" },
      { speaker: "Nafis", text: "Right. At village home there is a tube-well, and in class we have a clock.", avatar: "👦" },
    ],
    readNotes: "Review Lesson (L6)-এ বল ছোঁড়া ও ফ্ল্যাশকার্ড তোলার খেলা শ্রেণিতে করান।",
    vocabSubtitle: "গ্রাম, শহর, বাড়ি ও স্কুলের বিশেষ শব্দ",
    vocabLines: [
      "Say zebra crossing, foot over-bridge, footpath, tube-well and blackboard aloud.",
    ],
    vocabBangla:
      "ইউনিট ৪-এর ৪টি পরিবেশের ৫টি গুরুত্বপূর্ণ ইংরেজি শব্দ।",
    vocabulary: [
      { word: "Zebra crossing", syllables: ["Ze-bra", "cross-ing"], phonetic: "/ˈziːbrə ˈkrɔːsɪŋ/", meaning: "রাস্তায় নিরাপদে পার হওয়ার সাদা-কালো ডোরাকাটা পথ", example: "We cross the road on a zebra crossing." },
      { word: "Foot over-bridge", syllables: ["Foot", "o-ver-bridge"], phonetic: "/fʊt ˈoʊvər brɪdʒ/", meaning: "রাস্তার ওপর দিয়ে হাঁটার সেতু বা ওভারব্রিজ", example: "Use the foot over-bridge in the city." },
      { word: "Tube-well", syllables: ["Tube", "well"], phonetic: "/ˈtjuːb wel/", meaning: "নলকূপ (পানি তোলার কল)", example: "At the village home, there is a tube-well." },
      { word: "Field", syllables: ["Field"], phonetic: "/fiːld/", meaning: "সবুজ খোলা মাঠ বা ফসলের খেত", example: "A green field is in the village." },
      { word: "Blackboard", syllables: ["Black", "board"], phonetic: "/ˈblækbɔːrd/", meaning: "শ্রেণিকক্ষে লেখার কালো বোর্ড", example: "What's this? It's a blackboard." },
    ],
    vocabNotes: "'Footpath' হলো হাঁটার পথ ও 'Foot over-bridge' হলো ওপর দিয়ে পারাপারের সেতু।",
    patternTitle: "'What's your name?' & 'What's this?'",
    patternSubtitle: "নাম জিজ্ঞাসা ও বস্তু চেনার প্রশ্ন-উত্তর",
    patternLines: [
      "Asking a name: 'Hi, I'm [Name]. What's your name?' -> 'I'm [Name].'",
      "Identifying an object: 'What's this?' -> 'It's a [river / bus / goat / pen].'",
      "Safety note from L3: Always walk on the footpath and cross at a zebra crossing or foot over-bridge.",
    ],
    patternBangla:
      "'What is' সংক্ষেপে 'What's' এবং 'It is' সংক্ষেপে 'It's' বলে — এটি কথ্য ইংরেজিতে খুব ব্যবহৃত হয়।",
    patternTask:
      "Switch scenes (Village, City, Home, Classroom) in the studio to test 'What's this?' cards.",
    patternNotes:
      "একটি জিনিস বুঝাতে 'It's a ...' বলতে হয় তা উদাহরণ দিয়ে বুঝিয়ে দিন।",
    sortSubtitle: "In the Village (গ্রাম) vs In the City (শহর)",
    sortIntroLine: "Sort these things from Lessons 2–4 into Village Life and City Life.",
    sortBangla:
      "পাঠ ২–৪ অনুযায়ী কোন জিনিসটি গ্রামের আর কোনটি শহরের তা সাজাও।",
    sortingGame: {
      instruction: "Match each object to its textbook scene",
      cat1: { id: "village", label: "Village & Home (L2 & L4)", icon: "🌾", theme: "emerald" },
      cat2: { id: "city", label: "City Street (L3)", icon: "🚌", theme: "sky" },
      items: [
        { id: "c1e4s1", label: "a river, a field & a boat", category: "village" },
        { id: "c1e4s2", label: "a net & a village house", category: "village" },
        { id: "c1e4s3", label: "a tube-well, mat, cock, goat", category: "village" },
        { id: "c1e4s4", label: "a zebra crossing", category: "city" },
        { id: "c1e4s5", label: "a foot over-bridge & footpath", category: "city" },
        { id: "c1e4s6", label: "a city bus & tall building", category: "city" },
      ],
    },
    sortNotes: "শিক্ষার্থীদের নিজেদের এলাকায় কী কী দেখা যায় তা ইংরেজিতে বলতে বলুন।",
    speakSubtitle: "Road Safety & Village Nature",
    speakLines: [
      "Both city streets and village fields have special places we must name and respect.",
    ],
    speakBangla:
      "গ্রামে নদী-মাঠ-নলকূপ আর শহরে জেব্রা ক্রসিং ও ফুটপাত আমাদের পরিবেশের অংশ।",
    debatePrompt: {
      title: "Observation Talk: Village Scenery vs City Sights",
      question: "Which Unit 4 scene gives you more interesting 'What's this?' cards to play?",
      sideA: {
        title: "In the Village & Home",
        points: [
          "River, boat, net, green field and gentle farm animals like cows and goats.",
          "Tube-well and woven mat show peaceful village life.",
        ],
      },
      sideB: {
        title: "In the City & Classroom",
        points: [
          "City words teach zebra crossing, footpath and foot over-bridge for safety.",
          "Classroom words like clock, bag, pen and blackboard are used every day.",
        ],
      },
      teacherTip: "Learning words from all four places makes our English useful everywhere.",
    },
    speakNotes: "Review Lesson (L6) মতো বল হাতে নিয়ে Q&A খেলা দিন।",
    quizSubtitle: "Unit 4 Check",
    quiz: {
      question: "Which three objects belong to Unit 4 Lesson 3 ('In the City')?",
      options: [
        "a zebra crossing, a foot over-bridge and a bus",
        "a river, a boat and a net",
        "a tube-well, a mat and a cock",
        "a goat, a cow and a field",
      ],
      answer: "a zebra crossing, a foot over-bridge and a bus",
      hint: "Lesson 3 shows city scenes: zebra crossing, foot over-bridge, building, footpath, bus.",
    },
    quizNotes: "ওয়ার্কশিটে নামের পরিচয় ও ৪ পরিবেশের জিনিস মিলিয়ে লিখতে দিন।",
    mcq: [
      { q: "In Unit 4 Lesson 1, who asks 'Hi, I'm Nue Ching. What's your name?'", options: ["Nue Ching", "Nafis", "Rita", "Mouri"], answer: "Nue Ching" },
      { q: "Which of these is seen in Lesson 2 ('In the Village')?", options: ["a river and a boat", "a zebra crossing", "a tall building", "a clock"], answer: "a river and a boat" },
      { q: "Where can we find a zebra crossing, footpath and foot over-bridge?", options: ["In the city", "In a river", "Inside a bag", "At a tube-well"], answer: "In the city" },
      { q: "Which objects are at the village home in Lesson 4?", options: ["a mat, a tube-well and a goat", "a blackboard and clock", "a bus and building", "a ruler and x-ray"], answer: "a mat, a tube-well and a goat" },
      { q: "How do we correctly answer 'What's this?' for a pen?", options: ["It's a pen.", "What's your name?", "Good morning.", "Yes, I am."], answer: "It's a pen." },
    ],
    fillInTheBlanks: [
      "Hi, I'm Nue Ching. What's your _____?",
      "What's _____? It's a boat.",
      "In the city, we use a _____ crossing to cross safely.",
      "At the village home, people fetch water from a _____.",
      "In the classroom, the teacher writes on the _____.",
    ],
    matching: [
      { a: "In the Village (L2)", b: "clock, blackboard, bag" },
      { a: "In the City (L3)", b: "Nafis & Rita" },
      { a: "At Village Home (L4)", b: "river, boat, net" },
      { a: "In Classroom (L5)", b: "tube-well, mat, cow" },
      { a: "Nue Ching's friends", b: "bus, footpath, building" },
    ],
    shortQuestions: [
      "Write a short 2-line greeting between Nue Ching and Nafis.",
      "List two things from 'In the Village' and two things from 'In the City'.",
    ],
  }),

  "c1-u5-rhymes-and-sounds": buildClass1EnglishDeck({
    id: "c1-u5-rhymes-and-sounds",
    unit: "Unit 5",
    lesson: "Unit 5 (L1–3): Animal Sounds, Homes & Family Tree",
    topic: "Animal Sounds (Woof, Meow, Quack, Cluck, Squeak, Moo), 'Where Do You Live?' & Family Tree (pp. 86–93)",
    thumbnailEmoji: "🐾",
    subtitle1: "প্রাণীদের ডাক, পশু-পাখির থাকার জায়গা ('Where Do You Live?') এবং পরিবারের ৬ সদস্য ('Who is this?')",
    introLines: [
      "Lesson 1 (Animal Sounds): dog says woof, cat says meow, duck says quack, hen says cluck, mouse says squeak, cow says moo.",
      "Lesson 2 ('Where Do You Live?' Rhyme): Father Rabbit — burrow, Mummy Cow — cowshed, Brother Lion — den, Sister Parrot — nest, Baby Spider — web, Dear Friend — our house.",
      "Lesson 3 (A Family Tree): Grandfather, Grandmother, Father, Mother, Brother, Sister; asking and answering 'Who is this?'",
    ],
    introBangla:
      "১ম শ্রেণির শেষ ইউনিটে শিশুরা ছন্দময় ইংরেজি ছড়ার মাধ্যমে ৬টি প্রাণীর ডাক, ৬টি প্রাণী ও মানুষের বাসস্থান এবং পরিবারের ৬ জন সদস্যের ইংরেজি নাম ও প্রশ্ন 'Who is this?' শেখে।",
    introTask:
      "Imitate each animal sound (woof, meow, quack, cluck, squeak, moo), match each animal to its home, and point to 6 members on the Family Tree.",
    introNotes:
      "বস্তু চিনতে 'What's this?' (Unit 4) আর মানুষ চিনতে 'Who is this?' (Unit 5) ব্যবহার হয় — এই গুরুত্বপূর্ণ পার্থক্য বুঝিয়ে দিন।",
    introSteps: [
      "প্রতিটি প্রাণীর নাম বলে পুরো ক্লাস একসাথে তার ইংরেজি ডাক বলার মজার খেলা খেলান।",
      "'Where Do You Live?' ছড়ায় Father Rabbit, Mummy Cow, Brother Lion, Sister Parrot ও Baby Spider-এর বাসস্থান মিলিয়ে পড়ান।",
    ],
    readTitle: "Animal Sounds, Living Homes & Family Tree",
    readSubtitle: "প্রাণীর ডাক, বাসস্থান ছড়া ও পরিবারের পরিচয়",
    readLines: [
      "Animal Sounds (L1): A dog says woof, a cat says meow, a duck says quack, a hen says cluck, a mouse says squeak, a cow says moo.",
      "Where Do You Live? (L2): Father Rabbit lives in a burrow; Mummy Cow in a cowshed; Brother Lion in a den; Sister Parrot in a nest; Baby Spider in a web; and we live in our house.",
      "Family Tree (L3): Who is this? He is my grandfather / father / brother. She is my grandmother / mother / sister.",
    ],
    readBangla:
      "পরিবারের দাদা-দাদি, মা-বাবা এবং ভাই-বোন — সবার প্রতি ভালোবাসা ও পশুপাখির আবাসের যত্ন শেখানো হয়েছে এখানে।",
    dialogue: [
      { speaker: "Teacher", text: "Let's check Lesson 2. Where does Father Rabbit live?", avatar: "👩‍🏫" },
      { speaker: "Tuly", text: "Father Rabbit lives in a burrow. And Mummy Cow lives in a cowshed.", avatar: "👧" },
      { speaker: "Nafis", text: "Brother Lion lives in a den, Sister Parrot in a nest, and Baby Spider in a web.", avatar: "👦" },
      { speaker: "Tuly", text: "And look at my family tree: Who is this? She is my grandmother, and we live in our house.", avatar: "👧" },
    ],
    readNotes: "পায়ের মাটির নিচের গর্ত burrow আর গোয়ালঘর cowshed বাংলায় বুঝিয়ে দিন।",
    vocabSubtitle: "বাসস্থান ও পরিবারের ইংরেজি শব্দ",
    vocabLines: [
      "Pronounce burrow, cowshed, den, squeak and grandfather smoothly.",
    ],
    vocabBangla:
      "প্রাণীদের বাড়ি, ডাক ও পরিবারের সদস্য সংক্রান্ত ৫টি মূল শব্দ।",
    vocabulary: [
      { word: "Burrow", syllables: ["Bur", "row"], phonetic: "/ˈbɜːroʊ/", meaning: "মাটির নিচে খরগোশের তৈরি গর্ত বা বাসা", example: "Father Rabbit lives in a burrow." },
      { word: "Cowshed", syllables: ["Cow", "shed"], phonetic: "/ˈkaʊʃed/", meaning: "গরু থাকার ঘর বা গোয়ালঘর", example: "Mummy Cow lives in a cowshed." },
      { word: "Den", syllables: ["Den"], phonetic: "/den/", meaning: "সিংহ বা বন্য প্রাণীর গুহা বা ডেরা", example: "Brother Lion lives in a den." },
      { word: "Squeak", syllables: ["Squeak"], phonetic: "/skwiːk/", meaning: "ইঁদুরের চিঁ-চিঁ ডাক", example: "The little mouse says squeak, squeak." },
      { word: "Grandfather", syllables: ["Grand", "fa-ther"], phonetic: "/ˈɡrænfɑːðər/", meaning: "দাদা বা নানা (পরিবারের বয়োজ্যেষ্ঠ সদস্য)", example: "Who is this? He is my grandfather." },
    ],
    vocabNotes: "ছবিতে Web (মাকড়সার জাল) ও Nest (পাখির বাসা) শব্দ দুটিও অবশ্যই অনুশীলন করান।",
    patternTitle: "Animal Sounds, Homes & 'Who is this?'",
    patternSubtitle: "তিনটি ছক: ডাক, বাসস্থান এবং পরিবার",
    patternLines: [
      "Sounds (L1): dog-woof, cat-meow, duck-quack, hen-cluck, mouse-squeak, cow-moo.",
      "Homes (L2): rabbit-burrow, cow-cowshed, lion-den, parrot-nest, spider-web, dear friend-house.",
      "Family question (L3): 'Who is this?' -> 'Grandfather, Grandmother, Father, Mother, Brother, Sister.'",
    ],
    patternBangla:
      "কোনো মানুষের সম্পর্কে জানতে 'Who is this?' এবং বস্তু বা প্রাণীর সম্পর্কে জানতে 'What's this?' জিজ্ঞাসা করা হয়।",
    patternTask:
      "Tap the Animal Sound Board, Homes Matcher, and Family Tree Explorer inside the Unit 5 studio.",
    patternNotes:
      "পারিবারিক গাছ এঁকে শিক্ষার্থীদের নিজেদের মা-বাবা, ভাই-বোন, দাদা-দাদির কথা ইংরেজিতে বলতে বলুন।",
    sortSubtitle: "Animal Sounds (প্রাণীর ডাক) vs Animal & Family Homes (বাসস্থান)",
    sortIntroLine: "Sort these Lesson 1–2 words into 'Sounds' and 'Homes'.",
    sortBangla:
      "কোন শব্দগুলো প্রাণীর ডাক আর কোনগুলো বাসা বা ঘর বোঝায় তা আলাদা করো।",
    sortingGame: {
      instruction: "Separate animal sounds from animal homes",
      cat1: { id: "sounds", label: "Animal Sounds (L1)", icon: "🔊", theme: "sky" },
      cat2: { id: "homes", label: "Living Homes (L2)", icon: "🏡", theme: "emerald" },
      items: [
        { id: "c1e5s1", label: "woof (dog) & meow (cat)", category: "sounds" },
        { id: "c1e5s2", label: "quack (duck) & cluck (hen)", category: "sounds" },
        { id: "c1e5s3", label: "squeak (mouse) & moo (cow)", category: "sounds" },
        { id: "c1e5s4", label: "burrow (rabbit) & cowshed (cow)", category: "homes" },
        { id: "c1e5s5", label: "den (lion) & nest (parrot)", category: "homes" },
        { id: "c1e5s6", label: "web (spider) & our house (friend)", category: "homes" },
      ],
    },
    sortNotes: "একটি প্রাণী দিয়ে তার ডাক এবং তার বাড়ি — দুটোই বলতে বলুন (যেমন cow -> moo -> cowshed)।",
    speakSubtitle: "Loving Our Family & Caring for Animals",
    speakLines: [
      "Unit 5 connects animals' homes in nature with the warmth of our own family house.",
    ],
    speakBangla:
      "আমাদের বাড়িতে যেমন দাদা-দাদি, মা-বাবা ও ভাই-বোন মিলেমিশে থাকে, তেমনি পশুপাখিদেরও নিজস্ব নিরাপদ বাসা রয়েছে।",
    debatePrompt: {
      title: "Unit Wrap-up: Animals' Homes vs Our Family House",
      question: "Why should we respect every bird's nest, rabbit's burrow and spider's web while loving our family house?",
      sideA: {
        title: "Protecting Animal Homes",
        points: [
          "Parrots need nests and rabbits need burrows to feel safe.",
          "Breaking nests or disturbing animals hurts nature.",
        ],
      },
      sideB: {
        title: "Cherishing Our Family Tree",
        points: [
          "Grandparents, parents and siblings share care and love inside our house.",
          "Knowing our family words helps us share stories with friends.",
        ],
      },
      teacherTip: "Every creature — big lion or baby spider — deserves a safe home.",
    },
    speakNotes: "সম্পূর্ণ Class 1 English for Today সমাপ্ত করার জন্য শিক্ষার্থীদের উৎসাহিত করুন।",
    quizSubtitle: "Unit 5 Check",
    quiz: {
      question: "In Unit 5 Lesson 2 ('Where Do You Live?'), where do Father Rabbit and Brother Lion live?",
      options: [
        "Burrow and den",
        "Nest and web",
        "Cowshed and house",
        "River and field",
      ],
      answer: "Burrow and den",
      hint: "Father Rabbit lives in a burrow; Brother Lion lives in a den.",
    },
    quizNotes: "কুইজের পর ওয়ার্কশিটে প্রাণীর ডাক, বাসস্থান ও পরিবার সম্পর্কিত প্রশ্ন করান।",
    mcq: [
      { q: "What sound does a mouse make according to Lesson 1?", options: ["squeak", "woof", "quack", "moo"], answer: "squeak" },
      { q: "Which bird says 'cluck'?", options: ["a hen", "a duck", "a cat", "a parrot"], answer: "a hen" },
      { q: "In 'Where Do You Live?', where does Mummy Cow live?", options: ["in a cowshed", "in a web", "in a burrow", "in a den"], answer: "in a cowshed" },
      { q: "Where does Baby Spider live?", options: ["in a web", "in a nest", "in a den", "in a cowshed"], answer: "in a web" },
      { q: "Which question do we ask when pointing to a person on the Family Tree?", options: ["Who is this?", "Where do you live?", "What colour is this?", "How many cats?"], answer: "Who is this?" },
    ],
    fillInTheBlanks: [
      "A duck says _____.",
      "A cow says _____.",
      "Sister Parrot lives in a _____.",
      "Father Rabbit lives in a _____.",
      "On my Family Tree, I have Father, Mother, Brother and _____.",
    ],
    matching: [
      { a: "Dog", b: "den (lion)" },
      { a: "Mouse", b: "woof" },
      { a: "Sister Parrot", b: "grandfather & grandmother" },
      { a: "Brother Lion", b: "squeak" },
      { a: "Family Tree elders", b: "nest" },
    ],
    shortQuestions: [
      "Write the sound of each animal: dog, cat, duck, cow.",
      "Name all six family members shown in the Unit 5 Lesson 3 Family Tree.",
    ],
  }),
};
