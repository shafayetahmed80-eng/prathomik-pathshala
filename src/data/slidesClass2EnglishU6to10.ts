import type { SlideDeck } from "./slidesTypes";
import { buildClass2EnglishDeck } from "./slidesClass2EnglishShared";

export const CLASS2_ENGLISH_U6_TO_10_DECKS: Record<string, SlideDeck> = {
  "c2-u6-lets-play-with-sounds": buildClass2EnglishDeck({
    id: "c2-u6-lets-play-with-sounds",
    unit: "Unit 6 (Lessons 1–4)",
    lesson: "Unit 6: Let's Play with Sounds",
    topic: "Initial Sounds (/æ/ vs /m/, b/f/t/c) & Final Sounds (-t/-n & -d/-l/-g/-s) + S/D Games",
    thumbnailEmoji: "🔊",
    subtitle1: "Distinguishing beginning sounds and ending sounds through fun 'Same (S)' or 'Different (D)' games",
    introLines: [
      "Lesson 1 — Initial Sounds 1: /æ/ (ant, apple, ash) vs /m/ (mat, man, milk), checking pairs for Same (S) or Different (D).",
      "Lesson 2 — Initial Sounds 2: b-bag, f-fan, t-top, c-cake (example: cot / cat = S — both begin with /k/ sound).",
      "Lesson 3 & 4 — Final Sounds 1 & 2: -t (cat, bat) vs -n (fan, van; vat/rat = S), and -d (red), -l (ball), -g (dog), -s (bus) with pairs jug/flag (S), goat/road (S/D final -t/-d vs vowel rhyme), tall/bell (S).",
    ],
    introBangla:
      "ইংরেজি শব্দের শুরুর ধ্বনি (Initial sound) ও শেষের ধ্বনি (Final sound) শুনে একই ধ্বনি হলে 'S' (Same) এবং আলাদা হলে 'D' (Different) চেনার খেলা খেলি।",
    introTask:
      "Open the Phonics Studio Lab and toggle Initial vs Final Sounds to test S (Same) and D (Different) pairs!",
    introNotes:
      "Emphasize letter SOUNDS (/æ/, /m/, /b/, /f/, /t/, /d/, /l/, /ɡ/, /s/), not just letter names ('ay', 'em').",
    introSteps: [
      "Pronounce initial /æ/ (ant, apple, ash) vs /m/ (mat, man, milk) slowly.",
      "Listen for final ending consonants: -t (vat, rat), -n (fan, van), -l (tall, bell), -g (jug, flag).",
    ],
    readTitle: "Sound Pairs & Same (S) / Different (D) Drills",
    readSubtitle: "Practising initial and final consonant-vowel sounds from Lessons 1–4",
    readLines: [
      "Initial sounds 1: ant, apple, ash (/æ/) vs mat, man, milk (/m/). Initial 2: bag (/b/), fan (/f/), top (/t/), cake (/k/).",
      "S/D checks: cot & cat -> Same initial sound (S); bat & mat -> Different initial sound (D), Same final sound -t (S).",
      "Final sounds 1 & 2: cat/bat (-t) vs fan/van (-n); vat/rat (S); red (-d), ball (-l), dog (-g), bus (-s); jug/flag (S -g), tall/bell (S -l), goat/road (vowel sound or final consonant test).",
    ],
    readBangla:
      "যেমন 'vat' ও 'rat' দুটিরই শেষে '-t' থাকায় শেষ ধ্বনি Same (S), আবার 'jug' ও 'flag' শেষে '-g', এবং 'tall' ও 'bell' শেষে '-l' ধ্বনি মিলে যায়।",
    dialogue: [
      { speaker: "Teacher", text: "Listen carefully: 'ant' and 'apple'. Is the beginning sound Same (S) or Different (D)?", avatar: "👩‍🏫" },
      { speaker: "Tuli", text: "Same! Both begin with /æ/ like ash! What about 'mat' and 'apple'?", avatar: "👧" },
      { speaker: "Rafi", text: "Different (D)! 'mat' starts with /m/ like man and milk.", avatar: "👦" },
      { speaker: "Teacher", text: "Now listen to the END sound: 'vat' and 'rat', 'jug' and 'flag', 'tall' and 'bell' — all Same (S)!", avatar: "👩‍🏫" },
    ],
    readNotes:
      "Explain why 'cot' and 'cat' have the same initial sound (S) despite different middle vowels o vs a.",
    vocabSubtitle: "Core phonics trigger words across Lessons 1–4",
    vocabLines: [
      "Initial sets: ant, apple, ash | mat, man, milk | bag, fan, top, cake, cot.",
      "Final sets: bat, van, vat, rat | red (-d), ball (-l), dog (-g), bus (-s), jug, flag, bell, tall.",
    ],
    vocabBangla:
      "শুরু ও শেষের ধ্বনি শেখার মূল শব্দগুলো বানান ও উচ্চারণসহ পড়ো।",
    vocabulary: [
      { word: "initial sound", syllables: ["i-ni", "tial", "sound"], meaning: "শব্দের একদম শুরুর ধ্বনি বা উচ্চারণ" },
      { word: "final sound", syllables: ["fi", "nal", "sound"], meaning: "শব্দের একদম শেষের ধ্বনি" },
      { word: "ash", syllables: ["ash"], meaning: "ছাই (/æ/ ধ্বনির উদাহরণ)" },
      { word: "vat", syllables: ["vat"], meaning: "বড়ো পাত্র বা চৌবাচ্চা (-t শেষ ধ্বনি)" },
      { word: "flag", syllables: ["flag"], meaning: "পতাকা (-g শেষ ধ্বনি)" },
    ],
    vocabNotes:
      "Check 'c' sound in 'cake/cot/cat' is hard /k/.",
    patternTitle: "Same (S) vs Different (D) Sound Detector",
    patternSubtitle: "Comparing onset (beginning) and coda (ending) sounds in CVC words",
    patternLines: [
      "Initial Match (S): cot & cat (both /k-/), ant & ash (both /æ-/), fan & flag (both /f-/).",
      "Final Match (S): vat & rat (both /-t/), fan & van (both /-n/), jug & flag (both /-g/), tall & bell (both /-l/).",
      "Notice in 'goat' (/oʊ/) & 'road' (/oʊ/): the book also highlights matching middle vowel sound (S) while contrasting final -t vs -d!",
    ],
    patternBangla:
      "একই শব্দে কখনো শুরুর বর্ণ, কখনো মাঝের স্বরধ্বনি আর কখনো শেষের বর্ণ মিলিয়ে ধ্বনি পরীক্ষা করা হয়।",
    patternTask:
      "Clap once for Same (S) and stomp softly for Different (D): apple/ash, bag/top, red/bed, dog/jug.",
    patternNotes:
      "Let pupils invent 2 more rhyming -t or -n pairs.",
    sortSubtitle: "Initial Sound Practice vs Final Sound Practice",
    sortIntroLine: "Sort these Unit 6 target sets into Beginning (Initial) Sound Focus or Ending (Final) Sound Focus.",
    sortBangla:
      "শব্দের শুরুর ধ্বনির উদাহরণ নাকি শেষের ধ্বনির উদাহরণ আলাদা দলে রাখো।",
    sortingGame: {
      cat1: { id: "initial", label: "Initial Sounds (শুরু)", icon: "⏮️", theme: "sky" },
      cat2: { id: "final", label: "Final Sounds (শেষ)", icon: "⏭️", theme: "emerald" },
      items: [
        { id: "c2e6s1", label: "/æ/ ant, apple, ash (L1)", category: "initial", hint: "Starts with short a sound" },
        { id: "c2e6s2", label: "-t: cat, bat, vat, rat (L3)", category: "final", hint: "Ends with -t sound" },
        { id: "c2e6s3", label: "b-bag, f-fan, t-top, c-cake (L2)", category: "initial", hint: "Beginning consonant sound" },
        { id: "c2e6s4", label: "-d red, -l ball, -g dog, -s bus (L4)", category: "final", hint: "Ending consonant sounds" },
        { id: "c2e6s5", label: "/m/ mat, man, milk (L1)", category: "initial", hint: "Starts with /m/ sound" },
        { id: "c2e6s6", label: "jug & flag (-g) / tall & bell (-l)", category: "final", hint: "Lesson 4 matching endings" },
      ],
    },
    sortNotes:
      "Review how 'fan' matches /f/ initially (L2) and /-n/ finally (L3).",
    speakSubtitle: "Teacher-Partner Sound Quiz Game",
    speakLines: [
      "Partner A says two words (e.g., 'man / milk' or 'jug / bus'). Partner B calls out 'S (Same)' or 'D (Different)'!",
    ],
    speakBangla:
      "জোড়ায় জোড়ায় একজন দুটি শব্দ বলবে, অন্যজন প্রথম বা শেষ ধ্বনি শুনে Same না Different বলবে।",
    debatePrompt: {
      title: "Phonics Challenge: Listening to Beginnings vs Endings",
      question: "Why must good readers listen carefully to BOTH the start and the end of a word?",
      sideA: {
        title: "Clear Initial Sounds",
        points: [
          "Confusing /b/ and /f/ turns 'bag' into 'fag' or 'bat' into 'fat'.",
          "Matching initial sounds like 'cot/cat' helps group words fast.",
        ],
      },
      sideB: {
        title: "Clear Final Sounds",
        points: [
          "Dropping final -t or -n turns 'cat' into 'can' or 'bat' into 'ban'!",
          "Ending sounds like red (-d), bus (-s), and tall (-l) make speech clear.",
        ],
      },
      teacherTip: "Praise students who pronounce crisp ending consonants like -t, -d, -g, and -s.",
    },
    speakNotes:
      "Run a quick 6-word oral S/D round with the whole class.",
    quizSubtitle: "Unit 6 Quick Check",
    quiz: {
      question: "Do the words 'jug' and 'flag' have the Same (S) or Different (D) final consonant sound?",
      options: [
        "Same (S) — both end in /-g/",
        "Different (D) — one ends in -t",
        "Same (S) — both end in /-n/",
        "Different (D) — one ends in -s",
      ],
      answer: "Same (S) — both end in /-g/",
      hint: "Unit 6 Lesson 4: jug and flag end with the letter 'g'.",
    },
    quizNotes:
      "Complete the 20-mark worksheet in notebooks.",
    mcq: [
      {
        q: "Which three words share the initial /æ/ sound in Unit 6 Lesson 1?",
        options: [
          "ant, apple, ash",
          "mat, man, milk",
          "dog, bus, ball",
          "cat, bat, rat",
        ],
        answer: "ant, apple, ash",
      },
      {
        q: "What initial sound do 'cot' and 'cat' share (Same = S)?",
        options: ["/k/", "/m/", "/f/", "/t/"],
        answer: "/k/",
      },
      {
        q: "Which final consonant sound connects 'vat', 'rat', 'cat', and 'bat'?",
        options: ["-t", "-n", "-g", "-l"],
        answer: "-t",
      },
      {
        q: "Which pair of words both end in the '-l' sound in Lesson 4?",
        options: ["tall and bell", "jug and bus", "red and van", "fan and bat"],
        answer: "tall and bell",
      },
      {
        q: "In 'red', 'ball', 'dog', and 'bus', which word ends in the '-s' sound?",
        options: ["bus", "red", "ball", "dog"],
        answer: "bus",
      },
    ],
    fillInTheBlanks: [
      "Ant, apple, and _____ begin with the /æ/ sound.",
      "Mat, man, and _____ begin with the /m/ sound.",
      "Vat and rat have the _____ (Same / Different) ending sound -t.",
      "Tall and bell both end with the _____ sound.",
      "Jug and _____ end with the -g sound.",
    ],
    matching: [
      { a: "ant, apple, ash", b: "Final -n sound" },
      { a: "mat, man, milk", b: "Final -g sound" },
      { a: "fan, van", b: "Initial /æ/ sound" },
      { a: "jug, flag", b: "Final -l sound" },
      { a: "tall, bell", b: "Initial /m/ sound" },
    ],
    shortQuestions: [
      "Write 2 words starting with /m/ and 2 words ending with -t from Unit 6.",
      "Write 'S' (Same) or 'D' (Different) for final sounds: (a) tall / bell  (b) cat / van  (c) jug / flag.",
    ],
  }),

  "c2-u7-colours-shapes-signs": buildClass2EnglishDeck({
    id: "c2-u7-colours-shapes-signs",
    unit: "Unit 7 (Lessons 1–6)",
    lesson: "Unit 7: Colours, Shapes and Signs",
    topic: "7 Rainbow Colours, 4 Shapes & 'Mr. Shape', Sizes (tall/short, big/small, fat/thin) & Road Signs",
    thumbnailEmoji: "🌈",
    subtitle1: "Exploring rainbow colours, basic shapes, size opposites, and life-saving traffic & road signs",
    introLines: [
      "7 Rainbow colours ('Seven Colours Make a Rainbow'): red, orange, yellow, green, blue, violet, indigo (red rose, green parrot, blue sky, violet balloon, orange carrot, yellow banana, indigo kite).",
      "4 Shapes: circle, square, triangle, rectangle + the 'Mr. Shape' poem; Sizes: tall/short, big/small, fat/thin.",
      "Traffic Light rhyme (Red = stop, Yellow = wait, Green = go) + 10 Road Signs (Signal ahead, No horn, Do not enter, School ahead, U-Turn, No U-Turn, No parking, Turn right, Turn left, Zebra crossing).",
    ],
    introBangla:
      "রংধনুর ৭ রঙ, ৪টি জ্যামিতিক আকৃতি ('Mr. Shape'), ছোটো-বড়ো বিপরীত বিশেষণ এবং ট্রাফিক লাইট ও রাস্তার জরুরি সাইনগুলো এখানে শেখা হয়।",
    introTask:
      "Open the Rainbow, Shapes & Road Signs Studio to click the 7 rainbow objects and inspect all road signs!",
    introNotes:
      "Connect the 4 shapes (circle, square, triangle, rectangle) and Zebra crossing with Class 2 Math Ch4 and Bangla Lesson 9!",
    introSteps: [
      "Sing 'Seven Colours Make a Rainbow' pointing to red rose, orange carrot, yellow banana, green parrot, blue sky, indigo kite, violet balloon.",
      "Practise Traffic Light actions: Red -> freeze, Yellow -> hands ready, Green -> march in place.",
    ],
    readTitle: "Rainbows, 'Mr. Shape' & Traffic Light Rhyme",
    readSubtitle: "All 3 Unit 7 rhymes plus road sign meanings",
    readLines: [
      "Rainbow objects: Red rose, Orange carrot, Yellow banana, Green parrot, Blue sky, Indigo kite, Violet balloon.",
      "Mr. Shape & Sizes: Circle eyes/face, triangle nose, square/rectangle body; size pairs tall/short, big/small, fat/thin.",
      "Traffic Light: 'Red light, red light, what do you say? I say stop and stop right away! Yellow light... wait! Green light... go!' Road signs keep everyone safe.",
    ],
    readBangla:
      "রাস্তার সিগন্যালে লাল বাতি মানে থামো, হলুদ মানে অপেক্ষা করো এবং সবুজ মানে যাও — আর No horn, School ahead, Zebra crossing নিয়ম মেনে চলতে হয়।",
    dialogue: [
      { speaker: "Tuli", text: "Look at the rainbow! Red, orange, yellow, green, blue, indigo, violet!", avatar: "👧" },
      { speaker: "Rafi", text: "And look at Mr. Shape: his hat is a triangle, his face is a circle, and his body is a rectangle!", avatar: "👦" },
      { speaker: "Tuli", text: "Before we cross the road on the zebra crossing, look at the traffic light: Red means STOP!", avatar: "👧" },
      { speaker: "Rafi", text: "Yellow means WAIT, Green means GO! And near our school, see the 'School ahead' and 'No horn' signs!", avatar: "👦" },
    ],
    readNotes:
      "Help students memorize all 7 colours cleanly.",
    vocabSubtitle: "Colours, 4 shapes, size adjectives, and road safety signs",
    vocabLines: [
      "Shapes: circle, square, triangle, rectangle | Sizes: tall/short, big/small, fat/thin.",
      "Signs: Signal ahead, No horn, Do not enter, School ahead, U-Turn, No U-Turn, No parking, Turn right, Turn left, Zebra crossing.",
    ],
    vocabBangla:
      "রংধনুর রঙ, আকৃতি ও রাস্তার সাইনগুলোর ইংরেজি নাম ও অর্থ পড়ে নাও।",
    vocabulary: [
      { word: "violet", syllables: ["vi", "o", "let"], meaning: "বেগুনি রঙ" },
      { word: "indigo", syllables: ["in", "di", "go"], meaning: "আসমানি বা গাঢ় নীল রঙ" },
      { word: "triangle", syllables: ["tri", "an", "gle"], meaning: "ত্রিভুজ বা তিনকোনা আকৃতি" },
      { word: "rectangle", syllables: ["rec", "tan", "gle"], meaning: "আয়তক্ষেত্র (বিপরীত বাহু সমান চারকোনা)" },
      { word: "zebra crossing", syllables: ["ze", "bra", "cross", "ing"], meaning: "রাস্তা পারাপারের সাদা-কালো পথ" },
    ],
    vocabNotes:
      "Explain the difference between a square (all 4 sides equal) and a rectangle (2 long, 2 short sides).",
    patternTitle: "Adjective Pairs & Colour-Noun Phrases",
    patternSubtitle: "Using colour/size words before nouns and matching signs to actions",
    patternLines: [
      "Colour + Noun: a red rose, an orange carrot, a yellow banana, a green parrot, a blue sky, a violet balloon, an indigo kite.",
      "Opposite Sizes: tall tree vs short bush | big ball vs small ball | fat book vs thin book.",
      "Road Sign Rules: Red = Stop, Yellow = Wait, Green = Go | No horn near hospitals/schools | Do not enter = closed way.",
    ],
    patternBangla:
      "বর্ণনামূলক শব্দ (লাল, বড়ো, লম্বা) নামের আগে বসে (যেমন a green parrot, a tall tree) এবং বিপরীত শব্দ দিয়ে তুলনা করা হয়।",
    patternTask:
      "Draw 'Mr. Shape' using at least 1 circle, 1 triangle, 1 square, and 1 rectangle!",
    patternNotes:
      "Notice 'an' before orange/indigo because they start with vowel sounds (previews Unit 8 articles!).",
    sortSubtitle: "Colours & Shapes vs Road Signs & Traffic Rules",
    sortIntroLine: "Sort these Unit 7 concepts into Colours, Shapes & Sizes or Traffic & Road Signs.",
    sortBangla:
      "রঙ-আকৃতি-আকার বনাম ট্রাফিক বাতি ও সড়ক সাইন আলাদা দলে সাজাও।",
    sortingGame: {
      cat1: { id: "visuals", label: "Colours, Shapes & Sizes", icon: "🎨", theme: "sky" },
      cat2: { id: "traffic", label: "Traffic Lights & Road Signs", icon: "🚦", theme: "amber" },
      items: [
        { id: "c2e7s1", label: "Green parrot, violet balloon, indigo kite", category: "visuals", hint: "Rainbow colours from Lesson 1" },
        { id: "c2e7s2", label: "Red = Stop, Yellow = Wait, Green = Go", category: "traffic", hint: "Traffic Light rhyme (L5)" },
        { id: "c2e7s3", label: "Circle, square, triangle, rectangle", category: "visuals", hint: "4 Shapes in Mr. Shape (L2)" },
        { id: "c2e7s4", label: "School ahead & No horn", category: "traffic", hint: "Safety signs near schools (L6)" },
        { id: "c2e7s5", label: "Tall/short, big/small, fat/thin", category: "visuals", hint: "Size opposites (L4)" },
        { id: "c2e7s6", label: "No U-Turn, No parking & Zebra crossing", category: "traffic", hint: "Road direction and crossing signs" },
      ],
    },
    sortNotes:
      "Remind pupils why 'No horn' is placed outside schools and hospitals.",
    speakSubtitle: "Road Safety Guide & Rainbow Walk",
    speakLines: [
      "Point to any road sign or rainbow object and explain in one sentence what it means or looks like.",
    ],
    speakBangla:
      "যেকোনো একটি রাস্তার সাইন দেখিয়ে ইংরেজিতে তার অর্থ বলার অনুশীলন করো।",
    debatePrompt: {
      title: "Safety Discussion: Why Obey Colours & Signs on the Road?",
      question: "What happens if drivers or pedestrians ignore 'Red light' or 'School ahead / No horn' signs?",
      sideA: {
        title: "Traffic Lights & Crossing Signs",
        points: [
          "Stopping on Red and crossing on Zebra crossing prevents accidents.",
          "Drivers slow down when they see the 'School ahead' sign.",
        ],
      },
      sideB: {
        title: "Silent & Orderly Zones",
        points: [
          "'No horn' keeps schools and hospitals peaceful.",
          "'No U-Turn' and 'No parking' keep traffic flowing smoothly.",
        ],
      },
      teacherTip: "Everyone — students, cyclists, and drivers — must obey every road sign.",
    },
    speakNotes:
      "Practise asking 'What colour is the carrot?' -> 'It's orange.'",
    quizSubtitle: "Unit 7 Quick Check",
    quiz: {
      question: "In the Traffic Light rhyme, what does the YELLOW light say?",
      options: [
        "Wait",
        "Stop right away",
        "Go fast",
        "Turn left",
      ],
      answer: "Wait",
      hint: "Red says stop, Yellow says wait, Green says go!",
    },
    quizNotes:
      "Complete the 20-mark worksheet neatly.",
    mcq: [
      {
        q: "How many colours make a rainbow in Unit 7?",
        options: ["7 colours", "4 colours", "5 colours", "10 colours"],
        answer: "7 colours",
      },
      {
        q: "Which rainbow object in Lesson 1 is 'indigo'?",
        options: ["An indigo kite", "A violet rose", "A green banana", "An orange sky"],
        answer: "An indigo kite",
      },
      {
        q: "Which shape has 3 sides and 3 corners?",
        options: ["Triangle", "Circle", "Square", "Rectangle"],
        answer: "Triangle",
      },
      {
        q: "What is the opposite of 'fat' learned in Lesson 4?",
        options: ["thin", "tall", "big", "red"],
        answer: "thin",
      },
      {
        q: "What does a green traffic light mean?",
        options: ["Go", "Stop", "Wait", "No parking"],
        answer: "Go",
      },
    ],
    fillInTheBlanks: [
      "Seven _____ make a rainbow.",
      "The parrot is green and the carrot is _____.",
      "A square and a _____ each have four sides.",
      "The opposite of big is _____.",
      "Red light says stop; green light says _____.",
    ],
    matching: [
      { a: "Rose", b: "Wait before moving" },
      { a: "Indigo", b: "Green bird" },
      { a: "Parrot", b: "Zebra crossing / No horn" },
      { a: "Yellow traffic light", b: "Red colour" },
      { a: "Road safety sign", b: "Kite colour" },
    ],
    shortQuestions: [
      "Name all 7 colours of the rainbow in Unit 7 Lesson 1.",
      "Write the meanings of any 3 road signs from Unit 7 (e.g., Red light, No horn, Zebra crossing).",
    ],
  }),

  "c2-u8-my-family-friends-and-i": buildClass2EnglishDeck({
    id: "c2-u8-my-family-friends-and-i",
    unit: "Unit 8 (Lessons 1–5)",
    lesson: "Unit 8: My Family, Friends and I",
    topic: "Mita (7), Rahela Khatun (health worker), Akbar Ali (farmer), Kamal (10), Articles a/an/the & 'Family' Poem",
    thumbnailEmoji: "👨‍👩‍👧‍👦",
    subtitle1: "Reading Mita's family story, using articles (a, an, the) & punctuation (, . ?), and enjoying the 'Family' tree poem",
    introLines: [
      "Mita is 7 years old and studies in Class 2. Her brother Kamal is 10 years old and is in Class 5.",
      "Her mother, Rahela Khatun, is a health worker who rides a motorbike to work. Her father, Akbar Ali, is a landless farmer who also helps with household chores and farm animals.",
      "Grammar & Poem: articles 'a / an / the', punctuation marks (comma ',', full stop '.', question mark '?'), and the 'Family' tree rhyme.",
    ],
    introBangla:
      "মিতা (৭), তার মা স্বাস্থ্যকর্মী রাহেলা খাতুন, বাবা কৃষক আকবর আলী এবং বড়ো ভাই কামাল (১০)-এর সুন্দর পরিবারের গল্প ও Article (a, an, the) ব্যবহার শিখি।",
    introTask:
      "Open the Family & Articles Studio tab to sort a / an / the and see Mita's family roles!",
    introNotes:
      "Highlight how Akbar Ali helps with household chores and animals while Rahela Khatun rides a motorbike as a health worker — great role-model discussion!",
    introSteps: [
      "Read Mita's family details: ages, classes, and parents' occupations.",
      "Contrast 'a' before consonant sounds, 'an' before vowel sounds (a, e, i, o, u), and 'the' for unique/specific nouns.",
    ],
    readTitle: "Mita's Loving Family & the 'Family' Rhyme",
    readSubtitle: "Meet Mita, Kamal, Rahela Khatun and Akbar Ali",
    readLines: [
      "Mita (7, Class 2) lives happily with her parents and brother Kamal (10, Class 5).",
      "Mother Rahela Khatun is a health worker; she rides a motorbike to help sick villagers. Father Akbar Ali is a landless farmer; he works hard in fields and helps with household chores and caring for animals.",
      "Family poem celebrates every branch of a family tree — father, mother, brother, sister, and grandparents loving one another.",
    ],
    readBangla:
      "মিতার মা-বাবা দুজনেই পরিশ্রমী ও একে অপরকে সংসারের কাজে সাহায্য করেন — এটিই একটি আদর্শ ও সুখী পরিবারের ছবি।",
    dialogue: [
      { speaker: "Mita", text: "Hello! I am Mita. I'm 7 and in Class 2. This is my brother Kamal, he is 10 and in Class 5.", avatar: "👧" },
      { speaker: "Kamal", text: "Our mother, Rahela Khatun, is a health worker and rides a motorbike!", avatar: "👦" },
      { speaker: "Mita", text: "And our father, Akbar Ali, is a hard-working landless farmer who helps with chores and animals too.", avatar: "👧" },
      { speaker: "Teacher", text: "Notice the articles: 'a' farmer, 'a' health worker, 'an' orange, 'the' sun!", avatar: "👩‍🏫" },
    ],
    readNotes:
      "Check punctuation (, . ?) using simple sentences about Mita's family.",
    vocabSubtitle: "Family, profession, and grammar words in Unit 8",
    vocabLines: [
      "Occupations & life: health worker, motorbike, landless farmer, household chores.",
      "Grammar terms: article (a, an, the), comma (,), full stop (.), question mark (?).",
    ],
    vocabBangla:
      "পেশা (স্বাস্থ্যকর্মী, কৃষক), গৃহস্থালি কাজ এবং ইংরেজি ব্যাকরণের Article শব্দগুলো পড়ো।",
    vocabulary: [
      { word: "health worker", syllables: ["health", "work", "er"], meaning: "স্বাস্থ্যকর্মী (যিনি রোগীদের স্বাস্থ্যসেবা দেন)" },
      { word: "landless", syllables: ["land", "less"], meaning: "ভূমিহীন (নিজের জমি নেই এমন)" },
      { word: "chores", syllables: ["chores"], meaning: "বাড়ির প্রতিদিনের ছোটোখাটো কাজ" },
      { word: "motorbike", syllables: ["mo", "tor", "bike"], meaning: "মোটরসাইকেল" },
      { word: "article", syllables: ["ar", "ti", "cle"], meaning: "a, an, the — এই তিনটি নির্দেশক শব্দ" },
    ],
    vocabNotes:
      "Practise saying 'chores' (/tʃɔːrz/) clearly.",
    patternTitle: "Articles (a, an, the) & Punctuation (, . ?)",
    patternSubtitle: "Choosing 'a' vs 'an' by initial sound, 'the' for unique/known items, and ending sentences cleanly",
    patternLines: [
      "'a' before consonant sounds: a farmer, a motorbike, a health worker, a cow.",
      "'an' before vowel sounds (a, e, i, o, u): an apple, an orange, an egg, an umbrella.",
      "'the' for unique/specific things: the sun, the moon, the earth, the padma; Punctuation: comma (,), full stop (.), question mark (?).",
    ],
    patternBangla:
      "স্বরধ্বনি (a, e, i, o, u)-এর আগে 'an' (যেমন an apple, an ant), ব্যঞ্জনধ্বনির আগে 'a' (যেমন a farmer) এবং নির্দিষ্ট বা একক জিনিসের আগে 'the' (যেমন the sun) বসে।",
    patternTask:
      "Fill in a, an, or the: ___ farmer, ___ eraser, ___ moon, ___ health worker.",
    patternNotes:
      "Tie punctuation marks (, . ?) directly to Class 2 Bangla Lessons 16 and 25.",
    sortSubtitle: "Consonant Sound ('a') vs Vowel Sound ('an') Nouns",
    sortIntroLine: "Sort these words into takes 'a' (consonant start) or takes 'an' (vowel sound start).",
    sortBangla:
      "কোন শব্দের আগে 'a' আর কোন শব্দের আগে 'an' বসবে তা বাছাই করো।",
    sortingGame: {
      cat1: { id: "use_a", label: "Takes 'a' (ব্যঞ্জন শুরু)", icon: "🅰️", theme: "sky" },
      cat2: { id: "use_an", label: "Takes 'an' (স্বরবর্ণ শুরু)", icon: "🍎", theme: "emerald" },
      items: [
        { id: "c2e8s1", label: "___ health worker (Rahela)", category: "use_a", hint: "Starts with /h/ consonant sound" },
        { id: "c2e8s2", label: "___ orange", category: "use_an", hint: "Starts with vowel letter 'o'" },
        { id: "c2e8s3", label: "___ motorbike", category: "use_a", hint: "Starts with /m/ consonant sound" },
        { id: "c2e8s4", label: "___ egg / eraser", category: "use_an", hint: "Starts with vowel letter 'e'" },
        { id: "c2e8s5", label: "___ landless farmer (Akbar)", category: "use_a", hint: "Starts with /l/ consonant sound" },
        { id: "c2e8s6", label: "___ ant / umbrella", category: "use_an", hint: "Starts with vowel letters a / u" },
      ],
    },
    sortNotes:
      "Remind pupils 'the' goes with unique things like 'the moon' and 'the sun'.",
    speakSubtitle: "Introducing My Real Family & Helping at Home",
    speakLines: [
      "Tell your class how many members are in your family and one household chore you help with like Mita's father.",
    ],
    speakBangla:
      "মিতার পরিবারের মতো তুমি কীভাবে বাড়ির কাজে মা-বাবাকে সাহায্য করো ইংরেজিতে বলো।",
    debatePrompt: {
      title: "Family Value: Sharing Work Equally at Home",
      question: "Why is Mita's family a wonderful role model for helping each other?",
      sideA: {
        title: "Everyone Shares Chores",
        points: [
          "Father Akbar Ali helps with household chores and animals even after farm work.",
          "Helping parents makes family life peaceful and happy.",
        ],
      },
      sideB: {
        title: "Respecting All Jobs",
        points: [
          "Mother Rahela Khatun serves people bravely as a health worker on a motorbike.",
          "A farmer and a health worker are both heroes in our community.",
        ],
      },
      teacherTip: "Connect back to Class 2 Bangla Lesson 3 ('আমার বাড়ি আমার কাজ') — মিলেমিশে করলে কাজ সহজ হয়!",
    },
    speakNotes:
      "Praise both boys and girls for sharing how they help parents at home.",
    quizSubtitle: "Unit 8 Quick Check",
    quiz: {
      question: "What is Mita's mother Rahela Khatun's job and how does she travel?",
      options: [
        "She is a health worker and rides a motorbike.",
        "She is a pilot and flies a plane.",
        "She is a teacher and walks.",
        "She is a farmer and drives a boat.",
      ],
      answer: "She is a health worker and rides a motorbike.",
      hint: "Lesson 1 describes Rahela Khatun as a health worker who rides a motorbike.",
    },
    quizNotes:
      "Complete the 20-mark worksheet carefully.",
    mcq: [
      {
        q: "What class is 7-year-old Mita in?",
        options: ["Class 2", "Class 5", "Class 1", "Class 4"],
        answer: "Class 2",
      },
      {
        q: "How old is Mita's brother Kamal and what class is he in?",
        options: [
          "10 years old, Class 5",
          "7 years old, Class 2",
          "8 years old, Class 3",
          "12 years old, Class 6",
        ],
        answer: "10 years old, Class 5",
      },
      {
        q: "What does Mita's father Akbar Ali do besides working as a landless farmer?",
        options: [
          "Helps with household chores and animals",
          "Rides a motorbike to offices",
          "Drives a train",
          "Sells bicycles",
        ],
        answer: "Helps with household chores and animals",
      },
      {
        q: "Which article correctly completes: 'I saw ___ elephant and ___ tiger'?",
        options: ["an ... a", "a ... an", "the ... an", "a ... a"],
        answer: "an ... a",
      },
      {
        q: "Which punctuation mark goes at the end of 'How old is Kamal'?",
        options: ["Question mark (?)", "Full stop (.)", "Comma (,)", "Hyphen (-)"],
        answer: "Question mark (?)",
      },
    ],
    fillInTheBlanks: [
      "Mita is 7 years old and studies in Class _____.",
      "Her brother _____ is 10 years old and in Class 5.",
      "Rahela Khatun is a _____ worker who rides a motorbike.",
      "We use _____ before words starting with vowel sounds like orange and ant.",
      "Always end a telling sentence with a full _____ (.).",
    ],
    matching: [
      { a: "Mita (7)", b: "Landless farmer who helps with chores" },
      { a: "Kamal (10)", b: "Vowel-sound article" },
      { a: "Rahela Khatun", b: "Studies in Class 2" },
      { a: "Akbar Ali", b: "Health worker riding a motorbike" },
      { a: "an (apple, egg)", b: "Studies in Class 5" },
    ],
    shortQuestions: [
      "Write 3 sentences about Mita's parents (Rahela Khatun and Akbar Ali) from Unit 8.",
      "Put the right article (a, an, or the): (1) ___ sun  (2) ___ motorbike  (3) ___ apple  (4) ___ orange.",
    ],
  }),

  "c2-u9-animals-and-birds": buildClass2EnglishDeck({
    id: "c2-u9-animals-and-birds",
    unit: "Unit 9 (Lessons 1–5)",
    lesson: "Unit 9: Animals and Birds",
    topic: "Homes & Food of Animals/Birds, Cow & Hen, Orpa's Cat Nini & 'Hey Diddle, Diddle'",
    thumbnailEmoji: "🐄",
    subtitle1: "Discovering where animals and birds live, what they eat, how domestic animals help us, and reciting a classic rhyme",
    introLines: [
      "Animal & bird homes: dog (kennel/doghouse), cow (shed/cowshed), monkey (tree), parrot (nest/tree hole), tiger (lair), crow (nest), deer (forest).",
      "Animal & bird foods: dog/tiger (meat), cow (grass), monkey (fruits/nuts), parrot (fruits), crow (grains/insects), deer (grass/leaves).",
      "Domestic help (cow gives milk, hen lays eggs), Orpa's cute cat 'Nini', and 'Hey Diddle, Diddle' (cat/fiddle, cow jumped over moon, little dog laughed, dish ran away with spoon).",
    ],
    introBangla:
      "প্রাণী ও পাখিরা কে কোথায় থাকে ও কী খায়, গৃহপালিত পশুপাখির উপকার (গরু দুধ দেয়, মুরগি ডিম পাড়ে), অরপার বিড়াল 'নিনি' এবং 'Hey Diddle, Diddle' ছড়া শিখি।",
    introTask:
      "Open the Animal Homes & Food Studio tab and match every animal (dog, cow, monkey, parrot, tiger, crow, deer) to its home and food!",
    introNotes:
      "Drill both 'kennel/doghouse' for dog and 'shed/cowshed' for cow cleanly so students know all textbook terms.",
    introSteps: [
      "Pair 7 textbook animals with their homes and foods from Lessons 1–2.",
      "Act out Orpa's pet 'Nini' and the funny events in 'Hey Diddle, Diddle'.",
    ],
    readTitle: "Orpa's Cat 'Nini' & 'Hey Diddle, Diddle'",
    readSubtitle: "Pet care, domestic animals, and the playful nursery rhyme",
    readLines: [
      "Domestic helpers: A cow lives in a shed (cowshed), eats grass, and gives us milk. A hen lays eggs for us.",
      "Orpa has a pet cat named Nini. Orpa feeds and cares for Nini lovingly (just like Jhili & Mili in Bangla Lesson 20!).",
      "Hey Diddle, Diddle: 'The cat and the fiddle, The cow jumped over the moon! The little dog laughed to see such fun, And the dish ran away with the spoon.'",
    ],
    readBangla:
      "গরু আমাদের দুধ দেয় আর মুরগি ডিম পাড়ে। অরপা তার পোষা বিড়াল 'নিনি'-র খুব যত্ন নেয়, আর আমরা মজার ছড়া 'Hey Diddle, Diddle' পড়ি।",
    dialogue: [
      { speaker: "Orpa", text: "This is my pet cat Nini! She is soft and playful. Do you know where a dog lives?", avatar: "👧" },
      { speaker: "Rafi", text: "A dog lives in a kennel (doghouse) and eats meat; a cow lives in a cowshed and eats grass.", avatar: "👦" },
      { speaker: "Tuli", text: "What about wild animals? A tiger lives in a lair, a deer in a forest, and a monkey on a tree!", avatar: "👧" },
      { speaker: "Orpa", text: "And in 'Hey Diddle, Diddle', the cow jumped over the moon while the little dog laughed!", avatar: "🐱" },
    ],
    readNotes:
      "Explain 'lair' (a tiger's den/resting place) and 'fiddle' (a violin-like musical instrument).",
    vocabSubtitle: "Animal homes, foods, and rhyme vocabulary",
    vocabLines: [
      "Homes: kennel (doghouse), shed (cowshed), lair, nest, tree hole, forest.",
      "Foods & rhyme words: grains, insects, leaves, fiddle, spoon, dish.",
    ],
    vocabBangla:
      "পশুপাখির বাসস্থান (kennel, shed, lair, nest) ও খাবারের শব্দগুলোর বাংলা অর্থ পড়ো।",
    vocabulary: [
      { word: "kennel", syllables: ["ken", "nel"], meaning: "কুকুরের থাকার ছোটো ঘর (doghouse)" },
      { word: "cowshed", syllables: ["cow", "shed"], meaning: "গোয়ালঘর (গরু রাখার ঘর)" },
      { word: "lair", syllables: ["lair"], meaning: "বাঘ বা বন্য জন্তুর গুহা বা আস্তানা" },
      { word: "grains", syllables: ["grains"], meaning: "শস্যদানা বা চাল-গম" },
      { word: "fiddle", syllables: ["fid", "dle"], meaning: "বেহালা বা তারের বাদ্যযন্ত্র" },
    ],
    vocabNotes:
      "Note that a parrot lives in a nest / tree hole and eats fruits, whereas a crow eats grains & insects.",
    patternTitle: "'Where does a ... live?' & 'What does a ... eat?'",
    patternSubtitle: "Making present-simple facts with singular verbs (-s / -es)",
    patternLines: [
      "Lives in/on: A dog lives in a kennel. A monkey lives on a tree. A deer lives in a forest.",
      "Eats: A cow eats grass. A tiger eats meat. A crow eats grains and insects. A monkey eats fruits and nuts.",
      "Notice the '-s' on action words for one animal: lives, eats, gives (milk), lays (eggs)!",
    ],
    patternBangla:
      "একটি প্রাণী বোঝালে ক্রিয়াপদের সাথে '-s' যুক্ত হয় — যেমন 'A cow lives in a shed and gives milk; a hen lays eggs.'",
    patternTask:
      "Say 3 full sentences using the frame: 'A ___ lives in/on ___ and eats ___.'",
    patternNotes:
      "Point out 'in a forest / shed / lair / kennel / nest' vs 'on a tree'.",
    sortSubtitle: "Homes of Animals vs Food of Animals",
    sortIntroLine: "Sort these Unit 9 clues into Where Animals Live (Homes) or What Animals Eat & Give.",
    sortBangla:
      "পশুপাখির বাসস্থানের নাম নাকি খাদ্য ও উপহার — সঠিক দলে সাজাও।",
    sortingGame: {
      cat1: { id: "homes", label: "Animal & Bird Homes", icon: "🏡", theme: "emerald" },
      cat2: { id: "food", label: "Food & Domestic Gifts", icon: "🥛", theme: "amber" },
      items: [
        { id: "c2e9s1", label: "kennel / doghouse (dog)", category: "homes", hint: "House built for a dog" },
        { id: "c2e9s2", label: "grass & milk (cow)", category: "food", hint: "What a cow eats and gives us" },
        { id: "c2e9s3", label: "lair (tiger) & forest (deer)", category: "homes", hint: "Wild animal habitats" },
        { id: "c2e9s4", label: "grains and insects (crow)", category: "food", hint: "What crows eat" },
        { id: "c2e9s5", label: "nest / tree hole (parrot & crow)", category: "homes", hint: "Bird homes high up" },
        { id: "c2e9s6", label: "eggs (hen) & fruits/nuts (monkey)", category: "food", hint: "Nutrition and food" },
      ],
    },
    sortNotes:
      "Compare cows (domestic: give milk) and hens (domestic: lay eggs) with wild animals like tigers.",
    speakSubtitle: "Animal Riddle & Rhyme Recitation",
    speakLines: [
      "Describe an animal without naming it ('I live in a nest or tree hole. I am green and eat fruits. Who am I?') -> 'Parrot!'",
    ],
    speakBangla:
      "বাসস্থান ও খাবারের সূত্র বলে প্রাণী বা পাখি চেনার ধাঁধা খেলো।",
    debatePrompt: {
      title: "Nature Care: Caring for Pets & Wild Habitats",
      question: "How should we care for domestic animals like Orpa's cat Nini and cows vs wild animals like deer and tigers?",
      sideA: {
        title: "Caring for Pets & Domestic Animals",
        points: [
          "Keep pets like Nini clean, fed, and safe; keep cowsheds and kennels dry.",
          "Domestic cows and hens give us healthy milk and eggs every day.",
        ],
      },
      sideB: {
        title: "Protecting Forests & Birds",
        points: [
          "Never destroy birds' nests on trees (parrots and crows need homes).",
          "Protecting forests saves deer and tigers in their natural homes.",
        ],
      },
      teacherTip: "Every creature — tame or wild — needs a safe home and clean food.",
    },
    speakNotes:
      "Recite 'Hey Diddle, Diddle' aloud with playful expressions!",
    quizSubtitle: "Unit 9 Quick Check",
    quiz: {
      question: "Where does a tiger live and what does a crow eat in Unit 9?",
      options: [
        "Tiger lives in a lair; crow eats grains and insects.",
        "Tiger lives in a kennel; crow eats grass.",
        "Tiger lives in a nest; crow eats meat.",
        "Tiger lives in a cowshed; crow eats nuts.",
      ],
      answer: "Tiger lives in a lair; crow eats grains and insects.",
      hint: "Lesson 1 & 2 table: tiger -> lair (meat); crow -> nest (grains and insects).",
    },
    quizNotes:
      "Have students solve the 20-mark worksheet neatly.",
    mcq: [
      {
        q: "Where does a dog live?",
        options: ["In a kennel (doghouse)", "In a cowshed", "In a tree hole", "In a forest cave"],
        answer: "In a kennel (doghouse)",
      },
      {
        q: "Which animal lives in a shed (cowshed) and gives us milk?",
        options: ["Cow", "Hen", "Monkey", "Tiger"],
        answer: "Cow",
      },
      {
        q: "What is the name of Orpa's pet cat?",
        options: ["Nini", "Mimi", "Tini", "Kitty"],
        answer: "Nini",
      },
      {
        q: "What do monkeys like to eat in Unit 9?",
        options: ["Fruits and nuts", "Insects and worms", "Only meat", "Grass only"],
        answer: "Fruits and nuts",
      },
      {
        q: "In 'Hey Diddle, Diddle', what did the cow jump over?",
        options: ["The moon", "The spoon", "A tree", "A fence"],
        answer: "The moon",
      },
    ],
    fillInTheBlanks: [
      "A dog lives in a _____ and eats meat.",
      "A cow gives us milk and a hen lays _____.",
      "A deer lives in a _____ and eats grass and leaves.",
      "Orpa has a lovely pet cat named _____.",
      "In the rhyme, the dish ran away with the _____.",
    ],
    matching: [
      { a: "Dog", b: "Lives in a lair, eats meat" },
      { a: "Parrot", b: "Jumped over the moon (rhyme)" },
      { a: "Tiger", b: "Lives in a kennel, eats meat" },
      { a: "Hey Diddle cow", b: "Orpa's pet cat" },
      { a: "Nini", b: "Lives in a nest/tree hole, eats fruits" },
    ],
    shortQuestions: [
      "Write the home and food of any 3 animals from Unit 9 (e.g., cow, monkey, crow).",
      "How do domestic animals like the cow and the hen help us?",
    ],
  }),

  "c2-u10-story-time": buildClass2EnglishDeck({
    id: "c2-u10-story-time",
    unit: "Unit 10 (Lessons 1–2)",
    lesson: "Unit 10: Story Time",
    topic: "Story 1: 'The Crow and the Jar' & Story 2: 'The Boys and the Frogs'",
    thumbnailEmoji: "🐸",
    subtitle1: "Two timeless moral stories teaching clever problem-solving and kindness to all creatures",
    introLines: [
      "Unit 10 closes Class 2 English with two classic moral stories!",
      "Story 1 — 'The Crow and the Jar': A thirsty crow finds very little water in a jar, drops pebbles in one by one so the water rises, drinks, and flies away. Moral: 'If there is a will, there is a way.'",
      "Story 2 — 'The Boys and the Frogs': Some boys cruelly throw stones into a village pond, killing 1 frog until a brave frog cries, 'What is play to you is death to us.' The boys apologize ('Sorry, dear Frog!'). Moral: 'What is play to one can be death to other.'",
    ],
    introBangla:
      "প্রথম গল্প 'The Crow and the Jar' শেখায় বুদ্ধি ও চেষ্টা থাকলে উপায় হয়, আর দ্বিতীয় গল্প 'The Boys and the Frogs' শেখায় আনন্দের নামে কোনো প্রাণীকে কষ্ট দেওয়া অন্যায়।",
    introTask:
      "Open the Story Time Sequencer in the Studio to put both stories in order and read their morals!",
    introNotes:
      "Draw parallels between the thirsty crow's cleverness (pebbles raise water level) and real science/kindness.",
    introSteps: [
      "Sequence the 4 main steps of 'The Crow and the Jar' (thirsty -> little water -> drops pebbles -> water rises & drinks).",
      "Act out the brave frog's plea in 'The Boys and the Frogs' so learners feel empathy.",
    ],
    readTitle: "Two Moral Tales: The Crow & The Frogs",
    readSubtitle: "Complete plot sequence and morals from Lessons 1 and 2",
    readLines: [
      "The Crow and the Jar: A very thirsty crow sees a jar with very little water at the bottom. It drops small pebbles into the jar; the water rises up to the top, the crow drinks happily! Moral: If there is a will, there is a way.",
      "The Boys and the Frogs: Boys playing near a village pond start throwing stones at frogs. One frog gets killed. A brave frog puts its head out and says: 'Please stop! What is play to you is death to us.'",
      "Feeling ashamed, the boys say: 'Sorry, dear Frog. We won't throw stones anymore.' Moral: What is play to one can be death to other.",
    ],
    readBangla:
      "নুড়িপাথর ফেলে কাকের বুদ্ধিতে জল ওপরে তোলা এবং পুকুরের সাহসী ব্যাঙের কথায় ছেলেদের অনুতপ্ত হয়ে 'Sorry, dear Frog' বলা — দুটো গল্পই মহৎ শিক্ষা দেয়।",
    dialogue: [
      { speaker: "Crow", text: "I am so thirsty, and the water in this jar is too low! Wait — I can drop these pebbles in!", avatar: "🐦" },
      { speaker: "Narrator", text: "Splash! The water rises up, the crow drinks, and flies away happily. If there is a will, there is a way!", avatar: "📖" },
      { speaker: "Brave Frog", text: "Stop throwing stones, boys! What is play to you is death to us!", avatar: "🐸" },
      { speaker: "Boys", text: "Oh no, one frog died. Sorry, dear Frog! We will never throw stones at animals again.", avatar: "👦" },
    ],
    readNotes:
      "Discuss how apologizing sincerely ('Sorry, dear Frog') and changing bad behaviour is true courage.",
    vocabSubtitle: "Key story words and moral terms from Unit 10",
    vocabLines: [
      "Crow story: thirsty, jar, pebbles, rise, will, way.",
      "Frog story: pond, cruel, stones, brave, death, sorry.",
    ],
    vocabBangla:
      "গল্প দুটির মূল ইংরেজি শব্দগুলো (thirsty, pebbles, cruel, brave, moral) অর্থসহ পড়ো।",
    vocabulary: [
      { word: "thirsty", syllables: ["thirs", "ty"], meaning: "তৃষ্ণার্ত (পানি পানের তীব্র পিপাসা)" },
      { word: "pebbles", syllables: ["peb", "bles"], meaning: "ছোটো ছোটো নুড়িপাথর" },
      { word: "cruel", syllables: ["cru", "el"], meaning: "নিষ্ঠুর বা নির্দয়" },
      { word: "brave", syllables: ["brave"], meaning: "সাহসী (নির্ভীক)" },
      { word: "moral", syllables: ["mo", "ral"], meaning: "গল্পের নৈতিক শিক্ষা বা উপদেশ" },
    ],
    vocabNotes:
      "Connect 'pebbles' dropping and water rising with displacement of water — simple wonder!",
    patternTitle: "Story Sequence & Expressing Morals Clearly",
    patternSubtitle: "Telling events in past/present order and stating the lesson",
    patternLines: [
      "Story 1 sequence: Problem (thirsty crow, low water) -> Idea (collects pebbles) -> Action (drops pebbles, water rises) -> Result (drinks & flies).",
      "Story 2 turning point: Cruel stone throwing -> 1 frog killed -> Brave frog speaks up -> Boys say 'Sorry, dear Frog!'",
      "Morals to remember: (1) 'If there is a will, there is a way.' (2) 'What is play to one can be death to other.'",
    ],
    patternBangla:
      "যেকোনো গল্পে সমস্যা, সমাধানের বুদ্ধি/সাহস এবং নৈতিক শিক্ষা — এই তিনটি অংশ সাজিয়ে বলতে শিখো।",
    patternTask:
      "Retell either Story 1 or Story 2 in 4 short steps ending with its exact moral.",
    patternNotes:
      "Celebrate completing all 10 Units of Class 2 English for Today!",
    sortSubtitle: "Story 1 (Crow & Jar) vs Story 2 (Boys & Frogs)",
    sortIntroLine: "Sort these events and morals into Story 1 (The Crow and the Jar) or Story 2 (The Boys and the Frogs).",
    sortBangla:
      "কোন ঘটনা এবং নীতিবাক্য কোন গল্পের অংশ তা আলাদা দলে সাজাও।",
    sortingGame: {
      cat1: { id: "crow", label: "The Crow and the Jar", icon: "🐦", theme: "sky" },
      cat2: { id: "frogs", label: "The Boys and the Frogs", icon: "🐸", theme: "emerald" },
      items: [
        { id: "c2e10s1", label: "Drops pebbles so water rises in a jar", category: "crow", hint: "Clever bird solving thirst" },
        { id: "c2e10s2", label: "Cruel stone throwing in a village pond", category: "frogs", hint: "Hurts creatures living in the pond" },
        { id: "c2e10s3", label: "Moral: If there is a will, there is a way", category: "crow", hint: "Lesson of determination and smart thinking" },
        { id: "c2e10s4", label: "Brave frog says: What is play to you is death to us", category: "frogs", hint: "Plea to stop stone throwing" },
        { id: "c2e10s5", label: "Very thirsty bird searches everywhere for water", category: "crow", hint: "Beginning of Story 1" },
        { id: "c2e10s6", label: "Boys say 'Sorry, dear Frog' & stop being cruel", category: "frogs", hint: "Ending of Story 2" },
      ],
    },
    sortNotes:
      "Ask students if they have ever seen boys or children teasing street animals — what should we tell them?",
    speakSubtitle: "Acting Out & Sharing Story Morals",
    speakLines: [
      "Discuss how both stories teach us something important for everyday life.",
    ],
    speakBangla:
      "একটি গল্প বুদ্ধিমত্তা ও চেষ্টা শেখায়, অন্যটি সহানুভূতি ও প্রাণীদের প্রতি দয়া শেখায়।",
    debatePrompt: {
      title: "Moral Reflection: Cleverness & Kindness Together",
      question: "Why do we need BOTH clever effort (Story 1) and kindness to animals (Story 2)?",
      sideA: {
        title: "Clever Willpower (Crow Story)",
        points: [
          "Do not give up when a problem looks hard — think carefully like the crow!",
          "'If there is a will, there is a way' helps us solve tough schoolwork too.",
        ],
      },
      sideB: {
        title: "Kindness Without Harm (Frog Story)",
        points: [
          "True fun never hurts frogs, birds, or pets — say sorry and stop unkind games.",
          "Speaking bravely like the frog protects innocent life.",
        ],
      },
      teacherTip: "Congratulations! You have finished all 10 Units of Class 2 English for Today!",
    },
    speakNotes:
      "Congratulate the class on finishing the full Unit 1–10 syllabus.",
    quizSubtitle: "Unit 10 Quick Check",
    quiz: {
      question: "What did the brave frog cry out to the boys throwing stones in the pond?",
      options: [
        "'What is play to you is death to us.'",
        "'If there is a will, there is a way.'",
        "'Drop some pebbles in the jar!'",
        "'Throw bigger stones faster!'",
      ],
      answer: "'What is play to you is death to us.'",
      hint: "Lesson 2 shows how one frog was killed before a brave frog spoke up.",
    },
    quizNotes:
      "Complete the 20-mark Unit 10 worksheet carefully.",
    mcq: [
      {
        q: "How did the thirsty crow get water from the bottom of the jar?",
        options: [
          "By dropping pebbles so the water rose up",
          "By breaking the jar with a stick",
          "By asking the boys for help",
          "By turning the jar upside down",
        ],
        answer: "By dropping pebbles so the water rose up",
      },
      {
        q: "What is the moral of 'The Crow and the Jar'?",
        options: [
          "If there is a will, there is a way.",
          "What is play to one can be death to other.",
          "Look before you leap.",
          "Honesty is the best policy.",
        ],
        answer: "If there is a will, there is a way.",
      },
      {
        q: "In 'The Boys and the Frogs', how many frogs were killed by the stones?",
        options: ["1 frog", "10 frogs", "None", "5 frogs"],
        answer: "1 frog",
      },
      {
        q: "What did the boys say when they realized their mistake?",
        options: [
          "Sorry, dear Frog.",
          "Thank you, Crow.",
          "Let's throw more stones.",
          "Goodbye, butterfly.",
        ],
        answer: "Sorry, dear Frog.",
      },
      {
        q: "What is the moral of 'The Boys and the Frogs'?",
        options: [
          "What is play to one can be death to other.",
          "Slow and steady wins the race.",
          "If there is a will, there is a way.",
          "Try hard and be quiet.",
        ],
        answer: "What is play to one can be death to other.",
      },
    ],
    fillInTheBlanks: [
      "The thirsty crow saw a _____ with very little water.",
      "The crow dropped small _____ into the jar one by one.",
      "Moral of Story 1: If there is a _____, there is a way.",
      "The cruel boys threw _____ into the village pond.",
      "The boys felt ashamed and said, '_____, dear Frog.'",
    ],
    matching: [
      { a: "Thirsty crow", b: "Boys' cruel game" },
      { a: "Pebbles in the jar", b: "Brave frog's cry" },
      { a: "Throwing stones in pond", b: "Boys' apology" },
      { a: "What is play to you is death to us", b: "Needed water badly" },
      { a: "Sorry, dear Frog", b: "Made the water rise" },
    ],
    shortQuestions: [
      "How did the clever crow manage to drink water from the jar? Write its moral too.",
      "What did the brave frog say to the boys in the pond, and what did the boys say back?",
    ],
  }),
};
