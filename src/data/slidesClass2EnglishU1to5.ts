import type { SlideDeck } from "./slidesTypes";
import { buildClass2EnglishDeck } from "./slidesClass2EnglishShared";

export const CLASS2_ENGLISH_U1_TO_5_DECKS: Record<string, SlideDeck> = {
  "c2-u1-greetings-introductions-farewells": buildClass2EnglishDeck({
    id: "c2-u1-greetings-introductions-farewells",
    unit: "Unit 1 (Lessons 1–4)",
    lesson: "Unit 1: Greetings, Introductions & Farewells",
    topic: "Fatiha (7) & Ashim (8), Town Hall/Ukilpara, Ahona & Hridi, Bye Bye Rhyme",
    thumbnailEmoji: "👋",
    subtitle1: "Greeting teachers and friends, introducing ourselves, and saying goodbye politely",
    introLines: [
      "Unit 1 teaches everyday greetings ('Good morning', 'Hello', 'How are you?'), self-introductions, and farewells.",
      "Characters: Fatiha is 7 years old (Town Hall) and Ashim is 8 years old (Ukilpara).",
      "Ahona & Hridi say goodbye ('Goodbye! See you tomorrow') and we sing the animal farewell rhyme 'Bye Bye'.",
    ],
    introBangla:
      "ইংরেজিতে কীভাবে ভদ্রভাবে শুভেচ্ছা জানাতে হয়, নিজের বয়স ও ঠিকানা বলে পরিচয় দিতে হয় এবং বিদায় জানাতে হয় তা এই ইউনিটে শেখা হয়।",
    introTask:
      "Turn to your partner and ask: 'What's your name? How old are you? Where do you live?'",
    introNotes:
      "Divide pairs to roleplay Fatiha–Ashim and Ahona–Hridi before singing the 'Bye Bye' rhyme together.",
    introSteps: [
      "Model 'Good morning' vs 'Good afternoon' and 'How are you? — Fine, thank you.'",
      "Introduce Fatiha (7, Town Hall) and Ashim (8, Ukilpara) from Lesson 2.",
    ],
    readTitle: "Introductions & 'Bye Bye' Animal Rhyme",
    readSubtitle: "Fatiha, Ashim, Ahona & Hridi dialogues plus the 'Bye Bye' rhyme",
    readLines: [
      "Fatiha: 'I am Fatiha. I am 7 years old. I live at Town Hall.' Ashim: 'I am Ashim. I am 8 years old. I live at Ukilpara.'",
      "Farewell (Ahona & Hridi): 'It's time to go. Goodbye! See you tomorrow.' 'Bye! Take care.'",
      "Bye Bye Rhyme animals: butterfly, polar bear, crocodile, buffalo, alligator, penguin, brown cow, lady bug, dinosaur, octopus, King Kong.",
    ],
    readBangla:
      "'Bye, bye, butterfly! After a while, crocodile!' ছন্দের মজার বিদায়ের সাথে ফাতিহা, অসীম, অহনা ও হৃদি চরিত্রগুলো পড়া হয়।",
    dialogue: [
      { speaker: "Fatiha", text: "Hello! I'm Fatiha. I am 7 years old and I live at Town Hall. What's your name?", avatar: "👧" },
      { speaker: "Ashim", text: "Hi Fatiha! I'm Ashim. I am 8 years old and I live at Ukilpara.", avatar: "👦" },
      { speaker: "Ahona", text: "The school bell rang. Goodbye, Hridi! See you tomorrow.", avatar: "👧" },
      { speaker: "Hridi", text: "Bye bye, Ahona! Give a hug, lady bug! See you next school day.", avatar: "👧" },
    ],
    readNotes:
      "Clap rhythmically while reciting the animal farewell rhyme lines (See you later, alligator; In a while, crocodile).",
    vocabSubtitle: "Greeting words and rhyming animals from Unit 1",
    vocabLines: [
      "Greeting phrases: Good morning, Good afternoon, Good evening, Hello, Fine thank you.",
      "Animals in 'Bye Bye': butterfly, crocodile, alligator, polar bear, buffalo, penguin, brown cow, lady bug, dinosaur, octopus.",
    ],
    vocabBangla:
      "শুভেচ্ছা ও বিদায়ের শব্দ এবং মজার প্রাণীগুলোর ইংরেজি নাম ও বাংলা অর্থ অডিও শুনে অনুশীলন করো।",
    vocabulary: [
      { word: "greeting", syllables: ["greet", "ing"], meaning: "শুভেচ্ছা বা অভিবাদন জানানো" },
      { word: "farewell", syllables: ["fare", "well"], meaning: "বিদায় সম্ভাষণ (Goodbye / Bye)" },
      { word: "butterfly", syllables: ["but", "ter", "fly"], meaning: "প্রজাপতি" },
      { word: "crocodile", syllables: ["croc", "o", "dile"], meaning: "কুমির" },
      { word: "tomorrow", syllables: ["to", "mor", "row"], meaning: "আগামীকাল" },
    ],
    vocabNotes:
      "Point out how 'butterfly' rhymes with 'bye' and 'crocodile' rhymes with 'while'.",
    patternTitle: "Structures: 'I am ... years old' & 'I live at ...'",
    patternSubtitle: "Asking and answering about name, age, and home",
    patternLines: [
      "Question: What is your name? → Answer: My name is Fatiha / I am Fatiha.",
      "Question: How old are you? → Answer: I am 7 years old / I am 8 years old.",
      "Question: Where do you live? → Answer: I live at Town Hall / I live at Ukilpara.",
    ],
    patternBangla:
      "ছোটো স্থান বা এলাকার নামের আগে 'at' (I live at Town Hall / Ukilpara) ব্যবহার করা হয়।",
    patternTask:
      "Complete aloud: 'I am ___ years old. I live at ___.'",
    patternNotes:
      "Check pronunciation of 'I am' and 'live at'.",
    sortSubtitle: "Greetings & Introductions vs Farewells",
    sortIntroLine: "Sort these Unit 1 expressions into Starting a Conversation (Greetings) or Saying Goodbye (Farewells).",
    sortBangla:
      "দেখা হলে আমরা যা বলি আর চলে যাওয়ার সময় যা বলি তা আলাদা দলে সাজাও।",
    sortingGame: {
      cat1: { id: "greet", label: "Greetings & Intro (শুরু)", icon: "👋", theme: "emerald" },
      cat2: { id: "bye", label: "Farewells (বিদায়)", icon: "🏁", theme: "amber" },
      items: [
        { id: "c2e1s1", label: "Good morning! How are you?", category: "greet", hint: "Meeting someone in the morning" },
        { id: "c2e1s2", label: "Goodbye! See you tomorrow.", category: "bye", hint: "Ahona & Hridi parting words" },
        { id: "c2e1s3", label: "I am Fatiha. I am 7 years old.", category: "greet", hint: "Self-introduction" },
        { id: "c2e1s4", label: "See you later, alligator!", category: "bye", hint: "Rhyming goodbye from 'Bye Bye'" },
        { id: "c2e1s5", label: "I live at Ukilpara.", category: "greet", hint: "Ashim telling his address" },
        { id: "c2e1s6", label: "Take care, polar bear!", category: "bye", hint: "Farewell rhyme line" },
      ],
    },
    sortNotes:
      "Review when we say 'Good evening' (greeting) vs 'Good night' (farewell at bedtime).",
    speakSubtitle: "Roleplay: Meeting a New Classmate & Saying Goodbye",
    speakLines: [
      "Student A plays Fatiha (7, Town Hall); Student B plays Ashim (8, Ukilpara), then swap to Ahona and Hridi.",
    ],
    speakBangla:
      "হাসিমুখে নিজের পরিচয় দেওয়া ও ভদ্রভাবে বিদায় জানানো ইংরেজি কথোপকথনের প্রথম ধাপ।",
    debatePrompt: {
      title: "Speaking Focus: Why Use Polite Greetings & Farewells?",
      question: "Is it better to greet and introduce yourself clearly, or wave silently?",
      sideA: {
        title: "Warm Greetings & Intro",
        points: [
          "Saying 'Hello, I am...' helps make new friends like Fatiha and Ashim.",
          "Sharing your age and place helps classmates know you.",
        ],
      },
      sideB: {
        title: "Cheerful Farewells",
        points: [
          "Saying 'Goodbye! See you tomorrow' leaves a friendly feeling.",
          "Rhymes like 'Bye bye, butterfly' make English fun to remember.",
        ],
      },
      teacherTip: "Encourage every student to greet teachers with 'Good morning, Teacher' each day.",
    },
    speakNotes:
      "Walk around to hear every pair say their real age and neighbourhood.",
    quizSubtitle: "Unit 1 Quick Check",
    quiz: {
      question: "How old is Ashim and where does he live in Unit 1?",
      options: [
        "8 years old, at Ukilpara",
        "7 years old, at Town Hall",
        "10 years old, at Ukilpara",
        "6 years old, at Dhaka",
      ],
      answer: "8 years old, at Ukilpara",
      hint: "Fatiha is 7 and lives at Town Hall; Ashim is 8.",
    },
    quizNotes:
      "Have learners complete the 20-mark Unit 1 worksheet in their exercise books.",
    mcq: [
      {
        q: "How old is Fatiha in Unit 1?",
        options: ["7 years old", "8 years old", "9 years old", "6 years old"],
        answer: "7 years old",
      },
      {
        q: "Where does Ashim live?",
        options: ["At Ukilpara", "At Town Hall", "In Sylhet", "At Market Road"],
        answer: "At Ukilpara",
      },
      {
        q: "Who say 'Goodbye! See you tomorrow' in Lesson 3?",
        options: ["Ahona and Hridi", "Fatiha and Mita", "Rima and Kamal", "Orpa and Rita"],
        answer: "Ahona and Hridi",
      },
      {
        q: "Which of these animals appears in the 'Bye Bye' rhyme?",
        options: ["Butterfly and polar bear", "Elephant and giraffe", "Goat and sheep", "Duck and hen"],
        answer: "Butterfly and polar bear",
      },
      {
        q: "What should you say if someone asks 'How are you?'",
        options: ["I am fine, thank you.", "I live at Town Hall.", "I am 7 years old.", "Good night."],
        answer: "I am fine, thank you.",
      },
    ],
    fillInTheBlanks: [
      "I am Fatiha. I am _____ years old.",
      "Ashim lives at _____.",
      "Ahona says, 'Goodbye! _____ you tomorrow.'",
      "Bye, bye, _____! (from the Unit 1 rhyme)",
      "What's your _____? My name is Ashim.",
    ],
    matching: [
      { a: "Fatiha", b: "Rhyme farewell" },
      { a: "Ashim", b: "Parting dialogue friends" },
      { a: "Ahona & Hridi", b: "Morning greeting" },
      { a: "Bye, bye, butterfly", b: "8 years old, Ukilpara" },
      { a: "Good morning", b: "7 years old, Town Hall" },
    ],
    shortQuestions: [
      "Write 3 sentences introducing yourself (your name, age, and where you live).",
      "Name any four animals or creatures mentioned in the 'Bye Bye' farewell rhyme.",
    ],
  }),

  "c2-u2-alphabet-words-numbers": buildClass2EnglishDeck({
    id: "c2-u2-alphabet-words-numbers",
    unit: "Unit 2 (Lessons 1–12)",
    lesson: "Unit 2: Alphabet, Words & Numbers (1–30)",
    topic: "aA–zZ words, Numbers 1–30, Rhymes 'Little Seed' (L5) & 'Vegetables' (L12)",
    thumbnailEmoji: "🔡",
    subtitle1: "Mastering all 26 letters aA–zZ with textbook words, counting 1–30, and reciting two unit rhymes",
    introLines: [
      "Unit 2 spans 12 lessons covering the full alphabet aA–zZ in groups (ant–ear, frog–jute, kitten–orange, pen–telescope, uniform–zebra).",
      "We learn to count, read, and write numbers from 1 to 30 clearly.",
      "We enjoy two rhythmic poems: 'Little Seed' (Lesson 5) and 'Vegetables — Tomatoes and carrots, Cabbage and peas' (Lesson 12).",
    ],
    introBangla:
      "aA থেকে zZ পর্যন্ত সব বর্ণের সাথে নতুন শব্দ, ১ থেকে ৩০ সংখ্যা গণনা এবং 'Little Seed' ও 'Vegetables' ছড়া দুটি এই বড়ো অধ্যায়ে শেখা হয়।",
    introTask:
      "Open the Alphabet Studio tab and tap a letter from each group (a, f, k, p, u) and count up to 30.",
    introNotes:
      "Use real flash cards for tricky letters like j (jute), t (telescope), u (uniform), v (vase), x (x-ray), y (yolk), z (zebra).",
    introSteps: [
      "Drill capital and small letters aA–zZ in five textbook clusters.",
      "Count 1 to 30 forward and backward by clapping in tens.",
    ],
    readTitle: "Rhymes: 'Little Seed' & 'Vegetables'",
    readSubtitle: "Word groups aA–zZ plus the plant seed and healthy vegetables rhymes",
    readLines: [
      "Letter words: ant, bat, cup, doll, ear | frog, goat, hen, igloo, jute | kitten, lion, mango, net, orange | pen, quilt, rose, sun, telescope | uniform, vase, wheel, x-ray, yolk, zebra.",
      "Little Seed (L5): 'I plant a little seed / In the dark, dark ground / Out comes the yellow sun, big and round...'",
      "Vegetables (L12): 'Tomatoes and carrots, Cabbage and peas / Look so yummy, All fresh and green...'",
    ],
    readBangla:
      "ছোটো বীজ থেকে সূর্য ও বৃষ্টির স্পর্শে চারা বের হওয়ার ছড়া 'Little Seed' এবং টাটকা শাকসবজির ছড়া 'Vegetables' আবৃত্তি করো।",
    dialogue: [
      { speaker: "Teacher", text: "Class, look at the board! What word starts with 'j' in Unit 2?", avatar: "👩‍🏫" },
      { speaker: "Tuli", text: "J is for jute! And T is for telescope, U is for uniform!", avatar: "👧" },
      { speaker: "Rafi", text: "Let's count from 21 to 30: twenty-one, twenty-two... up to thirty!", avatar: "👦" },
      { speaker: "Tuli", text: "Now let's sing 'Vegetables': Tomatoes and carrots, Cabbage and peas!", avatar: "👧" },
    ],
    readNotes:
      "Focus on pronunciation of 'cucumber', 'cabbage', 'potato', 'telescope', and numbers 13–30.",
    vocabSubtitle: "Alphabet showcase words and healthy vegetable words",
    vocabLines: [
      "Key alphabet words: ear, igloo, jute, kitten, quilt, telescope, uniform, x-ray, yolk.",
      "Vegetable rhyme words: tomatoes, carrots, cabbage, peas, broccoli, cucumber.",
    ],
    vocabBangla:
      "বর্ণের বিশেষ শব্দগুলো (যেমন igloo, jute, telescope, yolk) এবং সবজির নামগুলো বানানসহ শেখো।",
    vocabulary: [
      { word: "jute", syllables: ["jute"], meaning: "পাট (সোনালি আঁশ)" },
      { word: "telescope", syllables: ["tel", "e", "scope"], meaning: "দূরবীন বা দূরের তারা দেখার যন্ত্র" },
      { word: "uniform", syllables: ["u", "ni", "form"], meaning: "বিদ্যালয়ের নির্দিষ্ট পোশাক" },
      { word: "seed", syllables: ["seed"], meaning: "বীজ (যা থেকে গাছ জন্মায়)" },
      { word: "cabbage", syllables: ["cab", "bage"], meaning: "বাঁধাকপি" },
    ],
    vocabNotes:
      "Check silent/tricky letters in 'yolk' (ক-উচ্চারণে ল অনুচ্চারিত) and 'quilt' (qu = kw).",
    patternTitle: "Alphabet Order (a–z) & Number Pattern (1–30)",
    patternSubtitle: "Matching small/capital letters and tens counting 1–10, 11–20, 21–30",
    patternLines: [
      "Small letters match capital letters: aA, bB, ... qQ, rR, ... zZ (26 letters total).",
      "Numbers 1–30 in three tens: 1–10 (one–ten), 11–20 (eleven–twenty), 21–30 (twenty-one–thirty).",
      "Capitalize the first letter of a sentence and proper names; put a full stop (.) at the end.",
    ],
    patternBangla:
      "ছোটো হাতের (small) ও বড়ো হাতের (capital) ২৬টি বর্ণ জোড়া মিলানো এবং ১১–৩০ সংখ্যার ইংরেজি বানান মনে রাখো।",
    patternTask:
      "Spell the tricky numbers aloud: 12 (twelve), 15 (fifteen), 20 (twenty), 30 (thirty).",
    patternNotes:
      "Notice 14 (fourteen) vs 15 (fifteen) and 20 (twenty) vs 30 (thirty).",
    sortSubtitle: "Alphabet Words vs Vegetables & Nature",
    sortIntroLine: "Sort these Unit 2 items into A–Z Object/Animal Words or Vegetables/Plant Words.",
    sortBangla:
      "বর্ণমালার পরিচিত জিনিস ও প্রাণী বনাম 'Little Seed' ও 'Vegetables' ছড়ার উদ্ভিদ-সবজি আলাদা করো।",
    sortingGame: {
      cat1: { id: "az_words", label: "aA–zZ Objects & Animals", icon: "🔤", theme: "sky" },
      cat2: { id: "veg_seed", label: "Seed & Vegetables", icon: "🥕", theme: "emerald" },
      items: [
        { id: "c2e2s1", label: "telescope (T)", category: "az_words", hint: "Starts with t/T" },
        { id: "c2e2s2", label: "tomatoes & carrots", category: "veg_seed", hint: "From the 'Vegetables' rhyme (L12)" },
        { id: "c2e2s3", label: "uniform & vase (U, V)", category: "az_words", hint: "Letter U and V words" },
        { id: "c2e2s4", label: "cabbage & peas", category: "veg_seed", hint: "Green vegetables in Lesson 12" },
        { id: "c2e2s5", label: "igloo & jute (I, J)", category: "az_words", hint: "Letter I and J words" },
        { id: "c2e2s6", label: "little seed in the ground", category: "veg_seed", hint: "From the 'Little Seed' rhyme (L5)" },
      ],
    },
    sortNotes:
      "Ask students which vegetable from Lesson 12 they eat most at home.",
    speakSubtitle: "Word Chain: Letter -> Word -> Number Check",
    speakLines: [
      "Pair up: one student picks any letter from a–z, the partner says the textbook word and writes a number 1–30.",
    ],
    speakBangla:
      "জোড়ায় বর্ণ ধরে শব্দ বলা আর ১–৩০ সংখ্যা বানান করা অনুশীলন করলে পুরো ইউনিট মনে থাকে।",
    debatePrompt: {
      title: "Speaking Focus: Learning with Rhymes or Word Cards?",
      question: "Which helps you remember English words faster — singing rhymes or counting flashcards?",
      sideA: {
        title: "Singing Rhymes (L5 & L12)",
        points: [
          "The rhythm of 'Little Seed' and 'Vegetables' makes words stick naturally.",
          "Actions like planting a seed keep everyone active.",
        ],
      },
      sideB: {
        title: "Letter Cards & Number Grids",
        points: [
          "Matching aA–zZ pairs builds accurate spelling from ant to zebra.",
          "Counting 1–30 step-by-step prepares us for larger numbers.",
        ],
      },
      teacherTip: "Combine both! Recite rhymes for joy and trace letters/numbers neatly.",
    },
    speakNotes:
      "Have students draw their favourite vegetable from Lesson 12.",
    quizSubtitle: "Unit 2 Quick Check",
    quiz: {
      question: "Which two foods are named right at the start of the Unit 2 'Vegetables' rhyme?",
      options: [
        "Tomatoes and carrots",
        "Apples and mangoes",
        "Rice and fish",
        "Bread and milk",
      ],
      answer: "Tomatoes and carrots",
      hint: "Lesson 12: 'Tomatoes and carrots, Cabbage and peas...'",
    },
    quizNotes:
      "Complete the 20-mark worksheet in notebooks.",
    mcq: [
      {
        q: "How many letters are there in the English alphabet (aA to zZ)?",
        options: ["26 letters", "20 letters", "30 letters", "24 letters"],
        answer: "26 letters",
      },
      {
        q: "Which textbook word represents the letter J / j in Unit 2?",
        options: ["jute", "jam", "jar", "jeep"],
        answer: "jute",
      },
      {
        q: "What number comes right after twenty-nine (29)?",
        options: ["30 (thirty)", "28 (twenty-eight)", "31 (thirty-one)", "20 (twenty)"],
        answer: "30 (thirty)",
      },
      {
        q: "In Lesson 5 ('Little Seed'), where is the little seed planted?",
        options: [
          "In the dark ground",
          "On a tall roof",
          "Inside a telescope",
          "In a yellow glass",
        ],
        answer: "In the dark ground",
      },
      {
        q: "Which word starts with the letter 't' in Unit 2?",
        options: ["telescope", "uniform", "igloo", "quilt"],
        answer: "telescope",
      },
    ],
    fillInTheBlanks: [
      "I plant a little _____ in the dark, dark ground.",
      "Tomatoes and _____, Cabbage and peas.",
      "Twenty-six, twenty-seven, twenty-eight, twenty-nine, _____.",
      "U is for _____ and V is for vase.",
      "K is for _____ and L is for lion.",
    ],
    matching: [
      { a: "j / J", b: "30 in words" },
      { a: "t / T", b: "cabbage and peas" },
      { a: "y / Y", b: "jute" },
      { a: "Vegetables rhyme", b: "telescope" },
      { a: "thirty", b: "yolk" },
    ],
    shortQuestions: [
      "Write 5 alphabet words from Unit 2 using the letters I, J, T, U, and Z.",
      "Write the numbers 21 to 30 in figures and any two of them in words.",
    ],
  }),

  "c2-u3-commands-instructions-requests": buildClass2EnglishDeck({
    id: "c2-u3-commands-instructions-requests",
    unit: "Unit 3 (Lessons 1–4)",
    lesson: "Unit 3: Commands, Instructions & Requests",
    topic: "10 Classroom Commands, 5 Golden Rules, Polite Library Request & 4 Public Signs",
    thumbnailEmoji: "✋",
    subtitle1: "Following classroom commands, obeying the 5 Golden Rules, making polite requests, and reading signs",
    introLines: [
      "Lesson 1 covers 10 classroom commands: Raise hand, Clean board, Be quiet, Stand up, Sit down, Open book, Close door, Listen, Look, Write.",
      "Noboni, Abeer & Monali practise commands, while Lesson 2 teaches 8 rules + 5 Golden Rules (try hard, listen, share, care, be safe).",
      "Lesson 3 shows Hillol & Rita's polite library request ('Can I borrow your eraser, please?') and Lesson 4 teaches 4 public signs.",
    ],
    introBangla:
      "শ্রেণিকক্ষের নির্দেশ শোনা, ৫টি সোনালি নিয়ম মানা, ভদ্রভাবে 'please' বলে জিনিস চাওয়া এবং ৪টি জনসচেতনতামূলক সাইন পড়া এই ইউনিটের বিষয়।",
    introTask:
      "Practise the 4 public signs aloud: 'Please show your ticket', 'No littering please', 'Please turn off your phone here', 'Please wash your hands clean'.",
    introNotes:
      "Play 'Teacher Says' with the 10 classroom commands so children respond physically while listening.",
    introSteps: [
      "Distinguish an order ('Clean the board') from a polite request ('Please...' / 'Can I... please?').",
      "Chant the 5 Golden Rules together on 5 fingers.",
    ],
    readTitle: "5 Golden Rules, Polite Library & 4 Public Signs",
    readSubtitle: "Dialogues with Noboni, Abeer, Monali, Hillol, Rita and classroom rules",
    readLines: [
      "5 Golden Rules: (1) Try hard, (2) Listen, (3) Share, (4) Care, (5) Be safe.",
      "Library dialogue — Hillol: 'Can I borrow your eraser, please?' Rita: 'Sure! Here you are.' Hillol: 'Thank you.' Rita: 'You're welcome.'",
      "4 Public Signs: (1) Please show your ticket, (2) No littering please, (3) Please turn off your phone here, (4) Please wash your hands clean.",
    ],
    readBangla:
      "গ্রন্থাগারে হিল্লোল ও রিতার মতো 'please', 'thank you' ও 'welcome' ব্যবহার করলে ভদ্রতা প্রকাশ পায়।",
    dialogue: [
      { speaker: "Noboni", text: "Abeer, please clean the board before the class starts.", avatar: "👧" },
      { speaker: "Abeer", text: "Okay, Noboni! Monali, let's raise our hands when the teacher asks a question.", avatar: "👦" },
      { speaker: "Hillol", text: "Excuse me, Rita. Can I borrow your eraser, please?", avatar: "👦" },
      { speaker: "Rita", text: "Yes, sure! Here you are. Remember the Golden Rules: share and care!", avatar: "👧" },
    ],
    readNotes:
      "Remind pupils to keep quiet inside a library and never drop litter.",
    vocabSubtitle: "Commands, polite magic words, and public sign terms",
    vocabLines: [
      "Polite magic words: please, borrow, excuse me, thank you, you're welcome.",
      "Rule & sign words: quiet, ticket, littering, turn off, wash.",
    ],
    vocabBangla:
      "ভদ্র অনুরোধ ও জনস্থানের সাইনগুলোর শব্দ অর্থসহ অনুশীলন করো।",
    vocabulary: [
      { word: "borrow", syllables: ["bor", "row"], meaning: "কিছুক্ষণের জন্য ধার নেওয়া" },
      { word: "quiet", syllables: ["qui", "et"], meaning: "নীরব বা শান্ত থাকা" },
      { word: "littering", syllables: ["lit", "ter", "ing"], meaning: "যত্রতত্র কাগজ বা ময়লা ফেলা" },
      { word: "share", syllables: ["share"], meaning: "বন্ধুদের সাথে ভাগ করে নেওয়া" },
      { word: "ticket", syllables: ["tick", "et"], meaning: "ভ্রমণ বা প্রবেশের টিকিট" },
    ],
    vocabNotes:
      "Contrast 'borrow' (taking briefly) with 'lend' (giving briefly), focusing on Hillol's 'Can I borrow...?'",
    patternTitle: "Commands vs Polite Requests ('Please...' / 'Can I...?')",
    patternSubtitle: "Adding 'please' or 'Can I ... please?' softens an instruction into a polite request",
    patternLines: [
      "Direct command: Clean the board. / Stand up. / Be quiet.",
      "Polite request: Please clean the board. / Can I borrow your eraser, please?",
      "Negative prohibition sign: No littering, please. / Please turn off your phone here.",
    ],
    patternBangla:
      "আদেশবাচক বাক্যের শুরুতে বা শেষে 'Please' যোগ করলে কিংবা 'Can I ... please?' দিয়ে প্রশ্ন করলে সেটি ভদ্র অনুরোধে পরিণত হয়।",
    patternTask:
      "Turn 'Give me your pencil' into a polite request using 'Can I borrow..., please?'",
    patternNotes:
      "Also connect 'No littering' & 'Wash your hands' with Class 2 Bangla Lesson 9 symbols.",
    sortSubtitle: "Classroom Rules vs Public Signs",
    sortIntroLine: "Sort these Unit 3 items into Classroom Golden Rules & Commands or Public Signs.",
    sortBangla:
      "কোনগুলো শ্রেণিকক্ষের নিয়ম-নির্দেশ আর কোনগুলো জনসাধারণের স্থানের সাইন তা বাছাই করো।",
    sortingGame: {
      cat1: { id: "classroom", label: "Classroom Commands & Golden Rules", icon: "🏫", theme: "emerald" },
      cat2: { id: "signs", label: "4 Public Signs", icon: "🪧", theme: "amber" },
      items: [
        { id: "c2e3s1", label: "Try hard, listen, share, care, be safe", category: "classroom", hint: "The 5 Golden Rules" },
        { id: "c2e3s2", label: "Please show your ticket", category: "signs", hint: "Sign at a bus, train, or zoo gate" },
        { id: "c2e3s3", label: "Raise your hand / Be quiet", category: "classroom", hint: "Class commands (L1)" },
        { id: "c2e3s4", label: "No littering please", category: "signs", hint: "Park/street cleanliness sign" },
        { id: "c2e3s5", label: "Can I borrow your eraser, please?", category: "classroom", hint: "Hillol & Rita's school request" },
        { id: "c2e3s6", label: "Please turn off your phone here", category: "signs", hint: "Hospital or library sign" },
      ],
    },
    sortNotes:
      "Ask students where they have seen 'Please turn off your phone' or 'Please wash your hands clean'.",
    speakSubtitle: "Polite Classroom & Library Roleplay",
    speakLines: [
      "Act out borrowing an eraser, pencil, or ruler politely like Hillol and Rita.",
    ],
    speakBangla:
      "'Please' এবং 'Thank you' বলার অভ্যাস শ্রেণিকক্ষকে শান্তিপূর্ণ ও বন্ধুত্বপূর্ণ করে।",
    debatePrompt: {
      title: "Golden Rule Discussion: Which Rule Helps the Class Most?",
      question: "Between 'Listen and be quiet' vs 'Share and care', why do we need all 5 Golden Rules?",
      sideA: {
        title: "Listen & Try Hard",
        points: [
          "Raising your hand and listening keeps the class calm and focused.",
          "Trying hard helps every child improve step by step.",
        ],
      },
      sideB: {
        title: "Share, Care & Be Safe",
        points: [
          "Lending an eraser to a classmate like Rita did shows kindness.",
          "Following safety signs keeps everyone healthy and happy.",
        ],
      },
      teacherTip: "All 5 Golden Rules work together to make our school a safe and joyful place.",
    },
    speakNotes:
      "Have pairs display one public sign they drew.",
    quizSubtitle: "Unit 3 Quick Check",
    quiz: {
      question: "What did Hillol politely ask Rita in Lesson 3?",
      options: [
        "'Can I borrow your eraser, please?'",
        "'Clean the board right now!'",
        "'Show me your ticket.'",
        "'Be quiet, please.'",
      ],
      answer: "'Can I borrow your eraser, please?'",
      hint: "Hillol needed an eraser while working with Rita.",
    },
    quizNotes:
      "Have students answer the 20-mark worksheet neatly.",
    mcq: [
      {
        q: "Which of these is one of the '5 Golden Rules' in Lesson 2?",
        options: ["Try hard, listen, share, care, be safe", "Run fast in class", "Shout loudly", "Drop wrappers on the floor"],
        answer: "Try hard, listen, share, care, be safe",
      },
      {
        q: "When someone lends you an eraser, what should you say?",
        options: ["Thank you", "No littering", "Goodbye", "Clean board"],
        answer: "Thank you",
      },
      {
        q: "What does 'No littering please' mean?",
        options: [
          "Do not throw rubbish around",
          "Switch off your phone",
          "Show your ticket at the gate",
          "Stand up from your seat",
        ],
        answer: "Do not throw rubbish around",
      },
      {
        q: "Which students practise commands in Lesson 1?",
        options: ["Noboni, Abeer and Monali", "Fatiha and Ashim", "Rima and Mita", "Orpa and Kamal"],
        answer: "Noboni, Abeer and Monali",
      },
      {
        q: "In Lesson 4, what are we asked to wash clean?",
        options: ["Our hands", "Our phones", "Our tickets", "Our shoes"],
        answer: "Our hands",
      },
    ],
    fillInTheBlanks: [
      "Can I _____ your eraser, please?",
      "Be _____ when the teacher is speaking.",
      "Please turn _____ your phone here.",
      "No _____ please — throw waste in the bin.",
      "Five Golden Rules: try hard, listen, share, _____, be safe.",
    ],
    matching: [
      { a: "Raise hand", b: "Public trash rule" },
      { a: "No littering please", b: "Hillol & Rita's polite word" },
      { a: "Can I borrow... please?", b: "Classroom action command" },
      { a: "Please wash your hands clean", b: "5 Golden Rules" },
      { a: "Share and care", b: "Hygiene public sign" },
    ],
    shortQuestions: [
      "Write down all 5 Golden Rules taught in Unit 3 Lesson 2.",
      "Write any three public signs you learned in Unit 3 Lesson 4.",
    ],
  }),

  "c2-u4-asking-answering-questions": buildClass2EnglishDeck({
    id: "c2-u4-asking-answering-questions",
    unit: "Unit 4 (Lessons 1–6)",
    lesson: "Unit 4: Asking & Answering Questions",
    topic: "Daily Routine, 'Do you like...?' (Fruits & Sports), Good/Bad Habits & Kushtia Living Place",
    thumbnailEmoji: "🍉",
    subtitle1: "Talking about daily routines, likes and dislikes, healthy habits, and where we live",
    introLines: [
      "Daily routine order: get up -> brush teeth -> have breakfast -> go to school -> read a book -> play football -> go to bed.",
      "Tasin, Mahin, U Mong & Jerin ask 'Do you like...?' about fruits (guava, banana, orange, papaya) and games/activities (cricket, kabadi, football, study tour).",
      "We also compare good habits (using a foot over-bridge, trimming nails with a nail cutter) vs bad habits (biting nails, watching TV too closely), and living places (village, city, small town — Kushtia).",
    ],
    introBangla:
      "প্রতিদিনের কাজের ধারাবাহিকতা, পছন্দ-অপছন্দ (Do you like...?), সুঅভ্যাস ও কুঅভ্যাস এবং গ্রাম-শহর-ছোটো শহর (কুষ্টিয়া) নিয়ে প্রশ্নোত্তর করা শেখা হয়।",
    introTask:
      "Ask a partner two 'Do you like...?' questions — one about fruit and one about games!",
    introNotes:
      "Practise short answers 'Yes, I do' and 'No, I don't' clearly with Tasin, Mahin, U Mong & Jerin.",
    introSteps: [
      "Order the 7 daily activities from morning to night.",
      "Check yes/no intonation on 'Do you like guava?' -> 'Yes, I do. / No, I don't.'",
    ],
    readTitle: "Daily Order, Likes & Living in Kushtia",
    readSubtitle: "Tasin, Mahin, U Mong, Jerin and good habits",
    readLines: [
      "Routine: I get up early, brush my teeth, have breakfast, go to school, read my book, play football, and go to bed.",
      "Dialogue: Tasin & U Mong ask Mahin & Jerin: 'Do you like guava / papaya / cricket / kabadi?' — 'Yes, I do!' or 'No, I don't.'",
      "Habits & Home: Cross busy roads on a foot over-bridge; cut nails with a nail cutter (don't bite nails or sit too close to TV). People live in a village, city, or small town like Kushtia.",
    ],
    readBangla:
      "ফুট ওভার-ব্রিজ ব্যবহার করা ও নেইল কাটার দিয়ে নখ কাটা ভালো অভ্যাস; নখ কামড়ানো ও খুব কাছ থেকে টিভি দেখা খারাপ অভ্যাস।",
    dialogue: [
      { speaker: "Tasin", text: "Hi U Mong! Do you like guava and papaya?", avatar: "👦" },
      { speaker: "U Mong", text: "Yes, I do! And I also like banana and orange. What game do you like?", avatar: "👦" },
      { speaker: "Mahin", text: "I like football and cricket! Jerin, do you like kabadi and study tours?", avatar: "👧" },
      { speaker: "Jerin", text: "Yes, I do! I live in a small town called Kushtia, and I use the foot over-bridge to stay safe.", avatar: "👧" },
    ],
    readNotes:
      "Ask students which part of the daily routine they do before school vs after school.",
    vocabSubtitle: "Routine verbs, fruits, habits, and home places",
    vocabLines: [
      "Fruits: guava, banana, orange, papaya | Games/activities: cricket, kabadi, football, study tour.",
      "Habits & Places: foot over-bridge, nail cutter, village, city, small town (Kushtia).",
    ],
    vocabBangla:
      "প্রতিদিনের কাজের শব্দ, চারটি ফল (পেয়ারা, কলা, কমলা, পেঁপে) ও ভালো অভ্যাসের শব্দগুলো পড়ো।",
    vocabulary: [
      { word: "breakfast", syllables: ["break", "fast"], meaning: "সকালের নাস্তা" },
      { word: "guava", syllables: ["gua", "va"], meaning: "পেয়ারা" },
      { word: "papaya", syllables: ["pa", "pa", "ya"], meaning: "পেঁপে" },
      { word: "foot over-bridge", syllables: ["over", "bridge"], meaning: "রাস্তার ওপর দিয়ে পার হওয়ার পদচারী সেতু" },
      { word: "nail cutter", syllables: ["nail", "cut", "ter"], meaning: "নখ কাটার যন্ত্র" },
    ],
    vocabNotes:
      "Make sure learners recognise 'kabadi' as our national game!",
    patternTitle: "Questions: 'Do you like ...?' -> 'Yes, I do / No, I don't'",
    patternSubtitle: "Asking yes/no preference questions and sequencing daily verbs",
    patternLines: [
      "Asking about preferences: Do you like + noun? (Do you like cricket? / Do you like papaya?)",
      "Short answers: Yes, I do. / No, I don't. (don't = do not).",
      "Daily sequence: First get up -> brush teeth -> have breakfast -> go to school -> read book -> play -> go to bed.",
    ],
    patternBangla:
      "'তুমি কি পছন্দ করো?' প্রশ্ন করতে শুরুতে 'Do you like...?' এবং উত্তর দিতে 'Yes, I do' অথবা 'No, I don't' ব্যবহার হয়।",
    patternTask:
      "Say aloud the 7 daily activities in correct time order from morning to bedtime.",
    patternNotes:
      "Remind learners 'Do you like...?' takes plural/uncountable fruits naturally (Do you like bananas / guava?).",
    sortSubtitle: "Good Habits vs Bad Habits",
    sortIntroLine: "Sort these Unit 4 actions into Healthy/Good Habits or Unhealthy/Bad Habits.",
    sortBangla:
      "কোন কাজগুলো ভালো ও নিরাপদ অভ্যাস আর কোনগুলো ক্ষতিকর অভ্যাস আলাদা করো।",
    sortingGame: {
      cat1: { id: "good", label: "Good & Safe Habits", icon: "✅", theme: "emerald" },
      cat2: { id: "bad", label: "Bad & Unsafe Habits", icon: "⚠️", theme: "amber" },
      items: [
        { id: "c2e4s1", label: "Use the foot over-bridge to cross the road", category: "good", hint: "Safe crossing in a city or town" },
        { id: "c2e4s2", label: "Biting fingernails with teeth", category: "bad", hint: "Brings germs into the mouth" },
        { id: "c2e4s3", label: "Trim nails with a nail cutter", category: "good", hint: "Clean personal hygiene" },
        { id: "c2e4s4", label: "Sitting too close to the TV screen", category: "bad", hint: "Hurts our eyes" },
        { id: "c2e4s5", label: "Brush teeth and have healthy breakfast", category: "good", hint: "Morning healthy routine" },
        { id: "c2e4s6", label: "Skipping breakfast before school", category: "bad", hint: "Makes us tired in class" },
      ],
    },
    sortNotes:
      "Discuss why biting nails and watching TV from inches away harm our body and eyes.",
    speakSubtitle: "Interviewing Friends: Fruits, Sports & Living Place",
    speakLines: [
      "Students ask each other: 'Do you live in a village, small town or city?' & 'Do you like cricket or kabadi?'",
    ],
    speakBangla:
      "সহপাঠীর পছন্দের ফল, খেলা ও বসবাসের জায়গা সম্পর্কে ইংরেজিতে জিজ্ঞাসা করে উত্তর শোনো।",
    debatePrompt: {
      title: "Habit & Living Talk: Village, Town or City Life?",
      question: "What makes a daily routine happy — playing outdoor games or eating fresh fruit?",
      sideA: {
        title: "Healthy Routine & Good Habits",
        points: [
          "Waking up on time, brushing teeth, and eating guava or banana gives energy.",
          "Using a nail cutter and foot over-bridge keeps us healthy and safe.",
        ],
      },
      sideB: {
        title: "Outdoor Sports & Study Tours",
        points: [
          "Playing football, cricket, or kabadi builds strong teamwork.",
          "Visiting villages, small towns like Kushtia, or cities helps us learn.",
        ],
      },
      teacherTip: "Good habits plus outdoor play keep both body and mind fresh.",
    },
    speakNotes:
      "Ask a few learners to share what their partner liked.",
    quizSubtitle: "Unit 4 Quick Check",
    quiz: {
      question: "Which tool should we use to keep our nails clean and short?",
      options: ["A nail cutter", "Our teeth", "A football", "A pencil"],
      answer: "A nail cutter",
      hint: "Lesson 5 shows biting nails is a bad habit; trimming with a cutter is good.",
    },
    quizNotes:
      "Assign the 20-mark Unit 4 worksheet.",
    mcq: [
      {
        q: "Which activity do we do FIRST in our daily routine?",
        options: ["Get up from bed", "Go to bed", "Play football", "Go to school"],
        answer: "Get up from bed",
      },
      {
        q: "How should you answer 'Yes' to 'Do you like cricket?'",
        options: ["Yes, I do.", "Yes, I am.", "No, I can't.", "Yes, thank you."],
        answer: "Yes, I do.",
      },
      {
        q: "What should we use when crossing a busy road in a city or town?",
        options: ["Foot over-bridge", "TV screen", "Dark street", "Middle of traffic"],
        answer: "Foot over-bridge",
      },
      {
        q: "In Unit 4 Lesson 6, what kind of living place is Kushtia given as an example of?",
        options: ["A small town", "An island", "A forest", "A desert"],
        answer: "A small town",
      },
      {
        q: "Which of these is a BAD habit shown in Unit 4?",
        options: [
          "Biting nails and watching TV too closely",
          "Brushing teeth every morning",
          "Eating fresh guava and banana",
          "Playing kabadi with friends",
        ],
        answer: "Biting nails and watching TV too closely",
      },
    ],
    fillInTheBlanks: [
      "I get up in the morning and _____ my teeth.",
      "Do you like papaya? Yes, I _____.",
      "We should use a foot _____ to cross busy roads.",
      "Never bite your nails; cut them with a _____ cutter.",
      "Some people live in a village, some in a _____, and some in a small town.",
    ],
    matching: [
      { a: "get up & brush teeth", b: "Bad habit" },
      { a: "guava, banana, orange", b: "Small town example" },
      { a: "biting nails", b: "Daily morning routine" },
      { a: "foot over-bridge", b: "Safe road crossing" },
      { a: "Kushtia", b: "Fruits in 'Do you like...?'" },
    ],
    shortQuestions: [
      "Write 4 activities you do every day in correct order from morning to night.",
      "Write 2 good habits and 1 bad habit you learned in Unit 4.",
    ],
  }),

  "c2-u5-days-of-the-week": buildClass2EnglishDeck({
    id: "c2-u5-days-of-the-week",
    unit: "Unit 5 (Lessons 1–6)",
    lesson: "Unit 5: Days of the Week",
    topic: "Sunday–Saturday (7 days), April 2026 Calendar, 'Rima and the Seed' & 'Two Little Birds'",
    thumbnailEmoji: "📅",
    subtitle1: "Learning the 7 days of the week, reading a calendar, and following two 7-day stories",
    introLines: [
      "There are 7 days in a week: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.",
      "We explore the 'April 2026' calendar and recite the rhyme 'Seven Days in a Week'.",
      "Two 7-day stories: 'Rima and the Seed' (Sun seed -> Sat 2 leaves) and 'Two Little Birds' (Sun 2 eggs -> Sat flew away).",
    ],
    introBangla:
      "সপ্তাহের সাত দিনের ইংরেজি নাম (রবিবার থেকে শনিবার), ২০২৬ সালের এপ্রিল মাসের ক্যালেন্ডার এবং রিমা ও দুটি ছোট্ট পাখির গল্প এই ইউনিটে আছে।",
    introTask:
      "Open the Days & Seed Growth Lab and step through Sunday to Saturday for Rima's plant!",
    introNotes:
      "Notice in 'April 2026' calendar how the days run Sun–Sat across 7 columns; ask 'What day is today? What day is tomorrow?'",
    introSteps: [
      "Chant all 7 day names keeping capital first letters (Sunday... Saturday).",
      "Walk through Rima's 7 days of growing a seed into a plant with 2 leaves.",
    ],
    readTitle: "Stories: 'Rima and the Seed' & 'Two Little Birds'",
    readSubtitle: "What happened each day from Sunday to Saturday",
    readLines: [
      "Rima and the Seed: Sunday — father gives a seed; Monday — puts seed in soil/tub; Tuesday — waters it; Wednesday — puts in sun; Thursday — waters again; Friday — waits; Saturday — sees a small plant with 2 leaves.",
      "Two Little Birds: Sunday — 2 eggs in nest; Monday — 2 little birds; Tuesday — sang sweetly; Wednesday — danced merrily; Thursday — sat on branch; Friday — played together; Saturday — flew away.",
      "Seven Days Rhyme: 'Sunday, Monday, Tuesday too; Wednesday, Thursday, just for you; Friday, Saturday, that's the end — now let's say those days again!'",
    ],
    readBangla:
      "রিমার বীজ বোনা থেকে শনিবার দুটি পাতা বের হওয়া এবং ছোট্ট দুটি পাখির ডিম থেকে উড়ে যাওয়ার সাত দিনের ক্রম খুব আনন্দের।",
    dialogue: [
      { speaker: "Rima", text: "On Sunday my father gave me a seed. On Monday I put it into a tub of soil.", avatar: "👧" },
      { speaker: "Tuli", text: "What did you do on Tuesday and Wednesday, Rima?", avatar: "👧" },
      { speaker: "Rima", text: "On Tuesday I watered the seed, and on Wednesday I put the tub in the sun!", avatar: "👧" },
      { speaker: "Rafi", text: "After waiting on Friday, on Saturday you saw a small plant with 2 leaves!", avatar: "👦" },
    ],
    readNotes:
      "Drill tricky spellings like 'Wednesday' (silent d) and 'Thursday' vs 'Tuesday'.",
    vocabSubtitle: "The 7 weekdays plus plant & nest words",
    vocabLines: [
      "Weekdays (capital letter first): Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.",
      "Story words: seed, soil, tub, leaves, nest, eggs, branch.",
    ],
    vocabBangla:
      "সপ্তাহের সাত দিনের বানান (বিশেষ করে Tuesday ও Wednesday) এবং গাছ ও পাখির শব্দগুলো শিখো।",
    vocabulary: [
      { word: "Wednesday", syllables: ["Wednes", "day"], meaning: "বুধবার" },
      { word: "Thursday", syllables: ["Thurs", "day"], meaning: "বৃহস্পতিবার" },
      { word: "calendar", syllables: ["cal", "en", "dar"], meaning: "দিন-তারিখ দেখার বর্ষপঞ্জি" },
      { word: "soil", syllables: ["soil"], meaning: "মাটি" },
      { word: "branch", syllables: ["branch"], meaning: "গাছের ডাল" },
    ],
    vocabNotes:
      "Point out every day name ends in '-day' and always starts with a capital letter.",
    patternTitle: "Time Words: Today / Yesterday / Tomorrow & 'On + Day'",
    patternSubtitle: "Using the preposition 'on' before weekdays and tracking April 2026 dates",
    patternLines: [
      "Always write days with a Capital letter: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.",
      "We say 'On Sunday', 'On Monday', 'On Friday' (preposition 'on' before any day).",
      "Calendar logic: Today is Monday -> Yesterday was Sunday -> Tomorrow will be Tuesday.",
    ],
    patternBangla:
      "বারের নামের আগে সবসময় 'on' বসে (যেমন On Sunday) এবং বারের প্রথম অক্ষর সবসময় Capital (বড়ো) হয়।",
    patternTask:
      "Answer quickly: If today is Thursday, what day is tomorrow and what day was yesterday?",
    patternNotes:
      "Use the studio's April 2026 interactive calendar to test yesterday/tomorrow questions.",
    sortSubtitle: "Rima and the Seed vs Two Little Birds",
    sortIntroLine: "Sort these daily events into Rima's Seed Story or Two Little Birds Story.",
    sortBangla:
      "সপ্তাহের কোন দিনে রিমার বীজের কী হলো আর দুটি পাখির কী হলো আলাদা করো।",
    sortingGame: {
      cat1: { id: "rima", label: "Rima and the Seed", icon: "🌱", theme: "emerald" },
      cat2: { id: "birds", label: "Two Little Birds", icon: "🐣", theme: "sky" },
      items: [
        { id: "c2e5s1", label: "Sunday: Father gave a seed", category: "rima", hint: "Day 1 of Rima's story" },
        { id: "c2e5s2", label: "Sunday: Two eggs in a nest", category: "birds", hint: "Day 1 of the bird story" },
        { id: "c2e5s3", label: "Wednesday: Put the tub in the sun", category: "rima", hint: "Needs sunlight to grow" },
        { id: "c2e5s4", label: "Tuesday & Wednesday: Sang and danced", category: "birds", hint: "Happy baby birds" },
        { id: "c2e5s5", label: "Saturday: A small plant with 2 leaves", category: "rima", hint: "Rima's happy Saturday result" },
        { id: "c2e5s6", label: "Saturday: Both birds flew away", category: "birds", hint: "Grown birds fly into the sky" },
      ],
    },
    sortNotes:
      "Compare what a seed needs (soil, water, sunlight, patience) with how baby birds grow in a week.",
    speakSubtitle: "My 7-Day Weekly Chart",
    speakLines: [
      "Tell your class what you do on Friday (weekend/holiday) vs Sunday (school day).",
    ],
    speakBangla:
      "সপ্তাহের কোন দিনে তুমি কী কাজ করো বা গাছের যত্ন নাও তা বন্ধুদের শোনাও।",
    debatePrompt: {
      title: "Growth Talk: Patience and Daily Care",
      question: "Why did Rima's seed not grow a leaf on Sunday itself — why did she wait until Saturday?",
      sideA: {
        title: "Daily Water, Sun & Patience",
        points: [
          "Just like Rima's 7 days, plants need soil, water, sun, and time.",
          "Waiting patiently on Friday made Saturday's 2 leaves exciting.",
        ],
      },
      sideB: {
        title: "Using a Weekly Plan",
        points: [
          "Knowing Sunday to Saturday helps us finish homework and play on time.",
          "A calendar like April 2026 helps us remember special days.",
        ],
      },
      teacherTip: "Encourage students to plant a seed at home and watch it over 7 days!",
    },
    speakNotes:
      "Collect oral answers on everyone's favourite weekday (usually Friday/Saturday).",
    quizSubtitle: "Unit 5 Quick Check",
    quiz: {
      question: "On which day did Rima finally see a small plant with 2 leaves?",
      options: ["Saturday", "Sunday", "Tuesday", "Wednesday"],
      answer: "Saturday",
      hint: "Rima waited on Friday, and saw the 2 leaves the next day.",
    },
    quizNotes:
      "Have students solve the 20-mark worksheet neatly.",
    mcq: [
      {
        q: "How many days are there in a week?",
        options: ["7 days", "5 days", "12 days", "30 days"],
        answer: "7 days",
      },
      {
        q: "Which day comes between Tuesday and Thursday?",
        options: ["Wednesday", "Monday", "Friday", "Sunday"],
        answer: "Wednesday",
      },
      {
        q: "In 'Rima and the Seed', what did Rima put in the sun on Wednesday?",
        options: ["The tub with the seed", "Two eggs", "A school bag", "A kite"],
        answer: "The tub with the seed",
      },
      {
        q: "Which preposition comes before a weekday (e.g., ___ Sunday)?",
        options: ["On", "In", "Under", "Between"],
        answer: "On",
      },
      {
        q: "What happened to the two little birds on Saturday?",
        options: [
          "They flew away",
          "They laid eggs",
          "They watered a plant",
          "They built a house",
        ],
        answer: "They flew away",
      },
    ],
    fillInTheBlanks: [
      "There are _____ days in a week.",
      "Sunday, Monday, Tuesday, _____, Thursday.",
      "On Monday Rima puts the seed in _____.",
      "On Saturday Rima sees a small plant with _____ leaves.",
      "If today is Friday, tomorrow will be _____.",
    ],
    matching: [
      { a: "Sunday (Rima)", b: "Two little birds sat on branch" },
      { a: "Wednesday (Rima)", b: "Two eggs in the nest" },
      { a: "Saturday (Rima)", b: "Father gave a seed" },
      { a: "Thursday (Birds)", b: "Small plant with 2 leaves" },
      { a: "Sunday (Birds)", b: "Put the seed in the sun" },
    ],
    shortQuestions: [
      "Write the names of all 7 days of the week in correct order.",
      "What did Rima do on Monday and Tuesday in 'Rima and the Seed'?",
    ],
  }),
};
