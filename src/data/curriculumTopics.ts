export interface LessonTopic {
  id: string;
  name: string;
  page?: string;
  description?: string;
}

export interface ChapterTopic {
  id: string;
  name: string;
  description: string;
  unitNumber?: number;
  chapterNumber?: number;
  pageRange?: string;
  lessons?: LessonTopic[];
}

export interface SubjectTopics {
  subjectKey: string;
  subjectName: string;
  chapters: ChapterTopic[];
}

export const NCTB_CURRICULUM_TOPICS: Record<string, SubjectTopics[]> = {
  "pre-primary": [
    {
      "subjectKey": "bangla",
      "subjectName": "বাংলা ও বর্ণমালা (৪+ ও ৫+)",
      "chapters": [
        {
          "id": "pp-b-u1",
          "name": "অধ্যায় ১: স্বরবর্ণের আনন্দ (অ থেকে ঔ - ৪+ ও ৫+)",
          "description": "অ-ঔ পর্যন্ত বর্ণ চেনা, ছবি ও ধ্বনির সাথে মিলকরণ",
          "unitNumber": 1,
          "lessons": [
            {
              "id": "pp-b-l1",
              "name": "অ ও আ: অজগর ও আম",
              "description": "অ ও আ বর্ণ চেনা ও ছবি মিল"
            },
            {
              "id": "pp-b-l2",
              "name": "ই ও ঈ: ইলিশ ও ঈগল",
              "description": "ই ও ঈ বর্ণ চেনা ও ছবি মিল"
            },
            {
              "id": "pp-b-l3",
              "name": "উ, ঊ ও ঋ: উট, ঊষা ও ঋতু",
              "description": "উ, ঊ ও ঋ বর্ণ চেনা ও উচ্চারণ"
            },
            {
              "id": "pp-b-l4",
              "name": "এ, ঐ, ও, ঔ: একতারা, ঐরাবত, ওল ও ঔষধ",
              "description": "এ থেকে ঔ পর্যন্ত বর্ণ চেনা"
            }
          ]
        },
        {
          "id": "pp-b-u2",
          "name": "অধ্যায় ২: ব্যঞ্জনবর্ণের সহজ পাঠ (ক থেকে ম - ৪+ ও ৫+)",
          "description": "ক থেকে ম পর্যন্ত ব্যঞ্জনবর্ণের রূপ চেনা ও পরিচিত ছবি",
          "unitNumber": 2,
          "lessons": [
            {
              "id": "pp-b-l5",
              "name": "ক, খ, গ, ঘ, ঙ: কলম, খরগোশ, গরু, ঘড়ি, ব্যাঙ",
              "description": "ক-বর্গের বর্ণ ও শব্দ"
            },
            {
              "id": "pp-b-l6",
              "name": "চ, ছ, জ, ঝ, ঞ: চশমা, ছাতা, জাহাজ, ঝুড়ি, মিঞা",
              "description": "চ-বর্গের বর্ণ ও শব্দ"
            },
            {
              "id": "pp-b-l7",
              "name": "ট, ঠ, ড, ঢ, ণ: টিয়া, ঠোঁট, ডাব, ঢাক, হরিণ",
              "description": "ট-বর্গের বর্ণ ও শব্দ"
            },
            {
              "id": "pp-b-l8",
              "name": "ত, থ, দ, ধ, ন: তালা, থালা, দোয়াত, ধান, নদী",
              "description": "ত-বর্গের বর্ণ ও শব্দ"
            },
            {
              "id": "pp-b-l9",
              "name": "প, ফ, ব, ভ, ম: পাতা, ফুল, বল, ভালুক, মাছ",
              "description": "প-বর্গের বর্ণ ও শব্দ"
            }
          ]
        },
        {
          "id": "pp-b-u3",
          "name": "অধ্যায় ৩: ছবির সাথে বর্ণ মেলানো ও ডট ট্রেসিং (৪+ স্তর)",
          "description": "ছবি দেখে প্রথম বর্ণ দাগ টেনে মেলানো ও ডট পূরণ",
          "unitNumber": 3,
          "lessons": [
            {
              "id": "pp-b-l10",
              "name": "ছবির প্রথম বর্ণ চেনা ও গোল দাগ",
              "description": "আম, বল, কলম ইত্যাদির প্রথম বর্ণ শনাক্তকরণ"
            },
            {
              "id": "pp-b-l11",
              "name": "বিন্দু মিলিয়ে বর্ণ ও চিত্র ট্রেসিং",
              "description": "পেন্সিল দিয়ে ডট মিলিয়ে বর্ণ লেখা"
            }
          ]
        },
        {
          "id": "pp-b-u4",
          "name": "অধ্যায় ৪: এসো সংখ্যা গণনা করি (১ থেকে ১০ - ৪+ ও ৫+)",
          "description": "বস্তু গুনে সংখ্যা চেনা ও দাগ টেনে মিলকরণ",
          "unitNumber": 4,
          "lessons": [
            {
              "id": "pp-b-l12",
              "name": "১ থেকে ৫ পর্যন্ত গণনা (৪+ স্তর)",
              "description": "১, ২, ৩, ৪, ৫ গণনা ও সংখ্যা চেনা"
            },
            {
              "id": "pp-b-l13",
              "name": "৬ থেকে ১০ পর্যন্ত গণনা (৫+ স্তর)",
              "description": "৬, ৭, ৮, ৯, ১০ গণনা ও সংখ্যা লেখা"
            }
          ]
        },
        {
          "id": "pp-b-u5",
          "name": "অধ্যায় ৫: শিশুতোষ ছড়া ও গান (৪+ ও ৫+)",
          "description": "আনন্দময় ছড়া আবৃত্তি ও সহজ অভিনয়",
          "unitNumber": 5,
          "lessons": [
            {
              "id": "pp-b-l14",
              "name": "আতা গাছে তোতা পাখি",
              "description": "ডালিম গাছে মৌ"
            },
            {
              "id": "pp-b-l15",
              "name": "ইতল বিতল গাছের পাতা",
              "description": "গাছের তলায় ব্যাঙের ছাতা"
            },
            {
              "id": "pp-b-l16",
              "name": "চাঁদ উঠেছে ফুল ফুটেছে",
              "description": "কদম তলায় কে"
            },
            {
              "id": "pp-b-l17",
              "name": "খোকন খোকন ডাক পাড়ি",
              "description": "খোকন মোদের কার"
            }
          ]
        }
      ]
    },
    {
      "subjectKey": "english",
      "subjectName": "English (৪+ ও ৫+)",
      "chapters": [
        {
          "id": "pp-eng-u1",
          "name": "Unit 1: Lines, Curves & Shapes (৪+ স্তর - আঁকিবুঁকি ও রেখা)",
          "description": "বিন্দু মিলিয়ে সোজা, তেরছা ও গোল রেখা আঁকা (Eye-hand coordination)",
          "unitNumber": 1,
          "lessons": [
            {
              "id": "pp-eng-l1",
              "name": "Lesson 1.1: Straight & Sleeping Lines (সোজা ও শোয়ানো রেখা)",
              "description": "বিন্দু মিলিয়ে সোজা ও শোয়ানো রেখা টানা"
            },
            {
              "id": "pp-eng-l2",
              "name": "Lesson 1.2: Slanting & Zigzag Lines (তির্যক ও আঁকাবাঁকা রেখা)",
              "description": "ডট মিলিয়ে পাহাড় ও ঢেউয়ের মতো রেখা আঁকা"
            },
            {
              "id": "pp-eng-l3",
              "name": "Lesson 1.3: Curves & Basic Shapes (বক্ররেখা ও বৃত্ত)",
              "description": "বৃত্ত ও তিনকোনা আকৃতি ট্রেস করা"
            }
          ]
        },
        {
          "id": "pp-eng-u2",
          "name": "Unit 2: Alphabet Fun: Letters A to G (৪+ ও ৫+ স্তর)",
          "description": "A থেকে G পর্যন্ত বর্ণ চেনা, ছবির প্রথম বর্ণ ও ডট ট্রেসিং",
          "unitNumber": 2,
          "lessons": [
            {
              "id": "pp-eng-l4",
              "name": "Lesson 2.1: Letters A, B, C (Apple, Ball, Cat)",
              "description": "A, B, C বর্ণ চেনা ও ছবি মিল"
            },
            {
              "id": "pp-eng-l5",
              "name": "Lesson 2.2: Letters D, E, F, G (Dog, Egg, Fish, Girl)",
              "description": "D, E, F, G বর্ণ চেনা ও শব্দ"
            },
            {
              "id": "pp-eng-l6",
              "name": "Lesson 2.3: Capital & Small Match (A-a to G-g)",
              "description": "বড় হাতের সাথে ছোট হাতের বর্ণ দাগ টেনে মেলানো"
            }
          ]
        },
        {
          "id": "pp-eng-u3",
          "name": "Unit 3: Alphabet Fun: Letters H to N (৪+ ও ৫+ স্তর)",
          "description": "H থেকে N পর্যন্ত বর্ণ চেনা ও উচ্চারণ",
          "unitNumber": 3,
          "lessons": [
            {
              "id": "pp-eng-l7",
              "name": "Lesson 3.1: Letters H, I, J (Hut, Ice, Jug)",
              "description": "H, I, J বর্ণ ও ছবির পরিচয়"
            },
            {
              "id": "pp-eng-l8",
              "name": "Lesson 3.2: Letters K, L, M, N (Kite, Lion, Mango, Net)",
              "description": "K, L, M, N বর্ণ ও পরিচিত শব্দ"
            },
            {
              "id": "pp-eng-l9",
              "name": "Lesson 3.3: First Letter of Pictures",
              "description": "ছবির প্রথম বর্ণ গোল করা বা লেখা"
            }
          ]
        },
        {
          "id": "pp-eng-u4",
          "name": "Unit 4: Alphabet Fun: Letters O to T (৪+ ও ৫+ স্তর)",
          "description": "O থেকে T পর্যন্ত বর্ণ ও শব্দ গঠন",
          "unitNumber": 4,
          "lessons": [
            {
              "id": "pp-eng-l10",
              "name": "Lesson 4.1: Letters O, P, Q (Orange, Pen, Queen)",
              "description": "O, P, Q বর্ণ চেনা ও শব্দ"
            },
            {
              "id": "pp-eng-l11",
              "name": "Lesson 4.2: Letters R, S, T (Rose, Sun, Tiger)",
              "description": "R, S, T বর্ণ চেনা ও উচ্চারণ"
            },
            {
              "id": "pp-eng-l12",
              "name": "Lesson 4.3: Match Capital to Small (O-o to T-t)",
              "description": "বড় ও ছোট হাতের বর্ণ মেলানো"
            }
          ]
        },
        {
          "id": "pp-eng-u5",
          "name": "Unit 5: Alphabet Fun: Letters U to Z (৪+ ও ৫+ স্তর)",
          "description": "U থেকে Z পর্যন্ত বর্ণ ও বর্ণমালার ক্রম",
          "unitNumber": 5,
          "lessons": [
            {
              "id": "pp-eng-l13",
              "name": "Lesson 5.1: Letters U, V, W (Umbrella, Van, Window)",
              "description": "U, V, W বর্ণ ও ছবি"
            },
            {
              "id": "pp-eng-l14",
              "name": "Lesson 5.2: Letters X, Y, Z (X-ray, Yo-yo, Zebra)",
              "description": "X, Y, Z বর্ণ চেনা"
            },
            {
              "id": "pp-eng-l15",
              "name": "Lesson 5.3: Alphabet Sequence A to Z",
              "description": "A থেকে Z পর্যন্ত ফাঁকা ঘর পূরণ"
            }
          ]
        },
        {
          "id": "pp-eng-u6",
          "name": "Unit 6: Numbers & Counting 1 to 10 (৪+ ও ৫+ স্তর)",
          "description": "১ থেকে ১০ গণনা, বস্তু গুনে সংখ্যা গোল করা ও মিলকরণ",
          "unitNumber": 6,
          "lessons": [
            {
              "id": "pp-eng-l16",
              "name": "Lesson 6.1: Numbers 1 to 5 (One to Five - ৪+ স্তর)",
              "description": "১ থেকে ৫ গণনা ও সংখ্যা চেনা"
            },
            {
              "id": "pp-eng-l17",
              "name": "Lesson 6.2: Numbers 6 to 10 (Six to Ten - ৫+ স্তর)",
              "description": "৬ থেকে ১০ গণনা ও সংখ্যা লেখা"
            },
            {
              "id": "pp-eng-l18",
              "name": "Lesson 6.3: Count Objects and Match Numbers",
              "description": "ছবি গুনে দাগ টেনে সংখ্যা মেলানো"
            }
          ]
        },
        {
          "id": "pp-eng-u7",
          "name": "Unit 7: Colors & Basic Shapes (৪+ ও ৫+ স্তর)",
          "description": "প্রাথমিক রঙ (Red, Green, Blue, Yellow) ও আকৃতি (Circle, Square, Triangle)",
          "unitNumber": 7,
          "lessons": [
            {
              "id": "pp-eng-l19",
              "name": "Lesson 7.1: Primary Colors (Red, Blue, Green, Yellow)",
              "description": "রঙ চেনা ও ছবিতে রঙ করা"
            },
            {
              "id": "pp-eng-l20",
              "name": "Lesson 7.2: Circle, Square & Triangle",
              "description": "আকৃতি চেনা ও মেপে ডট মেলানো"
            }
          ]
        },
        {
          "id": "pp-eng-u8",
          "name": "Unit 8: Animals & Body Parts (৪+ ও ৫+ স্তর)",
          "description": "পরিচিত পশুপাখি ও নিজের শরীরের বিভিন্ন অঙ্গের নাম",
          "unitNumber": 8,
          "lessons": [
            {
              "id": "pp-eng-l21",
              "name": "Lesson 8.1: Animals (Cat, Dog, Cow, Bird, Fish)",
              "description": "পশুপাখির ইংরেজি নাম ও ছবি"
            },
            {
              "id": "pp-eng-l22",
              "name": "Lesson 8.2: My Body (Eye, Nose, Ear, Hand, Head)",
              "description": "শরীরের অঙ্গ নির্দেশ করা ও নাম বলা"
            }
          ]
        },
        {
          "id": "pp-eng-u9",
          "name": "Unit 9: Rhymes, Greetings & Actions (৪+ ও ৫+ স্তর)",
          "description": "মজার ছড়া, অভিবাদন ও সাধারণ নির্দেশাবলি",
          "unitNumber": 9,
          "lessons": [
            {
              "id": "pp-eng-l23",
              "name": "Lesson 9.1: Greetings (Hello, Good morning, How are you?)",
              "description": "সহজ ইংরেজি অভিবাদন ও উত্তর"
            },
            {
              "id": "pp-eng-l24",
              "name": "Lesson 9.2: Action Song: Clap Your Hands",
              "description": "হাত তালি ও গানের ছলে শেখা"
            },
            {
              "id": "pp-eng-l25",
              "name": "Lesson 9.3: Rhyme: Twinkle, Twinkle, Little Star",
              "description": "তারার মিষ্টি ছড়া আবৃত্তি"
            },
            {
              "id": "pp-eng-l26",
              "name": "Lesson 9.4: Rhyme: Rain, Rain, Go Away",
              "description": "বৃষ্টির ছড়া ও আনন্দময় পাঠ"
            }
          ]
        }
      ]
    },
    {
      "subjectKey": "math",
      "subjectName": "গণিত ও সংখ্যা ধারণা (৪+ ও ৫+)",
      "chapters": [
        {
          "id": "pp-m-u1",
          "name": "অধ্যায় ১: তুলনামূলক ধারণা (কম-বেশি, ছোট-বড়, হালকা-ভারী)",
          "description": "বাস্তব বস্তু ও ছবির সাহায্যে আকার, পরিমাপ ও পরিমাণের তুলনা",
          "unitNumber": 1,
          "lessons": [
            {
              "id": "pp-m-l1",
              "name": "কম ও বেশির তুলনা",
              "description": "বস্তুর দল দেখে কোনটি কম এবং কোনটি বেশি বলা"
            },
            {
              "id": "pp-m-l2",
              "name": "ছোট ও বড় তুলনা",
              "description": "ছবি দেখে বড় ও ছোট বস্তু চিহ্নিতকরণ"
            },
            {
              "id": "pp-m-l3",
              "name": "হালকা-ভারী ও কাছে-দূরে",
              "description": "দূরত্ব ও ওজনের প্রাথমিক তুলনামূলক ধারণা"
            }
          ]
        },
        {
          "id": "pp-m-u2",
          "name": "অধ্যায় ২: জ্যামিতিক আকৃতি ও রঙ (গোল, তিনকোনা, চারকোনা)",
          "description": "মৌলিক জ্যামিতিক আকৃতি শনাক্তকরণ ও অঙ্কন",
          "unitNumber": 2,
          "lessons": [
            {
              "id": "pp-m-l4",
              "name": "গোল বা বৃত্ত (○)",
              "description": "গোল আকৃতি চেনা ও রঙিন করা"
            },
            {
              "id": "pp-m-l5",
              "name": "তিনকোনা বা ত্রিভুজ (△)",
              "description": "তিনকোণা আকৃতি শনাক্তকরণ"
            },
            {
              "id": "pp-m-l6",
              "name": "চারকোনা বা চারকোণা (▢)",
              "description": "চারকোণা আকৃতি ও প্যাটার্ন মেলানো"
            }
          ]
        },
        {
          "id": "pp-m-u3",
          "name": "অধ্যায় ৩: সংখ্যা পরিচিতি ও গণনা (১ থেকে ৫ - ৪+ স্তর)",
          "description": "ছবি গুনে ১ থেকে ৫ পর্যন্ত সংখ্যা শনাক্তকরণ ও মিলকরণ",
          "unitNumber": 3,
          "lessons": [
            {
              "id": "pp-m-l7",
              "name": "১ ও ২ গণনা ও প্রতীক",
              "description": "১টি আপেল, ২টি পাখি গণনা ও প্রতীক চেনা"
            },
            {
              "id": "pp-m-l8",
              "name": "৩ ও ৪ গণনা ও মিলকরণ",
              "description": "৩টি ফুল, ৪টি গাড়ি ছবি ও সংখ্যা মেলানো"
            },
            {
              "id": "pp-m-l9",
              "name": "৫ সংখ্যা ও ডট ট্রেসিং",
              "description": "৫টি বল গণনা ও পেন্সিল দিয়ে ডট মেলানো"
            }
          ]
        },
        {
          "id": "pp-m-u4",
          "name": "অধ্যায় ৪: সংখ্যা পরিচিতি ও শূন্য (৬ থেকে ১০ ও ০ - ৫+ স্তর)",
          "description": "৬ থেকে ১০ পর্যন্ত সংখ্যা গণনা, পড়া ও শূন্যের ধারণা",
          "unitNumber": 4,
          "lessons": [
            {
              "id": "pp-m-l10",
              "name": "৬ ও ৭ সংখ্যা ও গণনা",
              "description": "৬টি পাতা, ৭টি তারা গণনা ও দাগ টেনে মিল"
            },
            {
              "id": "pp-m-l11",
              "name": "৮ ও ৯ সংখ্যা ও ট্রেসিং",
              "description": "৮ ও ৯ সংখ্যা প্রতীক পেন্সিল দিয়ে লেখা"
            },
            {
              "id": "pp-m-l12",
              "name": "১০ সংখ্যা ও শূন্যের (০) ধারণা",
              "description": "এক দশ ১০ এবং শূন্য মানে কোনো কিছু না থাকা"
            }
          ]
        },
        {
          "id": "pp-m-u5",
          "name": "অধ্যায় ৫: সহজ একত্রীকরণ ও বিন্যাস (যোগ ও বিয়োগের সূচনা)",
          "description": "বাস্তব উপকরণ দিয়ে একত্র করা ও বাদ দেওয়ার আনন্দময় খেলা",
          "unitNumber": 5,
          "lessons": [
            {
              "id": "pp-m-l13",
              "name": "একত্র করা (সহজ যোগের ধারণা)",
              "description": "২টি মার্বেল ও ১টি মার্বেল মিলে ৩টি হওয়া"
            },
            {
              "id": "pp-m-l14",
              "name": "সরিয়ে ফেলা (সহজ বিয়োগের ধারণা)",
              "description": "৪টি বেলুন থেকে ১টি উড়ে গেলে ৩টি থাকা"
            },
            {
              "id": "pp-m-l15",
              "name": "ছোট থেকে বড় ক্রমে সাজানো",
              "description": "১ থেকে ৫ সংখ্যাগুলো ধারাবাহিকভাবে সাজানো"
            }
          ]
        }
      ]
    },
    {
      "subjectKey": "combined",
      "subjectName": "আমার বই - সমন্বিত (৪+ ও ৫+)",
      "chapters": [
        {
          "id": "pp-com-u1",
          "unitNumber": 1,
          "name": "অধ্যায় ১: জাতীয় সংগীত (পৃ. ১)",
          "description": "জাতীয় সংগীত ‘আমার সোনার বাংলা’ শোনা, সম্মান জানানো ও সুর করে গাওয়া",
          "pageRange": "পৃষ্ঠা ১",
          "lessons": [
            {
              "id": "pp-com-u1-l1",
              "name": "পাঠ ১: জাতীয় সংগীত ‘আমার সোনার বাংলা’ (পৃ. ১)",
              "page": "পৃষ্ঠা ১",
              "description": "রবীন্দ্রনাথ ঠাকুরের রচিত জাতীয় সংগীত শোনা ও গাওয়া"
            }
          ]
        },
        {
          "id": "pp-com-u2",
          "unitNumber": 2,
          "name": "অধ্যায় ২: আমার ছবি (পৃ. ২)",
          "description": "নিজের ছবি আঁকা বা বসানো এবং নিজের নাম ও পরিচয় প্রকাশ করা",
          "pageRange": "পৃষ্ঠা ২",
          "lessons": [
            {
              "id": "pp-com-u2-l1",
              "name": "পাঠ ১: আমার ছবি ও নাম লেখা (পৃ. ২)",
              "page": "পৃষ্ঠা ২",
              "description": "বইয়ের নির্ধারিত ঘরে নিজের ছবি ও নাম পরিচিতি"
            }
          ]
        },
        {
          "id": "pp-com-u3",
          "unitNumber": 3,
          "name": "অধ্যায় ৩: চারু ও কারুকলার কাজ (পৃ. ৩–১৪)",
          "description": "জাতীয় পতাকা, শহিদ মিনার ও চেনা বস্তু রঙ করা এবং পাতা ও কাঠি দিয়ে কারুকাজ",
          "pageRange": "পৃষ্ঠা ৩–১৪",
          "lessons": [
            {
              "id": "pp-com-u3-l1",
              "name": "পাঠ ১: জাতীয় পতাকা ও শহিদ মিনার রঙ করি (পৃ. ৩–৪)",
              "page": "পৃষ্ঠা ৩–৪",
              "description": "জাতীয় পতাকা ও শহিদ মিনারের ছবি চিনে রঙ করা"
            },
            {
              "id": "pp-com-u3-l2",
              "name": "পাঠ ২: ফল, প্রাণী ও প্রকৃতির ছবি রঙ করি (পৃ. ৫–৮)",
              "page": "পৃষ্ঠা ৫–৮",
              "description": "আম, কাঁঠাল, টিয়া পাখি, কলস, ছাতা, কচু পাতা, বিড়াল ও টমেটো রঙ করা"
            },
            {
              "id": "pp-com-u3-l3",
              "name": "পাঠ ৩: পাতা ও কাঠি দিয়ে বানাই (পৃ. ৯–১৪)",
              "page": "পৃষ্ঠা ৯–১৪",
              "description": "গাছের পাতা ও কাঠি দিয়ে মাছ, চশমা, পাখি, ঘর ও চরকি বানানো"
            }
          ]
        },
        {
          "id": "pp-com-u4",
          "unitNumber": 4,
          "name": "অধ্যায় ৪: ছবি দেখি ও বলি (পৃ. ১৫–২৭)",
          "description": "ছবি দেখে নিজের কথায় গল্প বলা, ভালো অভ্যাস শেখা ও মুখের জড়তা কাটানো",
          "pageRange": "পৃষ্ঠা ১৫–২৭",
          "lessons": [
            {
              "id": "pp-com-u4-l1",
              "name": "পাঠ ১: ছবি দেখি ও বলি (ছবি ১–৮, পৃ. ১৫–২০)",
              "page": "পৃষ্ঠা ১৫–২০",
              "description": "খেলাধুলা, বয়স্কদের সম্মান, পড়ার টেবিল গোছানো ও প্রাকৃতিক দৃশ্য বলা"
            },
            {
              "id": "pp-com-u4-l2",
              "name": "পাঠ ২: ছবিতে গল্প — হাঁস ও মুরগি (পৃ. ২১–২৩)",
              "page": "পৃষ্ঠা ২১–২৩",
              "description": "হাঁস-মুরগির বন্ধুত্ব ও ছানাদের নিয়ে ছবি দেখে গল্প বলা"
            },
            {
              "id": "pp-com-u4-l3",
              "name": "পাঠ ৩: ছবিতে গল্প — ইঁদুর ছানার লেজ (পৃ. ২৪–২৭)",
              "page": "পৃষ্ঠা ২৪–২৭",
              "description": "বিড়াল ও ইঁদুর ছানাদের বুদ্ধিমত্তার গল্প ছবি দেখে বলা"
            }
          ]
        },
        {
          "id": "pp-com-u5",
          "unitNumber": 5,
          "name": "অধ্যায় ৫: পরিবেশ (পৃ. ২৮–৩৬)",
          "description": "আমাদের গ্রাম ও শহর, দিন-রাত, গ্রীষ্ম-বর্ষা-শীত এবং প্রাকৃতিক দুর্যোগ চেনা",
          "pageRange": "পৃষ্ঠা ২৮–৩৬",
          "lessons": [
            {
              "id": "pp-com-u5-l1",
              "name": "পাঠ ১: আমাদের গ্রাম ও আমাদের শহর (পৃ. ২৮–৩০)",
              "page": "পৃষ্ঠা ২৮–৩০",
              "description": "গ্রাম-শহরের পরিবেশ এবং পাহাড়, নদী, বন ও ফসলের মাঠ"
            },
            {
              "id": "pp-com-u5-l2",
              "name": "পাঠ ২: সকাল, দুপুর, বিকাল ও রাত (পৃ. ৩১–৩২)",
              "page": "পৃষ্ঠা ৩১–৩২",
              "description": "দিনের বিভিন্ন সময় ও রাতের প্রকৃতির পরিবর্তন চেনা"
            },
            {
              "id": "pp-com-u5-l3",
              "name": "পাঠ ৩: ঋতু ও প্রাকৃতিক দুর্যোগ (পৃ. ৩৩–৩৬)",
              "page": "পৃষ্ঠা ৩৩–৩৬",
              "description": "গ্রীষ্ম, বর্ষা, শীত এবং ঝড়, ভূমিকম্প ও বন্যা চেনা"
            }
          ]
        },
        {
          "id": "pp-com-u6",
          "unitNumber": 6,
          "name": "অধ্যায় ৬: স্বাস্থ্য ও নিরাপত্তা (পৃ. ৩৭–৪৪)",
          "description": "দাঁত মাজা, হাত ধোয়া, নিরাপদ পানি, রাস্তার সংকেত ও বিপজ্জনক বস্তু চেনা",
          "pageRange": "পৃষ্ঠা ৩৭–৪৪",
          "lessons": [
            {
              "id": "pp-com-u6-l1",
              "name": "পাঠ ১: দাঁত মাজা, হাঁচি-কাশি ও হাত ধোয়া (পৃ. ৩৭–৪০)",
              "page": "পৃষ্ঠা ৩৭–৪০",
              "description": "দাঁত মাজা, হাঁচি-কাশির সময় নাক-মুখ ঢাকা ও সাবান দিয়ে হাত ধোয়া"
            },
            {
              "id": "pp-com-u6-l2",
              "name": "পাঠ ২: নিরাপদ পানির উৎস ও রাস্তার সংকেত (পৃ. ৪১–৪৩)",
              "page": "পৃষ্ঠা ৪১–৪৩",
              "description": "নলকূপ-ফিল্টার-ফুটানো পানি এবং জেব্রা ক্রসিং ও ট্রাফিক সিগনাল"
            },
            {
              "id": "pp-com-u6-l3",
              "name": "পাঠ ৩: বিপজ্জনক বস্তু ও বিপদের উৎস (পৃ. ৪৪)",
              "page": "পৃষ্ঠা ৪৪",
              "description": "আগুন, বৈদ্যুতিক তার, ভাঙা কাচ, কীটনাশক ও ধারালো বস্তু থেকে সাবধানতা"
            }
          ]
        },
        {
          "id": "pp-com-u7",
          "unitNumber": 7,
          "name": "অধ্যায় ৭: বিজ্ঞান ও প্রযুক্তি (পৃ. ৪৫–৪৭)",
          "description": "দৈনন্দিন জীবন ও কৃষিকাজে ব্যবহৃত সহজ যন্ত্র ও আধুনিক প্রযুক্তি চেনা",
          "pageRange": "পৃষ্ঠা ৪৫–৪৭",
          "lessons": [
            {
              "id": "pp-com-u7-l1",
              "name": "পাঠ ১: দৈনন্দিন যন্ত্র ও প্রযুক্তি পরিচিতি (পৃ. ৪৫–৪৭)",
              "page": "পৃষ্ঠা ৪৫–৪৭",
              "description": "টেলিভিশন, সিলিং ফ্যান, মোবাইল ফোন, কম্পিউটার, ট্রাক্টর ও শ্যালো ইঞ্জিন"
            }
          ]
        },
        {
          "id": "pp-com-u8",
          "unitNumber": 8,
          "name": "অধ্যায় ৮: মিল-অমিলের খেলা (পৃ. ৪৮–৫১)",
          "description": "ছবি, রঙ, আকার ও বর্ণ-শব্দের মিল ও অমিল খুঁজে বের করার অনুশীলন",
          "pageRange": "পৃষ্ঠা ৪৮–৫১",
          "lessons": [
            {
              "id": "pp-com-u8-l1",
              "name": "পাঠ ১: ছবি ও বর্ণের মিল-অমিল খুঁজে বের করি (পৃ. ৪৮–৫১)",
              "page": "পৃষ্ঠা ৪৮–৫১",
              "description": "ভিন্ন ছবিতে গোল দাগ ও লাইনে আলাদা বর্ণ-শব্দ চিহ্নিত করা"
            }
          ]
        },
        {
          "id": "pp-com-u9",
          "unitNumber": 9,
          "name": "অধ্যায় ৯: বর্ণমালা পরিচিতি : স্বরবর্ণ (পৃ. ৫২–৬২)",
          "description": "অ থেকে ঔ পর্যন্ত ১১টি স্বরবর্ণ চেনা, ছবি দেখে শব্দ বলা ও স্বরবর্ণের ছড়া",
          "pageRange": "পৃষ্ঠা ৫২–৬২",
          "lessons": [
            {
              "id": "pp-com-u9-l1",
              "name": "পাঠ ১: স্বরবর্ণ পড়ি — অ থেকে ঔ (পৃ. ৫২–৬০)",
              "page": "পৃষ্ঠা ৫২–৬০",
              "description": "অপরাজিতা, অজগর, আম, ইলিশ, উট, ঊর্মি, ঋতু, একতারা, ঐরাবত, ওল ও ঔষধ"
            },
            {
              "id": "pp-com-u9-l2",
              "name": "পাঠ ২: স্বরবর্ণের ছড়া ও মিলকরণ (পৃ. ৬১–৬২)",
              "page": "পৃষ্ঠা ৬১–৬২",
              "description": "‘অশোক ফোটে ডালে ডালে’ ছড়া ও বর্ণের সাথে শব্দ মিলানো"
            }
          ]
        },
        {
          "id": "pp-com-u10",
          "unitNumber": 10,
          "name": "অধ্যায় ১০: বর্ণমালা পরিচিতি : ব্যঞ্জনবর্ণ (পৃ. ৬৩–৯৮)",
          "description": "ক থেকে ঁ পর্যন্ত ব্যঞ্জনবর্ণ পড়া, শব্দ-ছবি পরিচিতি এবং ব্যঞ্জনবর্ণের ছড়া গান",
          "pageRange": "পৃষ্ঠা ৬৩–৯৮",
          "lessons": [
            {
              "id": "pp-com-u10-l1",
              "name": "পাঠ ১: ব্যঞ্জনবর্ণ পড়ি — ক থেকে ন (পৃ. ৬৩–৮০)",
              "page": "পৃষ্ঠা ৬৩–৮০",
              "description": "ক থেকে ন পর্যন্ত ব্যঞ্জনবর্ণ ও পরিচিত শব্দ পড়া"
            },
            {
              "id": "pp-com-u10-l2",
              "name": "পাঠ ২: ব্যঞ্জনবর্ণ পড়ি — প থেকে ঁ (পৃ. ৮১–৯৪)",
              "page": "পৃষ্ঠা ৮১–৯৪",
              "description": "প থেকে চন্দ্রবিন্দু (ঁ) পর্যন্ত ব্যঞ্জনবর্ণ ও ছবি-শব্দ পড়া"
            },
            {
              "id": "pp-com-u10-l3",
              "name": "পাঠ ৩: ব্যঞ্জনবর্ণের ছড়া গান ও অনুশীলন (পৃ. ৯৫–৯৮)",
              "page": "পৃষ্ঠা ৯৫–৯৮",
              "description": "খান আতাউর রহমানের ‘ক এ কলা খ এ খাই’ ছড়া ও খালি ঘর পূরণ"
            }
          ]
        },
        {
          "id": "pp-com-u11",
          "unitNumber": 11,
          "name": "অধ্যায় ১১: প্রাক-গাণিতিক ধারণা (পৃ. ৯৯–১১০)",
          "description": "ছোট-বড়, মোটা-চিকন, লম্বা-খাটো, উঁচু-নিচু তুলনা ও বিভিন্ন আকৃতি চেনা",
          "pageRange": "পৃষ্ঠা ৯৯–১১০",
          "lessons": [
            {
              "id": "pp-com-u11-l1",
              "name": "পাঠ ১: ছোট-বড়, মোটা-চিকন, লম্বা-খাটো ও উঁচু-নিচু (পৃ. ৯৯–১০৮)",
              "page": "পৃষ্ঠা ৯৯–১০৮",
              "description": "পাশের ছবি তুলনা করে রঙ ও চিহ্নিতকরণ"
            },
            {
              "id": "pp-com-u11-l2",
              "name": "পাঠ ২: বিভিন্ন রকম আকৃতি চেনা (পৃ. ১০৯–১১০)",
              "page": "পৃষ্ঠা ১০৯–১১০",
              "description": "একই ধরনের আকৃতিতে টিক দেওয়া ও রঙ করা"
            }
          ]
        },
        {
          "id": "pp-com-u12",
          "unitNumber": 12,
          "name": "অধ্যায় ১২: সংখ্যার ধারণা (পৃ. ১১১–১৬৪)",
          "description": "সংখ্যার ছড়া, ১–২০ গণনা, শূন্যের ধারণা, তুলনা, ছোট-বড় সংখ্যা এবং যোগ-বিয়োগ",
          "pageRange": "পৃষ্ঠা ১১১–১৬৪",
          "lessons": [
            {
              "id": "pp-com-u12-l1",
              "name": "পাঠ ১: সংখ্যার ছড়া, ১–৯ ও শূন্যের ধারণা (পৃ. ১১১–১৩৭)",
              "page": "পৃষ্ঠা ১১১–১৩৭",
              "description": "‘এক এর পরে দুই’ ছড়া, ১–৯ সংখ্যা গণনা ও শূন্য (০)"
            },
            {
              "id": "pp-com-u12-l2",
              "name": "পাঠ ২: ১১–২০ গণনা, তুলনা ও ছোট-বড় সাজানো (পৃ. ১৩৮–১৫৫)",
              "page": "পৃষ্ঠা ১৩৮–১৫৫",
              "description": "১১–২০ সংখ্যা গণনা, বেশি-কম তুলনা ও ক্রমানুসারে সাজানো"
            },
            {
              "id": "pp-com-u12-l3",
              "name": "পাঠ ৩: ছবি ও দাগ টেনে যোগ এবং বিয়োগ করি (পৃ. ১৫৬–১৬৪)",
              "page": "পৃষ্ঠা ১৫৬–১৬৪",
              "description": "ছবি ও দাগ টেনে এক অঙ্কের সহজ যোগ ও বিয়োগ"
            }
          ]
        },
        {
          "id": "pp-com-u13",
          "unitNumber": 13,
          "name": "অধ্যায় ১৩: প্যাটার্ন (পৃ. ১৬৫–১৬৬)",
          "description": "ফুল, পাত্র, আকৃতি ও রঙের সহজ প্যাটার্ন চেনা এবং পরবর্তী অংশ পূরণ করা",
          "pageRange": "পৃষ্ঠা ১৬৫–১৬৬",
          "lessons": [
            {
              "id": "pp-com-u13-l1",
              "name": "পাঠ ১: রঙ ও আকৃতির সহজ প্যাটার্ন (পৃ. ১৬৫–১৬৬)",
              "page": "পৃষ্ঠা ১৬৫–১৬৬",
              "description": "জগ-গ্লাস, চারকোনা-তিনকোনা ও সাদা-কালো প্যাটার্ন সম্পূর্ণ করা"
            }
          ]
        }
      ]
    }
  ],
  "class-1": [
    {
      "subjectKey": "bangla",
      "subjectName": "বাংলা",
      "chapters": [
        {
          "id": "c1-b-u1",
          "unitNumber": 1,
          "name": "পাঠ ১–৭: আমার পরিচয়, বিদ্যালয়, সহপাঠী ও আমরা কী কী করি",
          "description": "নিজের পরিচয় লেখা, জাতীয় পতাকা ও শাপলা রং করা, খুশি আপা ও সহপাঠীদের সাথে পরিচয় এবং সকাল-সন্ধ্যা প্রতিদিনের কাজ",
          "pageRange": "পৃষ্ঠা ১-১০",
          "lessons": [
            {
              "id": "c1-b-u1-l1",
              "name": "পাঠ ১–৩: আমার পরিচয়, এসো রং করি ও আমি ও আমার বিদ্যালয়",
              "page": "পৃষ্ঠা ১-৩",
              "description": "নাম-রোল-বিদ্যালয় বলা ও লেখা, পতাকা ও শাপলা ফুল আঁকা এবং শ্রেণিতে খুশি আপা, রাফি, তুলি ও তপুর পরিচয়"
            },
            {
              "id": "c1-b-u1-l2",
              "name": "পাঠ ৪–৭: আমি ও আমার সহপাঠীরা, আঁকাআঁকি ও আমরা কী কী করি",
              "page": "পৃষ্ঠা ৪-১০",
              "description": "তুলি, রাফি, মিলি ও অভির বন্ধুত্ব, রেখা ও বিন্দু মিলিয়ে আঁকা এবং দাঁত মাজা, হাত-মুখ ধোয়া, গোসল ও বই গোছানো"
            }
          ]
        },
        {
          "id": "c1-b-u2",
          "unitNumber": 2,
          "name": "পাঠ ৮–৯: ছড়া (আতা গাছে তোতা পাখি) ও বাঘ ও রাখাল",
          "description": "আতা গাছে তোতা পাখি ছড়া আবৃত্তি, আতা ফল-টগর ফুল-দোয়েল পাখি চেনা ও ‘বাঘ ও রাখাল’ গল্পে সত্য বলার শিক্ষা",
          "pageRange": "পৃষ্ঠা ১১-১৪",
          "lessons": [
            {
              "id": "c1-b-u2-l1",
              "name": "পাঠ ৮: ছড়া — আতা গাছে তোতা পাখি",
              "page": "পৃষ্ঠা ১১",
              "description": "আতা গাছে তোতা পাখি ও ডালিম গাছে মউ ছড়া এবং আতা ফল, টগর ফুল, দোয়েল পাখি পরিচিতি"
            },
            {
              "id": "c1-b-u2-l2",
              "name": "পাঠ ৯: গল্প — বাঘ ও রাখাল",
              "page": "পৃষ্ঠা ১২-১৪",
              "description": "মাঠে গরু চরানো, বাঁশি বাজানো এবং ‘বাঘ এসেছে’ বলে মিথ্যা কৌতুকের করুণ পরিণতি"
            }
          ]
        },
        {
          "id": "c1-b-u3",
          "unitNumber": 3,
          "name": "পাঠ ১০–১৬: বর্ণ শিখি — স্বরবর্ণ (অ থেকে ঔ)",
          "description": "অশোক, আম, ইট, ঈগল, উট, ঊর্মি, ঋতু, একতারা, ঐরাবত, ওলকপি ও ঔষধের মাধ্যমে অ থেকে ঔ পর্যন্ত ১১টি স্বরবর্ণ পড়া ও লেখা",
          "pageRange": "পৃষ্ঠা ১৫-২৩",
          "lessons": [
            {
              "id": "c1-b-u3-l1",
              "name": "পাঠ ১০–১২: অ আ, ই ঈ, উ ঊ",
              "page": "পৃষ্ঠা ১৫-১৭",
              "description": "অশোক ফুল, আম ও আতা, সবুজ ঘাসে ইট, আকাশে ঈগল, উটের দল ও সাগরের ঊর্মি (ঢেউ)"
            },
            {
              "id": "c1-b-u3-l2",
              "name": "পাঠ ১৩–১৬: ঋ, এ ঐ, ও ঔ ও স্বরবর্ণ সাজিয়ে লেখা",
              "page": "পৃষ্ঠা ১৮-২৩",
              "description": "বাংলাদেশের ছয় ঋতু, বাউলের একতারা, ঐরাবত (হাতি), ওলকপি ও ঔষধসহ ১১টি স্বরবর্ণ অনুশীলন"
            }
          ]
        },
        {
          "id": "c1-b-u4",
          "unitNumber": 4,
          "name": "পাঠ ১৭–২৪: ইতল বিতল, কারচিহ্ন ও ব্যঞ্জনবর্ণ (ক–ন)",
          "description": "সুফিয়া কামালের ‘ইতল বিতল’ ছড়া, ১০টি কারচিহ্ন পরিচিতি, আ-ই-ঈ কার যোগে শব্দ ও ক থেকে ন পর্যন্ত ব্যঞ্জনবর্ণ শিখন",
          "pageRange": "পৃষ্ঠা ২৪-৩৫",
          "lessons": [
            {
              "id": "c1-b-u4-l1",
              "name": "পাঠ ১৭–২০: ইতল বিতল, কারচিহ্ন দেখি ও ক–ঞ বর্ণ",
              "page": "পৃষ্ঠা ২৪-২৯",
              "description": "ব্যাঙের ছাতা ও ডোবার ছড়া, ১০টি স্বরচিহ্ন এবং কল-খই-গম-ঘর-লাঙল, চক-ছন-জগ-ঝড়-মিঞা"
            },
            {
              "id": "c1-b-u4-l2",
              "name": "পাঠ ২১–২৪: আ-কার, ই-কার, ঈ-কার ও ট–ন বর্ণ",
              "page": "পৃষ্ঠা ৩০-৩৫",
              "description": "কাক, কাগজ, ঘি, কীট এবং টব-ঠোঙা-ডাব-ঢাক-লবণ, তবলা-থলে-দই-ধনুক-নখ শব্দ ও বাক্য"
            }
          ]
        },
        {
          "id": "c1-b-u5",
          "unitNumber": 5,
          "name": "পাঠ ২৫–৩৩: ট্রেন ও ব্যঞ্জনবর্ণ-কারচিহ্ন শিখি (প–ৎ)",
          "description": "শামসুর রাহমানের ‘ট্রেন’ ছড়া, উ-কার থেকে ঔ-কার চিহ্ন এবং প থেকে ৎ পর্যন্ত ব্যঞ্জনবর্ণ ও শব্দ গঠন",
          "pageRange": "পৃষ্ঠা ৩৬-৪৮",
          "lessons": [
            {
              "id": "c1-b-u5-l1",
              "name": "পাঠ ২৫–২৯: ট্রেন ও প–ম, উ–ঐ কারচিহ্ন",
              "page": "পৃষ্ঠা ৩৬-৪১",
              "description": "ঝকঝকাঝক ট্রেন, পথ-ফল-বক-ভাত-মগ, ঘুম-কূপ-ঘৃত-তৃণ ও মেঘ-বৈঠা"
            },
            {
              "id": "c1-b-u5-l2",
              "name": "পাঠ ৩০–৩৩: য র ল, ও-ঔ কার ও শ–ৎ বর্ণ",
              "page": "পৃষ্ঠা ৪২-৪৮",
              "description": "যব-রস-লতা, চোখ-নৌকা, শসা-মহিষ-সকাল-হাত, ঝড়-আষাঢ়-ময়না-উৎসব-শরৎ-কাশফুল"
            }
          ]
        },
        {
          "id": "c1-b-u6",
          "unitNumber": 6,
          "name": "পাঠ ৩৪–৩৯: ং ঃ ঁ, ছবি দেখে শব্দ ও ৩৯টি ব্যঞ্জনবর্ণ",
          "description": "অনুস্বার-বিসর্গ-চন্দ্রবিন্দু পরিচিতি, ছবি দেখে শব্দ তৈরি, সরল বাক্য পড়া ও লেখা এবং ৩৯টি ব্যঞ্জনবর্ণের পূর্ণ ছক",
          "pageRange": "পৃষ্ঠা ৪৯-৫৬",
          "lessons": [
            {
              "id": "c1-b-u6-l1",
              "name": "পাঠ ৩৪–৩৫: বর্ণ শিখি (ং ঃ ঁ) ও ছবি দেখে শব্দ বানাই",
              "page": "পৃষ্ঠা ৪৯-৫১",
              "description": "রং, দুঃখ, চাঁদ, হাঁস, ফড়িং এবং বই, বক, মই, মগ শব্দ গঠন অনুশীলন"
            },
            {
              "id": "c1-b-u6-l2",
              "name": "পাঠ ৩৬–৩৯: এসো পড়ি ও লিখি এবং ৩৯ ব্যঞ্জনবর্ণ",
              "page": "পৃষ্ঠা ৫২-৫৬",
              "description": "কাক-ঘি-নীল, হলুদ ফুল-ময়ূর-তৃণ, মেঘ-শৈবাল-ভোর-নৌকা পড়া-লেখা ও ৩৯টি ব্যঞ্জনবর্ণ সাজানো"
            }
          ]
        },
        {
          "id": "c1-b-u7",
          "unitNumber": 7,
          "name": "পাঠ ৪০–৪৪: মামার বাড়ি, তুলির ঘর, ভোর হলো ও যেতে যেতে পড়ি",
          "description": "জসীমউদ্দীনের ‘মামার বাড়ি’, তুলির ঘরের আসবাব, কাজী নজরুলের ‘ভোর হলো’, শূন্যস্থান-বাক্য গঠন এবং সাইনবোর্ড ও শহিদ মিনার পাঠ",
          "pageRange": "পৃষ্ঠা ৫৭-৬৪",
          "lessons": [
            {
              "id": "c1-b-u7-l1",
              "name": "পাঠ ৪০–৪১: মামার বাড়ি ও তুলির ঘর",
              "page": "পৃষ্ঠা ৫৭-৫৯",
              "description": "ঝড়ের দিনে আম কুড়ানো ও পাকা জামের শাখায় ওঠার কবিতা এবং তুলির ঘরের দশটি পরিচিত জিনিস"
            },
            {
              "id": "c1-b-u7-l2",
              "name": "পাঠ ৪২–৪৪: ভোর হলো, পড়ি ও লিখি এবং যেতে যেতে পড়ি",
              "page": "পৃষ্ঠা ৬০-৬৪",
              "description": "কাজী নজরুল ইসলামের ‘ভোর হলো’, উড়ে যায় পাখি, বইঘর, শহিদ মিনার ও ‘ফুল ছেঁড়া নিষেধ’ সাইনবোর্ড"
            }
          ]
        },
        {
          "id": "c1-b-u8",
          "unitNumber": 8,
          "name": "পাঠ ৪৫–৪৮: সাত দিনের কথা, পিঁপড়া ও পায়রার গল্প, আজকের দিন ও ছুটি",
          "description": "সপ্তাহের সাত দিন ও ৫টি যুক্তবর্ণ, পিঁপড়া ও পায়রার পরোপকার, আবহাওয়া-ঋতু মিলকরণ ও রবীন্দ্রনাথ ঠাকুরের ‘ছুটি’",
          "pageRange": "পৃষ্ঠা ৬৫-৭০",
          "lessons": [
            {
              "id": "c1-b-u8-l1",
              "name": "পাঠ ৪৫–৪৬: সাত দিনের কথা ও পিঁপড়া ও পায়রার গল্প",
              "page": "পৃষ্ঠা ৬৫-৬৭",
              "description": "রবিবার থেকে শনিবার, প্ত-ট্র-ঙ্গ-স্প-ক্র যুক্তবর্ণ এবং পাতা ফেলে পিঁপড়া বাঁচানো ও শিকারির হাত থেকে পায়রা রক্ষা"
            },
            {
              "id": "c1-b-u8-l2",
              "name": "পাঠ ৪৭–৪৮: আজকের দিন ও ছুটি",
              "page": "পৃষ্ঠা ৬৮-৭০",
              "description": "রোদ-মেঘ-ঝড়-শীত, নদী-নৌকা-পাখি-সবুজ-ঘুম মিলকরণ এবং রবীন্দ্রনাথ ঠাকুরের ‘ছুটি’ কবিতা"
            }
          ]
        },
        {
          "id": "c1-b-u9",
          "unitNumber": 9,
          "name": "পাঠ ৪৯–৫১: আমাদের দেশ, মাছের রাজা ও সংখ্যা শিখি",
          "description": "বাংলাদেশের প্রকৃতি ও জাতীয় পাখি দোয়েল, রুপালি ইলিশ মাছের কথা এবং ১ থেকে ২০ পর্যন্ত সংখ্যা ও বারো মাসের নাম",
          "pageRange": "পৃষ্ঠা ৭১-৭৬",
          "lessons": [
            {
              "id": "c1-b-u9-l1",
              "name": "পাঠ ৪৯–৫০: আমাদের দেশ ও মাছের রাজা",
              "page": "পৃষ্ঠা ৭১-৭৩",
              "description": "নীল আকাশ, সবুজ পাহাড়-মাঠ, দোয়েল, ‘ন্দ’ যুক্তবর্ণ ও সাগর-নদীর রুপালি ইলিশ"
            },
            {
              "id": "c1-b-u9-l2",
              "name": "পাঠ ৫১: সংখ্যা শিখি (১ থেকে ২০ ও বারো মাস)",
              "page": "পৃষ্ঠা ৭৪-৭৬",
              "description": "১-২০ পর্যন্ত গণনা ও বানান, ৪-এ হালি, ৬ ঋতু, ৭ বীরশ্রেষ্ঠ, ৮ গ্রহ, বৈশাখ-চৈত্র ১২ মাস ও ‘দ্দ’"
            }
          ]
        },
        {
          "id": "c1-b-u10",
          "unitNumber": 10,
          "name": "পাঠ ৫২–৫৪: আমাদের মুক্তিযুদ্ধ, শব্দ নিয়ে খেলা ও আমার ঠিকানা",
          "description": "১৯৭১ সালের মুক্তিযুদ্ধ, স্বাধীনতা ও বিজয় দিবস, ৫টি যুক্তবর্ণ, শব্দের শেষ বর্ণ দিয়ে শব্দ খেলা এবং নিজের ঠিকানার ছক পূরণ",
          "pageRange": "পৃষ্ঠা ৭৭-৮২",
          "lessons": [
            {
              "id": "c1-b-u10-l1",
              "name": "পাঠ ৫২: আমাদের মুক্তিযুদ্ধ",
              "page": "পৃষ্ঠা ৭৭-৭৮",
              "description": "২৫শে মার্চ, ৯ মাসের যুদ্ধ, ২৬শে মার্চ স্বাধীনতা দিবস, ১৬ই ডিসেম্বর বিজয় দিবস, শব্দার্থ ও ৫টি যুক্তবর্ণ"
            },
            {
              "id": "c1-b-u10-l2",
              "name": "পাঠ ৫৩–৫৪: শব্দ নিয়ে খেলা ও আমার ঠিকানা",
              "page": "পৃষ্ঠা ৭৯-৮০",
              "description": "কলম-ময়ূর-রাত-তাল শব্দ খেলা এবং নাম, মা-বাবার নাম, গ্রাম, ডাকঘর, থানা ও জেলার ঠিকানা লেখা"
            }
          ]
        }
      ]
    },
    {
      "subjectKey": "english",
      "subjectName": "English",
      "chapters": [
        {
          "id": "c1-e-u1",
          "unitNumber": 1,
          "name": "Unit 1: Greetings and Farewells",
          "description": "Good Morning (1 & 2), How Are You? (1 & 2), Goodbye, and Rhyme: Two Little Blackbirds",
          "pageRange": "pp. 2-9",
          "lessons": [
            {
              "id": "c1-e-u1-l1",
              "name": "Lessons 1-2: Good Morning (1 & 2)",
              "page": "pp. 2-4",
              "description": "Morning greetings between teacher and students (Tuly, Rafi, Kaiser, Monika, Mala, Atina)"
            },
            {
              "id": "c1-e-u1-l2",
              "name": "Lessons 3-4: How Are You? (1 & 2)",
              "page": "pp. 5-7",
              "description": "Asking 'How are you?' and replying 'I am fine, thank you. And you?' (Raju, Sheela, Alam, Shihab, Sakib, Sara, Rita)"
            },
            {
              "id": "c1-e-u1-l3",
              "name": "Lessons 5-6: Goodbye & Two Little Blackbirds",
              "page": "pp. 8-9",
              "description": "Saying 'Goodbye' / 'Bye' (Runa, Ratan, Toma, Ranu, Robi) and reciting 'Two Little Blackbirds'"
            }
          ]
        },
        {
          "id": "c1-e-u2",
          "unitNumber": 2,
          "name": "Unit 2: Alphabet and Numbers",
          "description": "The Alphabet Song, Letters aA–zZ, Numbers 1–10, Two Little Hands, Counting Cats & One, Two, Three, Four, Five",
          "pageRange": "pp. 12-64",
          "lessons": [
            {
              "id": "c1-e-u2-l1",
              "name": "Lessons 1-5: Alphabet Song, aA–dD, Numbers 1–2 & Two Little Hands",
              "page": "pp. 12-22",
              "description": "Letters a-z, ant-apple-bat-ball, cat-cow-dog-duck, numbers 1-2, and rhyme 'Two Little Hands'"
            },
            {
              "id": "c1-e-u2-l2",
              "name": "Lessons 6-10: eE–hH, Numbers 3–6 & Counting Cats",
              "page": "pp. 23-33",
              "description": "egg-eagle-fish-frog, numbers 3-6, Counting Cats rhyme, and goat-girl-hen-home"
            },
            {
              "id": "c1-e-u2-l3",
              "name": "Lessons 11-15: iI–nN, Numbers 7–10 & Fish Rhyme",
              "page": "pp. 34-47",
              "description": "insects-ice-jug-jeep, numbers 7-10, kite-kingfisher-lotus-leaf, moon-mango-net-nest, 'One, Two, Three, Four, Five'"
            },
            {
              "id": "c1-e-u2-l4",
              "name": "Lessons 16-21: oO–zZ & Review of aA–zZ",
              "page": "pp. 48-64",
              "description": "ox-oil-pen-pot, quilt-queen-ruler-rat, sun-sky-tomato-turtle, umbrella-van-water, x-ray-yoke-zebra, and aA-zZ review"
            }
          ]
        },
        {
          "id": "c1-e-u3",
          "unitNumber": 3,
          "name": "Unit 3: Classroom Instructions",
          "description": "Classroom Instructions 1, 2, 3, Simon Says game, Parts of the Body & The Song 'Head, Shoulders, Knees and Toes'",
          "pageRange": "pp. 65-74",
          "lessons": [
            {
              "id": "c1-e-u3-l1",
              "name": "Lesson 1: Classroom Instructions 1",
              "page": "pp. 65-66",
              "description": "Sit down, come in, stand up, listen, and come here with polite 'please' and 'Thank you' (Mouli & Kazi)"
            },
            {
              "id": "c1-e-u3-l2",
              "name": "Lesson 2: Classroom Instructions 2 & Simon Says",
              "page": "pp. 67-69",
              "description": "Go to your seat, show me your book, open your book/bag, go to the door, and 'Simon says' game"
            },
            {
              "id": "c1-e-u3-l3",
              "name": "Lesson 3: Instructions 3, Body Parts & The Song",
              "page": "pp. 70-74",
              "description": "Look at the board/picture/number, say/write 'A', body parts (head to toes) and 'Head, Shoulders, knees and toes'"
            }
          ]
        },
        {
          "id": "c1-e-u4",
          "unitNumber": 4,
          "name": "Unit 4: Questions and Answers",
          "description": "Self-introduction, In the Village, In the City, At Village Home, In the Classroom & Review Lesson",
          "pageRange": "pp. 75-84",
          "lessons": [
            {
              "id": "c1-e-u4-l1",
              "name": "Lessons 1-2: Self-introduction & In the Village",
              "page": "pp. 75-77",
              "description": "'Hi! I'm... What's your name?' (Rita, Nue Ching, Nafis) and identifying a river, boat, bridge, tree, house"
            },
            {
              "id": "c1-e-u4-l2",
              "name": "Lessons 3-4: In the City & At Village Home",
              "page": "pp. 78-81",
              "description": "City objects (zebra crossing, footpath, car, bus) and village home items (mat, cow, goat, hen)"
            },
            {
              "id": "c1-e-u4-l3",
              "name": "Lessons 5-6: In the Classroom & Review Lesson",
              "page": "pp. 82-84",
              "description": "Classroom items (table, chair, clock, book, pen, blackboard) and flashcard/ball review games"
            }
          ]
        },
        {
          "id": "c1-e-u5",
          "unitNumber": 5,
          "name": "Unit 5: Rhymes and Sounds",
          "description": "Animal Sounds (woof, meow, quack, cluck, squeak, moo), Where Do You Live? & A Family Tree",
          "pageRange": "pp. 86-92",
          "lessons": [
            {
              "id": "c1-e-u5-l1",
              "name": "Lesson 1: Animal Sounds",
              "page": "pp. 86-88",
              "description": "Sounds made by dog (woof), cat (meow), duck (quack), hen (cluck), mouse (squeak) and cow (moo)"
            },
            {
              "id": "c1-e-u5-l2",
              "name": "Lesson 2: Where Do You Live?",
              "page": "pp. 89-90",
              "description": "Homes of rabbit (burrow), cow (cowshed), lion (den), parrot (nest), spider (web) and friend (house)"
            },
            {
              "id": "c1-e-u5-l3",
              "name": "Lesson 3: A Family Tree",
              "page": "pp. 91-92",
              "description": "Identifying Grandmother, Grandfather, Mother, Father, Sister and Brother on a family tree"
            }
          ]
        }
      ]
    },
    {
      "subjectKey": "math",
      "subjectName": "গণিত",
      "chapters": [
        {
          "id": "c1-m-u1",
          "unitNumber": 1,
          "name": "অধ্যায় ১: তুলনা করি",
          "pageRange": "পৃষ্ঠা ১-৪",
          "description": "কম-বেশি, ছোটো-বড়ো, খাটো-লম্বা, কাছে-দূরে এবং হালকা-ভারী তুলনা",
          "lessons": [
            {
              "id": "c1-m-u1-l1",
              "name": "পাঠ ১: কম-বেশি ও ছোটো-বড়ো (পৃ. ১-২)",
              "page": "পৃষ্ঠা ১-২",
              "description": "দুটি বস্তুর দল দেখে কম-বেশি এবং আকার দেখে ছোটো-বড়ো চিহ্নিত করা"
            },
            {
              "id": "c1-m-u1-l2",
              "name": "পাঠ ২: খাটো-লম্বা, কাছে-দূরে ও হালকা-ভারী (পৃ. ২-৪)",
              "page": "পৃষ্ঠা ২-৪",
              "description": "মই-পেন্সিল-গাছের খাটো-লম্বা, লাইটপোস্ট থেকে কাছে-দূরে ও পালক-কাঁঠালের হালকা-ভারী"
            }
          ]
        },
        {
          "id": "c1-m-u2",
          "unitNumber": 2,
          "name": "অধ্যায় ২: গণনা",
          "pageRange": "পৃষ্ঠা ৫-৮",
          "description": "উপকরণ গণনা করা এবং দাগ টেনে সমান সংখ্যক ছবির সাথে মিল করা",
          "lessons": [
            {
              "id": "c1-m-u2-l1",
              "name": "পাঠ ১: সমান সংখ্যক ছবি মিলানো (পৃ. ৫-৬)",
              "page": "পৃষ্ঠা ৫-৬",
              "description": "আম, কলা, পাতা, ফুল, বল, ছাতা ও পেন্সিলের সমান সংখ্যক দল মিলানো"
            },
            {
              "id": "c1-m-u2-l2",
              "name": "পাঠ ২: বস্তু ও প্রাণী গণনা (পৃ. ৭-৮)",
              "page": "পৃষ্ঠা ৭-৮",
              "description": "মাছ, বেলুন, আনারস, ডাব, বাঘ, গাজর ও কাঠি গুনে দল মিল করা"
            }
          ]
        },
        {
          "id": "c1-m-u3",
          "unitNumber": 3,
          "name": "অধ্যায় ৩: সংখ্যা (১ থেকে ১০)",
          "pageRange": "পৃষ্ঠা ৯-২৮",
          "description": "১ থেকে ১০ ও ০ (শূন্য)-এর ধারণা, ১০-এর গঠন, সংখ্যার তুলনা ও ক্রমের ধারণা",
          "lessons": [
            {
              "id": "c1-m-u3-l1",
              "name": "পাঠ ১: সংখ্যা ১–১০ চেনা-লেখা ও ০-এর ধারণা (পৃ. ৯-২০)",
              "page": "পৃষ্ঠা ৯-২০",
              "description": "১ থেকে ১০ পড়া ও লেখা এবং প্লেটে চকলেট কমতে কমতে শূন্য (০) বোঝা"
            },
            {
              "id": "c1-m-u3-l2",
              "name": "পাঠ ২: ১০-এর গঠন, সংখ্যার তুলনা ও ক্রম (পৃ. ২১-২৮)",
              "page": "পৃষ্ঠা ২১-২৮",
              "description": "বস্তু সাজানো, ১০টি কাঠির ১ দশ, কম থেকে বেশি ও বেশি থেকে কম ক্রম"
            }
          ]
        },
        {
          "id": "c1-m-u4",
          "unitNumber": 4,
          "name": "অধ্যায় ৪: যোগের ধারণা",
          "pageRange": "পৃষ্ঠা ২৯-৪২",
          "description": "একসাথে করা ও বাড়ানোর মাধ্যমে ১ অঙ্কের যোগ (+, =), শূন্যের যোগ এবং নিজে করি",
          "lessons": [
            {
              "id": "c1-m-u4-l1",
              "name": "পাঠ ১: যোগ (+), সমান (=) ও শূন্যের যোগ (পৃ. ২৯-৩৭)",
              "page": "পৃষ্ঠা ২৯-৩৭",
              "description": "রাতুল ও মিতুর ফুল, ব্লক ব্যবহার, গাণিতিক বাক্য (৩+১=৪) ও ০-এর সাথে যোগ"
            },
            {
              "id": "c1-m-u4-l2",
              "name": "পাঠ ২: সংখ্যা কার্ড, মিলকরণ ও গল্প তৈরি (পৃ. ৩৮-৪২)",
              "page": "পৃষ্ঠা ৩৮-৪২",
              "description": "যোগ কার্ড, মিনির রঙ পেন্সিল ও ১০ খুঁজে বের করার খেলা"
            }
          ]
        },
        {
          "id": "c1-m-u5",
          "unitNumber": 5,
          "name": "অধ্যায় ৫: বিয়োগের ধারণা",
          "pageRange": "পৃষ্ঠা ৪৩-৫৩",
          "description": "সরানো ও পার্থক্যের মাধ্যমে বিয়োগ (-), ০-এর বিয়োগ এবং গল্প তৈরি",
          "lessons": [
            {
              "id": "c1-m-u5-l1",
              "name": "পাঠ ১: বাদ দেওয়া, পার্থক্য ও ০-এর বিয়োগ (পৃ. ৪৩-৫০)",
              "page": "পৃষ্ঠা ৪৩-৫০",
              "description": "উড়ে যাওয়া পাখি, সিয়ামের আপেল, ৬-২=৪, ছবি কেটে বিয়োগ ও রাফির চকলেট (০ বিয়োগ)"
            },
            {
              "id": "c1-m-u5-l2",
              "name": "পাঠ ২: বিয়োগের হিসাব, কার্ড ও গল্পের অঙ্ক (পৃ. ৫১-৫৩)",
              "page": "পৃষ্ঠা ৫১-৫৩",
              "description": "খালি ঘরে সংখ্যা, সিথির খেলনা, মেহজাবিনের ফুল ও কার্ড দিয়ে বিয়োগ তৈরি"
            }
          ]
        },
        {
          "id": "c1-m-u6",
          "unitNumber": 6,
          "name": "অধ্যায় ৬: সংখ্যা : ১১ থেকে ২০",
          "pageRange": "পৃষ্ঠা ৫৪-৫৭",
          "description": "দশের সাহায্যে ১১ থেকে ২০ পর্যন্ত সংখ্যা গণনা, পড়া, লেখা ও ক্রম যুক্ত করা",
          "lessons": [
            {
              "id": "c1-m-u6-l1",
              "name": "পাঠ ১: সংখ্যা ১১ থেকে ১৫ গঠন ও পড়া (পৃ. ৫৪)",
              "page": "পৃষ্ঠা ৫৪",
              "description": "১ দশ ১ = ১১ (এগারো) থেকে ১ দশ ৫ = ১৫ (পনেরো) পর্যন্ত গণনা"
            },
            {
              "id": "c1-m-u6-l2",
              "name": "পাঠ ২: সংখ্যা ১৬ থেকে ২০ ও ক্রম (পৃ. ৫৫-৫৭)",
              "page": "পৃষ্ঠা ৫৫-৫৭",
              "description": "১ দশ ৬ = ১৬ থেকে ২ দশ = ২০ এবং সংখ্যার ক্রম অনুযায়ী ডট যুক্ত করা"
            }
          ]
        },
        {
          "id": "c1-m-u7",
          "unitNumber": 7,
          "name": "অধ্যায় ৭: যোগ (১১ থেকে ২০)",
          "pageRange": "পৃষ্ঠা ৫৮-৬৫",
          "description": "১০-এর দল তৈরি করে দুই সংখ্যার যোগ (১১-২০ পর্যন্ত যোগফল) ও নিজে করি",
          "lessons": [
            {
              "id": "c1-m-u7-l1",
              "name": "পাঠ ১: ১০-এর দল করে যোগ ও তুলির ধারণা (পৃ. ৫৮-৬৩)",
              "page": "পৃষ্ঠা ৫৮-৬৩",
              "description": "মিঠুর রঙ পেন্সিল (১২+৪), গাছের আম (৯+৪, ৮+৫), সহজ উপায়ে যোগ"
            },
            {
              "id": "c1-m-u7-l2",
              "name": "পাঠ ২: নিজে করি — কথার অঙ্ক ও মিলকরণ (পৃ. ৬৪-৬৫)",
              "page": "পৃষ্ঠা ৬৪-৬৫",
              "description": "যোগফল ১৫ বাছাই, পিরামিড যোগ এবং গল্পের অঙ্ক (রঙ পেন্সিল, চকলেট)"
            }
          ]
        },
        {
          "id": "c1-m-u8",
          "unitNumber": 8,
          "name": "অধ্যায় ৮: বিয়োগ (১১ থেকে ২০)",
          "pageRange": "পৃষ্ঠা ৬৬-৬৮",
          "description": "১০-এর দল আলাদা করে ১১ থেকে ২০ পর্যন্ত সংখ্যার বিয়োগ এবং কথার অঙ্ক",
          "lessons": [
            {
              "id": "c1-m-u8-l1",
              "name": "পাঠ ১: বল, চকলেট ও খেলনা গাড়ির বিয়োগ (পৃ. ৬৬-৬৭)",
              "page": "পৃষ্ঠা ৬৬-৬৭",
              "description": "১৪-৪=১০, ১৭-১০=৭ এবং ১৩-৯ হিসাব করার কৌশল"
            },
            {
              "id": "c1-m-u8-l2",
              "name": "পাঠ ২: খালি ঘর পূরণ ও কথার অঙ্ক (পৃ. ৬৮)",
              "page": "পৃষ্ঠা ৬৮",
              "description": "রিমার পেয়ারা, মিতুর চকলেট, রাজুর ডিম-কলা, বিজয়ের পেন্সিল ও বিয়োগফল ১২ খোঁজা"
            }
          ]
        },
        {
          "id": "c1-m-u9",
          "unitNumber": 9,
          "name": "অধ্যায় ৯: সংখ্যা (২১ থেকে ৪০)",
          "pageRange": "পৃষ্ঠা ৬৯-৭৩",
          "description": "২১ থেকে ৪০ পর্যন্ত সংখ্যা গঠন (২ দশ ১ থেকে ৪ দশ) ও ১ থেকে ১০ কথায় লেখা",
          "lessons": [
            {
              "id": "c1-m-u9-l1",
              "name": "পাঠ ১: দশের সাহায্যে ২১ থেকে ৪০ গণনা (পৃ. ৬৯-৭১)",
              "page": "পৃষ্ঠা ৬৯-৭১",
              "description": "২ দশ ১ (২১ একুশ) থেকে ৪ দশ (৪০ চল্লিশ) পর্যন্ত গণনা ও খালি ঘরে লেখা"
            },
            {
              "id": "c1-m-u9-l2",
              "name": "পাঠ ২: সংখ্যা কথায় লেখা ১ থেকে ১০ (পৃ. ৭২-৭৩)",
              "page": "পৃষ্ঠা ৭২-৭৩",
              "description": "এক থেকে দশ পর্যন্ত বানান শেখা, অঙ্ক ও কথায় মিলকরণ"
            }
          ]
        },
        {
          "id": "c1-m-u10",
          "unitNumber": 10,
          "name": "অধ্যায় ১০: স্থানীয় মান",
          "pageRange": "পৃষ্ঠা ৭৪-৭৮",
          "description": "দশক ও একক স্থানে সংখ্যা লেখা, সংখ্যার তুলনা (বেশি-কম) ও ক্রম অনুযায়ী সাজানো",
          "lessons": [
            {
              "id": "c1-m-u10-l1",
              "name": "পাঠ ১: দশক ও এককের স্থানীয় মান (পৃ. ৭৪-৭৬)",
              "page": "পৃষ্ঠা ৭৪-৭৬",
              "description": "ব্লক ও প্রজাপতি-রঙপেন্সিল-আপেল গুনে দশক-একক (২৪, ৩০, ২১, ৩৬, ২৫, ৩৭) লেখা"
            },
            {
              "id": "c1-m-u10-l2",
              "name": "পাঠ ২: সংখ্যার তুলনা ও ক্রম (পৃ. ৭৭-৭৮)",
              "page": "পৃষ্ঠা ৭৭-৭৮",
              "description": "১৩ ও ১৭-এর তুলনা, ছোটো-বড়ো সংখ্যা গোল দাগ/টিক চিহ্ন দেওয়া ও ক্রম সাজানো"
            }
          ]
        },
        {
          "id": "c1-m-u11",
          "unitNumber": 11,
          "name": "অধ্যায় ১১: নিজে করি",
          "pageRange": "পৃষ্ঠা ৭৯-৮১",
          "description": "৪০ পর্যন্ত সংখ্যার ক্রম, মাঝের-আগের-পরের সংখ্যা, দশক-একক ও সংখ্যারেখা অনুশীলন",
          "lessons": [
            {
              "id": "c1-m-u11-l1",
              "name": "পাঠ ১: সংখ্যা পূরণ ও দশের সাহায্যে পড়া (পৃ. ৭৯-৮০)",
              "page": "পৃষ্ঠা ৭৯-৮০",
              "description": "কম থেকে বেশি ও বেশি থেকে কম ক্রম, ১ দশ ২ = ১২ মিলকরণ, কথায় ২১–৪০"
            },
            {
              "id": "c1-m-u11-l2",
              "name": "পাঠ ২: কথায় লেখা, ক্রম ও সংখ্যারেখা (পৃ. ৮১)",
              "page": "পৃষ্ঠা ৮১",
              "description": "ছোটো থেকে বড়ো, বড়ো থেকে ছোটো সাজানো ও সংখ্যারেখায় বেশি/কম বের করা"
            }
          ]
        },
        {
          "id": "c1-m-u12",
          "unitNumber": 12,
          "name": "অধ্যায় ১২: জ্যামিতি",
          "pageRange": "পৃষ্ঠা ৮২-৮৫",
          "description": "গোল আকৃতি, তিনকোনা আকৃতি এবং চারকোনা আকৃতি চেনা ও ছবি আঁকা",
          "lessons": [
            {
              "id": "c1-m-u12-l1",
              "name": "পাঠ ১: পরিচিত বস্তুতে আকৃতি খোঁজা (পৃ. ৮২-৮৩)",
              "page": "পৃষ্ঠা ৮২-৮৩",
              "description": "হোয়াইট বোর্ড, বই, গ্লাস, প্লেট, হ্যাঙ্গার থেকে চারকোনা, তিনকোনা ও গোল আকৃতি চেনা"
            },
            {
              "id": "c1-m-u12-l2",
              "name": "পাঠ ২: আকৃতির দল তৈরি ও মিলকরণ (পৃ. ৮৪-৮৫)",
              "page": "পৃষ্ঠা ৮৪-৮৫",
              "description": "গোল, তিনকোনা ও চারকোনা আকৃতি আলাদা করা এবং মাছ ও কাকতাড়ুয়া আঁকা"
            }
          ]
        },
        {
          "id": "c1-m-u13",
          "unitNumber": 13,
          "name": "অধ্যায় ১৩: প্যাটার্ন",
          "pageRange": "পৃষ্ঠা ৮৬-৯১",
          "description": "বস্তু, ফুল, আকৃতি, বাংলা বর্ণ ও সংখ্যার প্যাটার্ন চেনা এবং পরের অংশ নির্ণয়",
          "lessons": [
            {
              "id": "c1-m-u13-l1",
              "name": "পাঠ ১: বস্তু, ফুল ও আকৃতির প্যাটার্ন (পৃ. ৮৬-৮৮)",
              "page": "পৃষ্ঠা ৮৬-৮৮",
              "description": "ব্যাট-বল, ত্রিভুজ-চতুর্ভুজ, পাতা-ফুল, জবা-শিউলি (পাপড়ি ৫-৬) ও ১২১২ প্যাটার্ন"
            },
            {
              "id": "c1-m-u13-l2",
              "name": "পাঠ ২: চারপাশের প্যাটার্ন ও অনুশীলন (পৃ. ৮৯-৯১)",
              "page": "পৃষ্ঠা ৮৯-৯১",
              "description": "জেব্রা ক্রসিং, টুপি, কখ-গঘ, EFG এবং ৩-৫-৭ সংখ্যার প্যাটার্নে খালি ঘর পূরণ"
            }
          ]
        },
        {
          "id": "c1-m-u14",
          "unitNumber": 14,
          "name": "অধ্যায় ১৪: সংখ্যা (৪১ থেকে ১০০)",
          "pageRange": "পৃষ্ঠা ৯২-৯৬",
          "description": "৪১ থেকে ১০০ পর্যন্ত সংখ্যা অঙ্কে ও কথায় পড়া-লেখা এবং ১১ থেকে ২০ কথায় লেখা",
          "lessons": [
            {
              "id": "c1-m-u14-l1",
              "name": "পাঠ ১: ৪১ থেকে ১০০ অঙ্কে ও কথায় (পৃ. ৯২-৯৪)",
              "page": "পৃষ্ঠা ৯২-৯৪",
              "description": "একচল্লিশ থেকে একশত পর্যন্ত শুদ্ধ উচ্চারণ, দশের গুচ্ছ গণনা ও ক্রম"
            },
            {
              "id": "c1-m-u14-l2",
              "name": "পাঠ ২: ১১ থেকে ২০ কথায় লেখা ও মিলকরণ (পৃ. ৯৫-৯৬)",
              "page": "পৃষ্ঠা ৯৫-৯৬",
              "description": "এগারো থেকে বিশ পর্যন্ত বানান (ষোলো, সতেরো, আঠারো, উনিশ, বিশ) লেখা"
            }
          ]
        },
        {
          "id": "c1-m-u15",
          "unitNumber": 15,
          "name": "অধ্যায় ১৫: যোগ",
          "pageRange": "পৃষ্ঠা ৯৭-১০০",
          "description": "হাতে না রেখে দুই অঙ্কের সংখ্যার যোগ (দশক-একক) এবং কথার সমস্যা সমাধান",
          "lessons": [
            {
              "id": "c1-m-u15-l1",
              "name": "পাঠ ১: দুই অঙ্কের সংখ্যার যোগের পদ্ধতি (পৃ. ৯৭-৯৯)",
              "page": "পৃষ্ঠা ৯৭-৯৯",
              "description": "খাতার সংখ্যা (৩০+২০), ৪১+১৬ ও ২৩+৫ — এককের ঘর ও দশকের ঘর আলাদাভাবে যোগ"
            },
            {
              "id": "c1-m-u15-l2",
              "name": "পাঠ ২: পাশাপাশি/ওপর-নিচ যোগ ও কথার অঙ্ক (পৃ. ১০০)",
              "page": "পৃষ্ঠা ১০০",
              "description": "২৩ জন ছাত্র ও ২৫ জন ছাত্রী এবং তিথির রঙিন কাগজের (২৭+৪০) সমস্যা সমাধান"
            }
          ]
        },
        {
          "id": "c1-m-u16",
          "unitNumber": 16,
          "name": "অধ্যায় ১৬: বিয়োগ",
          "pageRange": "পৃষ্ঠা ১০১-১০৪",
          "description": "দুই অঙ্কের সংখ্যার বিয়োগ (দশক-একক) এবং শ্রেণি-বাগান-ক্রিকেট বিষয়ক কথার অঙ্ক",
          "lessons": [
            {
              "id": "c1-m-u16-l1",
              "name": "পাঠ ১: দুই অঙ্কের বিয়োগ পদ্ধতি (পৃ. ১০১-১০৩)",
              "page": "পৃষ্ঠা ১০১-১০৩",
              "description": "রাফি ও তুলির গল্পের বই (২৫-১২), রবির সবজি কেনা (৩৪-১৪) ও শ্রেণির ছাত্রছাত্রী (৪৮-২৩)"
            },
            {
              "id": "c1-m-u16-l2",
              "name": "পাঠ ২: বিয়োগ অনুশীলন ও কথার অঙ্ক (পৃ. ১০২-১০৪)",
              "page": "পৃষ্ঠা ১০২-১০৪",
              "description": "তানিয়ার কাগজ, সাফির পয়সা, রিয়াজের আম-কাঁঠাল গাছ ও রাফি-অভির ক্রিকেট রান"
            }
          ]
        },
        {
          "id": "c1-m-u17",
          "unitNumber": 17,
          "name": "অধ্যায় ১৭: বাংলাদেশি মুদ্রা",
          "pageRange": "পৃষ্ঠা ১০৫-১০৮",
          "description": "বাংলাদেশি কয়েন (১, ২, ৫ টাকা) ও টাকার নোট (১ থেকে ১০০ টাকা) পরিচিতি ও হিসাব",
          "lessons": [
            {
              "id": "c1-m-u17-l1",
              "name": "পাঠ ১: বাংলাদেশি কয়েন ও টাকার নোট (পৃ. ১০৫-১০৭)",
              "page": "পৃষ্ঠা ১০৫-১০৭",
              "description": "১, ২, ৫ টাকার কয়েন ও ১, ২, ৫, ১০, ২০, ৫০, ১০০ টাকার নোট চেনা ও মিল করা"
            },
            {
              "id": "c1-m-u17-l2",
              "name": "পাঠ ২: মোট টাকা হিসাব ও কেনাকাটা (পৃ. ১০৮)",
              "page": "পৃষ্ঠা ১০৮",
              "description": "রেজার টাকা (১০+২), চকলেট-খেলনা ঘোড়া কেনা ও ৫০ টাকা পরিশোধের উপায়"
            }
          ]
        },
        {
          "id": "c1-m-u18",
          "unitNumber": 18,
          "name": "অধ্যায় ১৮: নিজে করি",
          "pageRange": "পৃষ্ঠা ১০৯-১১৪",
          "description": "১ থেকে ১০০ পর্যন্ত সংখ্যা, স্থানীয় মান, যোগ-বিয়োগ, কথার অঙ্ক, জ্যামিতি ও প্যাটার্ন",
          "lessons": [
            {
              "id": "c1-m-u18-l1",
              "name": "পাঠ ১: ব্লক গণনা, স্থানীয় মান ও ক্রম (পৃ. ১০৯-১১১)",
              "page": "পৃষ্ঠা ১০৯-১১১",
              "description": "১০০ পর্যন্ত সংখ্যা, বড়ো-ছোটো বাছাই, ক্রম সাজানো ও কথায়/অঙ্কে লেখা"
            },
            {
              "id": "c1-m-u18-l2",
              "name": "পাঠ ২: যোগ-বিয়োগ, জ্যামিতি ও প্যাটার্ন (পৃ. ১১২-১১৪)",
              "page": "পৃষ্ঠা ১১২-১১৪",
              "description": "হালিমার বই, রাফিদ-সামির-ফাহিম-লিটনের রান, ২য় শ্রেণির নার্সারি ও জ্যামিতি-প্যাটার্ন"
            }
          ]
        }
      ]
    }
  ],
  "class-2": [
    {
      "subjectKey": "bangla",
      "subjectName": "বাংলা",
      "chapters": [
        {
          "id": "c2-b-l1",
          "chapterNumber": 1,
          "name": "পাঠ ১: আমার পরিচয়",
          "description": "নিজের নাম, বয়স, শ্রেণি ও বিদ্যালয়ের পরিচয় বলা এবং বল ছুড়ে নাম বলার খেলা",
          "pageRange": "পৃষ্ঠা ১-২",
          "lessons": [
            {
              "id": "c2-b-l1-l1",
              "name": "পাঠ ১: আমার পরিচয় ও বল খেলা",
              "page": "পৃষ্ঠা ১-২",
              "description": "নিজের ও বিদ্যালয়ের পরিচয় বলা, আমার বাংলা বই পরিচিতি ও বন্ধুদের নাম জানা"
            }
          ]
        },
        {
          "id": "c2-b-l2",
          "chapterNumber": 2,
          "name": "পাঠ ২: স্কুলে কেমন লাগছে",
          "description": "বিদ্যালয়ে মনের অনুভূতি প্রকাশ, পছন্দের কাজ বলা এবং বন্ধুদের কথোপকথন",
          "pageRange": "পৃষ্ঠা ৩-৫",
          "lessons": [
            {
              "id": "c2-b-l2-l1",
              "name": "পাঠ ২: স্কুলে আনন্দ ও বন্ধুদের কথা",
              "page": "পৃষ্ঠা ৩-৫",
              "description": "আনন্দ-অবাক-দুঃখ-মজা ও মিতু, রাজু, তিথি ও মিমিতের পছন্দের কাজ ও প্রতিযোগিতা"
            }
          ]
        },
        {
          "id": "c2-b-l3",
          "chapterNumber": 3,
          "name": "পাঠ ৩: আমার বাড়ি আমার কাজ",
          "description": "পরিবারের সবার সাথে মিলেমিশে বাড়ির ও বাইরের কাজে সাহায্য করা",
          "pageRange": "পৃষ্ঠা ৬",
          "lessons": [
            {
              "id": "c2-b-l3-l1",
              "name": "পাঠ ৩: পরিবারের কাজে অংশগ্রহণ ও সঠিক ক্রিয়া",
              "page": "পৃষ্ঠা ৬",
              "description": "মা-বাবা, তুলি ও তপুর কাজ এবং আমি-তুমি-সে অনুযায়ী সঠিক ক্রিয়াপদ ব্যবহার"
            }
          ]
        },
        {
          "id": "c2-b-l4",
          "chapterNumber": 4,
          "name": "পাঠ ৪: ডালিমকুমার ও কঙ্কাবতী",
          "description": "বাংলার ঐতিহ্যবাহী রূপকথা — ডালিমকুমারের রাক্ষসপুরী থেকে কঙ্কাবতীকে উদ্ধার",
          "pageRange": "পৃষ্ঠা ৭-১১",
          "lessons": [
            {
              "id": "c2-b-l4-l1",
              "name": "পাঠ ৪: রূপকথা — ডালিমকুমার ও কঙ্কাবতী",
              "page": "পৃষ্ঠা ৭-১১",
              "description": "পঙ্খিরাজ ঘোড়া, ব্যঙ্গমা-ব্যঙ্গমী, সোনা-রুপার কাঠি ও ভ্রমর কেটে রাক্ষস বধ"
            }
          ]
        },
        {
          "id": "c2-b-l5",
          "chapterNumber": 5,
          "name": "পাঠ ৫: আবার পড়ি বর্ণমালা",
          "description": "স্বরবর্ণ ও ব্যঞ্জনবর্ণ পুনরালোচনা এবং খালি ঘরে বর্ণ সাজিয়ে লেখা",
          "pageRange": "পৃষ্ঠা ১২-১৪",
          "lessons": [
            {
              "id": "c2-b-l5-l1",
              "name": "পাঠ ৫: ১১টি স্বরবর্ণ ও ৩৯টি ব্যঞ্জনবর্ণ",
              "page": "পৃষ্ঠা ১২-১৪",
              "description": "অ থেকে ঔ স্বরবর্ণ এবং ক থেকে চন্দ্রবিন্দু পর্যন্ত ব্যঞ্জনবর্ণ অনুশীলন"
            }
          ]
        },
        {
          "id": "c2-b-l6",
          "chapterNumber": 6,
          "name": "পাঠ ৬: আয় দেখে যা নাচ",
          "description": "সুফিয়া কামালের ছড়া — গাঙের পানি ও ইলিশ মাছের আনন্দের ছড়া",
          "pageRange": "পৃষ্ঠা ১৫",
          "lessons": [
            {
              "id": "c2-b-l6-l1",
              "name": "পাঠ ৬: ছড়া — আয় দেখে যা নাচ",
              "page": "পৃষ্ঠা ১৫",
              "description": "সুফিয়া কামালের ছড়া আবৃত্তি, গাঙ শব্দের অর্থ ও ইলিশ মাছের কথা"
            }
          ]
        },
        {
          "id": "c2-b-l7",
          "chapterNumber": 7,
          "name": "পাঠ ৭: কারচিহ্ন দিয়ে শব্দ বানাই",
          "description": "আ-কার থেকে ঔ-কার যোগ করে শব্দ গঠন ও ছবি দেখে শব্দ লেখা",
          "pageRange": "পৃষ্ঠা ১৬-১৭",
          "lessons": [
            {
              "id": "c2-b-l7-l1",
              "name": "পাঠ ৭: কারচিহ্ন যোগে শব্দ গঠন",
              "page": "পৃষ্ঠা ১৬-১৭",
              "description": "ক, ন ও ম বর্ণে কারচিহ্ন যোগ এবং কাক, তৃণ, নৌকা, মগ ও মৌমাছি শব্দ তৈরি"
            }
          ]
        },
        {
          "id": "c2-b-l8",
          "chapterNumber": 8,
          "name": "পাঠ ৮: সিংহ আর ইঁদুরের গল্প",
          "description": "ছোটোরাও বড়োদের উপকার করতে পারে — সিংহ ও ইঁদুরের বন্ধুত্বের গল্প",
          "pageRange": "পৃষ্ঠা ১৮-১৯",
          "lessons": [
            {
              "id": "c2-b-l8-l1",
              "name": "পাঠ ৮: গল্প — সিংহ আর ইঁদুর",
              "page": "পৃষ্ঠা ১৮-১৯",
              "description": "সিংহের ঘুম ভাঙা, প্রাণভিক্ষা, জালের ফাঁদে পড়া সিংহকে ইঁদুরের উদ্ধার"
            }
          ]
        },
        {
          "id": "c2-b-l9",
          "chapterNumber": 9,
          "name": "পাঠ ৯: দেখে বুঝে কাজ করি",
          "description": "ছবি দেখে পরিষ্কার-পরিচ্ছন্নতা ও নিরাপদ চলাচলের ভালো অভ্যাস শেখা",
          "pageRange": "পৃষ্ঠা ২০",
          "lessons": [
            {
              "id": "c2-b-l9-l1",
              "name": "পাঠ ৯: পরিচ্ছন্নতা ও সচেতনতা",
              "page": "পৃষ্ঠা ২০",
              "description": "ঝুড়িতে ময়লা ফেলা, টয়লেট ব্যবহার, হাত ধোয়া, জেব্রা ক্রসিং ও মিলেমিশে থাকা"
            }
          ]
        },
        {
          "id": "c2-b-l10",
          "chapterNumber": 10,
          "name": "পাঠ ১০: যুক্তবর্ণ শিখি",
          "description": "দৈনন্দিন শব্দের আটটি যুক্তবর্ণ ভেঙে পড়া ও বাক্য গঠন শেখা",
          "pageRange": "পৃষ্ঠা ২১",
          "lessons": [
            {
              "id": "c2-b-l10-l1",
              "name": "পাঠ ১০: ল্গ, স্ক, ন্ধ, ন্দ, ণ্ট, স্ত, ন্ন ও ষ্ক",
              "page": "পৃষ্ঠা ২১",
              "description": "ফাল্গুন, স্কুল, বন্ধু, পছন্দ, ঘণ্টা, রাস্তা, রান্না ও পরিষ্কার শব্দের যুক্তবর্ণ"
            }
          ]
        },
        {
          "id": "c2-b-l11",
          "chapterNumber": 11,
          "name": "পাঠ ১১: একুশের গান",
          "description": "আবদুল গাফফার চৌধুরীর লেখা মহান ভাষা শহিদদের স্মরণের গান",
          "pageRange": "পৃষ্ঠা ২২",
          "lessons": [
            {
              "id": "c2-b-l11-l1",
              "name": "পাঠ ১১: গান — একুশের গান",
              "page": "পৃষ্ঠা ২২",
              "description": "একুশে ফেব্রুয়ারি শহিদদের স্মরণে প্রভাতফেরিতে গাওয়া অমর গান"
            }
          ]
        },
        {
          "id": "c2-b-l12",
          "chapterNumber": 12,
          "name": "পাঠ ১২: ফলাচিহ্ন শিখি",
          "description": "ব-ফলা, ম-ফলা, য-ফলা ও র-ফলা চিহ্ন চেনা এবং শব্দ ও বাক্যে ব্যবহার",
          "pageRange": "পৃষ্ঠা ২৩-২৬",
          "lessons": [
            {
              "id": "c2-b-l12-l1",
              "name": "পাঠ ১২: ব, ম, য ও র-ফলা পরিচিতি",
              "page": "পৃষ্ঠা ২৩-২৬",
              "description": "স্বাধীন-দ্বিতীয়-বন্ধুত্ব, স্মরণ-পদ্মা-আত্মীয়, ব্যয়-ধন্যবাদ-সত্য ও শ্রম-নম্র-ভদ্র"
            }
          ]
        },
        {
          "id": "c2-b-l13",
          "chapterNumber": 13,
          "name": "পাঠ ১৩: রেফ চিনি",
          "description": "বর্ণের উপরে রেফ চিহ্ন ব্যবহার করে শব্দ ও বাক্য পড়া ও লেখা",
          "pageRange": "পৃষ্ঠা ২৭",
          "lessons": [
            {
              "id": "c2-b-l13-l1",
              "name": "পাঠ ১৩: রেফ (র্) চিহ্নের ব্যবহার",
              "page": "পৃষ্ঠা ২৭",
              "description": "মার্চ (র্চ), বর্ণ (র্ণ) ও সূর্য (র্য) শব্দের গঠন ও লেখা"
            }
          ]
        },
        {
          "id": "c2-b-l14",
          "chapterNumber": 14,
          "name": "পাঠ ১৪: নানা রকম লেখা",
          "description": "সাইনবোর্ড, মোবাইল, কম্পিউটার, টিভি ও হাতের লেখা সুন্দর করার কৌশল",
          "pageRange": "পৃষ্ঠা ২৮-২৯",
          "lessons": [
            {
              "id": "c2-b-l14-l1",
              "name": "পাঠ ১৪: বিভিন্ন মাধ্যমের ও হাতের লেখা",
              "page": "পৃষ্ঠা ২৮-২৯",
              "description": "মামার দোকান, টিভিতে জাতীয় সংগীত, রিমিত-মিমির সুন্দর হাতের লেখা"
            }
          ]
        },
        {
          "id": "c2-b-l15",
          "chapterNumber": 15,
          "name": "পাঠ ১৫: কাজের আনন্দ",
          "description": "নবকৃষ্ণ ভট্টাচার্যের কবিতা — মৌমাছি, পাখি ও পিপীলিকার কাজের উদ্যম",
          "pageRange": "পৃষ্ঠা ৩০-৩২",
          "lessons": [
            {
              "id": "c2-b-l15-l1",
              "name": "পাঠ ১৫: কবিতা — কাজের আনন্দ",
              "page": "পৃষ্ঠা ৩০-৩২",
              "description": "মৌমাছি, ছোটো পাখি ও পিপীলিকার কর্মচঞ্চল জীবন, শব্দার্থ ও অনুশীলন"
            }
          ]
        },
        {
          "id": "c2-b-l16",
          "chapterNumber": 16,
          "name": "পাঠ ১৬: বাক্য লিখি",
          "description": "ক্রিয়া ও প্রশ্নবাচক শব্দ ব্যবহার করে ছোটো ছোটো বাক্য তৈরি করা",
          "pageRange": "পৃষ্ঠা ৩৩",
          "lessons": [
            {
              "id": "c2-b-l16-l1",
              "name": "পাঠ ১৬: বিবৃতিমূলক ও প্রশ্নবোধক বাক্য",
              "page": "পৃষ্ঠা ৩৩",
              "description": "দাও-খাও-দিন এবং কী-কে-কখন শব্দ দিয়ে অর্থপূর্ণ বাক্য গঠন"
            }
          ]
        },
        {
          "id": "c2-b-l17",
          "chapterNumber": 17,
          "name": "পাঠ ১৭: রাজুর আঁকা ছবি",
          "description": "রাজুর আঁকা গ্রামীণ দৃশ্যের ছবি দেখে নিজের ভাষায় পাঁচটি বাক্য লেখা",
          "pageRange": "পৃষ্ঠা ৩৪",
          "lessons": [
            {
              "id": "c2-b-l17-l1",
              "name": "পাঠ ১৭: ছবি দেখে বাক্য রচনা",
              "page": "পৃষ্ঠা ৩৪",
              "description": "আকাশে পাখি, নদীতে মাঝি, কৃষক ও রাখালের গ্রামবাংলার দৃশ্য বর্ণনা"
            }
          ]
        },
        {
          "id": "c2-b-l18",
          "chapterNumber": 18,
          "name": "পাঠ ১৮: গ্রাম ও শহর",
          "description": "আদিল ও তিথির চোখ দিয়ে গ্রাম ও শহরের জীবনের সৌন্দর্য ও পার্থক্য জানা",
          "pageRange": "পৃষ্ঠা ৩৫-৩৭",
          "lessons": [
            {
              "id": "c2-b-l18-l1",
              "name": "পাঠ ১৮: গ্রাম ও শহরের গল্প",
              "page": "পৃষ্ঠা ৩৫-৩৭",
              "description": "শহরের চিড়িয়াখানা-শিশুপার্ক এবং গ্রামের পুকুর-হাঁস-কুমোরপাড়া ও ফসলের খেত"
            }
          ]
        },
        {
          "id": "c2-b-l19",
          "chapterNumber": 19,
          "name": "পাঠ ১৯: প্রজাপতি",
          "description": "কাজী নজরুল ইসলামের ছড়া-কবিতা ও রঙিন প্রজাপতির বর্ণনা",
          "pageRange": "পৃষ্ঠা ৩৮-৩৯",
          "lessons": [
            {
              "id": "c2-b-l19-l1",
              "name": "পাঠ ১৯: কবিতা — প্রজাপতি",
              "page": "পৃষ্ঠা ৩৮-৩৯",
              "description": "টুকটুকে লাল নীল পাখা, বন-ফুলের মধু, পরাগ-মাখা ও মিলিয়ে শব্দ লেখা"
            }
          ]
        },
        {
          "id": "c2-b-l20",
          "chapterNumber": 20,
          "name": "পাঠ ২০: বিড়াল ছানা",
          "description": "তিলি-মিলির দুটি বিড়াল ছানা, পোষা প্রাণীর যত্ন ও বাক্য সাজানো",
          "pageRange": "পৃষ্ঠা ৪০-৪২",
          "lessons": [
            {
              "id": "c2-b-l20-l1",
              "name": "পাঠ ২০: গল্প — বিড়াল ছানা ও পোষা প্রাণী",
              "page": "পৃষ্ঠা ৪০-৪২",
              "description": "সাদা ও কালো বিড়ালের গল্প, পশুপাখির প্রতি মমতা ও এলোমেলো বাক্য সাজানো"
            }
          ]
        },
        {
          "id": "c2-b-l21",
          "chapterNumber": 21,
          "name": "পাঠ ২১: ছয় ঋতু",
          "description": "বাংলাদেশের গ্রীষ্ম, বর্ষা, শরৎ, হেমন্ত, শীত ও বসন্ত ঋতুর বৈচিত্র্য",
          "pageRange": "পৃষ্ঠা ৪৩-৪৭",
          "lessons": [
            {
              "id": "c2-b-l21-l1",
              "name": "পাঠ ২১: বাংলার ষড়্ঋতু পরিচিতি",
              "page": "পৃষ্ঠা ৪৩-৪৭",
              "description": "বারো মাসে ছয় ঋতুর ফুল, ফল, উৎসব, আবহাওয়া ও প্রাকৃতিক রূপ"
            }
          ]
        },
        {
          "id": "c2-b-l22",
          "chapterNumber": 22,
          "name": "পাঠ ২২: নববর্ষ",
          "description": "পহেলা বৈশাখ, হালখাতা, নৌকাবাইচ ও বৈশাখী মেলার আনন্দ",
          "pageRange": "পৃষ্ঠা ৪৮-৪৯",
          "lessons": [
            {
              "id": "c2-b-l22-l1",
              "name": "পাঠ ২২: পহেলা বৈশাখ ও বৈশাখী মেলা",
              "page": "পৃষ্ঠা ৪৮-৪৯",
              "description": "নববর্ষের শোভাযাত্রা, হালখাতা, নৌকাবাইচ, ঘুড়ি ওড়ানো ও নাগরদোলা"
            }
          ]
        },
        {
          "id": "c2-b-l23",
          "chapterNumber": 23,
          "name": "পাঠ ২৩: আমাদের ছোটো নদী",
          "description": "রবীন্দ্রনাথ ঠাকুরের কবিতা — বৈশাখ থেকে কাশফুল ভরা ছোটো নদীর ছবি",
          "pageRange": "পৃষ্ঠা ৫০-৫১",
          "lessons": [
            {
              "id": "c2-b-l23-l1",
              "name": "পাঠ ২৩: কবিতা — আমাদের ছোটো নদী",
              "page": "পৃষ্ঠা ৫০-৫১",
              "description": "বাঁকে বাঁকে নদী, হাঁটুজল, চিকচিক বালি, কাশবন, শালিকের ঝাঁক ও শেয়ালের হাঁক"
            }
          ]
        },
        {
          "id": "c2-b-l24",
          "chapterNumber": 24,
          "name": "পাঠ ২৪: নিজের মতো লিখি",
          "description": "ছোটো ছড়া ও অনুচ্ছেদে সঠিক শব্দ বসিয়ে নিজের ভাব প্রকাশ করা",
          "pageRange": "পৃষ্ঠা ৫২-৫৩",
          "lessons": [
            {
              "id": "c2-b-l24-l1",
              "name": "পাঠ ২৪: শব্দ বসিয়ে ও নিজের মতো লেখা",
              "page": "পৃষ্ঠা ৫২-৫৩",
              "description": "ঘুড়ির ছড়া, ক্রিয়াপদ বসানো এবং পাখি ও বই নিয়ে নিজের পছন্দের কথা লেখা"
            }
          ]
        },
        {
          "id": "c2-b-l25",
          "chapterNumber": 25,
          "name": "পাঠ ২৫: সবাই মিলে কাজ করি",
          "description": "মহানবি (স)-এর নেতৃত্বে মদিনায় পরিখা খনন ও দলবদ্ধ কাজের শিক্ষা",
          "pageRange": "পৃষ্ঠা ৫৪-৫৫",
          "lessons": [
            {
              "id": "c2-b-l25-l1",
              "name": "পাঠ ২৫: একসাথে কাজের শিক্ষা ও বিরামচিহ্ন",
              "page": "পৃষ্ঠা ৫৪-৫৫",
              "description": "মদিনার পরিখা খননে মহানবি (স)-এর অংশগ্রহণ এবং দাড়ি-কমা-প্রশ্নচিহ্নের প্রয়োগ"
            }
          ]
        },
        {
          "id": "c2-b-l26",
          "chapterNumber": 26,
          "name": "পাঠ ২৬: মুক্তিসেনা",
          "description": "সুকুমার বড়ুয়ার কবিতা — দেশের জন্য যুদ্ধ করা বীর মুক্তিযোদ্ধাদের গৌরব",
          "pageRange": "পৃষ্ঠা ৫৬-৫৭",
          "lessons": [
            {
              "id": "c2-b-l26-l1",
              "name": "পাঠ ২৬: কবিতা — মুক্তিসেনা",
              "page": "পৃষ্ঠা ৫৬-৫৭",
              "description": "জীবন বাজি রেখে হানাদার সৈন্য ঘায়েল করা শহিদ ও গাজি মুক্তিসেনাদের প্রশস্তি"
            }
          ]
        },
        {
          "id": "c2-b-l27",
          "chapterNumber": 27,
          "name": "পাঠ ২৭: দুখু মিয়ার জীবন",
          "description": "জাতীয় কবি কাজী নজরুল ইসলামের ছেলেবেলা ও সংগ্রামী জীবনের কথা",
          "pageRange": "পৃষ্ঠা ৫৮-৫৯",
          "lessons": [
            {
              "id": "c2-b-l27-l1",
              "name": "পাঠ ২৭: জাতীয় কবি কাজী নজরুল ইসলাম",
              "page": "পৃষ্ঠা ৫৮-৫৯",
              "description": "চুরুলিয়া গ্রামে জন্ম, লেটো গানের দল, আসানসোল, সেনাবাহিনী ও ঢাকা বিশ্ববিদ্যালয়ে সমাধি"
            }
          ]
        },
        {
          "id": "c2-b-l28",
          "chapterNumber": 28,
          "name": "পাঠ ২৮: স্কুলের মাঠে",
          "description": "বার্ষিক ক্রীড়া প্রতিযোগিতার বিভিন্ন খেলা ও ফরম পূরণ অনুশীলন",
          "pageRange": "পৃষ্ঠা ৬০-৬১",
          "lessons": [
            {
              "id": "c2-b-l28-l1",
              "name": "পাঠ ২৮: ক্রীড়া প্রতিযোগিতা ও ফরম পূরণ",
              "page": "পৃষ্ঠা ৬০-৬১",
              "description": "দৌড়, দড়ি লাফ, দীর্ঘ লাফ, মোরগ লড়াই, বিস্কুট দৌড়, বল নিক্ষেপ ও আবেদন ছক"
            }
          ]
        },
        {
          "id": "c2-b-l29",
          "chapterNumber": 29,
          "name": "পাঠ ২৯: বাক্য নিয়ে খেলা",
          "description": "একটি বাক্যের শেষ শব্দ দিয়ে নতুন বাক্য তৈরির সৃজনশীল ভাষা খেলা",
          "pageRange": "পৃষ্ঠা ৬২",
          "lessons": [
            {
              "id": "c2-b-l29-l1",
              "name": "পাঠ ২৯: শেষ শব্দ দিয়ে বাক্য তৈরির খেলা",
              "page": "পৃষ্ঠা ৬২",
              "description": "নদী, নৌকা ও বাড়ি শব্দ ব্যবহার করে রিমিত, মিলি ও রাফির শৃঙ্খল বাক্য তৈরি"
            }
          ]
        }
      ]
    },
    {
      "subjectKey": "english",
      "subjectName": "English",
      "chapters": [
        {
          "id": "c2-e-u1",
          "unitNumber": 1,
          "name": "Unit 1: Greetings, Introductions, and Farewells",
          "description": "Greetings, Introductions (Fatiha & Ashim), Farewells (Ahona & Hridi) and Rhyme 'Bye Bye'",
          "pageRange": "pp. 1-5",
          "lessons": [
            {
              "id": "c2-e-u1-l1",
              "name": "Lesson 1: Greetings",
              "page": "pp. 1-2",
              "description": "Playing the 'Hello' circle game and asking where you live (Fatiha & Ashim)"
            },
            {
              "id": "c2-e-u1-l2",
              "name": "Lesson 2: Introductions",
              "page": "p. 3",
              "description": "Asking 'How are you today?' and talking about age (Ashim is 8, Fatiha is 7)"
            },
            {
              "id": "c2-e-u1-l3",
              "name": "Lesson 3: Farewells & Bye Bye",
              "page": "pp. 4-5",
              "description": "Saying 'Goodbye / See you again' (Ahona & Hridi) and reciting the rhyme 'Bye Bye'"
            }
          ]
        },
        {
          "id": "c2-e-u2",
          "unitNumber": 2,
          "name": "Unit 2: The Alphabet, Words and Numbers",
          "description": "Words with aA-zZ, Numbers 1-30, Little Seed & Eating Vegetables rhymes",
          "pageRange": "pp. 6-30",
          "lessons": [
            {
              "id": "c2-e-u2-l1",
              "name": "Lessons 1-4: Words (aA-jJ) & Numbers 1-10",
              "page": "pp. 6-15",
              "description": "ant, boat, crow, deer, ear, frog, garlic, honey, island, jute and numbers 1-10"
            },
            {
              "id": "c2-e-u2-l2",
              "name": "Lessons 5-7: Little Seed, Words (kK-oO) & Numbers 11-15",
              "page": "pp. 16-20",
              "description": "Rhyme 'Little Seed', kitten, ladder, monkey, nest, orange and numbers 11-15"
            },
            {
              "id": "c2-e-u2-l3",
              "name": "Lessons 8-10: Words (pP-zZ) & Numbers 16-20",
              "page": "pp. 21-27",
              "description": "pen, quilt, robot, star, telescope, uniform, vase, whale, x-ray, yoke, zebra and numbers 16-20"
            },
            {
              "id": "c2-e-u2-l4",
              "name": "Lessons 11-13: Numbers 21-30 & Eating Vegetables",
              "page": "pp. 28-30",
              "description": "Numbers 21-30 and the rhyme 'Vegetables' (Tomatoes, carrots, cabbage, peas)"
            }
          ]
        },
        {
          "id": "c2-e-u3",
          "unitNumber": 3,
          "name": "Unit 3: Commands, Instructions, and Requests",
          "description": "Classroom Commands, Instructions, Five Golden Rules and Making Requests (Library & Signs)",
          "pageRange": "pp. 31-35",
          "lessons": [
            {
              "id": "c2-e-u3-l1",
              "name": "Lesson 1: Classroom Commands",
              "page": "pp. 31-32",
              "description": "Raise your hand, sit down, stand up, clean the board, be quiet (Noboni, Abeer, Monali)"
            },
            {
              "id": "c2-e-u3-l2",
              "name": "Lessons 2-3: Instructions & Making Requests",
              "page": "pp. 33-35",
              "description": "Five golden rules (try hard, listen, share, care, be safe), borrowing an eraser (Hillol & Rita) and public signs"
            }
          ]
        },
        {
          "id": "c2-e-u4",
          "unitNumber": 4,
          "name": "Unit 4: Asking and Answering Questions",
          "description": "Good and bad habits, What do you like? (fruits/sports), and Living place",
          "pageRange": "pp. 36-41",
          "lessons": [
            {
              "id": "c2-e-u4-l1",
              "name": "Lessons 1 & 4: Good and Bad Habits",
              "page": "pp. 36-37, 40",
              "description": "Getting up early, brushing teeth, having breakfast, studying in the evening, using foot over-bridge and nail cutter (Tasin, Mahin)"
            },
            {
              "id": "c2-e-u4-l2",
              "name": "Lessons 2-3 & 5: What Do You Like? & Living Place",
              "page": "pp. 38-39, 41",
              "description": "Asking 'Do you like guavas/cricket/kabadi?' and 'Where do you live?' (a village, city, Kushtia town)"
            }
          ]
        },
        {
          "id": "c2-e-u5",
          "unitNumber": 5,
          "name": "Unit 5: Days of the Week",
          "description": "Seven Days (Sunday-Saturday), Rima and the Seed, How Does a Plant Grow? & Two Little Birds",
          "pageRange": "pp. 42-54",
          "lessons": [
            {
              "id": "c2-e-u5-l1",
              "name": "Lessons 1-3: Days & Seven Days in a Week",
              "page": "pp. 42-47",
              "description": "Learning Sunday through Saturday, 'Seven Days in a Week' rhyme, and 'What day is today?'"
            },
            {
              "id": "c2-e-u5-l2",
              "name": "Lessons 4-6: Rima and the Seed & Two Little Birds",
              "page": "pp. 48-54",
              "description": "Rima planting and watering a seed from Sunday to Saturday, and rhyme 'Two little birds'"
            }
          ]
        },
        {
          "id": "c2-e-u6",
          "unitNumber": 6,
          "name": "Unit 6: Let's Play with Sounds",
          "description": "Identifying Initial (Beginning) Sounds and Final (End) Sounds (Same or Different)",
          "pageRange": "pp. 55-62",
          "lessons": [
            {
              "id": "c2-e-u6-l1",
              "name": "Lessons 1-2: Initial (Beginning) Sounds",
              "page": "pp. 55-58",
              "description": "Beginning sounds of ant-apple, mat-man, bag-fan-top-cake and matching Same (S) / Different (D)"
            },
            {
              "id": "c2-e-u6-l2",
              "name": "Lessons 3-4: Final (End) Sounds",
              "page": "pp. 59-62",
              "description": "Ending sounds of cat-bat, fan-van, red-ball-dog-bus, road-frog-goat-coat and Same (S) / Different (D)"
            }
          ]
        },
        {
          "id": "c2-e-u7",
          "unitNumber": 7,
          "name": "Unit 7: Colours, Shapes, and Signs",
          "description": "Seven Colours of the Rainbow, Shapes (Mr. Shape), Sizes and Road Traffic Signs",
          "pageRange": "pp. 63-74",
          "lessons": [
            {
              "id": "c2-e-u7-l1",
              "name": "Lessons 1-2: Colours & Rainbow",
              "page": "pp. 63-66",
              "description": "Red, green, blue, violet, orange, yellow, indigo and rhyme 'Seven Colours Make a Rainbow'"
            },
            {
              "id": "c2-e-u7-l2",
              "name": "Lessons 3-5: Shapes, Mr. Shape & Sizes",
              "page": "pp. 67-71",
              "description": "Circle, square, triangle, rectangle, rhyme 'Mr. Shape' and tall/short, big/small, fat/thin"
            },
            {
              "id": "c2-e-u7-l3",
              "name": "Lesson 6: Road Signs & Traffic Lights",
              "page": "pp. 72-74",
              "description": "Traffic lights rhyme ('Red light, yellow light, green light') and road signs (Zebra crossing, No horn, U-Turn)"
            }
          ]
        },
        {
          "id": "c2-e-u8",
          "unitNumber": 8,
          "name": "Unit 8: My Family, Friends and I",
          "description": "Mita, her mother Rahela Khatun, father Akbar Ali, brother Kamal & Family rhyme",
          "pageRange": "pp. 75-83",
          "lessons": [
            {
              "id": "c2-e-u8-l1",
              "name": "Lessons 1-2: Myself (Mita) & My Mother",
              "page": "pp. 75-78",
              "description": "Mita (age 7, class 2) and her mother Rahela Khatun (health worker riding a motorbike)"
            },
            {
              "id": "c2-e-u8-l2",
              "name": "Lessons 3-5: My Father, My Brother & Family Rhyme",
              "page": "pp. 79-83",
              "description": "Father Akbar Ali (farmer), brother Kamal (age 10, class 5), punctuation practice and 'Family' rhyme"
            }
          ]
        },
        {
          "id": "c2-e-u9",
          "unitNumber": 9,
          "name": "Unit 9: Animals and Birds",
          "description": "Living places & food of animals and birds, domestic animals & Hey Diddle Diddle rhyme",
          "pageRange": "pp. 84-92",
          "lessons": [
            {
              "id": "c2-e-u9-l1",
              "name": "Lessons 1-2: Living Places & Food",
              "page": "pp. 84-88",
              "description": "Homes (kennel, shed, tree, hole, lair, nest, forest) and food (meat, grass, fruits, grains, insects)"
            },
            {
              "id": "c2-e-u9-l2",
              "name": "Lessons 3-4: Domestic Animals & Hey Diddle Diddle",
              "page": "pp. 89-92",
              "description": "Domestic cow and hen, Orpa's pet cat Nini and reciting 'Hey Diddle, Diddle'"
            }
          ]
        },
        {
          "id": "c2-e-u10",
          "unitNumber": 10,
          "name": "Unit 10: Story Time",
          "description": "Moral stories: 'The crow and the jar' and 'The boys and the frogs'",
          "pageRange": "pp. 93-98",
          "lessons": [
            {
              "id": "c2-e-u10-l1",
              "name": "Lesson 1: The Crow and the Jar",
              "page": "pp. 93-95",
              "description": "Thirsty crow dropping pebbles into a jar to drink water ('If there is a will, there is a way')"
            },
            {
              "id": "c2-e-u10-l2",
              "name": "Lesson 2: The Boys and the Frogs",
              "page": "pp. 96-98",
              "description": "Boys throwing stones at frogs in a pond ('What is play to one can be death to other')"
            }
          ]
        }
      ]
    },
    {
      "subjectKey": "math",
      "subjectName": "গণিত",
      "chapters": [
        {
          "id": "c2-m-u1",
          "chapterNumber": 1,
          "name": "অধ্যায় ১: সংখ্যা ও স্থানীয় মান",
          "description": "২১ থেকে ১০০ পর্যন্ত পড়া ও কথায় লেখা, ১০০০ পর্যন্ত গণনা, স্থানীয় মান, সংখ্যার তুলনা, জোড়-বিজোড়, সংখ্যা প্যাটার্ন ও ক্রমবাচক সংখ্যা (১ম–১০ম)",
          "pageRange": "পৃষ্ঠা ১-৩৯",
          "lessons": [
            {
              "id": "c2-m-u1-l1",
              "name": "সংখ্যা পড়ি ও কথায় লিখি (২১–১০০) এবং গণনা (১–১০০০)",
              "page": "পৃষ্ঠা ১-১৩",
              "description": "একুশ থেকে একশত বানান, ব্লকের সাহায্যে শত-দশ-এক গণনা ও ১০০-র দলে গণনা"
            },
            {
              "id": "c2-m-u1-l2",
              "name": "সংখ্যার তুলনা ও স্থানীয় মান (একক, দশক, শতক, হাজার)",
              "page": "পৃষ্ঠা ১৪-২৪",
              "description": "দুই, তিন ও চার অঙ্কের সংখ্যার স্থানীয় মান এবং ছোটো থেকে বড়ো ও বড়ো থেকে ছোটো ক্রম"
            },
            {
              "id": "c2-m-u1-l3",
              "name": "জোড়-বিজোড় সংখ্যা ও সংখ্যা প্যাটার্ন",
              "page": "পৃষ্ঠা ২৫-৩৩",
              "description": "১–৫০ পর্যন্ত জোড়-বিজোড় সংখ্যা শনাক্তকরণ এবং সংখ্যা বাড়ানো-কমানোর প্যাটার্ন"
            },
            {
              "id": "c2-m-u1-l4",
              "name": "ক্রমবাচক সংখ্যা (প্রথম থেকে দশম)",
              "page": "পৃষ্ঠা ৩৪-৩৯",
              "description": "বস্তু ও লাইনে অবস্থান অনুযায়ী ১ম–১০ম ক্রমবাচক সংখ্যা নির্ণয়"
            }
          ]
        },
        {
          "id": "c2-m-u2",
          "chapterNumber": 2,
          "name": "অধ্যায় ২: যোগ ও বিয়োগ",
          "description": "দুই ও তিন অঙ্কের যোগ-বিয়োগ (হাতে না রেখে ও হাতে রেখে), যোগ-বিয়োগের সম্পর্ক ও কথার অঙ্ক",
          "pageRange": "পৃষ্ঠা ৪০-৭২",
          "lessons": [
            {
              "id": "c2-m-u2-l1",
              "name": "যোগ (১), বিয়োগ (১) ও গাণিতিক সম্পর্ক",
              "page": "পৃষ্ঠা ৪০-৫৪",
              "description": "দুই অঙ্কের যোগ-বিয়োগ এবং খালি ঘর পূরণের মাধ্যমে যোগ ও বিয়োগের সম্পর্ক"
            },
            {
              "id": "c2-m-u2-l2",
              "name": "যোগ (২) — তিন অঙ্কের যোগ ও সমস্যার অঙ্ক",
              "page": "পৃষ্ঠা ৫৫-৬৩",
              "description": "হাতে না রেখে ও হাতে রেখে শতকের যোগ এবং দৈনন্দিন জীবনের কথার অঙ্ক"
            },
            {
              "id": "c2-m-u2-l3",
              "name": "বিয়োগ (২) এবং যোগ-বিয়োগ সংক্রান্ত সমস্যা",
              "page": "পৃষ্ঠা ৬৪-৭২",
              "description": "তিন অঙ্কের বিয়োগ ও একাধিক ধাপের যোগ-বিয়োগ সংক্রান্ত সমস্যা"
            }
          ]
        },
        {
          "id": "c2-m-u3",
          "chapterNumber": 3,
          "name": "অধ্যায় ৩: গুণ",
          "description": "গুণের ধারণা, ১ থেকে ১০ ও ০-এর গুণের নামতা, গুণের বিনিময় ও ২ অঙ্কের সংখ্যাকে ১ অঙ্কের সংখ্যা দিয়ে গুণ",
          "pageRange": "পৃষ্ঠা ৭৩-১০১",
          "lessons": [
            {
              "id": "c2-m-u3-l1",
              "name": "গুণের ধারণা ও ১–৫ এর গুণের নামতা",
              "page": "পৃষ্ঠা ৭৩-৮৭",
              "description": "বারবার যোগের সংক্ষিপ্ত রূপ গুণ (×) এবং ৫, ২, ৩ ও ৪-এর গুণের নামতা"
            },
            {
              "id": "c2-m-u3-l2",
              "name": "৬–১০ এবং ০-এর গুণের নামতা",
              "page": "পৃষ্ঠা ৮৮-৯৬",
              "description": "৬, ৭, ৮, ৯, ১০, ১ ও শূন্যের (০) গুণের নামতা ও ছবিভিত্তিক হিসাব"
            },
            {
              "id": "c2-m-u3-l3",
              "name": "গুণের বিনিময় ও দুই অঙ্কের সংখ্যার গুণ",
              "page": "পৃষ্ঠা ৯৭-১০১",
              "description": "সংখ্যা বিনিময় করে গুণ এবং ১২×৪, ৩৪×২ ইত্যাদি ২ অঙ্কের সংখ্যা দিয়ে গুণ"
            }
          ]
        },
        {
          "id": "c2-m-u4",
          "chapterNumber": 4,
          "name": "অধ্যায় ৪: জ্যামিতিক আকৃতি ও প্যাটার্ন",
          "description": "গোল, তিনকোনা ও চারকোনা জ্যামিতিক আকৃতি শনাক্তকরণ ও পরিবেশের প্যাটার্ন",
          "pageRange": "পৃষ্ঠা ১০২-১০৬",
          "lessons": [
            {
              "id": "c2-m-u4-l1",
              "name": "জ্যামিতিক আকৃতি (গোল, তিনকোনা ও চারকোনা)",
              "page": "পৃষ্ঠা ১০২-১০৪",
              "description": "বল-কয়েন (গোল), সমুচা-ত্রিভুজ (তিনকোনা) ও বই-ম্যাচ বাক্স (চারকোনা বা চতুর্ভুজ) চেনা"
            },
            {
              "id": "c2-m-u4-l2",
              "name": "জ্যামিতিক ও পরিবেশের প্যাটার্ন",
              "page": "পৃষ্ঠা ১০৫-১০৬",
              "description": "জেব্রা ক্রসিং, জেব্রার ডোরা, পাতা-ফুল ও ত্রিভুজ-চতুর্ভুজ আকৃতির প্যাটার্ন"
            }
          ]
        },
        {
          "id": "c2-m-u5",
          "chapterNumber": 5,
          "name": "অধ্যায় ৫: পরিমাপ",
          "description": "দৈর্ঘ্য (মিটার ও সেন্টিমিটার), ওজন (কেজি ও গ্রাম), তরলের আয়তন (লিটার) এবং সময় পরিমাপ",
          "pageRange": "পৃষ্ঠা ১০৭-১২০",
          "lessons": [
            {
              "id": "c2-m-u5-l1",
              "name": "দৈর্ঘ্য পরিমাপ (মিটার ও সেন্টিমিটার)",
              "page": "পৃষ্ঠা ১০৭-১১০",
              "description": "স্কেল দিয়ে পেন্সিল-খাতার দৈর্ঘ্য মাপা এবং ১ মিটার = ১০০ সেন্টিমিটার সম্পর্ক"
            },
            {
              "id": "c2-m-u5-l2",
              "name": "ওজন পরিমাপ (কিলোগ্রাম ও গ্রাম)",
              "page": "পৃষ্ঠা ১১১-১১৩",
              "description": "বাটখারা ও ডিজিটাল মাপনী ব্যবহার এবং ১ কেজি = ১০০০ গ্রাম হিসাব"
            },
            {
              "id": "c2-m-u5-l3",
              "name": "তরলের আয়তন পরিমাপ (লিটার)",
              "page": "পৃষ্ঠা ১১৪-১১৬",
              "description": "পাত্রের ধারণক্ষমতা তুলনা ও লিটার (L / l) এককে পানি মাপা"
            },
            {
              "id": "c2-m-u5-l4",
              "name": "সময় পরিমাপ (ঘড়ি, দিন, সপ্তাহ ও ১২ মাস)",
              "page": "পৃষ্ঠা ১১৭-১২০",
              "description": "ঘড়ির সময় বলা, ১ সপ্তাহ = ৭ দিন, ১ মাস = ৩০ দিন, বাংলা ও ইংরেজি ১২ মাস"
            }
          ]
        },
        {
          "id": "c2-m-u6",
          "chapterNumber": 6,
          "name": "অধ্যায় ৬: মুদ্রা",
          "description": "বাংলাদেশি ধাতব মুদ্রা ও কাগজের নোট, টাকার বিনিময় এবং কেনাবেচার হিসাব",
          "pageRange": "পৃষ্ঠা ১২১-১২৪",
          "lessons": [
            {
              "id": "c2-m-u6-l1",
              "name": "বাংলাদেশি মুদ্রা ও নোট পরিচিতি",
              "page": "পৃষ্ঠা ১২১-১২২",
              "description": "মুদ্রা প্রতীক ৳, ধাতব মুদ্রা (১, ২, ৫ টাকা) ও ২০০, ৫০০, ১০০০ টাকার নোট চেনা"
            },
            {
              "id": "c2-m-u6-l2",
              "name": "টাকার বিনিময় ও দৈনন্দিন হিসাব",
              "page": "পৃষ্ঠা ১২৩-১২৪",
              "description": "বিভিন্ন মানের নোট ভাঙানো (৩০, ৫০, ২০০, ১০০০ টাকা) এবং কেনাবেচার অঙ্ক"
            }
          ]
        },
        {
          "id": "c2-m-u7",
          "chapterNumber": 7,
          "name": "অধ্যায় ৭: উপাত্ত",
          "description": "বস্তু ও তথ্যের উপাত্ত সংগ্রহ এবং ট্যালি চিহ্নের সাহায্যে সারণি তৈরি",
          "pageRange": "পৃষ্ঠা ১২৫-১৩০",
          "lessons": [
            {
              "id": "c2-m-u7-l1",
              "name": "উপাত্ত সংগ্রহ ও ট্যালি চিহ্ন",
              "page": "পৃষ্ঠা ১২৫-১২৬",
              "description": "১ থেকে ৬ পর্যন্ত ট্যালি চিহ্ন দেওয়া এবং ফল ও যানবাহনের সংখ্যা গণনা"
            },
            {
              "id": "c2-m-u7-l2",
              "name": "ট্যালি সারণি তৈরি ও শ্রেণি জরিপ",
              "page": "পৃষ্ঠা ১২৭-১৩০",
              "description": "পছন্দের বিষয়, পাখি, রং ও পাতার সংখ্যা ট্যালি চিহ্নের সারণিতে সাজানো"
            }
          ]
        }
      ]
    }
  ],
  "class-3": [
    {
      "subjectKey": "bangla",
      "subjectName": "বাংলা",
      "chapters": [
        {
          "id": "c3-b-l1",
          "chapterNumber": 1,
          "name": "পাঠ ১: আমাদের কথা",
          "description": "তৃতীয় শ্রেণির প্রথম দিনে সহপাঠী তিথি, মিতু, ঝিমিত ও রাজুর আনন্দঘন পরিচয় ও কথা",
          "pageRange": "পৃষ্ঠা ১-২"
        },
        {
          "id": "c3-b-l2",
          "chapterNumber": 2,
          "name": "পাঠ ২: আমাদের পরিবার ও আমাদের প্রতিবেশী",
          "description": "রাজুর পরিবার, কৃষক বাবা, খামারি মা এবং প্রতিবেশী মিতু ও নানা পেশার মানুষ",
          "pageRange": "পৃষ্ঠা ৩-৫"
        },
        {
          "id": "c3-b-l3",
          "chapterNumber": 3,
          "name": "পাঠ ৩: ময়লার বাকসো",
          "description": "সোহেল মামু ও ভাগনি রেবার গল্পে নির্দিষ্ট ময়লার বাকসোয় আবর্জনা ফেলা ও পরিচ্ছন্নতা",
          "pageRange": "পৃষ্ঠা ৬-১১"
        },
        {
          "id": "c3-b-l4",
          "chapterNumber": 4,
          "name": "পাঠ ৪: আবার পড়ি কারচিহ্ন",
          "description": "স্বরবর্ণের সংক্ষিপ্ত রূপ কারচিহ্নের ব্যবহার ও শব্দ গঠন",
          "pageRange": "পৃষ্ঠা ১২-১৪"
        },
        {
          "id": "c3-b-l5",
          "chapterNumber": 5,
          "name": "পাঠ ৫: আবার পড়ি ফলাচিহ্ন",
          "description": "ব্যঞ্জনবর্ণের সংক্ষিপ্ত রূপ ফলাচিহ্ন ও যুক্তাক্ষরের সঠিক উচ্চারণ",
          "pageRange": "পৃষ্ঠা ১৫-১৮"
        },
        {
          "id": "c3-b-l6",
          "chapterNumber": 6,
          "name": "পাঠ ৬: দেখে বুঝে কাজ করি",
          "description": "রাস্তা ও জনস্থানের সতর্কতা চিহ্ন, ট্রাফিক বাতি এবং পরিচ্ছন্নতার নিয়ম মেনে চলা",
          "pageRange": "পৃষ্ঠা ১৯"
        },
        {
          "id": "c3-b-l7",
          "chapterNumber": 7,
          "name": "পাঠ ৭: ঘাসফড়িং আর পিঁপড়ার গল্প",
          "description": "শরতে পিঁপড়ার খাবার সঞ্চয় ও ঘাসফড়িংয়ের আলস্যের পরিণতি নিয়ে নীতিগল্প",
          "pageRange": "পৃষ্ঠা ২০-২২"
        },
        {
          "id": "c3-b-l8",
          "chapterNumber": 8,
          "name": "পাঠ ৮: আমি হব (কাজী নজরুল ইসলাম)",
          "description": "কাজী নজরুল ইসলামের শিশুতোষ কবিতা — সকাল বেলার পাখি হয়ে সবার আগে জেগে ওঠা",
          "pageRange": "পৃষ্ঠা ২৩-২৫"
        },
        {
          "id": "c3-b-l9",
          "chapterNumber": 9,
          "name": "পাঠ ৯: ব্যাঙের সাজা",
          "description": "বনের বাঘ রাজার দরবারে পিঁপড়া, মুরগি, সাপ, হরিণ, সারস, বুলবুলি ও গুজব রটানো ব্যাঙের বিচারের গল্প",
          "pageRange": "পৃষ্ঠা ২৬-৩০"
        },
        {
          "id": "c3-b-l10",
          "chapterNumber": 10,
          "name": "পাঠ ১০: বাক্য পড়ি ও লিখি",
          "description": "দৈনন্দিন কথোপকথনে প্রমিত ও সুন্দর বাক্য গঠন অনুশীলন",
          "pageRange": "পৃষ্ঠা ৩১"
        },
        {
          "id": "c3-b-l11",
          "chapterNumber": 11,
          "name": "পাঠ ১১: আনন্দের দিন",
          "description": "শ্রেণিশিক্ষক আপা ও শিক্ষার্থীদের সাথে লালবাগ কেল্লা ও জাদুঘর ভ্রমণের আনন্দময় গল্প",
          "pageRange": "পৃষ্ঠা ৩২-৩৬"
        },
        {
          "id": "c3-b-l12",
          "chapterNumber": 12,
          "name": "পাঠ ১২: বালুচরে একদিন",
          "description": "আমিনপুর গ্রামে তিথি ও হামিদ চাচার সাথে গণেশ কাকার নৌকায় বালুচর ভ্রমণ ও নাদের চাচার কুমারপাড়া",
          "pageRange": "পৃষ্ঠা ৩৭-৪১"
        },
        {
          "id": "c3-b-l13",
          "chapterNumber": 13,
          "name": "পাঠ ১৩: আমাদের গ্রাম (বন্দে আলী মিঞা)",
          "description": "কবি বন্দে আলী মিঞার সবুজ ও মমতাময় গ্রামবাংলার চিরায়ত রূপের কবিতা",
          "pageRange": "পৃষ্ঠা ৪২-৪৪"
        },
        {
          "id": "c3-b-l14",
          "chapterNumber": 14,
          "name": "পাঠ ১৪: নদীর দেশ",
          "description": "পদ্মা, মেঘনা, যমুনা, কর্ণফুলী, হালদা ও নাফসহ বাংলাদেশের নদ-নদী ও নদী রক্ষার গুরুত্ব",
          "pageRange": "পৃষ্ঠা ৪৫-৪৮"
        },
        {
          "id": "c3-b-l15",
          "chapterNumber": 15,
          "name": "পাঠ ১৫: হার-জিতের গল্প",
          "description": "নতুন ছাত্র রাশেদের ক্রাচ নিয়ে অঙ্ক দৌড়, মোরগ লড়াই এবং খেলায় অংশগ্রহণের আনন্দ",
          "pageRange": "পৃষ্ঠা ৪৯-৫৪"
        },
        {
          "id": "c3-b-l16",
          "chapterNumber": 16,
          "name": "পাঠ ১৬: হাসি (রোকনুজ্জামান খান)",
          "description": "কবি রোকনুজ্জামান খানের কবিতা — মানুষ, চাঁদ ও প্রকৃতির প্রাণখোলা হাসির ছন্দময় বর্ণনা",
          "pageRange": "পৃষ্ঠা ৫৫-৫৭"
        },
        {
          "id": "c3-b-l17",
          "chapterNumber": 17,
          "name": "পাঠ ১৭: আমাদের উৎসব",
          "description": "নববর্ষ, বৈসাবি, ঈদ, দুর্গাপূজা, বড়দিন ও বুদ্ধপূর্ণিমাসহ বাংলাদেশের প্রধান উৎসবগুলোর পরিচিতি",
          "pageRange": "পৃষ্ঠা ৫৮-৬১"
        },
        {
          "id": "c3-b-l18",
          "chapterNumber": 18,
          "name": "পাঠ ১৮: রাষ্ট্রভাষা বাংলা চাই",
          "description": "১৯৫২ সালের ২১শে ফেব্রুয়ারির ভাষা আন্দোলন, শহিদ রফিক-সালাম-বরকত-জব্বার ও মাতৃভাষা দিবস",
          "pageRange": "পৃষ্ঠা ৬২-৬৪"
        },
        {
          "id": "c3-b-l19",
          "chapterNumber": 19,
          "name": "পাঠ ১৯: আজিকার শিশু (সুফিয়া কামাল)",
          "description": "কবি সুফিয়া কামালের কবিতা — অতীত ও বর্তমান যুগের শিশুদের অগ্রগতি এবং বিশ্ব গড়ার স্বপ্ন",
          "pageRange": "পৃষ্ঠা ৬৫-৬৮"
        },
        {
          "id": "c3-b-l20",
          "chapterNumber": 20,
          "name": "পাঠ ২০: ঢাকাই মসলিন",
          "description": "ফুটি তুলা, শীতলক্ষ্যা নদীর জলবায়ু এবং সোনারগাঁয়ের বিশ্বখ্যাত ঢাকাই মসলিনের ইতিহাস ও ফিরে আসার গল্প",
          "pageRange": "পৃষ্ঠা ৬৯-৭১"
        },
        {
          "id": "c3-b-l21",
          "chapterNumber": 21,
          "name": "পাঠ ২১: হজরত আবু বকর (রা)",
          "description": "ইসলামের প্রথম খলিফা হজরত আবু বকর (রা.)-এর জীবন, হজরত বেলাল (রা.)-কে মুক্তিদান ও দায়িত্ববোধ",
          "pageRange": "পৃষ্ঠা ৭২-৭৫"
        },
        {
          "id": "c3-b-l22",
          "chapterNumber": 22,
          "name": "পাঠ ২২: আমার পণ (মদনমোহন তর্কালঙ্কার)",
          "description": "মদনমোহন তর্কালঙ্কারের কবিতা — সততা, শৃঙ্খলা, সদাচরণ ও গুরুজনকে মান্য করার অঙ্গীকার",
          "pageRange": "পৃষ্ঠা ৭৬-৭৯"
        },
        {
          "id": "c3-b-l23",
          "chapterNumber": 23,
          "name": "পাঠ ২৩: মানব জয়ের গল্প",
          "description": "তুরস্কের পাতারা গ্রামের দানশীল নিকোলাসের মানবপ্রেম, দরিদ্র ও শিশুদের সহায়তা ও নিকোলাস ডে-র কাহিনি",
          "pageRange": "পৃষ্ঠা ৮০-৮২"
        },
        {
          "id": "c3-b-l24",
          "chapterNumber": 24,
          "name": "পাঠ ২৪: তালগাছ (রবীন্দ্রনাথ ঠাকুর)",
          "description": "রবীন্দ্রনাথ ঠাকুরের কল্পনাভিত্তিক কবিতা — এক পায়ে দাঁড়ানো তালগাছ ও মাটির প্রতি মমতা",
          "pageRange": "পৃষ্ঠা ৮৩-৮৫"
        },
        {
          "id": "c3-b-l25",
          "chapterNumber": 25,
          "name": "পাঠ ২৫: রবীন্দ্রনাথ ঠাকুরের ছেলেবেলা",
          "description": "কিশোর রবীন্দ্রনাথের কুস্তি ও প্রকৃতিপ্রেম, শিক্ষক সতীনাথ দত্তের বিজ্ঞান শিক্ষা ও নোবেল পুরস্কারের কথা",
          "pageRange": "পৃষ্ঠা ৮৬-৮৮"
        },
        {
          "id": "c3-b-l26",
          "chapterNumber": 26,
          "name": "পাঠ ২৬: আদর্শ ছেলে (কুসুমকুমারী দাশ)",
          "description": "কবি কুসুমকুমারী দাশের কবিতা — কথায় নয়, কাজে ও সাহসে বড়ো হয়ে আদর্শ মানুষ হওয়ার আহ্বান",
          "pageRange": "পৃষ্ঠা ৮৯-৯১"
        },
        {
          "id": "c3-b-l27",
          "chapterNumber": 27,
          "name": "পাঠ ২৭: মুক্তিযুদ্ধে রাজারবাগ",
          "description": "রবিন ও তার ছোটো মামার পুলিশ মুক্তিযুদ্ধ জাদুঘর ভ্রমণ এবং ১৯৭১ সালের ২৫শে মার্চ রাজারবাগের প্রতিরোধ",
          "pageRange": "পৃষ্ঠা ৯২-৯৪"
        },
        {
          "id": "c3-b-l28",
          "chapterNumber": 28,
          "name": "পাঠ ২৮: নিজের মতো লিখি",
          "description": "ছবি ও সূত্র দেখে কবিতা ও বিড়ালছানার গল্প সম্পূর্ণ করা এবং নিজের ভাষায় সৃজনশীল লেখা",
          "pageRange": "পৃষ্ঠা ৯৫-৯৬"
        },
        {
          "id": "c3-b-l29",
          "chapterNumber": 29,
          "name": "পাঠ ২৯: প্রতিযোগিতায় নাম লিখি",
          "description": "কুসুমপুর সরকারি প্রাথমিক বিদ্যালয়ের সাংস্কৃতিক প্রতিযোগিতার বিজ্ঞপ্তি ও অংশগ্রহণ ফরম পূরণ",
          "pageRange": "পৃষ্ঠা ৯৭-৯৮"
        }
      ]
    },
    {
      "subjectKey": "english",
      "subjectName": "English",
      "chapters": [
        {
          "id": "c3-e-u1",
          "unitNumber": 1,
          "name": "Unit 1: Greetings, Farewells, Introductions and Numbers",
          "description": "Greetings, saying goodbye, self-introduction (Jerin at Mohonpur Government Primary School), and numbers 1–30 (in figures and words)",
          "pageRange": "pp. 1–20",
          "lessons": [
            {
              "id": "c3-e-u1-l1",
              "name": "Lesson 1: Hello (A, B, C)",
              "page": "pp. 1–2",
              "description": "Hello and greetings among friends"
            },
            {
              "id": "c3-e-u1-l2",
              "name": "Lesson 2: Talking about myself (A, B, C)",
              "page": "pp. 3–5",
              "description": "Sharing favourite game, colour, flower, and subject"
            },
            {
              "id": "c3-e-u1-l3",
              "name": "Lesson 3: Greetings (A, B, C)",
              "page": "pp. 6–7",
              "description": "Good morning, Good afternoon, Good evening"
            },
            {
              "id": "c3-e-u1-l4",
              "name": "Lesson 4: Goodbye 1 (A, B, C)",
              "page": "pp. 8–9",
              "description": "Saying goodbye politely"
            },
            {
              "id": "c3-e-u1-l5",
              "name": "Lesson 5: Goodbye 2 (A, B, C)",
              "page": "pp. 10–11",
              "description": "Goodbye song and good night phrases"
            },
            {
              "id": "c3-e-u1-l6",
              "name": "Lesson 6: Numbers 1–30 (A, B, C)",
              "page": "pp. 12–14",
              "description": "Counting, calendar dates, and writing numbers 1 to 30"
            },
            {
              "id": "c3-e-u1-l7",
              "name": "Lesson 7: Introducing myself - Jerin (A, B, C)",
              "page": "pp. 15–16",
              "description": "Jerin, 8 years old, Class 3, Mohonpur Government Primary School"
            },
            {
              "id": "c3-e-u1-l8",
              "name": "Lesson 8: Introducing someone (A, B)",
              "page": "pp. 17–18",
              "description": "Introducing classmates and friends politely"
            },
            {
              "id": "c3-e-u1-l9",
              "name": "Lesson 9: Numbers 11–20 in words (A, B, C)",
              "page": "pp. 19–20",
              "description": "Spelling numbers 11 to 20 in English words"
            }
          ]
        },
        {
          "id": "c3-e-u2",
          "unitNumber": 2,
          "name": "Unit 2: My Friends, Family and Numbers",
          "description": "Conversations with friends (Faria & Farzana, Sunil & Rahat), Sabiha's family, rhyme 'It's a Happy House', and numbers 31–70",
          "pageRange": "pp. 21–33",
          "lessons": [
            {
              "id": "c3-e-u2-l1",
              "name": "Lesson 1: Talking with friends - Faria & Farzana",
              "page": "pp. 21–22",
              "description": "Conversations between Rishat & Sujana, Faria & Farzana"
            },
            {
              "id": "c3-e-u2-l2",
              "name": "Lesson 2: Numbers 31–50 (A, B, C, D, E)",
              "page": "pp. 23–25",
              "description": "Counting and writing numbers 31 to 50"
            },
            {
              "id": "c3-e-u2-l3",
              "name": "Lesson 3: My family - Sabiha's family",
              "page": "pp. 26–27",
              "description": "Sabiha (Class 3), teacher father Mr. Aminul Islam, banker mother Mrs. Afroza Begum, 1-year-old brother"
            },
            {
              "id": "c3-e-u2-l4",
              "name": "Lesson 4: Rhyme: It's a Happy House",
              "page": "p. 28",
              "description": "Rhyme naming house parts (window, door, roof, floor)"
            },
            {
              "id": "c3-e-u2-l5",
              "name": "Lesson 5: My friend - Sunil & Rahat",
              "page": "pp. 29–30",
              "description": "Sunil and best friend Rahat (8 years old), good at English, playing football"
            },
            {
              "id": "c3-e-u2-l6",
              "name": "Lesson 6: Numbers 51–70 (A–F)",
              "page": "pp. 31–33",
              "description": "Counting, even and odd numbers from 51 to 70"
            }
          ]
        },
        {
          "id": "c3-e-u3",
          "unitNumber": 3,
          "name": "Unit 3: Commands, Instructions, Requests and Numbers",
          "description": "Drill & classroom commands, making a simple paper kite with A4 paper, rhyme 'Hello Hello', using a thermometer, school library card Dos/Don'ts, polite requests, and numbers 71–90",
          "pageRange": "pp. 34–47",
          "lessons": [
            {
              "id": "c3-e-u3-l1",
              "name": "Lesson 1: Simple commands (A–E)",
              "page": "pp. 34–37",
              "description": "Drill commands, attention position, breathing exercise"
            },
            {
              "id": "c3-e-u3-l2",
              "name": "Lesson 2: Following instructions - Making a simple kite",
              "page": "pp. 38–39",
              "description": "Steps to make a kite with A4 paper, staple, hole punch, and string"
            },
            {
              "id": "c3-e-u3-l3",
              "name": "Lesson 3: Rhyme: Hello Hello",
              "page": "pp. 40–41",
              "description": "Action greeting rhyme (clap hands, stretch up, touch toes, turn around) & Can you... please?"
            },
            {
              "id": "c3-e-u3-l4",
              "name": "Lesson 4: Thermometer & School Library Card",
              "page": "pp. 42–43",
              "description": "Using a simple thermometer and school library card Dos & Don'ts"
            },
            {
              "id": "c3-e-u3-l5",
              "name": "Lesson 5: Making requests and responding properly",
              "page": "pp. 44–45",
              "description": "Can I borrow... please? Could you...? Sure / Of course"
            },
            {
              "id": "c3-e-u3-l6",
              "name": "Lesson 6: Numbers 71–90 (A–F)",
              "page": "pp. 46–47",
              "description": "Counting, missing numbers, and rearranging numbers 71 to 90"
            }
          ]
        },
        {
          "id": "c3-e-u4",
          "unitNumber": 4,
          "name": "Unit 4: Let's Play with Sounds and Numbers",
          "description": "Phonics middle vowel sounds (/æ/, /e/, /ɪ/, /i:/, /ɑː/, /ʌ/), rhyme 'Row, Row, Row Your Boat', numbers 91–100, and ordinal numbers (1st–12th) & Calendar 2026",
          "pageRange": "pp. 48–64",
          "lessons": [
            {
              "id": "c3-e-u4-l1",
              "name": "Lesson 1: Middle sounds /æ/ & /e/",
              "page": "pp. 48–51",
              "description": "bag, mat, hat, cat vs pen, hen, red, net"
            },
            {
              "id": "c3-e-u4-l2",
              "name": "Lesson 2: Middle sounds /ɪ/ & /i:/",
              "page": "pp. 52–53",
              "description": "tin, pin, hill, pill vs bean, sleep, sheep, feed"
            },
            {
              "id": "c3-e-u4-l3",
              "name": "Lesson 3: Rhyme: Row, Row, Row Your Boat",
              "page": "pp. 54–55",
              "description": "Rowing rhyme featuring crocodile, polar bear, and lion"
            },
            {
              "id": "c3-e-u4-l4",
              "name": "Lesson 4: Middle sounds /ɑː/ & /ʌ/",
              "page": "pp. 56–58",
              "description": "cart, heart, bard, card vs cut, hut, bud, hush"
            },
            {
              "id": "c3-e-u4-l5",
              "name": "Lesson 5: Numbers 91–100 (A–F)",
              "page": "pp. 59–60",
              "description": "Counting and writing numbers 91 to 100"
            },
            {
              "id": "c3-e-u4-l6",
              "name": "Lesson 6: Ordinal numbers (1st–12th) & Calendar 2026",
              "page": "pp. 61–64",
              "description": "1st to 12th ordinals and 12 months of Calendar 2026"
            }
          ]
        },
        {
          "id": "c3-e-u5",
          "unitNumber": 5,
          "name": "Unit 5: Their Days",
          "description": "Porshi's joyful school time (Chechua Govt. Primary School, Kushtia), Rani in a wheelchair, Osman's village life, Oyshi's city life (rooftop garden & Wednesday mobile library), and rhyme 'Rain Rain Go Away'",
          "pageRange": "pp. 65–82",
          "lessons": [
            {
              "id": "c3-e-u5-l1",
              "name": "Lesson 1: Joyful school time 1 - Porshi in Kushtia",
              "page": "pp. 65–67",
              "description": "Chechua Government Primary School, cleaning groups (Padma, Meghna, Jamuna, Surma) on Thursdays"
            },
            {
              "id": "c3-e-u5-l2",
              "name": "Lesson 2: Joyful school time 2 - Rani & Porshi",
              "page": "pp. 68–71",
              "description": "Neighbours, Sunday seat plan, outside lessons in wheelchair, Thursday library books, noun/pronoun/verb"
            },
            {
              "id": "c3-e-u5-l3",
              "name": "Lesson 3: Osman's village life",
              "page": "pp. 72–75",
              "description": "Early morning routine, school, evening study, fishing with father, Friday village library"
            },
            {
              "id": "c3-e-u5-l4",
              "name": "Lesson 4: Oyshi's city life",
              "page": "pp. 76–80",
              "description": "Zebra crossing, foot overbridge, rooftop garden, Shishu Academy art class (Fri/Sat), Mobile Library (Wed)"
            },
            {
              "id": "c3-e-u5-l5",
              "name": "Lesson 5: Rhyme: Rain Rain Go Away",
              "page": "pp. 81–82",
              "description": "Family members (daddy, mommy, brother, sister, baby) wanting to play"
            }
          ]
        },
        {
          "id": "c3-e-u6",
          "unitNumber": 6,
          "name": "Unit 6: Cleanliness",
          "description": "Good habits (Nusair & Jesmin Akter), steps of washing hands properly, when to wash hands, and singular/plural nouns",
          "pageRange": "pp. 83–96",
          "lessons": [
            {
              "id": "c3-e-u6-l1",
              "name": "Lesson 1: Good habits - Nusair & Jesmin Akter",
              "page": "pp. 83–88",
              "description": "Playing in field, dirt/germs under fingernails, washing hands with soap and water; plural nouns"
            },
            {
              "id": "c3-e-u6-l2",
              "name": "Lesson 2: Steps of washing hands",
              "page": "pp. 89–92",
              "description": "Washing hands properly: clean water, soap, 20 seconds rubbing, backs/fingers/nails, clean towel"
            },
            {
              "id": "c3-e-u6-l3",
              "name": "Lesson 3: When to wash our hands",
              "page": "pp. 93–96",
              "description": "Before/after eating, after toilet, coughing/sneezing, touching pets or garbage"
            }
          ]
        },
        {
          "id": "c3-e-u7",
          "unitNumber": 7,
          "name": "Unit 7: Save Our Water",
          "description": "Shihab & Kaniz observing river water pollution, uses of water, practical water saving tips, and rhyme 'Sing a Rainbow'",
          "pageRange": "pp. 97–108",
          "lessons": [
            {
              "id": "c3-e-u7-l1",
              "name": "Lesson 1: Water pollution - Shihab & Kaniz",
              "page": "pp. 97–100",
              "description": "Walking along the river, observing rubbish, plastic bottles, polythene bags putting fish in danger"
            },
            {
              "id": "c3-e-u7-l2",
              "name": "Lesson 2: Uses of water",
              "page": "pp. 101–103",
              "description": "Oceans, rivers, rain, ponds; drinking, cooking, bathing, cleaning, farming"
            },
            {
              "id": "c3-e-u7-l3",
              "name": "Lesson 3: Saving water",
              "page": "pp. 104–106",
              "description": "Six daily water-saving tips: turning off taps, moderate soap/water, drinking full glass, careful watering"
            },
            {
              "id": "c3-e-u7-l4",
              "name": "Lesson 4: Rhyme: Sing a Rainbow",
              "page": "pp. 107–108",
              "description": "Seven rainbow colours (red, yellow, indigo, green, violet, orange, blue) and 'can' modal verb"
            }
          ]
        },
        {
          "id": "c3-e-u8",
          "unitNumber": 8,
          "name": "Unit 8: Facts and Fables",
          "description": "Aesop's fable 'The Ant and the Grasshopper', punctuation/continuous tense/negative forms, and 'Enjoying a hill festival' (Anika & Savana: Phool Biju, Mulbiju, Gajjya Pajjya)",
          "pageRange": "pp. 109–123",
          "lessons": [
            {
              "id": "c3-e-u8-l1",
              "name": "Lesson 1: The Ant and the Grasshopper",
              "page": "pp. 109–114",
              "description": "Storing ears of corn for winter vs summer singing/dancing; exclamation/question/comma punctuation"
            },
            {
              "id": "c3-e-u8-l2",
              "name": "Lesson 2: Enjoying a hill festival - Anika & Savana",
              "page": "pp. 115–123",
              "description": "Phool Biju (floating flowers), Mulbiju (spraying water), Gajjya Pajjya (cultural shows), negative sentences"
            }
          ]
        }
      ]
    },
    {
      "subjectKey": "math",
      "subjectName": "প্রাথমিক গণিত",
      "chapters": [
        {
          "id": "c3-m-u1",
          "unitNumber": 1,
          "name": "অধ্যায় ১: সংখ্যা (পৃ. ১-২০)",
          "description": "১০,০০০ পর্যন্ত সংখ্যা, স্থানীয় মান, তুলনা ও ক্রমবাচক সংখ্যা",
          "pageRange": "পৃষ্ঠা ১-২০"
        },
        {
          "id": "c3-m-u2",
          "unitNumber": 2,
          "name": "অধ্যায় ২: যোগ (পৃ. ২১-৩০)",
          "description": "হাতে রেখে চার অঙ্কের সংখ্যার যোগ ও কথার অঙ্ক",
          "pageRange": "পৃষ্ঠা ২১-৩০"
        },
        {
          "id": "c3-m-u3",
          "unitNumber": 3,
          "name": "অধ্যায় ৩: বিয়োগ (পৃ. ৩১-৩৬)",
          "description": "হাতে রেখে চার অঙ্কের সংখ্যার বিয়োগ ও কথার অঙ্ক",
          "pageRange": "পৃষ্ঠা ৩১-৩৬"
        },
        {
          "id": "c3-m-u4",
          "unitNumber": 4,
          "name": "অধ্যায় ৪: যোগ ও বিয়োগের সম্পর্ক (পৃ. ৩৭-৪১)",
          "description": "যোগ-বিয়োগের বিপরীত সম্পর্ক ও খালি ঘর পূরণ",
          "pageRange": "পৃষ্ঠা ৩৭-৪১"
        },
        {
          "id": "c3-m-u5",
          "unitNumber": 5,
          "name": "অধ্যায় ৫: গুণ (পৃ. ৪২-৬২)",
          "description": "দুই ও তিন অঙ্কের সংখ্যাকে এক/দুই অঙ্কের সংখ্যা দিয়ে গুণ",
          "pageRange": "পৃষ্ঠা ৪২-৬২"
        },
        {
          "id": "c3-m-u6",
          "unitNumber": 6,
          "name": "অধ্যায় ৬: ভাগ (পৃ. ৬৩-৭৭)",
          "description": "ভাগের ধারণা, ভাজ্য-ভাজক-ভাগফল-ভাগশেষ সম্পর্ক ও ভাগ অঙ্ক",
          "pageRange": "পৃষ্ঠা ৬৩-৭৭"
        },
        {
          "id": "c3-m-u7",
          "unitNumber": 7,
          "name": "অধ্যায় ৭: গুণ ও ভাগের সম্পর্ক (পৃ. ৭৮-৮৩)",
          "description": "গুণ ও ভাগের পারস্পরিক সম্পর্ক ও খালি ঘর পূরণ",
          "pageRange": "পৃষ্ঠা ৭৮-৮৩"
        },
        {
          "id": "c3-m-u8",
          "unitNumber": 8,
          "name": "অধ্যায় ৮: যোগ, বিয়োগ, গুণ ও ভাগসংক্রান্ত সমস্যা (পৃ. ৮৪-৯০)",
          "description": "চার প্রক্রিয়া সমন্বিত দৈনন্দিন জীবনের সমস্যার সমাধান",
          "pageRange": "পৃষ্ঠা ৮৪-৯০"
        },
        {
          "id": "c3-m-u9",
          "unitNumber": 9,
          "name": "অধ্যায় ৯: ভগ্নাংশ (পৃ. ৯১-১০৬)",
          "description": "লব, হর, সমতুল ভগ্নাংশ ও ভগ্নাংশের তুলনা, যোগ-বিয়োগ",
          "pageRange": "পৃষ্ঠা ৯১-১০৬"
        },
        {
          "id": "c3-m-u10",
          "unitNumber": 10,
          "name": "অধ্যায় ১০: বাংলাদেশি মুদ্রা (পৃ. ১০৭-১১৭)",
          "description": "টাকা ও পয়সার রূপান্তর, যোগ ও বিয়োগ",
          "pageRange": "পৃষ্ঠা ১০৭-১১৭"
        },
        {
          "id": "c3-m-u11",
          "unitNumber": 11,
          "name": "অধ্যায় ১১: পরিমাপ (পৃ. ১১৮-১৩২)",
          "description": "দৈর্ঘ্য, ওজন, তরলের আয়তন এবং সময় পরিমাপ",
          "pageRange": "পৃষ্ঠা ১১৮-১৩২"
        },
        {
          "id": "c3-m-u12",
          "unitNumber": 12,
          "name": "অধ্যায় ১২: জ্যামিতি (পৃ. ১৩৩-১৪৮)",
          "description": "বিন্দু, রেখা, রেখাংশ, রশ্মি, কোণ, ত্রিভুজ ও চতুর্ভুজ",
          "pageRange": "পৃষ্ঠা ১৩৩-১৪৮"
        },
        {
          "id": "c3-m-u13",
          "unitNumber": 13,
          "name": "অধ্যায় ১৩: উপাত্ত সংগ্রহ ও বিন্যস্তকরণ (পৃ. ১৪৯-১৫৬)",
          "description": "উপাত্ত সংগ্রহ, ট্যালি চিহ্ন ও চিত্রলেখ",
          "pageRange": "পৃষ্ঠা ১৪৯-১৫৬"
        }
      ]
    },
    {
      "subjectKey": "science",
      "subjectName": "প্রাথমিক বিজ্ঞান",
      "chapters": [
        {
          "id": "c3-s-ch1",
          "chapterNumber": 1,
          "name": "অধ্যায় ১: উদ্ভিদ পরিচিতি (পৃ. ১-১০)",
          "description": "উদ্ভিদের প্রধান অংশ (মূল, কাণ্ড ও পাতা), সপুষ্পক ও অপুষ্পক উদ্ভিদ এবং কাণ্ড ও আকার অনুযায়ী শ্রেণিবিভাগ (বিরুৎ, গুল্ম, বৃক্ষ)",
          "pageRange": "পৃষ্ঠা ১-১০",
          "lessons": [
            {
              "id": "c3-s-ch1-l1",
              "name": "উদ্ভিদের বিভিন্ন অংশ ও কাজ",
              "page": "পৃষ্ঠা ১-৫",
              "description": "মূল, কাণ্ড, পাতা ও ফুলের গঠন এবং কাজ"
            },
            {
              "id": "c3-s-ch1-l2",
              "name": "উদ্ভিদের শ্রেণিবিভাগ (সপুষ্পক-অপুষ্পক ও বিরুৎ-গুল্ম-বৃক্ষ)",
              "page": "পৃষ্ঠা ৬-১০",
              "description": "ফুলের উপস্থিতি ও কাণ্ডের গঠন অনুযায়ী উদ্ভিদের প্রকারভেদ"
            }
          ]
        },
        {
          "id": "c3-s-ch2",
          "chapterNumber": 2,
          "name": "অধ্যায় ২: প্রাণী পরিচিতি (পৃ. ১১-২২)",
          "description": "মেরুদণ্ডী ও অমেরুদণ্ডী প্রাণী এবং মাছ, উভচর, সরীসৃপ, পাখি ও স্তন্যপায়ী প্রাণীর বৈশিষ্ট্য",
          "pageRange": "পৃষ্ঠা ১১-২২",
          "lessons": [
            {
              "id": "c3-s-ch2-l1",
              "name": "মেরুদণ্ডী ও অমেরুদণ্ডী প্রাণী",
              "page": "পৃষ্ঠা ১১-১৫",
              "description": "শিরদাঁড়ার ভিত্তিতে প্রাণীর বিভাজন ও পতঙ্গ পরিচিতি"
            },
            {
              "id": "c3-s-ch2-l2",
              "name": "মেরুদণ্ডী প্রাণীর শ্রেণিবিভাগ",
              "page": "পৃষ্ঠা ১৬-২২",
              "description": "মাছ, উভচর, সরীসৃপ, পাখি ও স্তন্যপায়ী প্রাণীর বৈশিষ্ট্য ও আবাস"
            }
          ]
        },
        {
          "id": "c3-s-ch3",
          "chapterNumber": 3,
          "name": "অধ্যায় ৩: সুস্বাস্থ্যের জন্য খাদ্য (পৃ. ২৩-৩৮)",
          "description": "খাদ্যের উৎস ও পুষ্টি উপাদান, মৌসুমি ফল ও সবজি, সুষম খাদ্য এবং নিরাপদ খাদ্য ও পানীয়",
          "pageRange": "পৃষ্ঠা ২৩-৩৮",
          "lessons": [
            {
              "id": "c3-s-ch3-l1",
              "name": "খাদ্যের উৎস, মৌসুমি ফল ও সবজি",
              "page": "পৃষ্ঠা ২৩-২৯",
              "description": "উদ্ভিজ্জ ও প্রাণিজ খাদ্য এবং গ্রীষ্ম, শীত ও বারোমাসি ফল-সবজি"
            },
            {
              "id": "c3-s-ch3-l2",
              "name": "পুষ্টি উপাদান, সুষম ও নিরাপদ খাদ্য",
              "page": "পৃষ্ঠা ৩০-৩৮",
              "description": "শর্করা, আমিষ, স্নেহ, ভিটামিন, খনিজ লবণ, পানি এবং জাঙ্ক ফুড ও নিরাপদ পানীয়"
            }
          ]
        },
        {
          "id": "c3-s-ch4",
          "chapterNumber": 4,
          "name": "অধ্যায় ৪: পদার্থ (পৃ. ৩৯-৫৮)",
          "description": "পদার্থের বৈশিষ্ট্য (ওজন ও জায়গা দখল), কঠিন, তরল ও বায়বীয় অবস্থা এবং চুম্বক ও অচৌম্বক পদার্থ",
          "pageRange": "পৃষ্ঠা ৩৯-৫৮",
          "lessons": [
            {
              "id": "c3-s-ch4-l1",
              "name": "পদার্থের বৈশিষ্ট্য ও তিন অবস্থা",
              "page": "পৃষ্ঠা ৩৯-৪৯",
              "description": "কঠিন, তরল ও বায়বীয় পদার্থের আকার, আয়তন ও বৈশিষ্ট্য"
            },
            {
              "id": "c3-s-ch4-l2",
              "name": "চৌম্বক ও অচৌম্বক পদার্থ এবং দায়িত্বশীল ব্যবহার",
              "page": "পৃষ্ঠা ৫০-৫৮",
              "description": "চুম্বকের মেরু (আকর্ষণ-বিকর্ষণ) ও দৈনন্দিন বস্তুর দায়িত্বশীল ব্যবহার"
            }
          ]
        },
        {
          "id": "c3-s-ch5",
          "chapterNumber": 5,
          "name": "অধ্যায় ৫: শক্তি (পৃ. ৫৯-৬৮)",
          "description": "শক্তির বিভিন্ন রূপ (আলো, তাপ, শব্দ ও বিদ্যুৎ শক্তি), ব্যবহার এবং শক্তির অপচয় রোধ",
          "pageRange": "পৃষ্ঠা ৫৯-৬৮",
          "lessons": [
            {
              "id": "c3-s-ch5-l1",
              "name": "শক্তির বিভিন্ন রূপ ও উৎস",
              "page": "পৃষ্ঠা ৫৯-৬৩",
              "description": "আলো, তাপ, বিদ্যুৎ ও শব্দ শক্তির উৎস ও প্রয়োজনীয়তা"
            },
            {
              "id": "c3-s-ch5-l2",
              "name": "শক্তির ব্যবহার ও অপচয় রোধ",
              "page": "পৃষ্ঠা ৬৪-৬৮",
              "description": "দৈনন্দিন জীবনে শক্তি সাশ্রয়ের উপায়"
            }
          ]
        },
        {
          "id": "c3-s-ch6",
          "chapterNumber": 6,
          "name": "অধ্যায় ৬: বস্তুর উপর বলের প্রভাব (পৃ. ৬৯-৭৯)",
          "description": "ধাক্কা ও টান (স্পর্শ ও অস্পর্শ বল), মহাকর্ষ বল এবং বল প্রয়োগে গতি ও আকৃতির পরিবর্তন",
          "pageRange": "পৃষ্ঠা ৬৯-৭৯",
          "lessons": [
            {
              "id": "c3-s-ch6-l1",
              "name": "বল কী ও বলের প্রকারভেদ",
              "page": "পৃষ্ঠা ৬৯-৭৩",
              "description": "টান, ধাক্কা, স্পর্শ বল, চৌম্বক ও মহাকর্ষ বল"
            },
            {
              "id": "c3-s-ch6-l2",
              "name": "গতি ও আকৃতি পরিবর্তনে বলের প্রভাব",
              "page": "পৃষ্ঠা ৭৪-৭৯",
              "description": "স্থির বস্তুকে গতিশীল করা, দিক ও আকৃতি পরিবর্তন"
            }
          ]
        },
        {
          "id": "c3-s-ch7",
          "chapterNumber": 7,
          "name": "অধ্যায় ৭: পানি (পৃ. ৮০-৯৪)",
          "description": "পানির প্রাকৃতিক ও মানুষের তৈরি উৎস, স্বাদু ও লবণাক্ত পানি, নিরাপদ-অনিরাপদ পানি এবং পানির অপচয় রোধ",
          "pageRange": "পৃষ্ঠা ৮০-৯৪",
          "lessons": [
            {
              "id": "c3-s-ch7-l1",
              "name": "পানির উৎস ও শ্রেণিবিভাগ",
              "page": "পৃষ্ঠা ৮০-৮৬",
              "description": "প্রাকৃতিক ও মানবসৃষ্ট উৎস এবং স্বাদু ও লবণাক্ত পানি"
            },
            {
              "id": "c3-s-ch7-l2",
              "name": "নিরাপদ পানি, শোধন ও অপচয় রোধ",
              "page": "পৃষ্ঠা ৮৭-৯৪",
              "description": "নলকূপের সবুজ-লাল রং, পানি ফুটানো ও অপচয় রোধের উপায়"
            }
          ]
        },
        {
          "id": "c3-s-ch8",
          "chapterNumber": 8,
          "name": "অধ্যায় ৮: মাটি (পৃ. ৯৫-১১০)",
          "description": "মাটির উপাদান, বেলে, দোআঁশ ও এঁটেল মাটির বৈশিষ্ট্য, পানি ধারণক্ষমতা এবং মাটি ও ফসলের সম্পর্ক",
          "pageRange": "পৃষ্ঠা ৯৫-১১০",
          "lessons": [
            {
              "id": "c3-s-ch8-l1",
              "name": "মাটির উপাদান ও তিন প্রকার মাটির বৈশিষ্ট্য",
              "page": "পৃষ্ঠা ৯৫-১০০",
              "description": "নুড়িপাথর, বালু, কাদা, পানি, হিউমাস ও বেলে-দোআঁশ-এঁটেল মাটি"
            },
            {
              "id": "c3-s-ch8-l2",
              "name": "মাটির পানি ধারণক্ষমতা, ফসল ও গুরুত্ব",
              "page": "পৃষ্ঠা ১০১-১১০",
              "description": "বিভিন্ন মাটিতে ফসল উৎপাদন ও মৃৎশিল্প-নির্মাণে মাটির ব্যবহার"
            }
          ]
        },
        {
          "id": "c3-s-ch9",
          "chapterNumber": 9,
          "name": "অধ্যায় ৯: জীবনের জন্য সূর্য (পৃ. ১১১-১২১)",
          "description": "আলো ও তাপের উৎস হিসেবে সূর্য, ছায়ার সৃষ্টি ও সূর্যঘড়ি, এবং উদ্ভিদ ও প্রাণীর বেঁচে থাকায় সূর্যের গুরুত্ব",
          "pageRange": "পৃষ্ঠা ১১১-১২১",
          "lessons": [
            {
              "id": "c3-s-ch9-l1",
              "name": "সূর্যের আলো, তাপ ও ছায়া",
              "page": "পৃষ্ঠা ১১১-১১৬",
              "description": "আলোর সরলপথে চলা, ছায়ার দৈর্ঘ্য ও সূর্যঘড়ি"
            },
            {
              "id": "c3-s-ch9-l2",
              "name": "জীবনের জন্য সূর্যের প্রয়োজনীয়তা",
              "page": "পৃষ্ঠা ১১৭-১২১",
              "description": "উদ্ভিদের খাদ্য তৈরি, ভূপৃষ্ঠ উষ্ণ রাখা ও ভিটামিন ডি"
            }
          ]
        },
        {
          "id": "c3-s-ch10",
          "chapterNumber": 10,
          "name": "অধ্যায় ১০: প্রযুক্তির সঙ্গে পরিচয় (পৃ. ১২২-১৩২)",
          "description": "শিক্ষা, কৃষি, চিকিৎসা ও যাতায়াত প্রযুক্তি, প্রযুক্তির বিকাশ এবং প্রযুক্তির নিরাপদ ব্যবহার",
          "pageRange": "পৃষ্ঠা ১২২-১৩২",
          "lessons": [
            {
              "id": "c3-s-ch10-l1",
              "name": "দৈনন্দিন জীবনে বিভিন্ন প্রযুক্তি ও বিকাশ",
              "page": "পৃষ্ঠা ১২২-১২৭",
              "description": "শিক্ষা, কৃষি, চিকিৎসা, যাতায়াত ও যোগাযোগ প্রযুক্তির বিবর্তন"
            },
            {
              "id": "c3-s-ch10-l2",
              "name": "প্রযুক্তির নিরাপদ ব্যবহার ও সতর্কতা",
              "page": "পৃষ্ঠা ১২৮-১৩২",
              "description": "কলম, টেলিভিশন, কম্পিউটার ও যন্ত্রপাতির নিরাপদ ব্যবহার"
            }
          ]
        },
        {
          "id": "c3-s-ch11",
          "chapterNumber": 11,
          "name": "অধ্যায় ১১: তথ্য ও যোগাযোগ (পৃ. ১৩৩-১৪৪)",
          "description": "তথ্যের উৎস, তথ্য আদান-প্রদানের প্রাচীন ও আধুনিক মাধ্যম, নির্দেশনা মেনে চলা এবং তথ্যের নিরাপদ ব্যবহার",
          "pageRange": "পৃষ্ঠা ১৩৩-১৪৪",
          "lessons": [
            {
              "id": "c3-s-ch11-l1",
              "name": "তথ্যের উৎস ও যোগাযোগ মাধ্যম",
              "page": "পৃষ্ঠা ১৩৩-১৩৮",
              "description": "রেডিও, টেলিভিশন, সংবাদপত্র, বই, কবুতর ও ই-মেইল"
            },
            {
              "id": "c3-s-ch11-l2",
              "name": "তথ্যের নিরাপদ ব্যবহার ও যাচাই",
              "page": "পৃষ্ঠা ১৩৯-১৪৪",
              "description": "অভিভাবকের নির্দেশনা ও তথ্য যাচাই করে আদান-প্রদান"
            }
          ]
        }
      ]
    },
    {
      "subjectKey": "bgs",
      "subjectName": "বাংলাদেশ ও বিশ্বপরিচয়",
      "chapters": [
        {
          "id": "c3-bgs-ch1",
          "chapterNumber": 1,
          "name": "অধ্যায় ১: আমাদের পরিবেশ (পৃ. ১-১১)",
          "description": "প্রাকৃতিক ও সামাজিক পরিবেশের বৈচিত্র্য, গুরুত্ব ও পরিবেশ সংরক্ষণ",
          "pageRange": "পৃষ্ঠা ১-১১",
          "lessons": [
            {
              "id": "c3-bgs-ch1-l1",
              "name": "প্রাকৃতিক ও সামাজিক পরিবেশের বৈচিত্র্য ও গুরুত্ব",
              "page": "পৃষ্ঠা ১-৬"
            },
            {
              "id": "c3-bgs-ch1-l2",
              "name": "পরিবেশ সংরক্ষণের গুরুত্ব ও অনুশীলনী",
              "page": "পৃষ্ঠা ৭-১১"
            }
          ]
        },
        {
          "id": "c3-bgs-ch2",
          "chapterNumber": 2,
          "name": "অধ্যায় ২: আমরা সবাই মানুষ (পৃ. ১২-২০)",
          "description": "সব মানুষের সমান অধিকার, বিশেষ চাহিদাসম্পন্ন সহপাঠীর প্রতি আচরণ ও ছেলে-মেয়ে সমতা",
          "pageRange": "পৃষ্ঠা ১২-২০",
          "lessons": [
            {
              "id": "c3-bgs-ch2-l1",
              "name": "সবাই মানুষ ও পরস্পরের প্রতি শ্রদ্ধা",
              "page": "পৃষ্ঠা ১২-১৬"
            },
            {
              "id": "c3-bgs-ch2-l2",
              "name": "সমতা ও সহযোগিতামূলক আচরণ",
              "page": "পৃষ্ঠা ১৭-২০"
            }
          ]
        },
        {
          "id": "c3-bgs-ch3",
          "chapterNumber": 3,
          "name": "অধ্যায় ৩: আমাদের ইতিহাস (পৃ. ২১-৩৪)",
          "description": "১৯৫২ সালের ভাষা আন্দোলন, শহিদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস, স্বাধীনতা দিবস ও বিজয় দিবস",
          "pageRange": "পৃষ্ঠা ২১-৩৪",
          "lessons": [
            {
              "id": "c3-bgs-ch3-l1",
              "name": "ভাষা আন্দোলন ও আন্তর্জাতিক মাতৃভাষা দিবস",
              "page": "পৃষ্ঠা ২১-২৬"
            },
            {
              "id": "c3-bgs-ch3-l2",
              "name": "আমাদের স্বাধীনতা দিবস ও বিজয় দিবস",
              "page": "পৃষ্ঠা ২৭-৩৪"
            }
          ]
        },
        {
          "id": "c3-bgs-ch4",
          "chapterNumber": 4,
          "name": "অধ্যায় ৪: আমাদের সংস্কৃতি (পৃ. ৩৫-৪১)",
          "description": "বাংলাদেশের ভাষা, খাবার, পোশাক, সংগীত, নৃত্য ও উৎসব",
          "pageRange": "পৃষ্ঠা ৩৫-৪১",
          "lessons": [
            {
              "id": "c3-bgs-ch4-l1",
              "name": "আমাদের ভাষা, খাবার ও পোশাক",
              "page": "পৃষ্ঠা ৩৫-৩৭"
            },
            {
              "id": "c3-bgs-ch4-l2",
              "name": "সংগীত, নৃত্য ও উৎসব",
              "page": "পৃষ্ঠা ৩৮-৪১"
            }
          ]
        },
        {
          "id": "c3-bgs-ch5",
          "chapterNumber": 5,
          "name": "অধ্যায় ৫: মহাদেশ ও মহাসাগর (পৃ. ৪২-৫২)",
          "description": "পৃথিবীর ৭টি মহাদেশ, ৫টি মহাসাগর, মহাদেশের ভৌগোলিক বৈচিত্র্য ও এশিয়ার মানচিত্রে বাংলাদেশ",
          "pageRange": "পৃষ্ঠা ৪২-৫২",
          "lessons": [
            {
              "id": "c3-bgs-ch5-l1",
              "name": "মহাদেশ ও মহাসাগর পরিচিতি",
              "page": "পৃষ্ঠা ৪২-৪৬"
            },
            {
              "id": "c3-bgs-ch5-l2",
              "name": "মহাদেশের ভৌগোলিক বৈচিত্র্য ও বাংলাদেশ",
              "page": "পৃষ্ঠা ৪৭-৫২"
            }
          ]
        },
        {
          "id": "c3-bgs-ch6",
          "chapterNumber": 6,
          "name": "অধ্যায় ৬: পরিবার ও বিদ্যালয়ে শিশুর ভূমিকা (পৃ. ৫৩-৬১)",
          "description": "পরিবারের সদস্য ও প্রবীণদের প্রতি কর্তব্য, পরিবারের সুরক্ষা, জরুরি সেবা (৯৯৯) ও পরিচ্ছন্নতা রক্ষা",
          "pageRange": "পৃষ্ঠা ৫৩-৬১",
          "lessons": [
            {
              "id": "c3-bgs-ch6-l1",
              "name": "পরিবারের প্রতি দায়িত্ব ও পরিবারের সুরক্ষা",
              "page": "পৃষ্ঠা ৫৩-৫৮"
            },
            {
              "id": "c3-bgs-ch6-l2",
              "name": "পরিচ্ছন্নতা রক্ষায় আমি",
              "page": "পৃষ্ঠা ৫৯-৬১"
            }
          ]
        },
        {
          "id": "c3-bgs-ch7",
          "chapterNumber": 7,
          "name": "অধ্যায় ৭: শিশু অধিকার ও নিরাপত্তা (পৃ. ৬২-৭১)",
          "description": "শিশুর মৌলিক অধিকার, শিশু অধিকার অর্জনে ব্যক্তি ও সংস্থা এবং নিরাপদে পথ চলা",
          "pageRange": "পৃষ্ঠা ৬২-৭১",
          "lessons": [
            {
              "id": "c3-bgs-ch7-l1",
              "name": "শিশু অধিকার ও অধিকার রক্ষার প্রতিষ্ঠান",
              "page": "পৃষ্ঠা ৬২-৬৭"
            },
            {
              "id": "c3-bgs-ch7-l2",
              "name": "নিরাপদে পথ চলা ও ট্রাফিক নিয়ম",
              "page": "পৃষ্ঠা ৬৮-৭১"
            }
          ]
        },
        {
          "id": "c3-bgs-ch8",
          "chapterNumber": 8,
          "name": "অধ্যায় ৮: নৈতিক ও মানবিক গুণ (পৃ. ৭২-৭৭)",
          "description": "ন্যায় ও অন্যায় কাজের পরিচয়, ভালো কাজের গুরুত্ব এবং প্রতিদিন অনুশীলনযোগ্য মানবিক গুণ",
          "pageRange": "পৃষ্ঠা ৭২-৭৭",
          "lessons": [
            {
              "id": "c3-bgs-ch8-l1",
              "name": "ন্যায় ও অন্যায় কাজ এবং ভালো কাজের গুরুত্ব",
              "page": "পৃষ্ঠা ৭২-৭৭"
            }
          ]
        },
        {
          "id": "c3-bgs-ch9",
          "chapterNumber": 9,
          "name": "অধ্যায় ৯: আমাদের দেশ (পৃ. ৭৮-৮৯)",
          "description": "বাংলাদেশের মানচিত্র, কৃষিজাত ও শিল্পজাত পণ্য এবং জনসংখ্যা ও মানবসম্পদ",
          "pageRange": "পৃষ্ঠা ৭৮-৮৯",
          "lessons": [
            {
              "id": "c3-bgs-ch9-l1",
              "name": "বাংলাদেশের মানচিত্র ও সীমানা",
              "page": "পৃষ্ঠা ৭৮-৮০"
            },
            {
              "id": "c3-bgs-ch9-l2",
              "name": "বাংলাদেশের কৃষিজাত ও শিল্পজাত পণ্য এবং মানবসম্পদ",
              "page": "পৃষ্ঠা ৮১-৮৯"
            }
          ]
        },
        {
          "id": "c3-bgs-ch10",
          "chapterNumber": 10,
          "name": "অধ্যায় ১০: বিভিন্ন পেশা (পৃ. ৯০-৯৯)",
          "description": "উৎপাদন, তৈরি ও সেবামূলক পেশার মানুষের কাজ ও পেশার মর্যাদা",
          "pageRange": "পৃষ্ঠা ৯০-৯৯",
          "lessons": [
            {
              "id": "c3-bgs-ch10-l1",
              "name": "যাঁরা উৎপাদন করেন ও যাঁরা তৈরি করেন",
              "page": "পৃষ্ঠা ৯০-৯৫"
            },
            {
              "id": "c3-bgs-ch10-l2",
              "name": "যাঁরা সেবা দেন ও পেশাজীবীর মর্যাদা",
              "page": "পৃষ্ঠা ৯৬-৯৯"
            }
          ]
        },
        {
          "id": "c3-bgs-ch11",
          "chapterNumber": 11,
          "name": "অধ্যায় ১১: টাকার ব্যবহার (পৃ. ১০০-১০৪)",
          "description": "দৈনন্দিন জীবনে টাকার ব্যবহার, প্রয়োজন বুঝে ব্যয়, অপচয় রোধ ও সঞ্চয়ের অভ্যাস",
          "pageRange": "পৃষ্ঠা ১০০-১০৪",
          "lessons": [
            {
              "id": "c3-bgs-ch11-l1",
              "name": "টাকার ব্যবহার ও সঞ্চয়",
              "page": "পৃষ্ঠা ১০০-১০৪"
            }
          ]
        },
        {
          "id": "c3-bgs-ch12",
          "chapterNumber": 12,
          "name": "অধ্যায় ১২: জরুরি পরিস্থিতি মোকাবিলা (পৃ. ১০৫-১১১)",
          "description": "অগ্নিকাণ্ড, বন্যা ও ভূমিকম্পের কারণ, ক্ষয়ক্ষতি ও দুর্যোগ মোকাবিলায় করণীয়",
          "pageRange": "পৃষ্ঠা ১০৫-১১১",
          "lessons": [
            {
              "id": "c3-bgs-ch12-l1",
              "name": "অগ্নিকাণ্ড, বন্যা ও ভূমিকম্পে সতর্কতা ও করণীয়",
              "page": "পৃষ্ঠা ১০৫-১১১"
            }
          ]
        }
      ]
    },
    {
      "subjectKey": "islamic",
      "subjectName": "ইসলাম ও নৈতিক শিক্ষা",
      "chapters": [
        {
          "id": "c3-isl-ch1",
          "chapterNumber": 1,
          "name": "প্রথম অধ্যায়: স্রষ্টা ও সৃষ্টি",
          "description": "মহান আল্লাহর অস্তিত্ব, ইমান ও ইসলামের পরিচয়, পবিত্রতা, সালাত, সাওম, হজ, জাকাত, সূরা ফালাক্ব ও নাস এবং কুরআন তিলাওয়াত ও আসমানি কিতাব",
          "pageRange": "পৃষ্ঠা ১-২৯",
          "lessons": [
            {
              "id": "c3-isl-ch1-l1",
              "name": "মহান আল্লাহর অস্তিত্ব, ইমান ও ইসলামের পরিচয়",
              "page": "পৃষ্ঠা ১-৭",
              "description": "সৃষ্টিজগতের শৃঙ্খলা, ইমানে মুজমাল, ইবাদত এবং ইসলামের পাঁচটি মৌলিক বিষয়"
            },
            {
              "id": "c3-isl-ch1-l2",
              "name": "পবিত্রতা, ওজু, গোসল, সালাত, সাওম, হজ ও জাকাত",
              "page": "পৃষ্ঠা ৮-১৪",
              "description": "ওজুর ৪ ফরজ, গোসলের ৩ কাজ, পাঁচ ওয়াক্ত সালাত, সানা ও রুকু-সিজদার তাসবিহ"
            },
            {
              "id": "c3-isl-ch1-l3",
              "name": "সূরা আল-ফালাক্ব, সূরা আন-নাস, কুরআন ও আসমানি কিতাব",
              "page": "পৃষ্ঠা ১৫-২৯",
              "description": "সূরা ফালাক্ব ও নাস, ২৯টি আরবি হরফ, ১৪টি নুক্তাবিহীন বর্ণ, ৩টি হরকত ও ১০৪টি আসমানি কিতাব"
            }
          ]
        },
        {
          "id": "c3-isl-ch2",
          "chapterNumber": 2,
          "name": "দ্বিতীয় অধ্যায়: রাসুল (স.) ও তাঁর সাহাবিগণের জীবনচরিত অনুসরণ",
          "description": "মহানবি হজরত মুহাম্মদ (স.) ও ইসলামের প্রথম খলিফা হজরত আবু বকর (রা.)-এর সংক্ষিপ্ত জীবনচরিত ও অনুসরণীয় আদর্শ",
          "pageRange": "পৃষ্ঠা ৩০-৩৯",
          "lessons": [
            {
              "id": "c3-isl-ch2-l1",
              "name": "মহানবি হজরত মুহাম্মদ (স.)-এর জীবনচরিত ও আদর্শ",
              "page": "পৃষ্ঠা ৩০-৩৩",
              "description": "৫৭০ খ্রিষ্টাব্দে জন্ম, আল-আমিন, হিলফুল ফুজুল, হাজরে আসওয়াদ, নারীর অধিকার ও দুধমাতা হালিমার প্রতি সম্মান"
            },
            {
              "id": "c3-isl-ch2-l2",
              "name": "হজরত আবু বকর (রা.)-এর জীবনচরিত ও আদর্শ",
              "page": "পৃষ্ঠা ৩৪-৩৯",
              "description": "ইসলামের প্রথম খলিফা, সিদ্দিক উপাধি, ইসলামের ত্রাণকর্তা ও পবিত্র কুরআন সংকলন উদ্যোগ"
            }
          ]
        },
        {
          "id": "c3-isl-ch3",
          "chapterNumber": 3,
          "name": "তৃতীয় অধ্যায়: নৈতিক ও মানবিক গুণাবলি অর্জন",
          "description": "আখলাকে হামিদা ও আখলাকে যামিমা, সহমর্মিতা, উদারতা এবং মহানবি (স.)-এর দেখানো পথে দেশপ্রেমের চর্চা",
          "pageRange": "পৃষ্ঠা ৪০-৪৯",
          "lessons": [
            {
              "id": "c3-isl-ch3-l1",
              "name": "নৈতিক ও মানবিক গুণাবলির পরিচয় ও সহমর্মিতা",
              "page": "পৃষ্ঠা ৪০-৪৩",
              "description": "আখলাকের দুই ভাগ (আখলাকে হামিদা ও যামিমা), এতিম ও দুঃখী মানুষের প্রতি সহমর্মিতা"
            },
            {
              "id": "c3-isl-ch3-l2",
              "name": "উদারতা ও দেশপ্রেম",
              "page": "পৃষ্ঠা ৪৪-৪৯",
              "description": "অন্যের প্রতি সহনশীলতা, ক্ষমা, পরোপকার এবং দেশের উন্নয়নে দায়িত্ব পালন ও দেশপ্রেম"
            }
          ]
        },
        {
          "id": "c3-isl-ch4",
          "chapterNumber": 4,
          "name": "চতুর্থ অধ্যায়: ধর্মীয় সম্প্রীতি",
          "description": "অন্য ধর্মাবলম্বীদের সঙ্গে সুসম্পর্ক, সহনশীলতা, শ্রদ্ধা ও সহযোগিতামূলক আচরণ এবং মদিনা সনদের শিক্ষা",
          "pageRange": "পৃষ্ঠা ৫০-৫৯",
          "lessons": [
            {
              "id": "c3-isl-ch4-l1",
              "name": "অন্য ধর্মাবলম্বীদের সঙ্গে সুসম্পর্ক ও সহনশীল আচরণ",
              "page": "পৃষ্ঠা ৫০-৫৪",
              "description": "ধর্মীয় সম্প্রীতি, মদিনা সনদ এবং ভিন্ন ধর্মের উপাস্যকে গালি না দেওয়ার নির্দেশনা"
            },
            {
              "id": "c3-isl-ch4-l2",
              "name": "ভিন্ন ধর্মের মানুষের প্রতি শ্রদ্ধাশীল ও সহযোগিতামূলক আচরণ",
              "page": "পৃষ্ঠা ৫৫-৫৯",
              "description": "সকল মানুষকে আদম সন্তান হিসেবে মর্যাদা দান এবং অসুস্থ ও অভাবী প্রতিবেশীর সেবা"
            }
          ]
        },
        {
          "id": "c3-isl-ch5",
          "chapterNumber": 5,
          "name": "পঞ্চম অধ্যায়: জীবজগৎ ও প্রকৃতির প্রতি ভালোবাসা",
          "description": "প্রকৃতি ও জীবজগতের সাথে মানুষের পারস্পরিক সম্পর্ক, বৃক্ষরোপণ, প্রাণীর প্রতি দয়া ও পরিবেশদূষণ রোধ",
          "pageRange": "পৃষ্ঠা ৬০-৬৮",
          "lessons": [
            {
              "id": "c3-isl-ch5-l1",
              "name": "প্রকৃতি, জীবজগৎ ও মানুষের পারস্পরিক সম্পর্ক",
              "page": "পৃষ্ঠা ৬০-৬৩",
              "description": "চন্দ্র, সূর্য, পানি, অক্সিজেন, গাছপালা ও পশুপাখির ওপর মানুষের নির্ভরশীলতা"
            },
            {
              "id": "c3-isl-ch5-l2",
              "name": "জীব ও প্রকৃতির প্রতি ভালোবাসা ও যত্নশীল আচরণ",
              "page": "পৃষ্ঠা ৬৪-৬৮",
              "description": "বৃক্ষরোপণ (সদকা), প্রাণীর প্রতি দয়া, ময়লা-আবর্জনা ও ধূমপান থেকে পরিবেশ রক্ষা"
            }
          ]
        }
      ]
    },
    {
      "subjectKey": "hindu",
      "subjectName": "হিন্দুধর্ম ও নৈতিক শিক্ষা",
      "chapters": [
        {
          "id": "c3-hin-ch1",
          "chapterNumber": 1,
          "name": "প্রথম অধ্যায়: স্রষ্টা ও সৃষ্টি এবং উপাসনা ও প্রার্থনা",
          "description": "স্রষ্টা ও সৃষ্টি, সর্বশক্তিমান ঈশ্বর, ঈশ্বরকে ভালোবাসা ও জীবসেবা এবং উপাসনা ও প্রার্থনার নিয়ম",
          "pageRange": "পৃষ্ঠা ১-১৬",
          "lessons": [
            {
              "id": "c3-hin-ch1-l1",
              "name": "স্রষ্টা ও সৃষ্টি এবং সর্বশক্তিমান ঈশ্বর",
              "page": "পৃষ্ঠা ১-৮",
              "description": "পৃথিবীর সৌন্দর্য, বিভিন্ন ভাষায় স্রষ্টার নাম (ঈশ্বর, গড, আল্লাহ, খোদা) ও সৌরজগতের নিয়ন্ত্রণ"
            },
            {
              "id": "c3-hin-ch1-l2",
              "name": "ঈশ্বরকে ভালোবাসা এবং উপাসনা ও প্রার্থনা",
              "page": "পৃষ্ঠা ৯-১৬",
              "description": "জীবে প্রেম ও ঈশ্বরসেবা, সাকার-নিরাকার উপাসনা, পদ্মাসন-সুখাসন ও প্রার্থনা সংগীত"
            }
          ]
        },
        {
          "id": "c3-hin-ch2",
          "chapterNumber": 2,
          "name": "দ্বিতীয় অধ্যায়: আদর্শ জীবনচরিত",
          "description": "ধর্মীয় ব্যক্তিত্ব স্বামী প্রণবানন্দ ও মা আনন্দময়ীর সংক্ষিপ্ত জীবনী এবং তাঁদের আদর্শ অনুসরণ",
          "pageRange": "পৃষ্ঠা ১৭-২৯",
          "lessons": [
            {
              "id": "c3-hin-ch2-l1",
              "name": "ধর্মীয় ব্যক্তিত্ব: স্বামী প্রণবানন্দ ও মা আনন্দময়ী",
              "page": "পৃষ্ঠা ১৭-২৫",
              "description": "মাদারীপুরের বাজিতপুরে স্বামী প্রণবানন্দের সেবাশ্রম ও ব্রাহ্মণবাড়িয়ার খেওড়ার মা আনন্দময়ীর সাধনা"
            },
            {
              "id": "c3-hin-ch2-l2",
              "name": "জীবনাদর্শ অনুসরণ",
              "page": "পৃষ্ঠা ২৬-২৯",
              "description": "অহিংসা, সংযম, মা-বাবা ও গুরুজনদের ভক্তি এবং সকল ধর্মের প্রতি শ্রদ্ধাশীল হওয়া"
            }
          ]
        },
        {
          "id": "c3-hin-ch3",
          "chapterNumber": 3,
          "name": "তৃতীয় অধ্যায়: নৈতিক ও মানবিক গুণাবলি",
          "description": "মানবিকতা, ভীমের বকাসুর বধ কাহিনিতে পরোপকার, মহাভারতের যুদ্ধে ন্যায়-অন্যায় এবং বিশেষ চাহিদাসম্পন্ন শিশুর প্রতি ভালোবাসা",
          "pageRange": "পৃষ্ঠা ৩০-৪৩",
          "lessons": [
            {
              "id": "c3-hin-ch3-l1",
              "name": "মানবিকতা ও পরোপকার",
              "page": "পৃষ্ঠা ৩০-৩৬",
              "description": "সততা, শ্রদ্ধাবোধ, সহমর্মিতা ও একচক্রা নগরে দ্বিতীয় পাণ্ডব ভীমের বকাসুর বধ"
            },
            {
              "id": "c3-hin-ch3-l2",
              "name": "ন্যায়-অন্যায় ও সকলের তরে সকলে আমরা",
              "page": "পৃষ্ঠা ৩৭-৪৩",
              "description": "শান্তনু-ভীষ্ম ও ধর্মযুদ্ধের শিক্ষা এবং বিশেষ চাহিদাসম্পন্ন বন্ধু শুভকে সহযোগিতা"
            }
          ]
        },
        {
          "id": "c3-hin-ch4",
          "chapterNumber": 4,
          "name": "চতুর্থ অধ্যায়: ধর্মগ্রন্থ, পূজা-পার্বণ ও ধর্মীয় উৎসব এবং শান্তিপূর্ণ সহাবস্থান",
          "description": "হিন্দুধর্মগ্রন্থ (বেদ, রামায়ণ ও মহাভারত), শিব ও দুর্গা, পূজা-পার্বণ, অন্য ধর্মের ধর্মগ্রন্থ ও শান্তিপূর্ণ সহাবস্থান",
          "pageRange": "পৃষ্ঠা ৪৪-৭০",
          "lessons": [
            {
              "id": "c3-hin-ch4-l1",
              "name": "হিন্দুধর্মগ্রন্থ, দেব-দেবী ও পূজা-পার্বণ",
              "page": "পৃষ্ঠা ৪৪-৬১",
              "description": "বাল্মীকির সপ্তকাণ্ড রামায়ণ, ব্যাসদেবের আঠারো পর্ব মহাভারত, শিব ও দুর্গা এবং দুর্গাপূজা-রথযাত্রা"
            },
            {
              "id": "c3-hin-ch4-l2",
              "name": "অন্য ধর্মাবলম্বীদের ধর্মগ্রন্থ ও শান্তিপূর্ণ সহাবস্থান",
              "page": "পৃষ্ঠা ৬২-৭০",
              "description": "পবিত্র কুরআন (আরবি), ত্রিপিটক (পালি) ও বাইবেল (হিব্রু), এবং ঈদ, বুদ্ধপূর্ণিমা ও বড়োদিনে সম্প্রীতি"
            }
          ]
        },
        {
          "id": "c3-hin-ch5",
          "chapterNumber": 5,
          "name": "পঞ্চম অধ্যায়: প্রকৃতি ও পরিবেশ এবং দেশপ্রেম",
          "description": "মানুষ, প্রকৃতি ও জীবের সম্পর্ক, প্রকৃতির বিপর্যয়, জীবসেবা, শ্রীরামচন্দ্রের দেশপ্রেম ও দেশকে ভালোবাসার করণীয়",
          "pageRange": "পৃষ্ঠা ৭১-৯১",
          "lessons": [
            {
              "id": "c3-hin-ch5-l1",
              "name": "মানুষ, প্রকৃতি ও জীব, পরিবেশের ভারসাম্য ও জীবসেবা",
              "page": "পৃষ্ঠা ৭১-৮৩",
              "description": "গাছ ও প্রাণীর উপকারিতা (ইঁদুর-চড়ুই পাখি-সাপ), বন-জলাশয় রক্ষা ও পশুপাখির যত্ন"
            },
            {
              "id": "c3-hin-ch5-l2",
              "name": "দেশপ্রেম ও এসো দেশকে ভালোবাসি",
              "page": "পৃষ্ঠা ৮৪-৯১",
              "description": "জননী জন্মভূমিশ্চ স্বর্গাদপী গরীয়সী, মুক্তিযুদ্ধ, আইন মানা ও মিতব্যয়িতা"
            }
          ]
        }
      ]
    },
    {
      "subjectKey": "buddhist",
      "subjectName": "বৌদ্ধধর্ম ও নৈতিক শিক্ষা",
      "chapters": [
        {
          "id": "c3-bud-ch1",
          "chapterNumber": 1,
          "name": "প্রথম অধ্যায়: সিদ্ধার্থ গৌতমের গৃহত্যাগ ও বুদ্ধত্ব লাভ",
          "description": "সিদ্ধার্থের চার নিমিত্ত দর্শন, ২৯ বছর বয়সে গৃহত্যাগ ও ৩৫ বছর বয়সে বুদ্ধগয়ায় বোধিলাভ",
          "pageRange": "পৃষ্ঠা ১-১০",
          "lessons": [
            {
              "id": "c3-bud-ch1-l1",
              "name": "সিদ্ধার্থের চার নিমিত্ত দর্শন ও গৃহত্যাগ",
              "page": "পৃষ্ঠা ১-৬",
              "description": "অসিত ঋষির ভবিষ্যদ্বাণী, চার নিমিত্ত (জরাগ্রস্ত বৃদ্ধ, রোগগ্রস্ত লোক, মৃতদেহ, সন্ন্যাসী) ও অনোমা নদীর তীরে গৃহত্যাগ"
            },
            {
              "id": "c3-bud-ch1-l2",
              "name": "সিদ্ধার্থ গৌতমের বুদ্ধত্ব লাভ",
              "page": "পৃষ্ঠা ৭-১০",
              "description": "ঋষি ভার্গব ও আড়াড় কালাম-রামপুত্র রুদ্রকের আশ্রম, সুজাতার পায়সান্ন গ্রহণ, মধ্যম পন্থা ও বোধিলাভ"
            }
          ]
        },
        {
          "id": "c3-bud-ch2",
          "chapterNumber": 2,
          "name": "দ্বিতীয় অধ্যায়: ত্রিপিটক পরিচয়",
          "description": "ত্রিপিটক শব্দের অর্থ এবং সূত্র পিটক, বিনয় পিটক ও অভিধর্ম পিটকের পরিচিতি",
          "pageRange": "পৃষ্ঠা ১১-১৮",
          "lessons": [
            {
              "id": "c3-bud-ch2-l1",
              "name": "ত্রিপিটক শব্দের অর্থ ও সূত্র পিটক",
              "page": "পৃষ্ঠা ১১-১৩",
              "description": "ত্রি (তিন) ও পিটক (ঝুড়ি/পাত্র), ৪৫ বছর ধর্মপ্রচার ও সূত্র পিটকের পাঁচটি নিকায়"
            },
            {
              "id": "c3-bud-ch2-l2",
              "name": "বিনয় পিটক ও অভিধর্ম পিটক",
              "page": "পৃষ্ঠা ১৪-১৮",
              "description": "বিনয়ের পাঁচটি গ্রন্থ (সুত্তবিভঙ্গ, খন্ধক, পরিবার পাঠ) ও অভিধর্মের সাতটি গ্রন্থ"
            }
          ]
        },
        {
          "id": "c3-bud-ch3",
          "chapterNumber": 3,
          "name": "তৃতীয় অধ্যায়: বন্দনা",
          "description": "বন্দনা পরিচিতি, পালি ও বাংলায় ভিক্ষু-মাতৃ-পিতৃ বন্দনা, বন্দনার নিয়মাবলি ও সুফল",
          "pageRange": "পৃষ্ঠা ১৯-২৪",
          "lessons": [
            {
              "id": "c3-bud-ch3-l1",
              "name": "বন্দনা পরিচিতি ও ভিক্ষু-মাতৃ-পিতৃ বন্দনা",
              "page": "পৃষ্ঠা ১৯-২২",
              "description": "সপ্তমহাস্থান ও ত্রিরত্ন বন্দনা, কায়-বাক্য-মন ত্রিস্বারে ক্ষমা প্রার্থনা ও মা-বাবা বন্দনা"
            },
            {
              "id": "c3-bud-ch3-l2",
              "name": "বন্দনার নিয়মাবলি ও সুফল",
              "page": "পৃষ্ঠা ২২-২৪",
              "description": "সকাল ও সন্ধ্যা দুই বেলা কুশল চিত্তে বন্দনা এবং চরিত্র সুন্দর ও মন প্রসন্ন হওয়া"
            }
          ]
        },
        {
          "id": "c3-bud-ch4",
          "chapterNumber": 4,
          "name": "চতুর্থ অধ্যায়: পঞ্চশীল",
          "description": "শীল পরিচিতি, গৃহীদের নিত্য পালনীয় পঞ্চশীল প্রার্থনা ও অনুশীলনের গুরুত্ব",
          "pageRange": "পৃষ্ঠা ২৫-৩২",
          "lessons": [
            {
              "id": "c3-bud-ch4-l1",
              "name": "শীল ও পঞ্চশীল গ্রহণের নিয়ম",
              "page": "পৃষ্ঠা ২৫-২৮",
              "description": "পঞ্চশীল, অষ্টশীল (উপোসথ), দশশীল (প্রব্রজ্যা), পাতিমোক্ষ শীল ও ত্রিশরণ সহকারে শীল প্রার্থনা"
            },
            {
              "id": "c3-bud-ch4-l2",
              "name": "পঞ্চশীলের বাংলা অর্থ ও গুরুত্ব",
              "page": "পৃষ্ঠা ২৮-৩২",
              "description": "প্রাণিহত্যা, চুরি, ব্যভিচার, মিথ্যা ও মাদকদ্রব্য থেকে বিরত থাকার পাঁচটি শীল ও মানবজীবনে সুফল"
            }
          ]
        },
        {
          "id": "c3-bud-ch5",
          "chapterNumber": 5,
          "name": "পঞ্চম অধ্যায়: সংঘদান",
          "description": "সংঘ ও সংঘদান পরিচিতি, উপকরণ, উৎসর্গ গাথা, সুফল ও মহাদুর্গতের দান কাহিনি",
          "pageRange": "পৃষ্ঠা ৩৩-৪০",
          "lessons": [
            {
              "id": "c3-bud-ch5-l1",
              "name": "সংঘদান, উপকরণ ও উৎসর্গ গাথা",
              "page": "পৃষ্ঠা ৩৩-৩৬",
              "description": "পাঁচ বা ততোধিক ভিক্ষু নিয়ে সংঘ, দানের উপকরণ ও পালি-বাংলায় সংঘদানের উৎসর্গ গাথা"
            },
            {
              "id": "c3-bud-ch5-l2",
              "name": "সংঘদানের সুফল ও দান কাহিনি",
              "page": "পৃষ্ঠা ৩৬-৪০",
              "description": "সংঘদানের অক্ষয় পুণ্যরাশি এবং কাশ্যপ বুদ্ধ ও মহাদুর্গতের উৎসাহমূলক দান কাহিনি"
            }
          ]
        },
        {
          "id": "c3-bud-ch6",
          "chapterNumber": 6,
          "name": "ষষ্ঠ অধ্যায়: আদর্শ জীবনচরিত",
          "description": "সীবলী থের, মিত্রা থেরী ও ধার্মিক উপাসিকা সুজাতার জীবনাদর্শ ও গুণাবলি",
          "pageRange": "পৃষ্ঠা ৪১-৪৮",
          "lessons": [
            {
              "id": "c3-bud-ch6-l1",
              "name": "সীবলী থের ও মিত্রা থেরী",
              "page": "পৃষ্ঠা ৪১-৪৪",
              "description": "মহালী-সুপ্রবাসার পুত্র লাভীশ্রেষ্ঠ সীবলী থের ও কপিলাবস্তুর মিত্রা থেরীর ভিক্ষুণী জীবন"
            },
            {
              "id": "c3-bud-ch6-l2",
              "name": "সুজাতা ও জীবনচরিত পাঠের সুফল",
              "page": "পৃষ্ঠা ৪৪-৪৮",
              "description": "সেনানী গ্রামের সুজাতা ও দাসী পূর্ণার পায়সান্ন দান এবং মহৎ ব্যক্তিদের আদর্শ অনুসরণ"
            }
          ]
        },
        {
          "id": "c3-bud-ch7",
          "chapterNumber": 7,
          "name": "সপ্তম অধ্যায়: পূজা ও উৎসব",
          "description": "পুষ্পপূজার নিয়ম ও উৎসর্গ গাথা, প্রধান পূর্ণিমা উৎসব ও অন্যান্য ধর্মের সাথে সম্প্রীতি",
          "pageRange": "পৃষ্ঠা ৪৯-৫৮",
          "lessons": [
            {
              "id": "c3-bud-ch7-l1",
              "name": "বৌদ্ধদের প্রধান পূজা ও পুষ্পপূজার গাথা",
              "page": "পৃষ্ঠা ৪৯-৫২",
              "description": "পুষ্পপূজা, প্রদীপ-পানীয়-আহার পূজা ও পালি-বাংলায় পুষ্পপূজার উৎসর্গ গাথা"
            },
            {
              "id": "c3-bud-ch7-l2",
              "name": "বিভিন্ন পূর্ণিমা উৎসব ও ধর্মীয় সম্প্রীতি",
              "page": "পৃষ্ঠা ৫২-৫৮",
              "description": "বৈশাখী (বেসাখ ডে), আষাঢ়ী, মধু (ভাদ্র), প্রবারণা (আশ্বিনী) ও মাঘী পূর্ণিমা এবং আন্তঃধর্মীয় সৌহার্দ্য"
            }
          ]
        },
        {
          "id": "c3-bud-ch8",
          "chapterNumber": 8,
          "name": "অষ্টম অধ্যায়: তীর্থস্থান",
          "description": "চার মহাতীর্থ ও গুরুত্বপূর্ণ বৌদ্ধ তীর্থস্থান (কপিলাবস্তু, রাজগৃহ, শ্রাবস্তী, বৈশালী) ও তীর্থদর্শনের সুফল",
          "pageRange": "পৃষ্ঠা ৫৯-৭০",
          "lessons": [
            {
              "id": "c3-bud-ch8-l1",
              "name": "তীর্থস্থান ও মহাতীর্থ পরিচিতি এবং কপিলাবস্তু-রাজগৃহ",
              "page": "পৃষ্ঠা ৫৯-৬৩",
              "description": "চার মহাতীর্থ (লুম্বিনী, বুদ্ধগয়া, সারনাথ, কুশীনগর) এবং কপিলাবস্তু ও রাজগৃহের বেনুবন-সপ্তপর্ণী গুহা"
            },
            {
              "id": "c3-bud-ch8-l2",
              "name": "শ্রাবস্তী-বৈশালী ও অন্যান্য ধর্মের তীর্থস্থান",
              "page": "পৃষ্ঠা ৬৪-৭০",
              "description": "জেতবন-পূর্বারাম বিহার, বৈশালীতে আনন্দ থের'র রতন সূত্র আবৃত্তি এবং সকল ধর্মের পবিত্র স্থানের প্রতি শ্রদ্ধা"
            }
          ]
        },
        {
          "id": "c3-bud-ch9",
          "chapterNumber": 9,
          "name": "নবম অধ্যায়: জাতকে জীব ও প্রকৃতি",
          "description": "জাতক পরিচিতি এবং গৃধ্র জাতক, মিত্রামিত্র জাতক ও বৃক্ষধর্ম জাতকের মাধ্যমে জীবপ্রেম ও প্রকৃতি রক্ষা",
          "pageRange": "পৃষ্ঠা ৭১-৮৭",
          "lessons": [
            {
              "id": "c3-bud-ch9-l1",
              "name": "জাতক পরিচিতি ও গৃধ্র জাতক",
              "page": "পৃষ্ঠা ৭১-৭৬",
              "description": "খুদ্দক নিকায়ের ৫৫০টি জাতক (বাংলায় ৫৪৭টি) ও গৃধ্রকূট পর্বতে মাতা-পিতার ভরণপোষণকারী গৃধ্রের উপদেশ"
            },
            {
              "id": "c3-bud-ch9-l2",
              "name": "মিত্রামিত্র জাতক ও বৃক্ষধর্ম জাতক",
              "page": "পৃষ্ঠা ৭৭-৮৭",
              "description": "মিত্র-অমিত্র চেনার ১৬টি লক্ষণ, শালবনে বৃক্ষদেবতাদের একতা ও রোহিণী নদীর জল মিলেমিশে ব্যবহার"
            }
          ]
        }
      ]
    },
    {
      "subjectKey": "christian",
      "subjectName": "খ্রিষ্টধর্ম ও নৈতিক শিক্ষা",
      "chapters": [
        {
          "id": "c3-chr-ch1",
          "chapterNumber": 1,
          "name": "প্রথম অধ্যায়: সিনাই পর্বতে ঈশ্বরের দশ আজ্ঞা",
          "description": "সিনাই পর্বতে মোশীর মাধ্যমে প্রদত্ত দশ আজ্ঞা, প্রথম চার আজ্ঞা, একমাত্র ঈশ্বরের পূজা-সেবা, বিশ্রামবার পালন ও পিতামাতার সম্মান",
          "pageRange": "পৃষ্ঠা ১-২০",
          "lessons": [
            {
              "id": "c3-chr-ch1-l1",
              "name": "পাঠ ১: ঈশ্বরের দশ আজ্ঞা",
              "page": "পৃষ্ঠা ৩-৫",
              "description": "সিনাই পর্বতে মোশীর নিকট ঈশ্বরের প্রদত্ত দশ আজ্ঞার তালিকা ও পরিচিতি"
            },
            {
              "id": "c3-chr-ch1-l2",
              "name": "পাঠ ২: প্রথম ও দ্বিতীয় আজ্ঞা",
              "page": "পৃষ্ঠা ৬-৮",
              "description": "একমাত্র প্রভু ঈশ্বরকে পূজা ও সেবা, প্রতিমা পূজা না করা ও ঈশ্বরের নাম অনর্থক না নেওয়া"
            },
            {
              "id": "c3-chr-ch1-l3",
              "name": "পাঠ ৩: তৃতীয় ও চতুর্থ আজ্ঞা",
              "page": "পৃষ্ঠা ৯-১১",
              "description": "বিশ্রামবার (রবিবার) শুদ্ধভাবে পালন ও পিতামাতাকে সম্মান-শ্রদ্ধা প্রদর্শন"
            },
            {
              "id": "c3-chr-ch1-l4",
              "name": "পাঠ ৪: একমাত্র ঈশ্বরের সেবা ও পূজা করা",
              "page": "পৃষ্ঠা ১২-১৪",
              "description": "সুমন, সীমা-রবিন ও শুভ্রর গল্পের মাধ্যমে দশ আজ্ঞা বা ঐশবিধান বাস্তব জীবনে পালন"
            },
            {
              "id": "c3-chr-ch1-l5",
              "name": "পাঠ ৫: বিশ্রামবার শুদ্ধভাবে পালন",
              "page": "পৃষ্ঠা ১৫-১৭",
              "description": "রবিবারে উপাসনা, প্রভুভোজে অংশগ্রহণ ও দয়ার কাজের মাধ্যমে সজল-শ্বেতার বিশ্রামবার পালন"
            },
            {
              "id": "c3-chr-ch1-l6",
              "name": "পাঠ ৬: পিতামাতাকে সম্মান প্রদর্শন",
              "page": "পৃষ্ঠা ১৮-২০",
              "description": "পিতামাতার বাধ্য থাকা এবং বাবার অসুস্থতায় সাগরের দায়িত্বশীলতা ও রোমিওর অনুপ্রেরণা"
            }
          ]
        },
        {
          "id": "c3-chr-ch2",
          "chapterNumber": 2,
          "name": "দ্বিতীয় অধ্যায়: যীশুর কর্মজীবন",
          "description": "যীশুর প্রচার কাজ, গালীল প্রদেশে শিষ্য আহ্বান ও শিক্ষাজীবন, পর্বতের অষ্টকল্যাণ বাণী, রোগমুক্তি দান, লাসারের পুনরুজ্জীবন ও অন্ধ বরতীময়ের আরোগ্য",
          "pageRange": "পৃষ্ঠা ২১-৪০",
          "lessons": [
            {
              "id": "c3-chr-ch2-l1",
              "name": "পাঠ ১: যীশুর প্রচার কাজ",
              "page": "পৃষ্ঠা ২৩-২৫",
              "description": "যিশাইয়ের বাণী অনুযায়ী দীনদরিদ্র ও বন্দি-অন্ধদের মাঝে যীশুর মুক্তির মঙ্গলবার্তা প্রচার"
            },
            {
              "id": "c3-chr-ch2-l2",
              "name": "পাঠ ২: যীশুর শিক্ষাজীবন",
              "page": "পৃষ্ঠা ২৬-২৮",
              "description": "নাসারতে কাঠমিস্ত্রির কাজ, পিতরের নৌকায় শিক্ষা দান ও ১২ জন শিষ্য মনোনয়ন"
            },
            {
              "id": "c3-chr-ch2-l3",
              "name": "পাঠ ৩: যীশুর গুরুত্বপূর্ণ শিক্ষা",
              "page": "পৃষ্ঠা ২৯-৩১",
              "description": "পর্বতের ওপর যীশুর ৮টি অষ্টকল্যাণ বাণী ও সৌরভ-সুরভীর পরিবারের দৃঢ় বিশ্বাস"
            },
            {
              "id": "c3-chr-ch2-l4",
              "name": "পাঠ ৪: পরম আরোগ্যদাতা যীশু",
              "page": "পৃষ্ঠা ৩২-৩৪",
              "description": "সিমোনের শাশুড়িকে জ্বর থেকে সুস্থ করা ও অসুস্থ সুরভীর সুস্থতা লাভ"
            },
            {
              "id": "c3-chr-ch2-l5",
              "name": "পাঠ ৫: যীশু মৃত লাসারকে জীবন দান করেন",
              "page": "পৃষ্ঠা ৩৫-৩৭",
              "description": "বেথনিয়ায় মার্থা ও মরিয়মের ভাই মৃত লাসারকে যীশুর পুনর্জীবন দান"
            },
            {
              "id": "c3-chr-ch2-l6",
              "name": "পাঠ ৬: পরিত্রাতা যীশু",
              "page": "পৃষ্ঠা ৩৮-৪০",
              "description": "জেরিখো/যিরীহো নগরের দ্বারে তিময়ের ছেলে অন্ধ বরতীময়কে দৃষ্টি ও পরিত্রাণ দান"
            }
          ]
        },
        {
          "id": "c3-chr-ch3",
          "chapterNumber": 3,
          "name": "তৃতীয় অধ্যায়: পরোপকার ও শ্রদ্ধাবোধ",
          "description": "দয়ালু শমরীয় ও সেবামূলক কাজ, ওবেদ-জেনেট-ডেভিডের পরোপকার, পবিত্র পরিবারের পারিবারিক শ্রদ্ধাবোধ, যোসেফ-ভ্রাতৃপ্রেম ও সর্বজনীন শ্রদ্ধাবোধ",
          "pageRange": "পৃষ্ঠা ৪১-৬৮",
          "lessons": [
            {
              "id": "c3-chr-ch3-l1",
              "name": "পাঠ ১: পরোপকার কী",
              "page": "পৃষ্ঠা ৪২-৪৫",
              "description": "সুমা-রুমা ও লূকের দয়ালু শমরীয়ের গল্পের মাধ্যমে প্রকৃত প্রতিবেশী ও পরোপকারের ধারণা"
            },
            {
              "id": "c3-chr-ch3-l2",
              "name": "পাঠ ২: পরোপকার হলো সেবামূলক কাজ",
              "page": "পৃষ্ঠা ৪৬-৪৮",
              "description": "ক্ষুধার্ত ও তৃষ্ণার্তদের খাদ্য-পানীয় ও অভাবী ভাইদের সেবার মাধ্যমে যীশুকেই সেবা করা"
            },
            {
              "id": "c3-chr-ch3-l3",
              "name": "পাঠ ৩: পরোপকারী হওয়া",
              "page": "পৃষ্ঠা ৪৯-৫০",
              "description": "আট বছরের ওবেদের শীতার্ত দরিদ্র পরিবারকে গরম কাপড় ও কম্বল বিতরণের দৃষ্টান্ত"
            },
            {
              "id": "c3-chr-ch3-l4",
              "name": "পাঠ ৪: পরোপকারী হতে উৎসাহিত করা",
              "page": "পৃষ্ঠা ৫১-৫২",
              "description": "বড় হয়ে নানা পেশায় মানুষের উপকার করা ও একে অপরের সহযোগিতায় এগিয়ে আসা"
            },
            {
              "id": "c3-chr-ch3-l5",
              "name": "পাঠ ৫: পরোপকারে আনন্দ",
              "page": "পৃষ্ঠা ৫৩-৫৪",
              "description": "ভিন্নভাবে সক্ষম শিশু, দাদু-ঠাকুমা ও গরিবদের সহায়তায় জেনেটের আনন্দ লাভ"
            },
            {
              "id": "c3-chr-ch3-l6",
              "name": "পাঠ ৬: পরোপকারের প্রয়োজনীয়তা ও শ্রদ্ধাবোধ",
              "page": "পৃষ্ঠা ৫৫-৫৮",
              "description": "ঝড়ে ক্ষতিগ্রস্ত ডেভিড ও ছোট বোন ফ্লোরেন্সের ঘর মেরামতে গ্রামবাসীর সহায়তা ও শ্রদ্ধাবোধ"
            },
            {
              "id": "c3-chr-ch3-l7",
              "name": "পাঠ ৭: পারিবারিক শ্রদ্ধাবোধ",
              "page": "পৃষ্ঠা ৫৯-৬০",
              "description": "বেথলেহেমে জন্ম ও নাসারতে সাধু যোসেফ, মারীয়া ও যীশুর পবিত্র পরিবারের শ্রদ্ধাবোধ"
            },
            {
              "id": "c3-chr-ch3-l8",
              "name": "পাঠ ৮: ভ্রাতৃপূর্ণ জীবন যাপনে শ্রদ্ধাবোধ",
              "page": "পৃষ্ঠা ৬১-৬৩",
              "description": "যাকোবের ১২ পুত্র, মিশরে যোসেফকে বিক্রি, ফরাও রাজার স্বপ্নের অর্থ ব্যাখ্যা ও ভাইদের ক্ষমা"
            },
            {
              "id": "c3-chr-ch3-l9",
              "name": "পাঠ ৯: বিদ্যালয়ে সকলের প্রতি শ্রদ্ধাশীলতা",
              "page": "পৃষ্ঠা ৬৪-৬৫",
              "description": "তৃতীয় শ্রেণির প্রমার মায়ের কাজে, শিক্ষক ও দরিদ্র সহপাঠীদের প্রতি বিনয়ী শ্রদ্ধাবোধ"
            },
            {
              "id": "c3-chr-ch3-l10",
              "name": "পাঠ ১০: সর্বজনীন শ্রদ্ধাবোধ",
              "page": "পৃষ্ঠা ৬৬-৬৮",
              "description": "ফিলিপীয় ২:৩-৮ অনুসারে নম্রতা, সহমর্মিতা ও সব মানুষের প্রতি যীশুর সর্বজনীন শ্রদ্ধাবোধ"
            }
          ]
        },
        {
          "id": "c3-chr-ch4",
          "chapterNumber": 4,
          "name": "চতুর্থ অধ্যায়: প্রার্থনা ও বিশ্বশান্তি",
          "description": "প্রার্থনার ধারণা ও বাইবেলের ভক্তদের প্রার্থনা, প্রভুর প্রার্থনা, খ্রীষ্টীয় মূল্যবোধ, শান্তিপূর্ণ সহাবস্থান ও বিশ্বশান্তি প্রতিষ্ঠায় ঐক্য",
          "pageRange": "পৃষ্ঠা ৬৯-৮৮",
          "lessons": [
            {
              "id": "c3-chr-ch4-l1",
              "name": "পাঠ ১: প্রার্থনার প্রাথমিক ধারণা",
              "page": "পৃষ্ঠা ৭০-৭২",
              "description": "আব্রাহাম, দানিয়েল, মোশি, দায়ূদ, হান্না ও যীশুর প্রার্থনার ধরন ও ঈশ্বরের সাথে যোগাযোগ"
            },
            {
              "id": "c3-chr-ch4-l2",
              "name": "পাঠ ২: প্রার্থনা বিষয়ে যীশুর শিক্ষা ও প্রভুর প্রার্থনা",
              "page": "পৃষ্ঠা ৭৩-৭৫",
              "description": "গোপনে নীরবে প্রার্থনা ও মথি ৬:৯-১৩ পদে যীশুর শেখানো প্রভুর প্রার্থনা"
            },
            {
              "id": "c3-chr-ch4-l3",
              "name": "পাঠ ৩: খ্রীষ্টীয় মূল্যবোধ",
              "page": "পৃষ্ঠা ৭৬-৭৭",
              "description": "ক্ষমা, দয়া, প্রেম, আশা, বিশ্বস্ততা, শত্রুকে ক্ষমা ও ত্যাগস্বীকাররূপ খ্রীষ্টীয় মূল্যবোধ"
            },
            {
              "id": "c3-chr-ch4-l4",
              "name": "পাঠ ৪: সমাজ বাস্তবতায় খ্রীষ্টীয় মূল্যবোধ",
              "page": "পৃষ্ঠা ৭৮-৭৯",
              "description": "কৈসরের কর, সকেয়র বাড়ি যাওয়া ও পাপীদের প্রতি যীশুর ক্ষমা ও মর্যাদা প্রদর্শন"
            },
            {
              "id": "c3-chr-ch4-l5",
              "name": "পাঠ ৫: শান্তিপূর্ণ সহাবস্থান",
              "page": "পৃষ্ঠা ৮০-৮১",
              "description": "পারিবারিক শান্তি, খ্রীষ্টমণ্ডলীর ঐক্য ও প্রতিবেশীকে নিজের মতো প্রেম করার শিক্ষা"
            },
            {
              "id": "c3-chr-ch4-l6",
              "name": "পাঠ ৬: ধর্মীয় সম্প্রীতিতে শান্তিপূর্ণ সহাবস্থান",
              "page": "পৃষ্ঠা ৮২-৮৪",
              "description": "খ্রীষ্ট, ইসলাম, হিন্দু ও বৌদ্ধ—বাংলাদেশের চার প্রধান ধর্মের শান্তিপূর্ণ সহাবস্থানের শিক্ষা"
            },
            {
              "id": "c3-chr-ch4-l7",
              "name": "পাঠ ৭: বিশ্বশান্তি প্রতিষ্ঠায় ধর্মীয় ঐক্য",
              "page": "পৃষ্ঠা ৮৫-৮৬",
              "description": "মিল ও একতার মাধ্যমে হিংসা-বিদ্বেষ ও রক্তপাত রোধ এবং বিশ্বশান্তি প্রতিষ্ঠায় ধর্মীয় ঐক্য"
            },
            {
              "id": "c3-chr-ch4-l8",
              "name": "পাঠ ৮: বিশ্বশান্তি প্রতিষ্ঠায় ঐক্যবদ্ধ প্রচেষ্টা",
              "page": "পৃষ্ঠা ৮৭-৮৮",
              "description": "শান্তিরাজ যীশুর শান্তি ও জাতিসংঘ, কারিতাস, ওয়ার্ল্ড ভিশন প্রভৃতি সংস্থার শান্তিপ্রচেষ্টা"
            }
          ]
        },
        {
          "id": "c3-chr-ch5",
          "chapterNumber": 5,
          "name": "পঞ্চম অধ্যায়: মানুষ, প্রকৃতি ও জীবজগৎ",
          "description": "আদিপুস্তক অনুসারে জগৎ ও জীবজগৎ সৃষ্টি, আদম ও হবা, মানুষ ও প্রকৃতির নির্ভরশীলতা, পরিবেশ বিপর্যয় ও সুরক্ষা",
          "pageRange": "পৃষ্ঠা ৮৯-১০৬",
          "lessons": [
            {
              "id": "c3-chr-ch5-l1",
              "name": "পাঠ ১: জগৎ সৃষ্টি",
              "page": "পৃষ্ঠা ৯১-৯২",
              "description": "আদিতে শূন্য ও অন্ধকার হতে আলো, দিন-রাত্রি, সাগর ও গাছপালা সৃষ্টির বিবরণ"
            },
            {
              "id": "c3-chr-ch5-l2",
              "name": "পাঠ ২: জীবজগৎ ঈশ্বরের আশীর্বাদে ধন্য হলো",
              "page": "পৃষ্ঠা ৯৩-৯৪",
              "description": "জলে মাছ-তিমি ও স্থল-আকাশের সকল প্রাণী সৃষ্টি ও বংশবৃদ্ধির আশীর্বাদ"
            },
            {
              "id": "c3-chr-ch5-l3",
              "name": "পাঠ ৩: ঈশ্বরের প্রতিমূর্তিতে সৃষ্ট সর্বোত্তম সৃষ্টি মানুষ",
              "page": "পৃষ্ঠা ৯৫-৯৭",
              "description": "নিজ সাদৃশ্যে মাটি ও প্রাণের ফুঁয়ে আদম এবং পাঁজর থেকে হবাকে সৃষ্টি ও সৃষ্টির ওপর কর্তৃত্ব"
            },
            {
              "id": "c3-chr-ch5-l4",
              "name": "পাঠ ৪: প্রকৃতি, জীবজগৎ ও মানব জীবন",
              "page": "পৃষ্ঠা ৯৮-১০০",
              "description": "বায়ু, উদ্ভিদ ও প্রাণিকুলের ওপর মানুষের বেঁচে থাকা এবং প্রকৃতির যত্ন নেওয়ার দায়িত্ব"
            },
            {
              "id": "c3-chr-ch5-l5",
              "name": "পাঠ ৫: ধ্বংসের কবলে প্রকৃতি, পরিবেশ ও জীবজগৎ",
              "page": "পৃষ্ঠা ১০১-১০৩",
              "description": "বন নিধন, বায়ু ও পানি দূষণ, বৈশ্বিক উষ্ণতা ও রোমীয় ৮:১৮-২৪ মতে প্রকৃতির আর্তনাদ"
            },
            {
              "id": "c3-chr-ch5-l6",
              "name": "পাঠ ৬: প্রকৃতি, পরিবেশ ও জীবজগতের সুরক্ষা ও যত্ন",
              "page": "পৃষ্ঠা ১০৪-১০৬",
              "description": "পোপ ফ্রান্সিসের 'তোমার প্রশংসা হোক' পত্র অনুসারে পরিচ্ছন্নতা, বৃক্ষরোপণ ও অপচয় রোধ"
            }
          ]
        }
      ]
    }
  ],
  "class-4": [
    {
      "subjectKey": "bangla",
      "subjectName": "বাংলা",
      "chapters": [
        {
          "id": "c4-b-l1",
          "chapterNumber": 1,
          "name": "পাঠ ১: রূপময় বাংলাদেশ",
          "description": "ষড়ঋতুর বাংলাদেশে প্রাকৃতিক রূপের বৈচিত্র্য ও ঋতুবৈচিত্র্য",
          "pageRange": "পৃষ্ঠা ১-৬"
        },
        {
          "id": "c4-b-l2",
          "chapterNumber": 2,
          "name": "পাঠ ২: কেমন বড়াই",
          "description": "উইঢিবিতে ঘুসি মেরে বিপদে পড়া এক বড়াই করা লোকের মজার ছড়া (হাবীবুর রহমান)",
          "pageRange": "পৃষ্ঠা ৭-১০"
        },
        {
          "id": "c4-b-l3",
          "chapterNumber": 3,
          "name": "পাঠ ৩: শুভেচ্ছা জানাই",
          "description": "নববর্ষ, ঈদ ও জন্মদিনের শুভেচ্ছা বার্তা ও চিঠি লিখন",
          "pageRange": "পৃষ্ঠা ১১-১৫"
        },
        {
          "id": "c4-b-l4",
          "chapterNumber": 4,
          "name": "পাঠ ৪: ভাষার খেলা",
          "description": "শব্দজট, ধাঁধা, বিপরীত শব্দ ও সমার্থক শব্দের ভাষাগত আনন্দ",
          "pageRange": "পৃষ্ঠা ১৬-২১"
        },
        {
          "id": "c4-b-l5",
          "chapterNumber": 5,
          "name": "পাঠ ৫: জন্মেছি এই দেশে",
          "description": "স্বদেশপ্রেম ও মাতৃভূমির প্রতি অকৃত্রিম শ্রদ্ধা",
          "pageRange": "পৃষ্ঠা ২২-২৬"
        },
        {
          "id": "c4-b-l6",
          "chapterNumber": 6,
          "name": "পাঠ ৬: দোয়েল পাখি",
          "description": "বাংলাদেশের জাতীয় পাখি দোয়েলের রূপ ও স্বভাব",
          "pageRange": "পৃষ্ঠা ২৭-৩৩"
        },
        {
          "id": "c4-b-l7",
          "chapterNumber": 7,
          "name": "পাঠ ৭: একুশের কবিতা",
          "description": "একুশে ফেব্রুয়ারি ও বাংলা ভাষার জন্য আত্মত্যাগের চেতনা",
          "pageRange": "পৃষ্ঠা ৩৪-৩৭"
        },
        {
          "id": "c4-b-l8",
          "chapterNumber": 8,
          "name": "পাঠ ৮: চিল ও বিড়াল",
          "description": "চিলের তিনটি বাচ্চা, কোকিলের গান ও চালাক বিড়ালের শিক্ষণীয় গল্প",
          "pageRange": "পৃষ্ঠা ৩৮-৪৩"
        },
        {
          "id": "c4-b-l9",
          "chapterNumber": 9,
          "name": "পাঠ ৯: বৃষ্টির ছড়া",
          "description": "বর্ষাকালের বৃষ্টি, কাশবন, মেঘ ও কেয়া ফুলের রূপ নিয়ে ফররুখ আহমদের ছড়া",
          "pageRange": "পৃষ্ঠা ৪৪-৪৭"
        },
        {
          "id": "c4-b-l10",
          "chapterNumber": 10,
          "name": "পাঠ ১০: ময়নামতি",
          "description": "কুমিল্লার ঐতিহাসিক শালবন বিহার ও প্রাচীন প্রত্নতাত্ত্বিক নিদর্শন",
          "pageRange": "পৃষ্ঠা ৪৮-৫৫"
        },
        {
          "id": "c4-b-l11",
          "chapterNumber": 11,
          "name": "পাঠ ১১: বাঘখেকো শিয়ালের ছানা",
          "description": "উপেন্দ্রকিশোর রায়চৌধুরীর জনপ্রিয় হাসির লোককাহিনী",
          "pageRange": "পৃষ্ঠা ৫৬-৬২"
        },
        {
          "id": "c4-b-l12",
          "chapterNumber": 12,
          "name": "পাঠ ১২: কাজলা দিদি (যতীন্দ্রমোহন বাগচী)",
          "description": "যতীন্দ্রমোহন বাগচীর কালজয়ী শোকাতুর ও স্নেহের কবিতা",
          "pageRange": "পৃষ্ঠা ৬৩-৬৭"
        },
        {
          "id": "c4-b-l13",
          "chapterNumber": 13,
          "name": "পাঠ ১৩: দানবীর মুহসিন",
          "description": "হাজী মুহম্মাদ মুহসিনের পরোপকার ও মানবপ্রেমের দৃষ্টান্ত",
          "pageRange": "পৃষ্ঠা ৬৮-৭২"
        },
        {
          "id": "c4-b-l14",
          "chapterNumber": 14,
          "name": "পাঠ ১৪: অমল ও দইওয়ালা (রবীন্দ্রনাথ ঠাকুর)",
          "description": "রবীন্দ্রনাথ ঠাকুরের বিখ্যাত 'ডাকঘর' নাটকের মর্মস্পর্শী দৃশ্য",
          "pageRange": "পৃষ্ঠা ৭৩-৭৮"
        },
        {
          "id": "c4-b-l15",
          "chapterNumber": 15,
          "name": "পাঠ ১৫: প্রিয় স্বাধীনতা",
          "description": "মেঘনা নদী পাড়ি দিয়ে পাড়াতলি গাঁয়ে ফিরে যাওয়া ও শৈশবের স্বাধীন আনন্দের কবিতা (শামসুর রাহমান)",
          "pageRange": "পৃষ্ঠা ৭৯-৮২"
        },
        {
          "id": "c4-b-l16",
          "chapterNumber": 16,
          "name": "পাঠ ১৬: সোনার থালা",
          "description": "সততা, নির্লোভ মানসিকতা ও পুরস্কৃত হওয়ার গল্প",
          "pageRange": "পৃষ্ঠা ৮৩-৮৮"
        },
        {
          "id": "c4-b-l17",
          "chapterNumber": 17,
          "name": "পাঠ ১৭: লিচু-চোর (কাজী নজরুল ইসলাম)",
          "description": "কাজী নজরুল ইসলামের অত্যন্ত জনপ্রিয় হাসির কবিতা",
          "pageRange": "পৃষ্ঠা ৮৯-৯৩"
        },
        {
          "id": "c4-b-l18",
          "chapterNumber": 18,
          "name": "পাঠ ১৮: মহীয়সী নারী",
          "description": "নারী শিক্ষার অগ্রদূত ও সমাজ সংস্কারকদের অবদান",
          "pageRange": "পৃষ্ঠা ৯৪-৯৮"
        },
        {
          "id": "c4-b-l19",
          "chapterNumber": 19,
          "name": "পাঠ ১৯: লাল জামা",
          "description": "২০২৪ সালের ২১শে জুলাই ছাত্র-জনতার আন্দোলন, টুকি ও তার ভাই রতনের আত্মত্যাগের গল্প",
          "pageRange": "পৃষ্ঠা ৯৯-১০৩"
        },
        {
          "id": "c4-b-l20",
          "chapterNumber": 20,
          "name": "পাঠ ২০: চারদিকে দেখি",
          "description": "পরিবেশ পর্যবেক্ষণ ও সচেতনতা",
          "pageRange": "পৃষ্ঠা ১০৪-১০৮"
        },
        {
          "id": "c4-b-l21",
          "chapterNumber": 21,
          "name": "পাঠ ২১: ভয় পেয়ো না",
          "description": "সাহস, দুর্যোগ মোকাবেলা ও উপস্থিত বুদ্ধি",
          "pageRange": "পৃষ্ঠা ১০৯-১১২"
        },
        {
          "id": "c4-b-l22",
          "chapterNumber": 22,
          "name": "পাঠ ২২: খলিফা উমর (রা)",
          "description": "দ্বিতীয় খলিফা হজরত উমর (রা)-এর ন্যায়পরায়ণতা ও জনকল্যাণমূলক শাসন",
          "pageRange": "পৃষ্ঠা ১১৩-১১৯"
        },
        {
          "id": "c4-b-l23",
          "chapterNumber": 23,
          "name": "পাঠ ২৩: পাঠাগারের সদস্য হই",
          "description": "লাইব্রেরির নিয়মকানুন, বই পড়ার আনন্দ ও সদস্য ফরম পূরণ",
          "pageRange": "পৃষ্ঠা ১২০-১২২"
        }
      ]
    },
    {
      "subjectKey": "english",
      "subjectName": "English",
      "chapters": [
        {
          "id": "c4-e-u1",
          "unitNumber": 1,
          "name": "Unit 1: Introducing One Another",
          "description": "English teacher Nasima Begum, Fariha (Safipur) & Shuvo (9 years, kites), greeting expressions by time of day",
          "pageRange": "pp. 1–3",
          "lessons": [
            {
              "id": "c4-e-u1-l1",
              "name": "Lesson 1: Self-introduction & Peer Introduction (1.1–2.2)",
              "page": "pp. 1–2",
              "description": "Nasima Begum welcoming class, Fariha & Shuvo introducing themselves and each other"
            },
            {
              "id": "c4-e-u1-l2",
              "name": "Lesson 2: Expressions for Greetings & Pairwork (3.1–4.2)",
              "page": "p. 3",
              "description": "Good morning, Good afternoon (after 2 p.m.), Good evening (after sunset)"
            }
          ]
        },
        {
          "id": "c4-e-u2",
          "unitNumber": 2,
          "name": "Unit 2: Have a Great Day",
          "description": "The Good Morning Song and closing conversation wishes (Have a great/good/nice day, Wishing you a wonderful day, Enjoy your day)",
          "pageRange": "pp. 4–5",
          "lessons": [
            {
              "id": "c4-e-u2-l1",
              "name": "Lesson 1: Good Morning Song (1.1–2.1)",
              "page": "p. 4",
              "description": "Singing 'Good morning! How are you today? I'm fine, I wish you a good day'"
            },
            {
              "id": "c4-e-u2-l2",
              "name": "Lesson 2: Closing Wishes Expressions (3.1–4.1)",
              "page": "p. 5",
              "description": "Using Have a great day, Wishing you a wonderful day, Enjoy your day"
            }
          ]
        },
        {
          "id": "c4-e-u3",
          "unitNumber": 3,
          "name": "Unit 3: My School Assembly",
          "description": "Razib at Azimia Government Primary School (Chandpur), daily morning assembly activities, and Prepositions (at, in)",
          "pageRange": "pp. 6–8",
          "lessons": [
            {
              "id": "c4-e-u3-l1",
              "name": "Lesson 1: The School Assembly Story - Razib (1.1–2.2)",
              "page": "pp. 6–7",
              "description": "Holy books, national anthem, saluting national flag, oath, and physical exercises"
            },
            {
              "id": "c4-e-u3-l2",
              "name": "Lesson 2: Prepositions at and in (3.1–4.2)",
              "page": "p. 8",
              "description": "Using 'at' for small places/exact times and 'in' for large places"
            }
          ]
        },
        {
          "id": "c4-e-u4",
          "unitNumber": 4,
          "name": "Unit 4: Enjoying Annual Sports",
          "description": "Conversation between Rahat (100-metre race, long jump) and Ripa (skipping), Short Form of Verbs, and informal wishes",
          "pageRange": "pp. 9–11",
          "lessons": [
            {
              "id": "c4-e-u4-l1",
              "name": "Lesson 1: Ripa & Rahat on Annual Sports (1.1–2.1)",
              "page": "pp. 9–10",
              "description": "100-metre race, long jump, skipping, and friendly good wishes"
            },
            {
              "id": "c4-e-u4-l2",
              "name": "Lesson 2: Short Form of Verbs & Expressions (3.1–4.1)",
              "page": "p. 11",
              "description": "I'm, How's, He's, She's, They're, I'll, we'll, we've and informal greetings"
            }
          ]
        },
        {
          "id": "c4-e-u5",
          "unitNumber": 5,
          "name": "Unit 5: The Little Doctor",
          "description": "Aliya the little doctor (height, weight, temperature, deworming tablets, vitamin capsules, first aid box), Oral Saline (within 12 hours), Articles (a, an, the), and Can/Could requests",
          "pageRange": "pp. 12–17",
          "lessons": [
            {
              "id": "c4-e-u5-l1",
              "name": "Lesson 1: Aliya the Little Doctor & Articles (1.1–4.1)",
              "page": "pp. 12–14",
              "description": "Deworming tablets after meal, safe water, first aid box, and articles a/an/the"
            },
            {
              "id": "c4-e-u5-l2",
              "name": "Lesson 2: Oral Saline & Can/Could Requests (5.1–5.3)",
              "page": "pp. 15–17",
              "description": "Making oral saline (half litre water, pinch of salt, handful gur/sugar) & polite requests"
            }
          ]
        },
        {
          "id": "c4-e-u6",
          "unitNumber": 6,
          "name": "Unit 6: Sounds and Numbers",
          "description": "Two-syllable words (mor-ning, tea-cher, ti-ger, etc.), Riad at the jute factory (550 workers, 1000 taka shoes, Best Worker Award), numbers 101–1000, and ordinals 11th–30th",
          "pageRange": "pp. 18–21",
          "lessons": [
            {
              "id": "c4-e-u6-l1",
              "name": "Lesson 1: Two-Syllable Words & Riad's Story (1.1–5.3)",
              "page": "pp. 18–19",
              "description": "Dividing words into two syllables and reading about Riad in a jute factory"
            },
            {
              "id": "c4-e-u6-l2",
              "name": "Lesson 2: Numbers 101–1000 & Ordinals 11th–30th (5.4–5.9)",
              "page": "pp. 20–21",
              "description": "Three-digit numbers in words and ordinal numbers eleventh to thirtieth"
            }
          ]
        },
        {
          "id": "c4-e-u7",
          "unitNumber": 7,
          "name": "Unit 7: Telling the Time",
          "description": "Mitu & Jerin's class and Friday cleanliness campaign schedule, Uses of a.m. and p.m., and reading analog/digital clocks",
          "pageRange": "pp. 22–26",
          "lessons": [
            {
              "id": "c4-e-u7-l1",
              "name": "Lesson 1: Mitu & Jerin Dialogue & a.m./p.m. (1.1–3.1)",
              "page": "pp. 22–24",
              "description": "9.00 a.m. Bangla, 10.00 a.m. Art and Craft, 9.00 a.m.–12.30 p.m. campaign, a.m./p.m. rules"
            },
            {
              "id": "c4-e-u7-l2",
              "name": "Lesson 2: Daily Routine & Reading Clocks (3.2–4.3)",
              "page": "pp. 25–26",
              "description": "Half past, quarter past, o'clock and digital clock reading"
            }
          ]
        },
        {
          "id": "c4-e-u8",
          "unitNumber": 8,
          "name": "Unit 8: My Family",
          "description": "Rahat & Rita (Kazipara Govt. Primary School, Rangpur), parents Mr. Rakib Ahmed & Mrs. Nasrin Ahmed, grandparents Mr. Amir Ahmed (70) & Mrs. Razia Ahmed (64), Nouns, Personal Pronouns, and Rhyme 'Happy Family'",
          "pageRange": "pp. 27–33",
          "lessons": [
            {
              "id": "c4-e-u8-l1",
              "name": "Lesson 1: Rahat's Family & Nouns (1.1–3.1.1)",
              "page": "pp. 27–30",
              "description": "Kazipara Govt. Primary School, grocery shop, Family Planning Centre, noun categories"
            },
            {
              "id": "c4-e-u8-l2",
              "name": "Lesson 2: Personal Pronouns & Happy Family Rhyme (3.2–5.2)",
              "page": "pp. 31–33",
              "description": "Subject/object pronouns and reciting 'Happy Family'"
            }
          ]
        },
        {
          "id": "c4-e-u9",
          "unitNumber": 9,
          "name": "Unit 9: Gardening",
          "description": "Rina's garden (spade, cow dung, nursery, tomatoes, onions, beans), Taslima & Monir, Countable & Uncountable Nouns, Opposite Words, and Simple Past Tense",
          "pageRange": "pp. 34–40",
          "lessons": [
            {
              "id": "c4-e-u9-l1",
              "name": "Lesson 1: Rina's Garden & Countable Nouns (1.1–3.1)",
              "page": "pp. 34–37",
              "description": "Flower & vegetable garden, singular/plural rules, uncountable nouns"
            },
            {
              "id": "c4-e-u9-l2",
              "name": "Lesson 2: Opposite Words & Simple Past Tense (3.2–4.1)",
              "page": "pp. 38–40",
              "description": "Taslima & Monir's gardens, antonyms (small/big, fast/slow), regular/irregular past tense"
            }
          ]
        },
        {
          "id": "c4-e-u10",
          "unitNumber": 10,
          "name": "Unit 10: A Letter to a Friend",
          "description": "Mamun's letter (44, Aftabnagar, Badda, Dhaka; 01 April, 2026) to Hasib Ahmed (Ramgarh, Khagrachari), parts of an informal letter, and envelope addressing",
          "pageRange": "pp. 41–45",
          "lessons": [
            {
              "id": "c4-e-u10-l1",
              "name": "Lesson 1: Mamun's Letter to Hasib (1.1–2.1)",
              "page": "pp. 41–43",
              "description": "Reading Mamun's vegetable garden letter and identifying parts of a letter"
            },
            {
              "id": "c4-e-u10-l2",
              "name": "Lesson 2: Writing a Personal Letter & Envelope (3.1–4.2)",
              "page": "pp. 44–45",
              "description": "Top-right date/address, salutation, three paragraphs, closings, and envelope format"
            }
          ]
        },
        {
          "id": "c4-e-u11",
          "unitNumber": 11,
          "name": "Unit 11: A Holiday Trip",
          "description": "Tarek's letter to Salma about visiting Gazipur Safari Park (lions, elephants, birds by fenced minibus), Present Perfect Tense, and Group Trip Plan Organiser",
          "pageRange": "pp. 46–50",
          "lessons": [
            {
              "id": "c4-e-u11-l1",
              "name": "Lesson 1: Tarek's Visit to Gazipur Safari Park (1.1–2.1)",
              "page": "pp. 46–47",
              "description": "Bangladeshi tourist spots and Tarek's Safari Park letter to Salma"
            },
            {
              "id": "c4-e-u11-l2",
              "name": "Lesson 2: Present Perfect Tense & Trip Planner (3.1–4.2)",
              "page": "pp. 48–50",
              "description": "have/has + past participle, making a group trip plan"
            }
          ]
        },
        {
          "id": "c4-e-u12",
          "unitNumber": 12,
          "name": "Unit 12: Making Friends",
          "description": "Rubel and Rajib welcoming new boy Biplob in the playground, Anika & Parvin inviting Nipa, and polite expressions for greeting, suggesting plans, agreeing, and ending conversations",
          "pageRange": "pp. 51–56",
          "lessons": [
            {
              "id": "c4-e-u12-l1",
              "name": "Lesson 1: Rubel, Rajib & Biplob Dialogue (1.1–2.2)",
              "page": "pp. 51–53",
              "description": "Welcoming a new classmate to play football, friendliness & politeness"
            },
            {
              "id": "c4-e-u12-l2",
              "name": "Lesson 2: Expressions for Requests, Agreeing & Closing (3.1–4.1)",
              "page": "pp. 54–56",
              "description": "Making plans, agreeing, polite disagreeing, and Anika-Parvin-Nipa dialogue"
            }
          ]
        },
        {
          "id": "c4-e-u13",
          "unitNumber": 13,
          "name": "Unit 13: Planning to Visit the Book Fair",
          "description": "Joseph, Rajib, Taposi & Biplob planning to visit a book fair, Sequence Words (First, Next, Then, After that, Finally), and Application Forms (Library, Junior English Olympiad, Science Club)",
          "pageRange": "pp. 57–63",
          "lessons": [
            {
              "id": "c4-e-u13-l1",
              "name": "Lesson 1: Book Fair Plan & Sequence Words (1.1–4.2)",
              "page": "pp. 57–60",
              "description": "Using First, Next, Then, After that, Finally for planned events"
            },
            {
              "id": "c4-e-u13-l2",
              "name": "Lesson 2: Filling Membership & Application Forms (5.1–5.3)",
              "page": "pp. 61–63",
              "description": "Biplob's Mirpur Library Form, Kaniz Fatema's Olympiad Form, Science Club Form"
            }
          ]
        },
        {
          "id": "c4-e-u14",
          "unitNumber": 14,
          "name": "Unit 14: Poem: Tears of the Earth",
          "description": "12-line environmental poem 'Tears of the Earth' by Abdullah Al-Mamun, vocabulary (hide, sore, fade, heavy, instead, effort), and Rhyming Words",
          "pageRange": "pp. 64–66",
          "lessons": [
            {
              "id": "c4-e-u14-l1",
              "name": "Lesson 1: Poem Reading & Vocabulary (1.1–2.3)",
              "page": "pp. 64–65",
              "description": "Reciting 'Tears of the Earth' by Abdullah Al-Mamun and word meanings"
            },
            {
              "id": "c4-e-u14-l2",
              "name": "Lesson 2: Rhyming Words & Promise to the Earth (3.1–4.3)",
              "page": "p. 66",
              "description": "Rhyming pairs (bright–daylight, pain–rain, sea–me) and Happy/Sad Earth"
            }
          ]
        },
        {
          "id": "c4-e-u15",
          "unitNumber": 15,
          "name": "Unit 15: Environment Pollution",
          "description": "Nusair and Samin walking to Armanitola Govt. Primary School along the Buriganga (water, air, and sound pollution), and Present Continuous Tense",
          "pageRange": "pp. 67–70",
          "lessons": [
            {
              "id": "c4-e-u15-l1",
              "name": "Lesson 1: Nusair & Samin Along the Buriganga (1.1–2.2)",
              "page": "pp. 67–68",
              "description": "Observing river waste, vehicle black smoke, and loud horns in old Dhaka"
            },
            {
              "id": "c4-e-u15-l2",
              "name": "Lesson 2: Present Continuous Tense & Safety Poster (3.1–4.2)",
              "page": "pp. 69–70",
              "description": "Subject + am/is/are + verb-ing and preventing environment pollution"
            }
          ]
        },
        {
          "id": "c4-e-u16",
          "unitNumber": 16,
          "name": "Unit 16: Talking with a Nepalese Boy",
          "description": "Zarin meeting Biraj Thapa at Nepal airport (1,310 mountains, Mount Everest, Kathmandu temples, 15-day Dashain festival), Adjectives, and Yes/No & Wh-Questions",
          "pageRange": "pp. 71–76",
          "lessons": [
            {
              "id": "c4-e-u16-l1",
              "name": "Lesson 1: Dialogue between Zarin and Biraj Thapa (1.1–2.2)",
              "page": "pp. 71–73",
              "description": "Learning about Nepal, Mount Everest, Kathmandu, and Dashain festival"
            },
            {
              "id": "c4-e-u16-l2",
              "name": "Lesson 2: Adjectives & Making Yes/No and Wh-Questions (3.1–4.2)",
              "page": "pp. 74–76",
              "description": "Identifying describing words and forming Yes/No vs Wh-questions"
            }
          ]
        },
        {
          "id": "c4-e-u17",
          "unitNumber": 17,
          "name": "Unit 17: The Land of Mountains",
          "description": "Nepal geography (Mount Everest climbed by Hillary & Tenzing Norgay in 1953, Phewa Lake in Pokhara, Chitwan National Park, Kathmandu), Punctuation Marks (. , ?), and Bangladesh tourist spots",
          "pageRange": "pp. 77–81",
          "lessons": [
            {
              "id": "c4-e-u17-l1",
              "name": "Lesson 1: Mountains, Lakes & Forests of Nepal (1.1–2.2)",
              "page": "pp. 77–78",
              "description": "Everest, Annapurna, Manaslu, Daulagiri, Phewa Lake, Chitwan National Park"
            },
            {
              "id": "c4-e-u17-l2",
              "name": "Lesson 2: Capital Letters, Punctuation & Bangladesh Spots (3.1–4.2)",
              "page": "pp. 79–81",
              "description": "Using capital letters, commas, full stops, question marks, and Ahsan Manzil/Cox's Bazar/Sundarbans"
            }
          ]
        },
        {
          "id": "c4-e-u18",
          "unitNumber": 18,
          "name": "Unit 18: Caring for Others",
          "description": "Abid & Neelima helping needy people, Story 'Kindness Shines' (thirsty mother, spring, dog -> silver jar, old woman -> gold jar -> diamond jar), and Past Continuous Tense",
          "pageRange": "pp. 82–91",
          "lessons": [
            {
              "id": "c4-e-u18-l1",
              "name": "Lesson 1: Abid & Neelima + Rearrange Sentences (1.1–1.3)",
              "page": "pp. 82–84",
              "description": "Collecting food/clothes, making posters, showing kindness to people in need"
            },
            {
              "id": "c4-e-u18-l2",
              "name": "Lesson 2: Story 'Kindness Shines' & Past Continuous Tense (2.1–4.1)",
              "page": "pp. 85–91",
              "description": "Silver, gold, and diamond jars story and using was/were + verb-ing"
            }
          ]
        }
      ]
    },
    {
      "subjectKey": "math",
      "subjectName": "প্রাথমিক গণিত",
      "chapters": [
        {
          "id": "c4-m-ch1",
          "chapterNumber": 1,
          "name": "অধ্যায় ১: সংখ্যা ও স্থানীয় মান",
          "description": "লক্ষ ও নিযুত পর্যন্ত সংখ্যার গণনা, আন্তর্জাতিক গণনাপদ্ধতি, স্থানীয় মান ও সম্পর্ক প্রতীক",
          "pageRange": "পৃষ্ঠা ১-২২"
        },
        {
          "id": "c4-m-ch2",
          "chapterNumber": 2,
          "name": "অধ্যায় ২: যোগ ও বিয়োগ",
          "description": "পাঁচ ও তদূর্ধ্ব অঙ্কের সংখ্যার যোগ ও বিয়োগ, হিসাবের সহজ কৌশল এবং ডাকের অঙ্ক",
          "pageRange": "পৃষ্ঠা ২৩-৪০"
        },
        {
          "id": "c4-m-ch3",
          "chapterNumber": 3,
          "name": "অধ্যায় ৩: গুণ",
          "description": "তিন ও চার অঙ্কের সংখ্যার গুণ, গুণক ও গুণ্য এবং সহজ পদ্ধতিতে গুণ",
          "pageRange": "পৃষ্ঠা ৪১-৪৮"
        },
        {
          "id": "c4-m-ch4",
          "chapterNumber": 4,
          "name": "অধ্যায় ৪: ভাগ",
          "description": "ভাজ্য, ভাজক, ভাগফল ও ভাগশেষের সম্পর্ক এবং ভাগের বাস্তব ডাকের সমস্যা",
          "pageRange": "পৃষ্ঠা ৪৯-৬৬"
        },
        {
          "id": "c4-m-ch5",
          "chapterNumber": 5,
          "name": "অধ্যায় ৫: গাণিতিক বাক্য",
          "description": "হিসাবের ক্রম, বন্ধনীর নিয়মাবলী (), সম্পর্ক প্রতীক ও অজানা সংখ্যা নির্ণয়",
          "pageRange": "পৃষ্ঠা ৬৭-৮০"
        },
        {
          "id": "c4-m-ch6",
          "chapterNumber": 6,
          "name": "অধ্যায় ৬: গুণিতক ও গুণনীয়ক",
          "description": "মৌলিক সংখ্যা, সাধারণ গুণনীয়ক ও গ.সা.গু, সাধারণ গুণিতক ও ল.সা.গু নির্ণয়",
          "pageRange": "পৃষ্ঠা ৮১-৯৬"
        },
        {
          "id": "c4-m-ch7",
          "chapterNumber": 7,
          "name": "অধ্যায় ৭: সাধারণ ভগ্নাংশ",
          "description": "প্রকৃত, অপ্রকৃত ও মিশ্র ভগ্নাংশ, সমতুল ভগ্নাংশ এবং ভগ্নাংশের যোগ-বিয়োগ",
          "pageRange": "পৃষ্ঠা ৯৭-১১০"
        },
        {
          "id": "c4-m-ch8",
          "chapterNumber": 8,
          "name": "অধ্যায় ৮: দশমিক ভগ্নাংশ",
          "description": "দশাংশ ও শতাংশ, দশমিকের স্থানীয় মান, তুলনা এবং দশমিক যোগ-বিয়োগ",
          "pageRange": "পৃষ্ঠা ১১১-১২০"
        },
        {
          "id": "c4-m-ch9",
          "chapterNumber": 9,
          "name": "অধ্যায় ৯: পরিমাপ",
          "description": "দৈর্ঘ্য, ভর ও তরলের আয়তনের মেট্রিক একক, সময়-ক্যালেন্ডার ও ক্ষেত্রফল",
          "pageRange": "পৃষ্ঠা ১২১-১৪২"
        },
        {
          "id": "c4-m-ch10",
          "chapterNumber": 10,
          "name": "অধ্যায় ১০: জ্যামিতি",
          "description": "রেখা, রেখাংশ, রশ্মি, লম্ব ও সমান্তরাল রেখা, চাঁদা দিয়ে কোণ ও ত্রিভুজ",
          "pageRange": "পৃষ্ঠা ১৪৩-১৬৮"
        },
        {
          "id": "c4-m-ch11",
          "chapterNumber": 11,
          "name": "অধ্যায় ১১: উপাত্ত সংগ্রহ ও বিন্যস্তকরণ",
          "description": "উপাত্ত সারণিবদ্ধকরণ, ট্যালি চিহ্ন এবং স্তম্ভলেখ (Bar Diagram) অঙ্কন ও বিশ্লেষণ",
          "pageRange": "পৃষ্ঠা ১৬৯-১৭৬"
        }
      ]
    },
    {
      "subjectKey": "science",
      "subjectName": "প্রাথমিক বিজ্ঞান",
      "chapters": [
        {
          "id": "c4-s-ch1",
          "chapterNumber": 1,
          "name": "অধ্যায় ১: জীবের বৃদ্ধি ও প্রজনন",
          "description": "উদ্ভিদ ও প্রাণীর জীবনচক্র, ফুলের বিভিন্ন অংশ (বৃত্তি, দলমণ্ডল, পুংস্তবক, স্ত্রীস্তবক), বীজের অঙ্কুরোদ্গম ও জীবের বেঁচে থাকার উপাদান",
          "pageRange": "পৃষ্ঠা ১-১১",
          "lessons": [
            {
              "id": "c4-s-ch1-l1",
              "name": "উদ্ভিদের বৃদ্ধি, খাদ্য তৈরি ও অঙ্কুরোদ্গম",
              "page": "পৃষ্ঠা ১-৫",
              "description": "সূর্যের আলো, তাপ, বাতাস ও পানির ভূমিকা এবং বীজ থেকে চারাগাছ"
            },
            {
              "id": "c4-s-ch1-l2",
              "name": "ফুলের গঠন, প্রজনন ও জীবের জীবনচক্র",
              "page": "পৃষ্ঠা ৬-১১",
              "description": "ফুলের চারটি অংশ, পরাগায়ন এবং উদ্ভিদ ও প্রাণীর জীবনচক্র"
            }
          ]
        },
        {
          "id": "c4-s-ch2",
          "chapterNumber": 2,
          "name": "অধ্যায় ২: স্বাস্থ্য সুরক্ষা",
          "description": "সংক্রামক ও অসংক্রামক রোগের কারণ, বিস্তারের মাধ্যম ও লক্ষণ (ম্যালেরিয়া, জলাতঙ্ক, ডায়রিয়া, চোখ উঠা, রাতকানা), স্যালাইন ও স্বাস্থ্যবিধি",
          "pageRange": "পৃষ্ঠা ১২-২৫",
          "lessons": [
            {
              "id": "c4-s-ch2-l1",
              "name": "সংক্রামক ও অসংক্রামক রোগ এবং বিস্তারের মাধ্যম",
              "page": "পৃষ্ঠা ১২-১৮",
              "description": "পানিবাহিত, বায়ুবাহিত, প্রাণিবাহিত ও ছোঁয়াচে রোগের কারণ ও লক্ষণ"
            },
            {
              "id": "c4-s-ch2-l2",
              "name": "রোগ প্রতিরোধ ও স্বাস্থ্য রক্ষার অভ্যাস",
              "page": "পৃষ্ঠা ১৯-২৫",
              "description": "সুষম খাদ্য, ব্যায়াম, পরিচ্ছন্নতা ও টিকা গ্রহণ"
            }
          ]
        },
        {
          "id": "c4-s-ch3",
          "chapterNumber": 3,
          "name": "অধ্যায় ৩: দুর্ঘটনা ও প্রাথমিক চিকিৎসা",
          "description": "পানিতে ডোবা, আগুনজনিত দুর্ঘটনা, তড়িতাহত হওয়া, সাপে কাটা ও সড়ক দুর্ঘটনা রোধের সতর্কতা এবং প্রাথমিক চিকিৎসার নিয়ম",
          "pageRange": "পৃষ্ঠা ২৬-৩৬",
          "lessons": [
            {
              "id": "c4-s-ch3-l1",
              "name": "বিভিন্ন দুর্ঘটনা ও সতর্কতা",
              "page": "পৃষ্ঠা ২৬-৩০",
              "description": "পানিতে ডোবা, আগুন, বিদ্যুৎ, সড়ক দুর্ঘটনা ও সাপে কাটা প্রতিরোধ"
            },
            {
              "id": "c4-s-ch3-l2",
              "name": "প্রাথমিক চিকিৎসার সাধারণ নিয়ম ও প্রয়োগ",
              "page": "পৃষ্ঠা ৩১-৩৬",
              "description": "বিদ্যুৎস্পৃষ্ট ও পানিতে ডোবা ব্যক্তির প্রাথমিক চিকিৎসা"
            }
          ]
        },
        {
          "id": "c4-s-ch4",
          "chapterNumber": 4,
          "name": "অধ্যায় ৪: পদার্থ",
          "description": "পদার্থের ওজন, আয়তন ও বাধা প্রদান (বাতাস ও সিরিঞ্জ পরীক্ষা), কঠিন-তরল-গ্যাসীয় অবস্থা এবং পদার্থের রাসায়নিক পরিবর্তন (মরিচা, দই)",
          "pageRange": "পৃষ্ঠা ৩৭-৫২",
          "lessons": [
            {
              "id": "c4-s-ch4-l1",
              "name": "পদার্থের সাধারণ বৈশিষ্ট্য ও তিন অবস্থা",
              "page": "পৃষ্ঠা ৩৭-৪৪",
              "description": "কঠিন, তরল ও গ্যাসীয় (বায়বীয়) পদার্থের আকার, আয়তন ও ওজন"
            },
            {
              "id": "c4-s-ch4-l2",
              "name": "অবস্থার রূপান্তর ও রাসায়নিক পরিবর্তন",
              "page": "পৃষ্ঠা ৪৫-৫২",
              "description": "বরফ-পানি-বাষ্প পরিবর্তন এবং মরিচা ধরা ও দুধ থেকে দই হওয়া"
            }
          ]
        },
        {
          "id": "c4-s-ch5",
          "chapterNumber": 5,
          "name": "অধ্যায় ৫: শক্তি",
          "description": "শব্দ শক্তি, আলোক শক্তি, তাপ শক্তি, বিদ্যুৎ শক্তি, রাসায়নিক শক্তি, গতিশক্তি ও স্থিতিশক্তি এবং শক্তির দায়িত্বশীল ব্যবহার",
          "pageRange": "পৃষ্ঠা ৫৩-৬৬",
          "lessons": [
            {
              "id": "c4-s-ch5-l1",
              "name": "শক্তির বিভিন্ন রূপ: গতি, স্থিতি ও রাসায়নিক শক্তি",
              "page": "পৃষ্ঠা ৫৩-৬০",
              "description": "শব্দের, আলোর, তাপের, বিদ্যুতের উৎস ও যান্ত্রিক-রাসায়নিক শক্তি"
            },
            {
              "id": "c4-s-ch5-l2",
              "name": "দৈনন্দিন জীবনে শক্তির দায়িত্বশীল ব্যবহার",
              "page": "পৃষ্ঠা ৬১-৬৬",
              "description": "ফ্লাক্সে গরম পানি রাখা, ফ্রিজ-বাল্ব-চুলা ব্যবহারে মিতব্যয়িতা"
            }
          ]
        },
        {
          "id": "c4-s-ch6",
          "chapterNumber": 6,
          "name": "অধ্যায় ৬: গতি ও বল",
          "description": "সময়ের সাথে অবস্থান পরিবর্তন (গতি), ধাক্কা-টান-চাপ (বল) এবং গতি ও আকার-আকৃতি পরিবর্তনে বলের প্রভাব",
          "pageRange": "পৃষ্ঠা ৬৭-৭১",
          "lessons": [
            {
              "id": "c4-s-ch6-l1",
              "name": "গতি ও বলের ধারণা",
              "page": "পৃষ্ঠা ৬৭-৬৯",
              "description": "সময়ের সাথে অবস্থানের পরিবর্তন, ধাক্কা, টান ও চাপ বল"
            },
            {
              "id": "c4-s-ch6-l2",
              "name": "বল প্রয়োগের ধরন ও ফলাফল",
              "page": "পৃষ্ঠা ৭০-৭১",
              "description": "সাইকেল চালানো, পতাকা উত্তোলন, সাঁতার ও বস্তুর আকৃতি পরিবর্তন"
            }
          ]
        },
        {
          "id": "c4-s-ch7",
          "chapterNumber": 7,
          "name": "অধ্যায় ৭: প্রাকৃতিক সম্পদ",
          "description": "বাংলাদেশের প্রাকৃতিক সম্পদ, নবায়নযোগ্য ও অনবায়নযোগ্য সম্পদ, বন ধ্বংসের ক্ষতি, পুনর্ব্যবহার (Reuse) ও পুনঃপ্রক্রিয়াকরণ (Recycle)",
          "pageRange": "পৃষ্ঠা ৭২-৮৯",
          "lessons": [
            {
              "id": "c4-s-ch7-l1",
              "name": "প্রাকৃতিক সম্পদ: নবায়নযোগ্য ও অনবায়নযোগ্য",
              "page": "পৃষ্ঠা ৭২-৮০",
              "description": "সূর্যের আলো, বায়ু, পানি, মাটি, বনজ ও খনিজ সম্পদ"
            },
            {
              "id": "c4-s-ch7-l2",
              "name": "প্রাকৃতিক সম্পদের টেকসই সংরক্ষণ ও ব্যবহার",
              "page": "পৃষ্ঠা ৮১-৮৯",
              "description": "অপচয় রোধ, পুনর্ব্যবহার, পুনঃপ্রক্রিয়াকরণ ও পরিবেশ সুরক্ষা"
            }
          ]
        },
        {
          "id": "c4-s-ch8",
          "chapterNumber": 8,
          "name": "অধ্যায় ৮: মহাবিশ্ব",
          "description": "সৌরজগতের আটটি গ্রহ (বুধ-নেপচুন), ইউরেনাস ও মঙ্গল গ্রহের রঙের কারণ, চাঁদের উচ্চভূমি ও মারিয়া, চান্দ্রমাস (২৯.৫ দিন), অমাবস্যা-পূর্ণিমা ও কৃত্রিম উপগ্রহ",
          "pageRange": "পৃষ্ঠা ৯০-১০৮",
          "lessons": [
            {
              "id": "c4-s-ch8-l1",
              "name": "সৌরজগৎ, গ্রহসমূহ ও কৃত্রিম উপগ্রহ",
              "page": "পৃষ্ঠা ৯০-৯৮",
              "description": "সূর্য, আটটি গ্রহ, ইউরেনাস-মঙ্গল এবং কৃত্রিম উপগ্রহের ব্যবহার"
            },
            {
              "id": "c4-s-ch8-l2",
              "name": "চাঁদের ভূ-পৃষ্ঠ, দশা ও মহাকাশের বস্তুর প্রভাব",
              "page": "পৃষ্ঠা ৯৯-১০৮",
              "description": "উচ্চভূমি ও মারিয়া, ২৯.৫ দিনের চান্দ্রমাস, অমাবস্যা-পূর্ণিমা ও জোয়ার-ভাটা"
            }
          ]
        },
        {
          "id": "c4-s-ch9",
          "chapterNumber": 9,
          "name": "অধ্যায় ৯: আবহাওয়া",
          "description": "আবহাওয়ার উপাদান, বাষ্পীভবন, কুয়াশা ও শিশির, সাইরাস ও নিম্বাস মেঘ, বৃষ্টির উৎপত্তি ও কৃষিক্ষেত্রে আবহাওয়ার গুরুত্ব",
          "pageRange": "পৃষ্ঠা ১০৯-১২৫",
          "lessons": [
            {
              "id": "c4-s-ch9-l1",
              "name": "আবহাওয়ার উপাদান, মেঘ ও শিশির",
              "page": "পৃষ্ঠা ১০৯-১১৭",
              "description": "আর্দ্রতা, তাপমাত্রা, বায়ুপ্রবাহ, সাইরাস-নিম্বাস মেঘ ও বাষ্পীভবন"
            },
            {
              "id": "c4-s-ch9-l2",
              "name": "বৃষ্টি, আবহাওয়ার তথ্য ও কৃষিতে গুরুত্ব",
              "page": "পৃষ্ঠা ১১৮-১২৫",
              "description": "বৃষ্টিপাত প্রক্রিয়া ও আবহাওয়া পূর্বাভাসের মাধ্যমে কৃষি ও জীবন সুরক্ষা"
            }
          ]
        },
        {
          "id": "c4-s-ch10",
          "chapterNumber": 10,
          "name": "অধ্যায় ১০: তথ্য ও প্রযুক্তি",
          "description": "তথ্য সংগ্রহ, তথ্য বিনিময়ের প্রাচীন ও আধুনিক প্রযুক্তি, তথ্য সংরক্ষণের ডিভাইস এবং অনলাইন ও আইসিটি ব্যবহারে নিরাপদ সতর্কতা",
          "pageRange": "পৃষ্ঠা ১২৬-১৩৮",
          "lessons": [
            {
              "id": "c4-s-ch10-l1",
              "name": "তথ্য সংগ্রহ, সংরক্ষণ ও বিনিময় প্রযুক্তি",
              "page": "পৃষ্ঠা ১২৬-১৩২",
              "description": "কবুতর, চিঠি, ইন্টারনেট, সামাজিক যোগাযোগমাধ্যম ও সংরক্ষণ ডিভাইস"
            },
            {
              "id": "c4-s-ch10-l2",
              "name": "তথ্য ও যোগাযোগ প্রযুক্তির নিরাপদ ব্যবহার",
              "page": "পৃষ্ঠা ১৩৩-১৩৮",
              "description": "অভিভাবকের পরামর্শ, তথ্য যাচাই ও মাত্রাতিরিক্ত গেমস বর্জন"
            }
          ]
        },
        {
          "id": "c4-s-ch11",
          "chapterNumber": 11,
          "name": "অধ্যায় ১১: সমস্যা সমাধানে তথ্য ও যোগাযোগ প্রযুক্তি",
          "description": "সমস্যা সমাধানের পাঁচটি ধাপ এবং স্ক্র্যাচ (Scratch) প্রোগ্রামিং এডিটরের তিনটি অংশ (কোড এলাকা, স্ক্রিপ্ট এলাকা, স্টেজ বা মঞ্চ) ও স্প্রাইট চালনা",
          "pageRange": "পৃষ্ঠা ১৩৯-১৪৮",
          "lessons": [
            {
              "id": "c4-s-ch11-l1",
              "name": "সমস্যা সমাধানের ধাপসমূহ ও যৌক্তিক পরিকল্পনা",
              "page": "পৃষ্ঠা ১৩৯-১৪১",
              "description": "সমস্যা চিহ্নিতকরণ, তথ্য সংগ্রহ, সমাধান চিন্তা, বাস্তবায়ন ও মূল্যায়ন"
            },
            {
              "id": "c4-s-ch11-l2",
              "name": "স্ক্র্যাচ (Scratch) এডিটর ও ব্লক-কোড প্রোগ্রামিং",
              "page": "পৃষ্ঠা ১৪২-১৪৮",
              "description": "কোড এলাকা, স্ক্রিপ্ট এলাকা, স্টেজ/মঞ্চ, স্প্রাইট ও ধাপে ধাপে নির্দেশনা"
            }
          ]
        }
      ]
    },
    {
      "subjectKey": "bgs",
      "subjectName": "বাংলাদেশ ও বিশ্বপরিচয়",
      "chapters": [
        {
          "id": "c4-bgs-ch1",
          "chapterNumber": 1,
          "name": "অধ্যায় ১: প্রাকৃতিক ও সামাজিক পরিবেশ",
          "description": "প্রাকৃতিক ও সামাজিক পরিবেশের পারস্পরিক নির্ভরশীলতা এবং প্রাকৃতিক পরিবেশের উপাদান সংরক্ষণ",
          "pageRange": "পৃষ্ঠা ১-৮",
          "lessons": [
            {
              "id": "c4-bgs-ch1-l1",
              "name": "প্রাকৃতিক ও সামাজিক পরিবেশের নির্ভরশীলতা",
              "page": "পৃষ্ঠা ১-৪",
              "description": "প্রকৃতির বিভিন্ন উপাদানের ওপর মানুষের জীবন-জীবিকার নির্ভরশীলতা"
            },
            {
              "id": "c4-bgs-ch1-l2",
              "name": "প্রাকৃতিক পরিবেশ সংরক্ষণ ও অনুশীলনী",
              "page": "পৃষ্ঠা ৫-৮",
              "description": "মাটি, পানি, বায়ু ও বনভূমি সংরক্ষণে করণীয়"
            }
          ]
        },
        {
          "id": "c4-bgs-ch2",
          "chapterNumber": 2,
          "name": "অধ্যায় ২: ধর্মীয় সম্প্রীতি",
          "description": "ইসলাম, হিন্দু, বৌদ্ধ ও খ্রিষ্ট ধর্মের প্রধান উৎসবসমূহ এবং পারস্পরিক শ্রদ্ধা ও ধর্মীয় সম্প্রীতি",
          "pageRange": "পৃষ্ঠা ৯-১৭",
          "lessons": [
            {
              "id": "c4-bgs-ch2-l1",
              "name": "প্রধান ধর্মীয় উৎসবসমূহ",
              "page": "পৃষ্ঠা ৯-১৩",
              "description": "ঈদুল ফিতর, ঈদুল আজহা, দুর্গাপূজা, বুদ্ধপূর্ণিমা ও বড়দিন"
            },
            {
              "id": "c4-bgs-ch2-l2",
              "name": "ধর্মীয় সম্প্রীতি ও সহাবস্থান",
              "page": "পৃষ্ঠা ১৪-১৭",
              "description": "অন্যের ধর্ম ও উৎসবের প্রতি শ্রদ্ধা ও সৌহার্দ্য"
            }
          ]
        },
        {
          "id": "c4-bgs-ch3",
          "chapterNumber": 3,
          "name": "অধ্যায় ৩: ছেলে-মেয়ে সমতা",
          "description": "পরিবার, বিদ্যালয় ও সমাজে ছেলে ও মেয়ের সমান অধিকার, সুযোগ ও পারস্পরিক সহযোগিতা",
          "pageRange": "পৃষ্ঠা ১৮-২৪",
          "lessons": [
            {
              "id": "c4-bgs-ch3-l1",
              "name": "পরিবারে ছেলে ও মেয়ের সমান ভূমিকা",
              "page": "পৃষ্ঠা ১৮-২১",
              "description": "ঘরের কাজে অংশগ্রহণ ও সমান সুযোগ"
            },
            {
              "id": "c4-bgs-ch3-l2",
              "name": "বিদ্যালয় ও সমাজে সমতাভিত্তিক আচরণ",
              "page": "পৃষ্ঠা ২২-২৪",
              "description": "সমতা ও নেতৃত্বের সুযোগ নিশ্চিত করা"
            }
          ]
        },
        {
          "id": "c4-bgs-ch4",
          "chapterNumber": 4,
          "name": "অধ্যায় ৪: বাংলাদেশের ক্ষুদ্র নৃগোষ্ঠী",
          "description": "চাকমা, মারমা, মণিপুরি ও ত্রিপুরা ক্ষুদ্র নৃগোষ্ঠীর জীবনধারা, ভাষা, সমাজ ব্যবস্থা, পোশাক ও উৎসব",
          "pageRange": "পৃষ্ঠা ২৫-৩৪",
          "lessons": [
            {
              "id": "c4-bgs-ch4-l1",
              "name": "চাকমা ও মারমা নৃগোষ্ঠী",
              "page": "পৃষ্ঠা ২৫-২৯",
              "description": "চাঙমা ও মারমা ভাষা, জুম চাষ, বিজু ও সাংগ্রাই উৎসব"
            },
            {
              "id": "c4-bgs-ch4-l2",
              "name": "মণিপুরি ও ত্রিপুরা নৃগোষ্ঠী",
              "page": "পৃষ্ঠা ৩০-৩৪",
              "description": "বিষ্ণুপ্রিয়া-মৈতৈ ও ককবরক ভাষা, দোলযাত্রা ও বৈসু উৎসব"
            }
          ]
        },
        {
          "id": "c4-bgs-ch5",
          "chapterNumber": 5,
          "name": "অধ্যায় ৫: বাংলাদেশের মুক্তিযুদ্ধের পটভূমি",
          "description": "১৯৪৭-এর দেশভাগ, পূর্ব পাকিস্তানের প্রতি বৈষম্য, ১৯৫২ ভাষা আন্দোলন, ১৯৫৪ যুক্তফ্রন্ট, ১৯৬৬ ছয় দফা, ১৯৬৯ গণঅভ্যুত্থান ও ১৯৭০ নির্বাচন",
          "pageRange": "পৃষ্ঠা ৩৫-৪১",
          "lessons": [
            {
              "id": "c4-bgs-ch5-l1",
              "name": "পূর্ব ও পশ্চিম পাকিস্তানের বৈষম্য ও ভাষা আন্দোলন",
              "page": "পৃষ্ঠা ৩৫-৩৭",
              "description": "১৯৪৭ দেশভাগ, ১৯৫২ ভাষা আন্দোলন ও ১৯৫৪ যুক্তফ্রন্ট"
            },
            {
              "id": "c4-bgs-ch5-l2",
              "name": "ছয় দফা, ১৯৬৯-এর গণঅভ্যুত্থান ও ১৯৭০ নির্বাচন",
              "page": "পৃষ্ঠা ৩৮-৪১",
              "description": "স্বায়ত্তশাসনের দাবি ও চার শহিদের আত্মত্যাগ"
            }
          ]
        },
        {
          "id": "c4-bgs-ch6",
          "chapterNumber": 6,
          "name": "অধ্যায় ৬: বাংলাদেশের চিরায়ত সাংস্কৃতিক উৎসব",
          "description": "পহেলা বৈশাখ, হালখাতা, নবান্ন উৎসব, পৌষ মেলা, সাকরাইন ও বসন্ত উৎসব",
          "pageRange": "পৃষ্ঠা ৪২-৪৮",
          "lessons": [
            {
              "id": "c4-bgs-ch6-l1",
              "name": "পহেলা বৈশাখ ও নবান্ন উৎসব",
              "page": "পৃষ্ঠা ৪২-৪৫",
              "description": "বর্ষবরণ, বৈশাখী মেলা, হালখাতা ও অগ্রহায়ণের নবান্ন"
            },
            {
              "id": "c4-bgs-ch6-l2",
              "name": "পৌষ মেলা, সাকরাইন ও বসন্ত উৎসব",
              "page": "পৃষ্ঠা ৪৬-৪৮",
              "description": "শীতকালীন পৌষ মেলা ও বাসন্তী উৎসব"
            }
          ]
        },
        {
          "id": "c4-bgs-ch7",
          "chapterNumber": 7,
          "name": "অধ্যায় ৭: এশিয়ার ভৌগোলিক ও সাংস্কৃতিক বৈচিত্র্য",
          "description": "এশিয়ার ৬টি অঞ্চল, পর্বত-নদ-নদী-মরুভূমি ও বিভিন্ন অঞ্চলের ভাষা, খাবার ও পোশাকের বৈচিত্র্য",
          "pageRange": "পৃষ্ঠা ৪৯-৫৮",
          "lessons": [
            {
              "id": "c4-bgs-ch7-l1",
              "name": "এশিয়ার ভৌগোলিক অঞ্চল ও ভূ-প্রকৃতি",
              "page": "পৃষ্ঠা ৪৯-৫৩",
              "description": "হিমালয়, ইয়াংসিকিয়াং, সুন্দরবন ও আরব মরুভূমি"
            },
            {
              "id": "c4-bgs-ch7-l2",
              "name": "এশিয়ার বিভিন্ন অঞ্চলের সাংস্কৃতিক বৈচিত্র্য",
              "page": "পৃষ্ঠা ৫৪-৫৮",
              "description": "ভাষা, পোশাক (কিমোনো, আবায়া, সারং) ও খাবার"
            }
          ]
        },
        {
          "id": "c4-bgs-ch8",
          "chapterNumber": 8,
          "name": "অধ্যায় ৮: সামাজিক দায়িত্ব ও নাগরিক অধিকার",
          "description": "পরিবার ও সমাজের প্রতি দায়িত্ব এবং নাগরিকের সামাজিক, রাজনৈতিক ও অর্থনৈতিক অধিকার",
          "pageRange": "পৃষ্ঠা ৫৯-৭০",
          "lessons": [
            {
              "id": "c4-bgs-ch8-l1",
              "name": "সমাজের উৎপত্তি ও সামাজিক দায়িত্ব",
              "page": "পৃষ্ঠা ৫৯-৬৩",
              "description": "সহপাঠী, প্রতিবেশী ও সমাজের প্রতি করণীয়"
            },
            {
              "id": "c4-bgs-ch8-l2",
              "name": "নাগরিকের সামাজিক, রাজনৈতিক ও অর্থনৈতিক অধিকার",
              "page": "পৃষ্ঠা ৬৪-৭০",
              "description": "ভোটদান, শিক্ষা, মতপ্রকাশ ও ন্যায্য মজুরির অধিকার"
            }
          ]
        },
        {
          "id": "c4-bgs-ch9",
          "chapterNumber": 9,
          "name": "অধ্যায় ৯: নৈতিক ও মানবিক গুণাবলি",
          "description": "সততা, স্বচ্ছতা ও নৈতিক আচরণের বৈশিষ্ট্য এবং বাড়ি ও বিদ্যালয়ে অনুশীলন",
          "pageRange": "পৃষ্ঠা ৭১-৭৬",
          "lessons": [
            {
              "id": "c4-bgs-ch9-l1",
              "name": "সততা ও স্বচ্ছতার ধারণা",
              "page": "পৃষ্ঠা ৭১-৭৩",
              "description": "তথ্য গোপন না করা ও সত্য কথা বলার অভ্যাস"
            },
            {
              "id": "c4-bgs-ch9-l2",
              "name": "বাড়ি ও বিদ্যালয়ে নৈতিক গুণের চর্চা",
              "page": "পৃষ্ঠা ৭৪-৭৬",
              "description": "দায়িত্ব পালন ও আলোচনা করে সিদ্ধান্ত গ্রহণ"
            }
          ]
        },
        {
          "id": "c4-bgs-ch10",
          "chapterNumber": 10,
          "name": "অধ্যায় ১০: আমাদের দেশ",
          "description": "বাংলাদেশের ভূ-প্রকৃতি (পাহাড়ি, সোপান ও সমতল ভূমি), প্রধান নদ-নদী ও রপ্তানিমুখী শিল্পজাত পণ্য",
          "pageRange": "পৃষ্ঠা ৭৭-৮৮",
          "lessons": [
            {
              "id": "c4-bgs-ch10-l1",
              "name": "বাংলাদেশের ভূ-প্রকৃতি ও ভূমিরূপ",
              "page": "পৃষ্ঠা ৭৭-৮১",
              "description": "পাহাড়ি ভূমি, সোপান ভূমি (বরেন্দ্র ও মধুপুর) ও সমতল ভূমি"
            },
            {
              "id": "c4-bgs-ch10-l2",
              "name": "বাংলাদেশের নদ-নদী ও রপ্তানিমুখী পণ্য",
              "page": "পৃষ্ঠা ৮২-৮৮",
              "description": "পদ্মা, মেঘনা, যমুনা, নদী রক্ষা ও দেশি পণ্যের গুরুত্ব"
            }
          ]
        },
        {
          "id": "c4-bgs-ch11",
          "chapterNumber": 11,
          "name": "অধ্যায় ১১: বাংলাদেশের জনসংখ্যা",
          "description": "আদমশুমারি, জনসংখ্যার ঘনত্ব, ২০০১–২০২২ বৃদ্ধির হার এবং অধিক জনসংখ্যার সামাজিক ও পরিবেশগত প্রভাব",
          "pageRange": "পৃষ্ঠা ৮৯-৯৪",
          "lessons": [
            {
              "id": "c4-bgs-ch11-l1",
              "name": "জনসংখ্যার হিসাব ও ঘনত্বের তুলনা",
              "page": "পৃষ্ঠা ৮৯-৯১",
              "description": "২০২২ আদমশুমারি (১৬ কোটি ৫৮ লক্ষ) ও জনসংখ্যা বৃদ্ধির হার"
            },
            {
              "id": "c4-bgs-ch11-l2",
              "name": "অধিক জনসংখ্যার প্রভাব ও প্রতিকার",
              "page": "পৃষ্ঠা ৯২-৯৪",
              "description": "সমাজ, পরিবার ও পরিবেশের ওপর প্রভাব"
            }
          ]
        },
        {
          "id": "c4-bgs-ch12",
          "chapterNumber": 12,
          "name": "অধ্যায় ১২: শ্রম ও পেশা",
          "description": "দৈহিক শ্রম ও মানসিক শ্রম, পেশাজীবীদের ভূমিকা, শ্রমের মর্যাদা ও পণ্য বেচাকেনায় নৈতিকতা",
          "pageRange": "পৃষ্ঠা ৯৫-১০১",
          "lessons": [
            {
              "id": "c4-bgs-ch12-l1",
              "name": "দৈহিক ও মানসিক শ্রম এবং পেশা",
              "page": "পৃষ্ঠা ৯৫-৯৮",
              "description": "শিক্ষক, চিকিৎসক, কৃষক, পোশাকশ্রমিক ও পরিচ্ছন্নতাকর্মী"
            },
            {
              "id": "c4-bgs-ch12-l2",
              "name": "পেশার মর্যাদা ও সামাজিক অবদান",
              "page": "পৃষ্ঠা ৯৯-১০১",
              "description": "ন্যায্য মূল্য ও দেশসেবায় শ্রমের ভূমিকা"
            }
          ]
        },
        {
          "id": "c4-bgs-ch13",
          "chapterNumber": 13,
          "name": "অধ্যায় ১৩: অর্থ ও সম্পদ",
          "description": "অর্থের কাজ, সম্পদের সাশ্রয়ী ব্যবহার, অপচয় রোধ ও সঞ্চয় বৃদ্ধির উপায়",
          "pageRange": "পৃষ্ঠা ১০২-১০৭",
          "lessons": [
            {
              "id": "c4-bgs-ch13-l1",
              "name": "অর্থের প্রয়োজনীয়তা ও সাশ্রয়ী ব্যবহার",
              "page": "পৃষ্ঠা ১০২-১০৪",
              "description": "পানি, গ্যাস ও বিদ্যুৎ সাশ্রয় এবং সম্পদের যত্ন"
            },
            {
              "id": "c4-bgs-ch13-l2",
              "name": "সঞ্চয় বৃদ্ধি ও অনুশীলনী",
              "page": "পৃষ্ঠা ১০৫-১০৭",
              "description": "মাটির ব্যাংকে সঞ্চয় ও ব্যয়হীন দিন পালন"
            }
          ]
        },
        {
          "id": "c4-bgs-ch14",
          "chapterNumber": 14,
          "name": "অধ্যায় ১৪: জরুরি পরিস্থিতি মোকাবিলা",
          "description": "অগ্নিকাণ্ড ও ঘূর্ণিঝড়জনিত জরুরি পরিস্থিতি, সামাজিক প্রভাব, লবণাক্ততা এবং পূর্বপ্রস্তুতি ও করণীয়",
          "pageRange": "পৃষ্ঠা ১০৮-১১৫",
          "lessons": [
            {
              "id": "c4-bgs-ch14-l1",
              "name": "অগ্নিকাণ্ডের কারণ, সতর্কতা ও করণীয়",
              "page": "পৃষ্ঠা ১০৮-১১১",
              "description": "অগ্নিকাণ্ডের ক্ষয়ক্ষতি ও প্রতিরোধমূলক পদক্ষেপ"
            },
            {
              "id": "c4-bgs-ch14-l2",
              "name": "ঘূর্ণিঝড়জনিত জরুরি পরিস্থিতি ও প্রস্তুতি",
              "page": "পৃষ্ঠা ১১২-১১৫",
              "description": "১০ নম্বর বিপদসংকেত, লবণাক্ততা ও আশ্রয়কেন্দ্র গমন"
            }
          ]
        }
      ]
    },
    {
      "subjectKey": "islamic",
      "subjectName": "ইসলাম ও নৈতিক শিক্ষা",
      "chapters": [
        {
          "id": "c4-isl-ch1",
          "chapterNumber": 1,
          "name": "প্রথম অধ্যায়: আকাইদ ও ইবাদত",
          "description": "মহান আল্লাহর সুন্দরতম নামসমূহ, ইমানে মুফাসসাল, ইবাদত, সালাতের আহকাম ও আরকান, সালাত আদায়ের নিয়ম, পবিত্র কুরআন তিলাওয়াত ও সূরা আল-কুরাইশ",
          "pageRange": "পৃষ্ঠা ১-২৭",
          "lessons": [
            {
              "id": "c4-isl-ch1-l1",
              "name": "মহান আল্লাহর সুন্দরতম নামসমূহ, ইমানে মুফাসসাল ও ইবাদত",
              "page": "পৃষ্ঠা ১-১০",
              "description": "আল-আসমাউল হুসনা (খালিকু, রাহমানু, রাব্বু, রাজ্জাকু, কাদিরু), ইমানে মুফাসসালের ৭ বিষয় এবং দৈনন্দিন জীবনে ইবাদত"
            },
            {
              "id": "c4-isl-ch1-l2",
              "name": "সালাতের আহকাম ও আরকান এবং সালাত আদায়ের নিয়ম",
              "page": "পৃষ্ঠা ১০-১৭",
              "description": "সালাতের ৭টি আহকাম, ৭টি আরকান এবং দুই ও চার রাকাত সালাত আদায়ের ধারাবাহিক নিয়ম"
            },
            {
              "id": "c4-isl-ch1-l3",
              "name": "পবিত্র কুরআন তিলাওয়াত ও সূরা আল-কুরাইশ",
              "page": "পৃষ্ঠা ১৭-২৭",
              "description": "জযম বা সাকিন, তাশদীদ, মাদ্দের হরফ ও নিয়ম এবং সূরা আল-কুরাইশের অর্থ ও তাৎপর্য"
            }
          ]
        },
        {
          "id": "c4-isl-ch2",
          "chapterNumber": 2,
          "name": "দ্বিতীয় অধ্যায়: নবি, রাসুল ও মহানবি (স.)-এর সাহাবিগণের জীবনচরিত",
          "description": "হজরত ইবরাহিম (আ.), হজরত মুসা (আ.), মহানবি হজরত মুহাম্মদ (স.), হজরত উমর (রা.) ও হজরত আয়েশা (রা.)-এর জীবনচরিত ও আদর্শ",
          "pageRange": "পৃষ্ঠা ২৮-৪৬",
          "lessons": [
            {
              "id": "c4-isl-ch2-l1",
              "name": "হজরত ইবরাহিম (আ.) ও হজরত মুসা (আ.)-এর জীবনাদর্শ",
              "page": "পৃষ্ঠা ২৮-৩৬",
              "description": "খলিলুল্লাহ ইবরাহিম (আ.)-এর ত্যাগ ও আনুগত্য এবং কালিমুল্লাহ মুসা (আ.)-এর সত্য-ন্যায়ের সংগ্রাম"
            },
            {
              "id": "c4-isl-ch2-l2",
              "name": "মহানবি হজরত মুহাম্মদ (স.)-এর কৈশোর ও জীবনাদর্শ",
              "page": "পৃষ্ঠা ৩৭-৩৯",
              "description": "হিলফুল ফুজুল সেবাসংঘ, আস-সাদিক ও আল-আমিন, নম্রতা, শিষ্টাচার ও অন্যায়ের প্রতিবাদ"
            },
            {
              "id": "c4-isl-ch2-l3",
              "name": "হজরত উমর (রা.) ও হজরত আয়েশা (রা.)-এর জীবনাদর্শ",
              "page": "পৃষ্ঠা ৪০-৪৬",
              "description": "হজরত উমর ফারুক (রা.)-এর সাম্য ও জবাবদিহিতা এবং হজরত আয়েশা (রা.)-এর জ্ঞানচর্চা ও পরহেজগারি"
            }
          ]
        },
        {
          "id": "c4-isl-ch3",
          "chapterNumber": 3,
          "name": "তৃতীয় অধ্যায়: নৈতিক ও মানবিক গুণাবলি অর্জন",
          "description": "ভালো-মন্দ ও ন্যায়-অন্যায়, উদারতা ও কর্জে হাসানা, পরোপকার এবং প্রাকৃতিক সম্পদ সংরক্ষণের মাধ্যমে দেশপ্রেমের অনুশীলন",
          "pageRange": "পৃষ্ঠা ৪৭-৬০",
          "lessons": [
            {
              "id": "c4-isl-ch3-l1",
              "name": "ভালো-মন্দ ও ন্যায়-অন্যায় এবং উদারতা",
              "page": "পৃষ্ঠা ৪৭-৫৩",
              "description": "সৎ ও অসৎ কাজের পরিচয়, সালাম বিনিময়, ক্ষমা ও মিতব্যয়িতা"
            },
            {
              "id": "c4-isl-ch3-l2",
              "name": "পরোপকার ও দেশপ্রেম",
              "page": "পৃষ্ঠা ৫৪-৬০",
              "description": "কর্জে হাসানা, অন্ধ ও বয়স্কদের সহায়তা, মক্কার প্রতি মহানবি (স.)-এর ভালোবাসা ও সম্পদ সংরক্ষণ"
            }
          ]
        },
        {
          "id": "c4-isl-ch4",
          "chapterNumber": 4,
          "name": "চতুর্থ অধ্যায়: ধর্মীয় সম্প্রীতি",
          "description": "ধর্মীয় সম্প্রীতির গুরুত্ব, ভিন্ন ধর্মাবলম্বীদের সঙ্গে উত্তম ও সম্মানজনক আচরণ এবং মদিনা সনদ ও শান্তিপূর্ণ সহাবস্থানের দৃষ্টান্ত",
          "pageRange": "পৃষ্ঠা ৬১-৬৮",
          "lessons": [
            {
              "id": "c4-isl-ch4-l1",
              "name": "ধর্মীয় সম্প্রীতির গুরুত্ব ও ভিন্ন ধর্মাবলম্বীদের সঙ্গে উত্তম আচরণ",
              "page": "পৃষ্ঠা ৬১-৬৪",
              "description": "সূরা বাকারার 'ধর্মের ব্যাপারে জবরদস্তি নেই' শিক্ষা এবং অমুসলিমদের উপাসনালয় ও মর্যাদা রক্ষা"
            },
            {
              "id": "c4-isl-ch4-l2",
              "name": "ভিন্ন ধর্মাবলম্বীদের সঙ্গে শান্তিপূর্ণ সহাবস্থান",
              "page": "পৃষ্ঠা ৬৫-৬৮",
              "description": "মদিনা সনদ, নাজরানের খ্রিস্টান প্রতিনিধি এবং হজরত উমর (রা.) ও আবু বকর (রা.)-এর সুরক্ষা সনদ"
            }
          ]
        },
        {
          "id": "c4-isl-ch5",
          "chapterNumber": 5,
          "name": "পঞ্চম অধ্যায়: জীবজগৎ ও প্রকৃতির প্রতি ভালোবাসা",
          "description": "মানব কল্যাণে সৃষ্টিজগৎ, জীববৈচিত্র্যের মাধ্যমে পরিবেশের ভারসাম্য রক্ষা, বৃক্ষরোপণ (সদকা) এবং প্রাণীর প্রতি দয়া ও পরিবেশ সংরক্ষণ",
          "pageRange": "পৃষ্ঠা ৬৯-৭৬",
          "lessons": [
            {
              "id": "c4-isl-ch5-l1",
              "name": "মানব কল্যাণে সৃষ্টিজগৎ",
              "page": "পৃষ্ঠা ৬৯-৭১",
              "description": "সূর্য, পানি, উদ্ভিদ, গবাদি পশু ও মৌমাছির কল্যাণকর ভূমিকা এবং আল্লাহর প্রতি শুকরিয়া"
            },
            {
              "id": "c4-isl-ch5-l2",
              "name": "মহান আল্লাহর সৃষ্টির প্রতি ভালোবাসা ও পরিবেশ সুরক্ষা",
              "page": "পৃষ্ঠা ৭২-৭৬",
              "description": "জীববৈচিত্র্যের গুরুত্ব, বৃক্ষরোপণের সওয়াব ও প্রাণীদের প্রতি দয়া সম্পর্কে হাদিসের শিক্ষা"
            }
          ]
        }
      ]
    },
    {
      "subjectKey": "hindu",
      "subjectName": "হিন্দুধর্ম ও নৈতিক শিক্ষা",
      "chapters": [
        {
          "id": "c4-hin-ch1",
          "chapterNumber": 1,
          "name": "প্রথম অধ্যায়: স্রষ্টা ও সৃষ্টি এবং উপাসনা ও প্রার্থনা",
          "description": "স্রষ্টা ও সৃষ্টির নিবিড় সম্পর্ক, স্বামী বিবেকানন্দের জীবপ্রেম বাণী এবং সাকার ও নিরাকার উপাসনা ও প্রার্থনার নিয়মাবলি",
          "pageRange": "পৃষ্ঠা ১-১৩",
          "lessons": [
            {
              "id": "c4-hin-ch1-l1",
              "name": "স্রষ্টা ও সৃষ্টি",
              "page": "পৃষ্ঠা ১-৫",
              "description": "ঈশ্বরের গুণাবলি, জীবের মাঝে আত্মারূপে অবস্থান ও জীবসেবাই ঈশ্বরসেবা"
            },
            {
              "id": "c4-hin-ch1-l2",
              "name": "উপাসনা ও প্রার্থনা",
              "page": "পৃষ্ঠা ৬-১৩",
              "description": "সাকার ও নিরাকার উপাসনা, পদ্মাসন-সুখাসন, প্রার্থনা মন্ত্র ও দুর্গার প্রণাম মন্ত্র"
            }
          ]
        },
        {
          "id": "c4-hin-ch2",
          "chapterNumber": 2,
          "name": "দ্বিতীয় অধ্যায়: আদর্শ জীবনচরিত",
          "description": "মুনি-ঋষি (গার্গী ও বশিষ্ঠ), মহাপুরুষ ও মহীয়সী নারী (শ্রীচৈতন্যদেব ও রাণী রাসমণি) এবং জীবনাদর্শ অনুসরণ",
          "pageRange": "পৃষ্ঠা ১৪-৩৩",
          "lessons": [
            {
              "id": "c4-hin-ch2-l1",
              "name": "মুনি-ঋষি: গার্গী ও বশিষ্ঠ",
              "page": "পৃষ্ঠা ১৪-২১",
              "description": "সপ্তর্ষি, জনকের যজ্ঞসভায় গার্গী-যাজ্ঞবল্ক্য ব্রহ্মবিদ্যা ও বশিষ্ঠ মুনির ক্ষমা-অহিংসা"
            },
            {
              "id": "c4-hin-ch2-l2",
              "name": "মহাপুরুষ ও মহীয়সী নারী এবং জীবনাদর্শ অনুসরণ",
              "page": "পৃষ্ঠা ২২-৩৩",
              "description": "শ্রীচৈতন্যদেবের প্রেমভক্তি ও সাম্য এবং লোকমাতা রাণী রাসমণির জনহিতকর কাজ"
            }
          ]
        },
        {
          "id": "c4-hin-ch3",
          "chapterNumber": 3,
          "name": "তৃতীয় অধ্যায়: নৈতিক ও মানবিক গুণাবলি",
          "description": "ত্যাগ (দধীচি মুনি ও পার্থ), উদারতা (যুধিষ্ঠির ও দুর্যোধন), পরমতসহিষ্ণুতা এবং বিশেষ চাহিদাসম্পন্ন শিশু সবিতার প্রতি ভালোবাসা",
          "pageRange": "পৃষ্ঠা ৩৪-৫৫",
          "lessons": [
            {
              "id": "c4-hin-ch3-l1",
              "name": "ত্যাগ ও উদারতা",
              "page": "পৃষ্ঠা ৩৪-৪৬",
              "description": "বৃত্রাসুর দমনে দধীচি মুনির অস্থি দান, পার্থের ত্যাগ এবং ঘোষযাত্রায় যুধিষ্ঠিরের উদারতা"
            },
            {
              "id": "c4-hin-ch3-l2",
              "name": "পরমতসহিষ্ণুতা ও বিশেষ চাহিদাসম্পন্ন শিশুর প্রতি ভালোবাসা",
              "page": "পৃষ্ঠা ৪৭-৫৫",
              "description": "১৮৯৩ খ্রি. শিকাগো বক্তৃতায় বিবেকানন্দের বাণী এবং সবিতার প্রতি সহমর্মিতা ও সহযোগিতা"
            }
          ]
        },
        {
          "id": "c4-hin-ch4",
          "chapterNumber": 4,
          "name": "চতুর্থ অধ্যায়: ধর্মগ্রন্থ, দেব-দেবী ও পূজা-পার্বণ, যোগব্যায়াম, মন্দির ও তীর্থক্ষেত্র",
          "description": "বেদ ও উপনিষদ, দেব-দেবী (ব্রহ্মা ও বিষ্ণু) ও শুচিতা, পদ্মাসন-শবাসন-সর্বাঙ্গাসন, ঢাকেশ্বরী মন্দির ও চন্দ্রনাথধাম এবং শান্তিপূর্ণ সহাবস্থান",
          "pageRange": "পৃষ্ঠা ৫৬-৮৬",
          "lessons": [
            {
              "id": "c4-hin-ch4-l1",
              "name": "হিন্দুধর্মগ্রন্থ, দেব-দেবী ও পূজা-পার্বণ",
              "page": "পৃষ্ঠা ৫৬-৬৯",
              "description": "চার বেদ (১০৫৫২ মন্ত্র ঋগ্বেদ, ১৮০১ সামবেদ), উপনিষদ (বেদান্ত), ব্রহ্মা-বিষ্ণু ও শুচিতা"
            },
            {
              "id": "c4-hin-ch4-l2",
              "name": "যোগব্যায়াম ও আসন",
              "page": "পৃষ্ঠা ৭০-৭৫",
              "description": "যুজ্ ধাতু, অষ্টাঙ্গ যোগ এবং পদ্মাসন, শবাসন ও সর্বাঙ্গাসনের নিয়ম ও উপকারিতা"
            },
            {
              "id": "c4-hin-ch4-l3",
              "name": "মন্দির ও তীর্থক্ষেত্র এবং শান্তিপূর্ণ সহাবস্থান",
              "page": "পৃষ্ঠা ৭৬-৮৬",
              "description": "ঢাকেশ্বরী জাতীয় মন্দির, সীতাকুণ্ডের চন্দ্রনাথধাম ও শ্রীরামকৃষ্ণ-সারদা দেবীর বাণী"
            }
          ]
        },
        {
          "id": "c4-hin-ch5",
          "chapterNumber": 5,
          "name": "পঞ্চম অধ্যায়: জীবসেবা ও দেশপ্রেম",
          "description": "মানুষ, প্রকৃতি ও জীবজগৎ, চৈতন্যচরিতামৃতের আলোকে জীবসেবা এবং কার্তবীর্যার্জুনের বীরত্বে দেশপ্রেমের শিক্ষা",
          "pageRange": "পৃষ্ঠা ৮৭-১০৩",
          "lessons": [
            {
              "id": "c4-hin-ch5-l1",
              "name": "মানুষ, প্রকৃতি ও জীবজগৎ এবং জীবসেবা",
              "page": "পৃষ্ঠা ৮৭-৯৭",
              "description": "প্রকৃতির ওপর নির্ভরশীলতা, বনভূমি সংরক্ষণ ও জীবে দয়া সম্পর্কে চৈতন্যচরিতামৃতের শিক্ষা"
            },
            {
              "id": "c4-hin-ch5-l2",
              "name": "দেশপ্রেম",
              "page": "পৃষ্ঠা ৯৮-১০৩",
              "description": "‘জননী জন্মভূমিশ্চ স্বর্গাদপি গরীয়সী’ ও রাজা কার্তবীর্যার্জুনের রাজ্য রক্ষার কাহিনি"
            }
          ]
        }
      ]
    },
    {
      "subjectKey": "buddhist",
      "subjectName": "বৌদ্ধধর্ম ও নৈতিক শিক্ষা",
      "chapters": [
        {
          "id": "c4-bud-ch1",
          "chapterNumber": 1,
          "name": "প্রথম অধ্যায়: গৌতম বুদ্ধের জীবন ও সূত্র পিটক",
          "description": "বুদ্ধের প্রথম ধর্মপ্রচার, পঞ্চবর্গীয় শিষ্য, চতুরার্য সত্য, আর্য অষ্টাঙ্গিক মার্গ, মহাপরিনির্বাণ ও সূত্র পিটকের পাঁচ নিকায়",
          "pageRange": "পৃষ্ঠা ১-২০",
          "lessons": [
            {
              "id": "c4-bud-ch1-l1",
              "name": "গৌতম বুদ্ধের ধর্মপ্রচার ও মহাপরিনির্বাণ",
              "page": "পৃষ্ঠা ১-১১",
              "description": "সারনাথের মৃগদাবে ধর্মচক্র প্রবর্তন সূত্র, চতুরার্য সত্য, আর্য অষ্টাঙ্গিক মার্গ ও কুশীনগরে অন্তিম উপদেশ"
            },
            {
              "id": "c4-bud-ch1-l2",
              "name": "ত্রিপিটক পরিচয়: সূত্র পিটক",
              "page": "পৃষ্ঠা ১২-২০",
              "description": "সূত্র পিটকের পাঁচ নিকায় (দীর্ঘ, মধ্যম, সংযুক্ত, অঙ্গুত্তর ও খুদ্দক নিকায়) ও খুদ্দক নিকায়ের গ্রন্থসমূহ"
            }
          ]
        },
        {
          "id": "c4-bud-ch2",
          "chapterNumber": 2,
          "name": "দ্বিতীয় অধ্যায়: আদর্শ জীবনচরিত",
          "description": "শ্রুতিধর আনন্দ থের, কৃশা গৌতমী ও বেনুবন বিহার দাতা মগধরাজ বিম্বিসারের জীবনাদর্শ",
          "pageRange": "পৃষ্ঠা ২১-৩৩",
          "lessons": [
            {
              "id": "c4-bud-ch2-l1",
              "name": "থের-থেরী পরিচিতি ও আনন্দ থের",
              "page": "পৃষ্ঠা ২১-২৭",
              "description": "বুদ্ধের কাকাতো ভাই শ্রুতিধর আনন্দ থের'র জন্মপরিচয়, চারটি গুণ ও প্রধান সেবক হওয়ার আটটি শর্ত"
            },
            {
              "id": "c4-bud-ch2-l2",
              "name": "কৃশা গৌতমী ও রাজা বিম্বিসার",
              "page": "পৃষ্ঠা ২৮-৩৩",
              "description": "মরণশীলতার সত্য উপলব্ধিতে কৃশা গৌতমী ও বৌদ্ধধর্মের কল্যাণে প্রথম বিহার দাতা রাজা বিম্বিসারের অবদান"
            }
          ]
        },
        {
          "id": "c4-bud-ch3",
          "chapterNumber": 3,
          "name": "তৃতীয় অধ্যায়: নীতিশিক্ষা ও কর্ম",
          "description": "অষ্টশীল (উপোসথ শীল), অষ্টপরিষ্কার দান, কুশল ও অকুশল কর্ম, কর্মের তিন দ্বার ও সম্রাট অশোক",
          "pageRange": "পৃষ্ঠা ৩৪-৫০",
          "lessons": [
            {
              "id": "c4-bud-ch3-l1",
              "name": "অষ্টশীল ও অষ্টপরিষ্কার দান",
              "page": "পৃষ্ঠা ৩৪-৪৩",
              "description": "পালি-বাংলায় অষ্টশীল প্রার্থনা, ত্রিচীবরসহ অষ্টপরিষ্কার দানের আটটি সামগ্রী ও মানবিক গুণাবলি অর্জন"
            },
            {
              "id": "c4-bud-ch3-l2",
              "name": "কর্ম ও কর্মফল",
              "page": "পৃষ্ঠা ৪৪-৫০",
              "description": "কায়-বাক্য-মন তিন দ্বারে কুশল-অকুশল কর্ম, কর্মফল ও চণ্ডাশোক থেকে ধর্মাশোকের উত্তরণ"
            }
          ]
        },
        {
          "id": "c4-bud-ch4",
          "chapterNumber": 4,
          "name": "চতুর্থ অধ্যায়: পূজা-উৎসব ও ঐতিহাসিক স্থান",
          "description": "আহার ও পানীয় পূজার গাথা, বুদ্ধ পূর্ণিমা (বেসাখ ডে) ও আষাঢ়ী পূর্ণিমা, ময়নামতি-পাহাড়পুর-নালন্দা-তক্ষশীলা ও ধর্মীয় সম্প্রীতি",
          "pageRange": "পৃষ্ঠা ৫১-৭১",
          "lessons": [
            {
              "id": "c4-bud-ch4-l1",
              "name": "পূজা-উৎসব ও ধর্মীয় সম্প্রীতি",
              "page": "পৃষ্ঠা ৫১-৬১",
              "description": "আহার ও পানীয় পূজার নিয়ম ও পালি-বাংলা গাথা, বুদ্ধ-আষাঢ়ী পূর্ণিমার তাৎপর্য ও অন্যান্য ধর্মের উৎসব"
            },
            {
              "id": "c4-bud-ch4-l2",
              "name": "ঐতিহাসিক স্থান",
              "page": "পৃষ্ঠা ৬২-৭১",
              "description": "শালবন বিহার (কুমিল্লা), পাহাড়পুর মহাবিহার, নালন্দা মহাবিহার ও তক্ষশীলার ঐতিহাসিক গুরুত্ব ও সংরক্ষণ"
            }
          ]
        },
        {
          "id": "c4-bud-ch5",
          "chapterNumber": 5,
          "name": "পঞ্চম অধ্যায়: জাতকে জীব ও প্রকৃতি",
          "description": "জাতকের তিন অংশ, শশক জাতক, কুরঙ্গমৃগ জাতক, কপোত জাতক এবং জীববৈচিত্র্য ও পরিবেশ সংরক্ষণ",
          "pageRange": "পৃষ্ঠা ৭২-৮৬",
          "lessons": [
            {
              "id": "c4-bud-ch5-l1",
              "name": "জাতক পরিচিতি, শশক ও কুরঙ্গমৃগ জাতক",
              "page": "পৃষ্ঠা ৭২-৭৯",
              "description": "৫৪৯ বোধিসত্ত্ব জন্ম ও খুদ্দক নিকায়ের জাতক, দেবরাজ ইন্দ্রের শশক পরীক্ষা এবং হরিণ-শতপত্র-কচ্ছপের মৈত্রী"
            },
            {
              "id": "c4-bud-ch5-l2",
              "name": "কপোত জাতক ও জীববৈচিত্র্য সংরক্ষণ",
              "page": "পৃষ্ঠা ৮০-৮৬",
              "description": "'লোভে পাপ, পাপে মৃত্যু' শিক্ষায় কপোত জাতক এবং প্রাকৃতিক ভারসাম্য ও জীববৈচিত্র্য সুরক্ষা"
            }
          ]
        }
      ]
    },
    {
      "subjectKey": "christian",
      "subjectName": "খ্রিষ্টধর্ম ও নৈতিক শিক্ষা",
      "chapters": [
        {
          "id": "c4-chr-ch1",
          "chapterNumber": 1,
          "name": "প্রথম অধ্যায়: ঈশ্বরের দশ আজ্ঞা ও নৈতিক শিক্ষা",
          "description": "নরহত্যা ও চুরি না করা, রিপুর দমন, পিতা-মাতা ও গুরুজনকে সম্মান, মিথ্যা ও লোভ-লালসা পরিহার এবং নৈতিক জীবনযাপন",
          "pageRange": "পৃষ্ঠা ১-২২",
          "lessons": [
            {
              "id": "c4-chr-ch1-l1",
              "name": "পাঠ ১: নরহত্যা করবে না (৫ম / ৬ষ্ঠ আজ্ঞার শিক্ষা)",
              "page": "পৃষ্ঠা ৩-৫",
              "description": "সিনাই/সীনয় পর্বতে দুটি প্রস্তর ফলকে দশ আজ্ঞা লাভ ও নির্দোষের প্রাণরক্ষা"
            },
            {
              "id": "c4-chr-ch1-l2",
              "name": "পাঠ ২: চুরি করবে না (৭ম / ৮ম আজ্ঞার শিক্ষা)",
              "page": "পৃষ্ঠা ৬-৮",
              "description": "অন্যের সম্পত্তি না নেওয়া, মানুষের পরিশ্রমের ফসলের যত্ন ও স্বর্গের জন্য ধন সঞ্চয়"
            },
            {
              "id": "c4-chr-ch1-l3",
              "name": "পাঠ ৩: পরস্ত্রীতে বা পরপুরুষে লোভ করবে না (৯ম / ১০ম আজ্ঞার শিক্ষা)",
              "page": "পৃষ্ঠা ৯-১১",
              "description": "সুমনা ও মলয়ের গল্পের মাধ্যমে চিন্তা ও রিপুর তাড়না থেকে সংযত থাকা"
            },
            {
              "id": "c4-chr-ch1-l4",
              "name": "পাঠ ৪: পিতা-মাতা ও গুরুজনের সম্মান ও শ্রদ্ধা",
              "page": "পৃষ্ঠা ১২-১৪",
              "description": "চতুর্থ/পঞ্চম আজ্ঞা অনুসারে পিতা-মাতা ও প্রবীণদের সেবা-যত্ন ও মর্যাদা দান"
            },
            {
              "id": "c4-chr-ch1-l5",
              "name": "পাঠ ৫: মিথ্যা কথা ও লোভ-লালসা পরিহার",
              "page": "পৃষ্ঠা ১৫-১৭",
              "description": "রাজা দাউদকে প্রবক্তা নাথানের মেষশাবকের গল্প ও যুদাসের লোভের পরিণতি"
            },
            {
              "id": "c4-chr-ch1-l6",
              "name": "পাঠ ৬: নৈতিক জীবনযাপন",
              "page": "পৃষ্ঠা ১৮-২২",
              "description": "সীমাবদ্ধতার ঊর্ধ্বে থেকে শ্যামলার মতো সৎপথে ও নৈতিক মূল্যবোধে জীবন গঠন"
            }
          ]
        },
        {
          "id": "c4-chr-ch2",
          "chapterNumber": 2,
          "name": "দ্বিতীয় অধ্যায়: যীশু ঈশ্বর ও মানুষ",
          "description": "যীশু ঈশ্বর (আদিতে বাণী), যীশুর ঐশ স্বভাব ও শক্তি, রক্তমাংসের মানুষ যীশু, ১২ বছর বয়সে মন্দির, ঝড় ও সাগর থামানো এবং পিতরকে দায়িত্ব দান",
          "pageRange": "পৃষ্ঠা ২৩-৪৬",
          "lessons": [
            {
              "id": "c4-chr-ch2-l1",
              "name": "পাঠ ১: যীশু ঈশ্বর",
              "page": "পৃষ্ঠা ২৩-২৫",
              "description": "আদিতে বাণী, সত্যকার আলোর বিষয়ে যোহনের সাক্ষ্য ও ঈশ্বরের সন্তান হওয়ার অধিকার"
            },
            {
              "id": "c4-chr-ch2-l2",
              "name": "পাঠ ২: যীশুর ঐশ স্বভাব",
              "page": "পৃষ্ঠা ২৬-২৮",
              "description": "ক্রুশমৃত্যু পর্যন্ত পিতার আনুগত্য, মৃতকে জীবন দান ও শ্রেষ্ঠ নাম লাভ"
            },
            {
              "id": "c4-chr-ch2-l3",
              "name": "পাঠ ৩: যীশু মানুষ",
              "page": "পৃষ্ঠা ২৯-৩১",
              "description": "নাজারেথে মারীয়া ও যোসেফের পরিবারে রক্তমাংসের মানুষ হিসেবে বেড়ে ওঠা"
            },
            {
              "id": "c4-chr-ch2-l4",
              "name": "পাঠ ৪: যীশুর মানবীয় স্বভাব",
              "page": "পৃষ্ঠা ৩২-৩৪",
              "description": "১২ বছর বয়সে নিস্তারপর্বে যিরুশালেমে যাওয়া ও নাইন নগরে বিধবা মায়ের প্রতি করুণা"
            },
            {
              "id": "c4-chr-ch2-l5",
              "name": "পাঠ ৫: যীশুর ঐশগুণ",
              "page": "পৃষ্ঠা ৩৫-৩৭",
              "description": "সাগরের ঘূর্ণিঝড় থামাতে বাতাসকে 'শান্ত হও, স্থির হও' আদেশ দান"
            },
            {
              "id": "c4-chr-ch2-l6",
              "name": "পাঠ ৬: যীশুর ঐশগুণে অনুপ্রেরণা লাভ",
              "page": "পৃষ্ঠা ৩৮-৪০",
              "description": "রাতের চতুর্থ প্রহরে জলের ওপর হেঁটে পিতরের ভয় দূর করা ও সাহস দান"
            },
            {
              "id": "c4-chr-ch2-l7",
              "name": "পাঠ ৭: যীশুকে অনুসরণ করা",
              "page": "পৃষ্ঠা ৪১-৪৬",
              "description": "সিমোন পিতরকে তিনবার প্রশ্ন ও মেষশাবক-মেষদের পালনের দায়িত্ব অর্পণ"
            }
          ]
        },
        {
          "id": "c4-chr-ch3",
          "chapterNumber": 3,
          "name": "তৃতীয় অধ্যায়: উদারতা ও ন্যায়-অন্যায়বোধ",
          "description": "গরিব বিধবার দান, পাঁচ হাজার লোককে খাওয়ানো, মেঘনা-সুমন-সুরেশ-মোহনার দৃষ্টান্ত, দেশপ্রেম, আনানিয়াস-সাফীরা, সক্কেয়, পৌল, তিন যুবক ও রাজা শলোমন",
          "pageRange": "পৃষ্ঠা ৪৭-৮৮",
          "lessons": [
            {
              "id": "c4-chr-ch3-l1",
              "name": "পাঠ ১: উদারতা",
              "page": "পৃষ্ঠা ৪৭-৫০",
              "description": "সমাজগৃহের দানবাক্সে গরিব বিধবার সর্বস্ব দুটি মুদ্রা দানের শ্রেষ্ঠত্ব"
            },
            {
              "id": "c4-chr-ch3-l2",
              "name": "পাঠ ২: উদারতা অনুশীলন",
              "page": "পৃষ্ঠা ৫১-৫৩",
              "description": "আন্দ্রিয়ের আনা ৫টি রুটি ও ২টি মাছ দিয়ে পাঁচ হাজার লোকের আহার ও ১২ ঝুড়ি অবশিষ্ট"
            },
            {
              "id": "c4-chr-ch3-l3",
              "name": "পাঠ ৩: ত্যাগের মনোভাব",
              "page": "পৃষ্ঠা ৫৪-৫৬",
              "description": "প্রতিমার প্রতি মেঘনার ত্যাগের মনোভাব ও নিজের ক্রুশ তুলে যীশুকে অনুসরণ"
            },
            {
              "id": "c4-chr-ch3-l4",
              "name": "পাঠ ৪: সদাচার",
              "page": "পৃষ্ঠা ৫৭-৬০",
              "description": "বিশ্রামবারে নুলো হাতওয়ালা লোককে সুস্থ করা ও শিক্ষকের কাছে সুমনের সত্য স্বীকার"
            },
            {
              "id": "c4-chr-ch3-l5",
              "name": "পাঠ ৫: পারস্পরিক শ্রদ্ধাবোধ",
              "page": "পৃষ্ঠা ৬১-৬৪",
              "description": "কাফার্নাউমে শিশুদের আশীর্বাদ এবং বাজারে রতন ও সুরেশের পরস্পর সহযোগিতা"
            },
            {
              "id": "c4-chr-ch3-l6",
              "name": "পাঠ ৬: সহমর্মিতা",
              "page": "পৃষ্ঠা ৬৫-৬৭",
              "description": "চন্দনার অসুস্থ বাবাকে মোহনার ডাক্তার বাবার চিকিৎসা ও মৃত লাজারকে জীবন দান"
            },
            {
              "id": "c4-chr-ch3-l7",
              "name": "পাঠ ৭: দেশপ্রেম",
              "page": "পৃষ্ঠা ৬৮-৭০",
              "description": "মায়ের মতো দেশকে ভালোবাসা ও কাফার্নাউমে মাছের মুখের মুদ্রায় মন্দিরের কর প্রদান"
            },
            {
              "id": "c4-chr-ch3-l8",
              "name": "পাঠ ৮: ন্যায়-অন্যায়বোধ",
              "page": "পৃষ্ঠা ৭১-৭৩",
              "description": "পবিত্র আত্মার কাছে মিথ্যা বলায় আনানিয়াস ও সাফীরার পরিণতি ও সঞ্জয়ের ঘটনা"
            },
            {
              "id": "c4-chr-ch3-l9",
              "name": "পাঠ ৯: ন্যায়-অন্যায়ের পার্থক্য",
              "page": "পৃষ্ঠা ৭৪-৭৬",
              "description": "কর-আদায়কারী সক্কেয়ের পরিবর্তন এবং ক্ষমাশীল রাজা ও নিষ্ঠুর কর্মচারীর দৃষ্টান্ত"
            },
            {
              "id": "c4-chr-ch3-l10",
              "name": "পাঠ ১০: অন্যায়ের পথ পরিহার",
              "page": "পৃষ্ঠা ৭৭-৭৯",
              "description": "দামাস্কাসের পথে শৌলের দর্শন ও অনানিয়াসের মাধ্যমে বাপ্তিস্ম লাভ"
            },
            {
              "id": "c4-chr-ch3-l11",
              "name": "পাঠ ১১: ন্যায়ের পথ অবলম্বন",
              "page": "পৃষ্ঠা ৮০-৮৩",
              "description": "রাজা নবৃখদনিৎসরের সোনার মূর্তি পূজায় অস্বীকৃতি ও অগ্নিকুণ্ডে তিন যুবকের রক্ষা"
            },
            {
              "id": "c4-chr-ch3-l12",
              "name": "পাঠ ১২: ন্যায়ের পক্ষ সমর্থন",
              "page": "পৃষ্ঠা ৮৪-৮৮",
              "description": "দুজন মহিলার জীবিত শিশু নিয়ে বিচারে রাজা শলোমনের প্রজ্ঞাপূর্ণ ন্যায়বিচার"
            }
          ]
        },
        {
          "id": "c4-chr-ch4",
          "chapterNumber": 4,
          "name": "চতুর্থ অধ্যায়: শান্তিপূর্ণ সহাবস্থান",
          "description": "ভালোবাসার প্রধান দুটি আজ্ঞা, মাদার তেরেজা ও ফাদার বব, মারীয়া-এলিজাবেথ, ধনী-লাজার, চার ধর্মের মূলশিক্ষা ও বিশ্বভ্রাতৃত্ব",
          "pageRange": "পৃষ্ঠা ৮৯-১২৪",
          "lessons": [
            {
              "id": "c4-chr-ch4-l1",
              "name": "পাঠ ১: খ্রীষ্টধর্মের প্রধান দুটি আজ্ঞা",
              "page": "পৃষ্ঠা ৮৯-৯১",
              "description": "সর্বান্তকরণে ঈশ্বরকে ও নিজের মতো প্রতিবেশীকে ভালোবাসা"
            },
            {
              "id": "c4-chr-ch4-l2",
              "name": "পাঠ ২: বাস্তব জীবনে প্রধান দুটি আজ্ঞার অনুশীলন",
              "page": "পৃষ্ঠা ৯২-৯৪",
              "description": "গেৎশিমানী বাগানে যীশুর পিতার ইচ্ছা পালন ও মাদার তেরেজার আর্তমানবতার সেবা"
            },
            {
              "id": "c4-chr-ch4-l3",
              "name": "পাঠ ৩: একমাত্র ঈশ্বরের আরাধনা",
              "page": "পৃষ্ঠা ৯৫-৯৭",
              "description": "মারীয়া ও জাখারিয়ের প্রশংসাগীতি এবং সবকিছুর ঊর্ধ্বে ঈশ্বরকে স্থান দান"
            },
            {
              "id": "c4-chr-ch4-l4",
              "name": "পাঠ ৪: প্রতিবেশীকে সেবা ও সাহায্য",
              "page": "পৃষ্ঠা ৯৮-১০০",
              "description": "যুদেয়ায় বৃদ্ধা জ্ঞাতি বোন এলিজাবেথকে কুমারী মারীয়ার তিন মাস সেবা ও সারাহ্ ইসলামের অঙ্গদান"
            },
            {
              "id": "c4-chr-ch4-l5",
              "name": "পাঠ ৫: জীবন বাস্তবতায় প্রতিবেশীকে ভালোবাসা",
              "page": "পৃষ্ঠা ১০১-১০৪",
              "description": "ধনী লোক ও গরিব ভিখারি লাজারের উপমা এবং সাইকেলে ফাদার বব ভাইয়ের সেবা"
            },
            {
              "id": "c4-chr-ch4-l6",
              "name": "পাঠ ৬: অন্যান্য ধর্মের মূলশিক্ষা",
              "page": "পৃষ্ঠা ১০৫-১০৮",
              "description": "ত্রিত্ব এক ঈশ্বর ও বাংলাদেশের প্রধান চার ধর্মের মানুষের মাঝে সম্প্রীতি"
            },
            {
              "id": "c4-chr-ch4-l7",
              "name": "পাঠ ৭: অন্যান্য ধর্মের প্রতি শ্রদ্ধা",
              "page": "পৃষ্ঠা ১০৯-১১২",
              "description": "সব ধর্মের উৎসবের প্রতি সহনশীলতা, সংলাপ ও ঈশ্বরের সৃষ্ট পৃথিবীর আবাসভূমি"
            },
            {
              "id": "c4-chr-ch4-l8",
              "name": "পাঠ ৮: সহাবস্থানের উপায় চিহ্নিতকরণ",
              "page": "পৃষ্ঠা ১১৩-১১৫",
              "description": "কুসংস্কার ও অন্ধবিশ্বাস পরিহার করে অসাম্প্রদায়িক ঐক্যবন্ধন স্থাপন"
            },
            {
              "id": "c4-chr-ch4-l9",
              "name": "পাঠ ৯: অন্যান্য ধর্মের মানুষের সঙ্গে শান্তিপূর্ণ সহাবস্থান",
              "page": "পৃষ্ঠা ১১৬-১১৮",
              "description": "কুয়োর ধারে সামারীয় নারীর সাথে যীশুর সংলাপ ও বিশ্বভ্রাতৃত্ব"
            },
            {
              "id": "c4-chr-ch4-l10",
              "name": "পাঠ ১০: শান্তিপূর্ণ সহাবস্থানের ফলাফল",
              "page": "পৃষ্ঠা ১১৯-১২৪",
              "description": "পবিত্রতা, জনজীবনে স্থিতি, মানসিক প্রশান্তি ও মানুষে মানুষে পুনর্মিলন"
            }
          ]
        },
        {
          "id": "c4-chr-ch5",
          "chapterNumber": 5,
          "name": "পঞ্চম অধ্যায়: জলবায়ু পরিবর্তন ও খ্রীষ্টীয় দায়িত্ব",
          "description": "আবহাওয়া ও জলবায়ু, গ্রিনহাউস গ্যাস ও তাপমাত্রা বৃদ্ধি, নোহর জাহাজ, সমাজে জলবায়ুর প্রভাব, এদেন উদ্যানে বৃক্ষরোপণ ও পোপ ফ্রান্সিসের 'লাউদাতো সি'",
          "pageRange": "পৃষ্ঠা ১২৫-১৪২",
          "lessons": [
            {
              "id": "c4-chr-ch5-l1",
              "name": "পাঠ ১: জলবায়ু পরিবর্তন",
              "page": "পৃষ্ঠা ১২৫-১২৭",
              "description": "৩০-৩৫ বছরের আবহাওয়ার গড় হিসেবে জলবায়ু ও অপরিকল্পিত শিল্পায়নের প্রভাব"
            },
            {
              "id": "c4-chr-ch5-l2",
              "name": "পাঠ ২: জলবায়ু পরিবর্তনের কারণ",
              "page": "পৃষ্ঠা ১২৮-১৩০",
              "description": "গ্রিনহাউস গ্যাস, জীবাশ্ম জ্বালানি, বৃক্ষনিধন ও সমুদ্রপৃষ্ঠের উচ্চতা বৃদ্ধি"
            },
            {
              "id": "c4-chr-ch5-l3",
              "name": "পাঠ ৩: জলবায়ু পরিবর্তনের বিরূপ প্রভাব",
              "page": "পৃষ্ঠা ১৩১-১৩৩",
              "description": "মানুষের পাপে প্রলয় ও চল্লিশ দিনের বৃষ্টিতে নোহর জাহাজে প্রাণিকুলের বংশরক্ষা"
            },
            {
              "id": "c4-chr-ch5-l4",
              "name": "পাঠ ৪: মানব সমাজে জলবায়ু পরিবর্তনের প্রভাব",
              "page": "পৃষ্ঠা ১৩৪-১৩৬",
              "description": "তীব্র তাপপ্রবাহ, খাদ্য নিরাপত্তা ও স্বাস্থ্যের ওপর জলবায়ু পরিবর্তনের বিরূপ প্রভাব"
            },
            {
              "id": "c4-chr-ch5-l5",
              "name": "পাঠ ৫: বাইবেলের আলোকে বৃক্ষরোপণের গুরুত্ব",
              "page": "পৃষ্ঠা ১৩৭-১৩৯",
              "description": "আদিপুস্তকে এদেন উদ্যান সৃষ্টি, বৃক্ষরোপণ ও খ্রীষ্টীয় ক্রুশ বৃক্ষের গুরুত্ব"
            },
            {
              "id": "c4-chr-ch5-l6",
              "name": "পাঠ ৬: পরিবেশের যত্ন ও সুরক্ষা",
              "page": "পৃষ্ঠা ১৪০-১৪২",
              "description": "পোপ ফ্রান্সিসের 'লাউদাতো সি' (তোমার প্রশংসা হোক) পত্রে অভিন্ন বসতবাটি সুরক্ষার আহ্বান"
            }
          ]
        }
      ]
    }
  ],
  "class-5": [
    {
      "subjectKey": "bangla",
      "subjectName": "বাংলা",
      "chapters": [
        {
          "id": "c5-b-ch1",
          "chapterNumber": 1,
          "name": "পাঠ ১: বৈচিত্র্যময় বাংলাদেশ",
          "description": "বাংলাদেশের ভৌগোলিক রূপ, বিভিন্ন ধর্মের মানুষের সহাবস্থান, ক্ষুদ্র নৃগোষ্ঠী ও সাংস্কৃতিক বৈচিত্র্য",
          "pageRange": "পৃষ্ঠা ১-৫",
          "lessons": [
            {
              "id": "c5-b-ch1-l1",
              "name": "বিষয়বস্তু পঠন ও শব্দার্থ",
              "page": "পৃষ্ঠা ১-৩",
              "description": "প্রকৃতির রূপ ও বাংলাদেশের বিভিন্ন সম্প্রদায়ের মানুষ"
            },
            {
              "id": "c5-b-ch1-l2",
              "name": "অনুশীলন ও প্রশ্নোত্তর",
              "page": "পৃষ্ঠা ৪-৫",
              "description": "যুক্তবর্ণ, শূন্যস্থান পূরণ ও বর্ণনামূলক প্রশ্নোত্তর"
            }
          ]
        },
        {
          "id": "c5-b-ch2",
          "chapterNumber": 2,
          "name": "পাঠ ২: তিতুমীর",
          "description": "ব্রিটিশবিরোধী আন্দোলনের বীর যোদ্ধা শহীদ মীর নিসার আলী তিতুমীর ও বাঁশের কেল্লার ঐতিহাসিক প্রতিরোধ",
          "pageRange": "পৃষ্ঠা ৬-১৮",
          "lessons": [
            {
              "id": "c5-b-ch2-l1",
              "name": "তিতুমীরের জীবন ও বাঁশের কেল্লা",
              "page": "পৃষ্ঠা ৬-১২",
              "description": "১৭৮২ সালে হায়দারপুর গ্রামে জন্ম, কুস্তি ও লাঠিখেলা, নারিকেলবাড়িয়ায় বাঁশের কেল্লা নির্মাণ"
            },
            {
              "id": "c5-b-ch2-l2",
              "name": "লড়াই ও ঐতিহাসিক আত্মত্যাগ",
              "page": "পৃষ্ঠা ১৩-১৮",
              "description": "ইংরেজ বাহিনীর কামান ও বীর তিতুমীরের শাহাদাত"
            }
          ]
        },
        {
          "id": "c5-b-ch3",
          "chapterNumber": 3,
          "name": "পাঠ ৩: দূরের পাল্লা (সত্যেন্দ্রনাথ দত্ত)",
          "description": "ছন্দের জাদুকর সত্যেন্দ্রনাথ দত্তের বিখ্যাত কবিতা 'দূরের পাল্লা' - নদীর রূপ ও মাঝিদের বৈঠা বাওয়ার দৃশ্য",
          "pageRange": "পৃষ্ঠা ১৯-২৩",
          "lessons": [
            {
              "id": "c5-b-ch3-l1",
              "name": "কবিতা আবৃত্তি ও চরণার্থ",
              "page": "পৃষ্ঠা ১৯-২১",
              "description": "ছিপখান তিন-দাঁড়, তিনজন মাল্লা, নদীর দুই তীরের স্নিগ্ধ রূপ"
            },
            {
              "id": "c5-b-ch3-l2",
              "name": "কবিতার মূলভাব ও শব্দার্থ",
              "page": "পৃষ্ঠা ২২-২৩",
              "description": "ছন্দ, অন্ত্যমিল ও অনুশীলনী প্রশ্ন"
            }
          ]
        },
        {
          "id": "c5-b-ch4",
          "chapterNumber": 4,
          "name": "পাঠ ৪: পত্র লিখি",
          "description": "ব্যক্তিগত ও আনুষ্ঠানিক চিঠি লেখার নিয়ম, খামের ওপর ঠিকানা ও ডাকটিকিট লাগানো",
          "pageRange": "পৃষ্ঠা ২৪-২৭",
          "lessons": [
            {
              "id": "c5-b-ch4-l1",
              "name": "চিঠির বিভিন্ন অংশ ও কাঠামো",
              "page": "পৃষ্ঠা ২৪-২৫",
              "description": "মঙ্গলসূচক শব্দ, সম্ভাষণ, মূল বক্তব্য ও ইতি"
            },
            {
              "id": "c5-b-ch4-l2",
              "name": "ব্যবহারিক পত্র রচনা",
              "page": "পৃষ্ঠা ২৬-২৭",
              "description": "বন্ধুকে ভ্রমণের অভিজ্ঞতা জানিয়ে চিঠি লেখা"
            }
          ]
        },
        {
          "id": "c5-b-ch5",
          "chapterNumber": 5,
          "name": "পাঠ ৫: ঠিক আছে (সুকুমার বড়ুয়া)",
          "description": "ছড়াকার সুকুমার বড়ুয়ার মজার ছড়া 'ঠিক আছে' — অপ্রতুল খাবারের আয়োজনেও অতিথির হাসিমুখে সন্তুষ্টি",
          "pageRange": "পৃষ্ঠা ২৮-৩১",
          "lessons": [
            {
              "id": "c5-b-ch5-l1",
              "name": "ছড়া আবৃত্তি ও অর্থবোধ",
              "page": "পৃষ্ঠা ২৮-২৯",
              "description": "অসময়ে আসা মেহমানের ভাঙা থালা, লিক-করা বাটি ও শিক-থাকা ছাতা পেয়েও আনন্দ"
            },
            {
              "id": "c5-b-ch5-l2",
              "name": "অনুশীলনী ও ভাষা ব্যবহার",
              "page": "পৃষ্ঠা ৩০-৩১",
              "description": "শব্দার্থ, যুক্তবর্ণ ও ছড়ার ভাব বিনিময়"
            }
          ]
        },
        {
          "id": "c5-b-ch6",
          "chapterNumber": 6,
          "name": "পাঠ ৬: সুখু আর দুখু",
          "description": "দক্ষিণারঞ্জন মিত্র মজুমদারের লোককথা 'সুখু আর দুখু' — পরোপকার ও নম্রতার সুফল বনাম লোভের কুফল",
          "pageRange": "পৃষ্ঠা ৩২-৩৭",
          "lessons": [
            {
              "id": "c5-b-ch6-l1",
              "name": "দুখু, চাঁদের বুড়ি ও সুখুর কাহিনি",
              "page": "পৃষ্ঠা ৩২-৩৪",
              "description": "কলাগাছ ও ঘোড়ার উপকার করে দুখুর সোনাদানা লাভ এবং লোভী সুখুর দুর্দশা"
            },
            {
              "id": "c5-b-ch6-l2",
              "name": "প্রশ্নোত্তর ও ভাষার অনুশীলন",
              "page": "পৃষ্ঠা ৩৫-৩৭",
              "description": "‘কাটা’ শব্দের ভিন্নার্থ, বাক্য গঠন ও সংক্ষিপ্ত প্রশ্ন"
            }
          ]
        },
        {
          "id": "c5-b-ch7",
          "chapterNumber": 7,
          "name": "পাঠ ৭: সাইক্লোন (শামসুর রাহমান)",
          "description": "কবি শামসুর রাহমানের কবিতা 'সাইক্লোন' — প্রলয়ঙ্করী ঘূর্ণিঝড়ের তাণ্ডব ও প্রকৃতির ছন্দময় চিত্র",
          "pageRange": "পৃষ্ঠা ৩৮-৪১",
          "lessons": [
            {
              "id": "c5-b-ch7-l1",
              "name": "কবিতা আবৃত্তি ও ঝড়ের দৃশ্য",
              "page": "পৃষ্ঠা ৩৮-৩৯",
              "description": "তাল-খই-বই উড়ে যাওয়া, চরকি ঘোরা ঘূর্ণি হাওয়া ও খড়ের ঘর ভেসে যাওয়ার চিত্র"
            },
            {
              "id": "c5-b-ch7-l2",
              "name": "অনুশীলনী ও ছন্দবোধ",
              "page": "পৃষ্ঠা ৪০-৪১",
              "description": "শব্দার্থ, মিলশব্দ ও কবিতার প্রশ্নোত্তর"
            }
          ]
        },
        {
          "id": "c5-b-ch8",
          "chapterNumber": 8,
          "name": "পাঠ ৮: রয়েল বেঙ্গল টাইগার",
          "description": "সুন্দরবনের গৌরব রয়েল বেঙ্গল টাইগার, বাসস্থান, খাদ্যাভ্যাস এবং বিলুপ্তির হাত থেকে বাঘ রক্ষার তাগিদ",
          "pageRange": "পৃষ্ঠা ৪২-৪৬",
          "lessons": [
            {
              "id": "c5-b-ch8-l1",
              "name": "বাঘের রূপ ও প্রকৃতি",
              "page": "পৃষ্ঠা ৪২-৪৪",
              "description": "হলুদ-কালো ডোরাকাটা রূপ, শিকারের কৌশল ও ম্যানগ্রোভ বন"
            },
            {
              "id": "c5-b-ch8-l2",
              "name": "সংরক্ষণ ও পরিবেশের ভারসাম্য",
              "page": "পৃষ্ঠা ৪৫-৪৬",
              "description": "বাঘ শিকার রোধ, বন সুরক্ষা ও জীববৈচিত্র্য"
            }
          ]
        },
        {
          "id": "c5-b-ch9",
          "chapterNumber": 9,
          "name": "পাঠ ৯: টুকটুক ও চিকু",
          "description": "টুকটুকের আহত বিড়ালছানা চিকুকে সেবা-যত্ন, ‘প্রাণীদের বন্ধু’ ক্লাব ও প্রাণীর প্রতি মমতার গল্প",
          "pageRange": "পৃষ্ঠা ৪৭-৫২",
          "lessons": [
            {
              "id": "c5-b-ch9-l1",
              "name": "টুকটুক ও চিকুর বন্ধুত্ব",
              "page": "পৃষ্ঠা ৪৭-৪৯",
              "description": "আহত বিড়ালছানা চিকুর চিকিৎসা ও মামাতো ভাইবোন রাতুল-নীলার সাথে আনন্দের দিন"
            },
            {
              "id": "c5-b-ch9-l2",
              "name": "অনুশীলনী ও প্রাণীর যত্ন",
              "page": "পৃষ্ঠা ৫০-৫২",
              "description": "পোষা ও আশপাশের প্রাণীর প্রতি দায়িত্ববোধ ও প্রশ্নোত্তর"
            }
          ]
        },
        {
          "id": "c5-b-ch10",
          "chapterNumber": 10,
          "name": "পাঠ ১০: রাখাল ছেলে (জসীমউদ্দীন)",
          "description": "পল্লীকবি জসীমউদ্দীনের বিখ্যাত কবিতা 'রাখাল ছেলে' - গ্রামবাংলার রাখালের আনন্দময় কর্মব্যস্ত দিন",
          "pageRange": "পৃষ্ঠা ৫৩-৫৬",
          "lessons": [
            {
              "id": "c5-b-ch10-l1",
              "name": "কবিতা আবৃত্তি ও সারসংক্ষেপ",
              "page": "পৃষ্ঠা ৫৩-৫৪",
              "description": "বাঁশি বাজানো, মাঠে গরু চড়ানো ও নদীর কূল"
            },
            {
              "id": "c5-b-ch10-l2",
              "name": "অনুশীলনী ও কবিতার মূল সুর",
              "page": "পৃষ্ঠা ৫৫-৫৬",
              "description": "গ্রামবাংলার রূপ ও রাখালের সারল্য"
            }
          ]
        },
        {
          "id": "c5-b-ch11",
          "chapterNumber": 11,
          "name": "পাঠ ১১: কুটির শিল্প",
          "description": "বাংলার ঐতিহ্যবাহী কুটির শিল্প, তাঁত, কাঁসা-পিতল, শীতলপাটি ও মৃৎশিল্প",
          "pageRange": "পৃষ্ঠা ৫৭-৬২",
          "lessons": [
            {
              "id": "c5-b-ch11-l1",
              "name": "হাতে তৈরি শিল্পের রূপ",
              "page": "পৃষ্ঠা ৫৭-৫৯",
              "description": "মাটির হাড়ি, নকশিকাঁথা, বাঁশ-বেতের সামগ্রী"
            },
            {
              "id": "c5-b-ch11-l2",
              "name": "শিল্পীদের শ্রম ও অর্থনীতি",
              "page": "পৃষ্ঠা ৬০-৬২",
              "description": "গ্রামীণ অর্থনীতি ও দেশীয় ঐতিহ্যের গুরুত্ব"
            }
          ]
        },
        {
          "id": "c5-b-ch12",
          "chapterNumber": 12,
          "name": "পাঠ ১২: শিষ্যের সাধনা",
          "description": "গুরু দ্রোণ ও শিষ্য একলব্যের একাগ্র নিষ্ঠা এবং নিবিড় অনুশীলনে সেরা তিরন্দাজ হয়ে ওঠার গল্প",
          "pageRange": "পৃষ্ঠা ৬৩-৬৮",
          "lessons": [
            {
              "id": "c5-b-ch12-l1",
              "name": "একলব্যের ধনুর্বিদ্যা সাধনা",
              "page": "পৃষ্ঠা ৬৩-৬৫",
              "description": "গুরু দ্রোণের মাটির মূর্তি গড়ে বনের ভেতর একলব্যের নীরব অনুশীলন"
            },
            {
              "id": "c5-b-ch12-l2",
              "name": "নিবিড় অনুশীলনের শক্তি",
              "page": "পৃষ্ঠা ৬৬-৬৮",
              "description": "কুকুরের ঘটনায় একলব্যের দক্ষতা প্রকাশ ও অধ্যবসায়ের শিক্ষা"
            }
          ]
        },
        {
          "id": "c5-b-ch13",
          "chapterNumber": 13,
          "name": "পাঠ ১৩: পাখির মতো (আল মাহমুদ)",
          "description": "কবি আল মাহমুদের ছড়া-কবিতা 'পাখির মতো' — কর্ণফুলীর তীরে কাঁঠালচাঁপা ও বকুলের ডালে পাখির মতো উড়ে বেড়ানোর আকুলতা",
          "pageRange": "পৃষ্ঠা ৬৯-৭৩",
          "lessons": [
            {
              "id": "c5-b-ch13-l1",
              "name": "কবিতা পাঠ ও ছন্দ",
              "page": "পৃষ্ঠা ৬৯-৭১",
              "description": "কর্ণফুলীর কূল, কাঁঠালচাঁপা-বকুলের শাখা ও সবুজ ডালে উড়ে বেড়ানোর কল্পনা"
            },
            {
              "id": "c5-b-ch13-l2",
              "name": "অনুশীলন ও কবিকৃতি",
              "page": "পৃষ্ঠা ৭২-৭৩",
              "description": "শব্দার্থ, বাক্য তৈরি ও কল্পনার বিস্তার"
            }
          ]
        },
        {
          "id": "c5-b-ch14",
          "chapterNumber": 14,
          "name": "পাঠ ১৪: কুপোকাত (মুনীর চৌধুরী)",
          "description": "নাট্যকার মুনীর চৌধুরীর হাস্যরসাত্মক নাটিকা 'কুপোকাত' — চতুর খরগোশের বুদ্ধিতে অত্যাচারী বাঘের কুয়ায় পতন",
          "pageRange": "পৃষ্ঠা ৭৪-৮৩",
          "lessons": [
            {
              "id": "c5-b-ch14-l1",
              "name": "নাটিকার চরিত্র ও মজার ঘটনা",
              "page": "পৃষ্ঠা ৭৪-৭৮",
              "description": "সভাপতি মোষ, শেয়াল, সজারু, খরগোশ ও বাঘের বুদ্ধিদীপ্ত সংলাপ"
            },
            {
              "id": "c5-b-ch14-l2",
              "name": "ভাষা অনুশীলন ও নাট্যাভিনয়",
              "page": "পৃষ্ঠা ৭৯-৮৩",
              "description": "সংলাপ ও অভিনয়ের মাধ্যমে বুদ্ধির জয় অনুধাবন"
            }
          ]
        },
        {
          "id": "c5-b-ch15",
          "chapterNumber": 15,
          "name": "পাঠ ১৫: সংকল্প (কাজী নজরুল ইসলাম)",
          "description": "জাতীয় কবি কাজী নজরুল ইসলামের অমর উদ্দীপনামূলক কবিতা 'সংকল্প' - বিশ্বজগৎ দেখার অদম্য সংকল্প",
          "pageRange": "পৃষ্ঠা ৮৪-৮৯",
          "lessons": [
            {
              "id": "c5-b-ch15-l1",
              "name": "কবিতা আবৃত্তি ও ব্যাখ্যা",
              "page": "পৃষ্ঠা ৮৪-৮৬",
              "description": "থাকব না কো বদ্ধ ঘরে, দেখব এবার জগৎটাকে"
            },
            {
              "id": "c5-b-ch15-l2",
              "name": "বীরত্বের চেতনা ও অনুশীলন",
              "page": "পৃষ্ঠা ৮৭-৮৯",
              "description": "শব্দার্থ, যুক্তবর্ণ ও অসীম সাহসিকতার প্রশ্ন"
            }
          ]
        },
        {
          "id": "c5-b-ch16",
          "chapterNumber": 16,
          "name": "পাঠ ১৬: স্মরণীয় যাঁরা বরণীয় যাঁরা",
          "description": "১৯৭১ সালের মুক্তিযুদ্ধে শহীদ বুদ্ধিজীবী ও জাতীয় বীরদের অবদান ও পরম শ্রদ্ধা",
          "pageRange": "পৃষ্ঠা ৯০-৯৭",
          "lessons": [
            {
              "id": "c5-b-ch16-l1",
              "name": "শহীদ বুদ্ধিজীবীদের আত্মদান",
              "page": "পৃষ্ঠা ৯০-৯৩",
              "description": "অধ্যাপক, চিকিৎসক, সাহিত্যিক ও সাংবাদিকদের নির্মম হত্যাকাণ্ড"
            },
            {
              "id": "c5-b-ch16-l2",
              "name": "১৪ই ডিসেম্বর ও জাতির কৃতজ্ঞতা",
              "page": "পৃষ্ঠা ৯৪-৯৭",
              "description": "শহীদ বুদ্ধিজীবী স্মৃতিসৌধ ও স্বাধীন বাংলাদেশের ঋণ"
            }
          ]
        },
        {
          "id": "c5-b-ch17",
          "chapterNumber": 17,
          "name": "পাঠ ১৭: মাটির নিচে পুরানো নগর",
          "description": "নরসিংদীর উয়ারী-বটেশ্বর প্রাচীন প্রত্নতাত্ত্বিক নগর সভ্যতা ও আড়াই হাজার বছরের প্রাচীন ইতিহাস",
          "pageRange": "পৃষ্ঠা ৯৮-১০১",
          "lessons": [
            {
              "id": "c5-b-ch17-l1",
              "name": "উয়ারী-বটেশ্বরের আবিষ্কার",
              "page": "পৃষ্ঠা ৯৮-৯৯",
              "description": "রৌপ্যমুদ্রা, পাথরের পুঁতি ও দুর্গ-নগরীর সন্ধান"
            },
            {
              "id": "c5-b-ch17-l2",
              "name": "প্রাচীন বাংলার ঐতিহ্য ও বাণিজ্য",
              "page": "পৃষ্ঠা ১০০-১০১",
              "description": "ঐতিহাসিক গুরুত্ব ও প্রত্নতাত্ত্বিক গবেষণা"
            }
          ]
        },
        {
          "id": "c5-b-ch18",
          "chapterNumber": 18,
          "name": "পাঠ ১৮: ইছামতী (রবীন্দ্রনাথ ঠাকুর)",
          "description": "বিশ্বকবি রবীন্দ্রনাথ ঠাকুরের কবিতা 'ইছামতী' - শান্ত নদীর বয়ে চলা ও পল্লিপ্রকৃতির অপরূপ ছবি",
          "pageRange": "পৃষ্ঠা ১০২-১০৬",
          "lessons": [
            {
              "id": "c5-b-ch18-l1",
              "name": "কবিতা পাঠ ও নদীমাতৃক রূপ",
              "page": "পৃষ্ঠা ১০২-১০৪",
              "description": "ইছামতীর বাঁকা ধারা, গাঁয়ের ঘাট, গোরু-মহিষ পারাপার ও কুমোরপাড়ার দৃশ্য"
            },
            {
              "id": "c5-b-ch18-l2",
              "name": "শব্দার্থ ও রূপকল্প",
              "page": "পৃষ্ঠা ১০৫-১০৬",
              "description": "কবিতার উপমা, অলঙ্কার ও অনুশীলনী"
            }
          ]
        },
        {
          "id": "c5-b-ch19",
          "chapterNumber": 19,
          "name": "পাঠ ১৯: ভাষার খেলা",
          "description": "বাংলা ব্যাকরণিক ধাঁধা, শব্দ গঠন, সমোচ্চারিত ভিন্নার্থক শব্দ ও ভাষা নিয়ে আনন্দ",
          "pageRange": "পৃষ্ঠা ১০৭-১১১",
          "lessons": [
            {
              "id": "c5-b-ch19-l1",
              "name": "শব্দ সাজানো ও শব্দজট",
              "page": "পৃষ্ঠা ১০৭-১০৯",
              "description": "নতুন শব্দ তৈরি, বর্ণ উল্টে শব্দ এবং ধাঁধা"
            },
            {
              "id": "c5-b-ch19-l2",
              "name": "ভাষার শুদ্ধ প্রয়োগ",
              "page": "পৃষ্ঠা ১১০-১১১",
              "description": "বাক্যে শব্দের সঠিক বিন্যাস"
            }
          ]
        },
        {
          "id": "c5-b-ch20",
          "chapterNumber": 20,
          "name": "পাঠ ২০: শিক্ষাগুরুর মর্যাদা (কাজী কাদের নেওয়াজ)",
          "description": "কবি কাজী কাদের নেওয়াজের বিখ্যাত নীতিমূলক কবিতা - দিল্লির বাদশা আলমগীরের শিক্ষকের প্রতি সর্বোচ্চ সম্মান প্রদর্শন",
          "pageRange": "পৃষ্ঠা ১১২-১১৮",
          "lessons": [
            {
              "id": "c5-b-ch20-l1",
              "name": "কবিতা আবৃত্তি ও শিক্ষক সম্মান",
              "page": "পৃষ্ঠা ১১২-১১৪",
              "description": "বাদশার পুত্র শিক্ষকের পায়ে পানি ঢেলে দেওয়ার ঐতিহাসিক ঘটনা"
            },
            {
              "id": "c5-b-ch20-l2",
              "name": "কবিতার মূলভাব ও শিক্ষকের স্থান",
              "page": "পৃষ্ঠা ১১৫-১১৮",
              "description": "শিক্ষকের মর্যাদা সমাজের শীর্ষে ও নীতিবোধ"
            }
          ]
        },
        {
          "id": "c5-b-ch21",
          "chapterNumber": 21,
          "name": "পাঠ ২১: বিদায় হজের ভাষণ",
          "description": "দশম হিজরিতে আরাফাতের ময়দানে মহানবী হযরত মুহাম্মদ (সা.)-এর ঐতিহাসিক বিদায় হজের মানবকল্যাণমূলক দিকনির্দেশনা",
          "pageRange": "পৃষ্ঠা ১১৯-১২৩",
          "lessons": [
            {
              "id": "c5-b-ch21-l1",
              "name": "ভাষণের মূল বাণী ও মানবাধিকার",
              "page": "পৃষ্ঠা ১১৯-১২১",
              "description": "মানুষে মানুষে সমতা, নারীর অধিকার ও বর্ণবাদের মূলোৎপাটন"
            },
            {
              "id": "c5-b-ch21-l2",
              "name": "ঐতিহাসিক তাৎপর্য ও অনুশীলন",
              "page": "পৃষ্ঠা ১২২-১২৩",
              "description": "ধর্ম ও সমাজের সাম্য এবং সংক্ষিপ্ত প্রশ্নোত্তর"
            }
          ]
        },
        {
          "id": "c5-b-ch22",
          "chapterNumber": 22,
          "name": "পাঠ ২২: আমরা তোমাদের ভুলব না",
          "description": "তিতুমীর-সূর্য সেন-প্রীতিলতা, ৫২-র ভাষাশহিদ, ৬৯ ও ৯০-এর গণ-অভ্যুত্থান, ৭১-এর মুক্তিযুদ্ধ এবং ২০২৪-এর শহিদদের অবিনাশী চেতনা",
          "pageRange": "পৃষ্ঠা ১২৪-১২৯",
          "lessons": [
            {
              "id": "c5-b-ch22-l1",
              "name": "যুগে যুগে শহিদদের আত্মত্যাগ",
              "page": "পৃষ্ঠা ১২৪-১২৬",
              "description": "৫২-র ভাষা আন্দোলন, ৬৯-এর আসাদ-মতিউর-জহুরুল হক-শামসুজ্জোহা ও ৭১-এর মুক্তিযুদ্ধ"
            },
            {
              "id": "c5-b-ch22-l2",
              "name": "৯০ ও ২৪-এর গণ-অভ্যুত্থান ও অঙ্গীকার",
              "page": "পৃষ্ঠা ১২৭-১২৯",
              "description": "নূর হোসেন-ডা. মিলন-জেহাদ এবং ২০২৪-এর আবু সাঈদ-মুগ্ধ-ওয়াসিমদের স্মরণ"
            }
          ]
        },
        {
          "id": "c5-b-ch23",
          "chapterNumber": 23,
          "name": "পাঠ ২৩: পোস্টার লিখি, প্ল্যাকার্ড লিখি",
          "description": "মিতু, তালিব ও জামসেদ স্যারের পরিবেশ-সচেতনতামূলক পোস্টার ও প্ল্যাকার্ড তৈরির পাঠ",
          "pageRange": "পৃষ্ঠা ১৩০-১৩৫",
          "lessons": [
            {
              "id": "c5-b-ch23-l1",
              "name": "পোস্টার ও প্ল্যাকার্ডের বৈশিষ্ট্য",
              "page": "পৃষ্ঠা ১৩০-১৩২",
              "description": "সহজ-আকর্ষণীয় স্লোগান, গাছ লাগানো ও পাখি রক্ষার বার্তা তৈরি"
            },
            {
              "id": "c5-b-ch23-l2",
              "name": "পরিবেশ রক্ষায় পোস্টার ও প্ল্যাকার্ড",
              "page": "পৃষ্ঠা ১৩৩-১৩৫",
              "description": "‘বেশি বেশি গাছ লাগাই’, ‘পাখির জন্য নিরাপদ পৃথিবী গড়ি’ প্রভৃতি পোস্টার লেখা"
            }
          ]
        }
      ]
    },
    {
      "subjectKey": "english",
      "subjectName": "English",
      "chapters": [
        {
          "id": "c5-e-u1",
          "unitNumber": 1,
          "name": "Unit 1: At the Library",
          "description": "Rina, Omar and Rupa in the public library, reading preferences (storybooks, biographies, science fiction), stressed syllables and intonation",
          "pageRange": "pp. 1–6",
          "lessons": [
            {
              "id": "c5-e-u1-l1",
              "name": "Lesson 1: Meeting at the Public Library",
              "page": "pp. 1–2",
              "description": "Dialogue between Rina, Omar and new neighbour Rupa about books and library cards"
            },
            {
              "id": "c5-e-u1-l2",
              "name": "Lesson 2: Language Focus - Stress and Intonation",
              "page": "pp. 3–6",
              "description": "Stressed syllables, stressed words in sentences and rising/falling intonation"
            }
          ]
        },
        {
          "id": "c5-e-u2",
          "unitNumber": 2,
          "name": "Unit 2: Our School Garden",
          "description": "Taking care of the school garden (flowers, compost, gardening tools), word categories and Language Focus on Common & Collective Nouns",
          "pageRange": "pp. 7–11",
          "lessons": [
            {
              "id": "c5-e-u2-l1",
              "name": "Lesson 1: Taking Care of Our School Garden",
              "page": "pp. 7–8",
              "description": "Roses, sunflowers, jasmines, marigolds, compost and gardening tools (spades, rakes, sickles)"
            },
            {
              "id": "c5-e-u2-l2",
              "name": "Lesson 2: Language Focus - Common & Collective Nouns",
              "page": "pp. 9–11",
              "description": "Swarm of butterflies, group of frogs, flock of birds, set of tools and jumbled sentences"
            }
          ]
        },
        {
          "id": "c5-e-u3",
          "unitNumber": 3,
          "name": "Unit 3: Be Quiet, Please",
          "description": "Erhan and Rayan playing carrom quietly while Rayan's little sister sleeps; antonym pairs and Language Focus on Imperative Sentences",
          "pageRange": "pp. 12–15",
          "lessons": [
            {
              "id": "c5-e-u3-l1",
              "name": "Lesson 1: Playing Quietly at Home",
              "page": "pp. 12–13",
              "description": "Dialogue between Erhan and Rayan, warm water, clean carrom board and opposite words"
            },
            {
              "id": "c5-e-u3-l2",
              "name": "Lesson 2: Language Focus - Imperative Sentences",
              "page": "pp. 14–15",
              "description": "Commands, instructions, polite requests ('Be quiet, please', 'Don't...', 'Let's...')"
            }
          ]
        },
        {
          "id": "c5-e-u4",
          "unitNumber": 4,
          "name": "Unit 4: My Home District",
          "description": "Fatiha's article on Kishoreganj (naming story, rivers, famous writers & tourist places), Capital Letters and Articles (a, an, the)",
          "pageRange": "pp. 16–23",
          "lessons": [
            {
              "id": "c5-e-u4-l1",
              "name": "Lesson 1: Naming & Famous Landmarks of Kishoreganj",
              "page": "pp. 16–20",
              "description": "Fatiha and grandfather, 8 municipalities, 13 upazilas, Narasunda river, Solakia, Chandrabati, Zainul Abedin"
            },
            {
              "id": "c5-e-u4-l2",
              "name": "Lesson 2: Language Focus - Capital Letters & Articles",
              "page": "pp. 21–23",
              "description": "Capitalization rules and using a, an, the before nouns"
            }
          ]
        },
        {
          "id": "c5-e-u5",
          "unitNumber": 5,
          "name": "Unit 5: Student Council",
          "description": "TV reporter, Upala and candidate Sadia at school student council election; Simple Future Tense and formal application writing",
          "pageRange": "pp. 24–29",
          "lessons": [
            {
              "id": "c5-e-u5-l1",
              "name": "Lesson 1: Election of the Student Council",
              "page": "pp. 24–25",
              "description": "17 candidates from classes 3-5 competing for 7 positions; Sadia's school improvement plans"
            },
            {
              "id": "c5-e-u5-l2",
              "name": "Lesson 2: Simple Future Tense & Formal Applications",
              "page": "pp. 26–29",
              "description": "Using 'will' for future plans, Rashed Alam's leave application and library card application"
            }
          ]
        },
        {
          "id": "c5-e-u6",
          "unitNumber": 6,
          "name": "Unit 6: An Email from Indonesia",
          "description": "Intan's email from Jakarta to Shahin describing Indonesia (17,000+ islands, Bali, nasi goreng, Eid-ul-Fitr) and parts of an email",
          "pageRange": "pp. 30–34",
          "lessons": [
            {
              "id": "c5-e-u6-l1",
              "name": "Lesson 1: Intan's Email About Indonesia",
              "page": "pp. 30–32",
              "description": "Bali, Java, Sumatra, Kalimantan, Jakarta, traditional dances, music and nasi goreng"
            },
            {
              "id": "c5-e-u6-l2",
              "name": "Lesson 2: Language Focus - Writing an Email",
              "page": "pp. 33–34",
              "description": "Nine parts of an email (To, Subject, Greeting, Body, Closing) and writing about festivals"
            }
          ]
        },
        {
          "id": "c5-e-u7",
          "unitNumber": 7,
          "name": "Unit 7: The Sundarbans",
          "description": "World Heritage mangrove forest in Khulna, Satkhira and Bagerhat; coastal protection, wildlife and Suruj Mian during Cyclone Remal",
          "pageRange": "pp. 35–38",
          "lessons": [
            {
              "id": "c5-e-u7-l1",
              "name": "Lesson 1: Wonders of the Sundarbans",
              "page": "pp. 35–36",
              "description": "UNESCO 1997 heritage forest, Royal Bengal Tiger, Irrawaddy dolphins, palm leaves, wood & honey"
            },
            {
              "id": "c5-e-u7-l2",
              "name": "Lesson 2: Coastal Safety & Cyclone Remal Story",
              "page": "pp. 37–38",
              "description": "How mangrove roots guard against cyclones and tsunamis; Suruj Mian's story"
            }
          ]
        },
        {
          "id": "c5-e-u8",
          "unitNumber": 8,
          "name": "Unit 8: A Field Trip to Remember",
          "description": "Farhana's class field trip to Liberation War Museum (Agargaon, Dhaka); telling time (a.m./p.m., quarter past/to) and filling forms",
          "pageRange": "pp. 39–46",
          "lessons": [
            {
              "id": "c5-e-u8-l1",
              "name": "Lesson 1: Trip to the Liberation War Museum",
              "page": "pp. 39–41",
              "description": "Farhana, Rabeya, teacher Mr. Khan and guide Mr. Kamal; galleries and war memories"
            },
            {
              "id": "c5-e-u8-l2",
              "name": "Lesson 2: Telling Exact Time & Filling Out Forms",
              "page": "pp. 42–46",
              "description": "Clock reading (half past, quarter past/to, a.m./p.m.), Registration Form & Departure Card"
            }
          ]
        },
        {
          "id": "c5-e-u9",
          "unitNumber": 9,
          "name": "Unit 9: Get Ready to Listen",
          "description": "Public announcements at Sumon's Sports Day, Nishat's Rangpur Express train and Rahat's metro rail ride; wall magazine notice writing",
          "pageRange": "pp. 47–51",
          "lessons": [
            {
              "id": "c5-e-u9-l1",
              "name": "Lesson 1: Annual Sports Day Announcement",
              "page": "pp. 47–48",
              "description": "100m race and tennis ball throw schedules, flag colours, directions and cub-scout volunteers"
            },
            {
              "id": "c5-e-u9-l2",
              "name": "Lesson 2: Railway, Metro Announcements & Notices",
              "page": "pp. 49–51",
              "description": "Rangpur Express (Platform 2), Dhaka Metro Rail (Motijheel to Uttara North) and notice writing"
            }
          ]
        },
        {
          "id": "c5-e-u10",
          "unitNumber": 10,
          "name": "Unit 10: Poem: The Swing",
          "description": "Recitation of Robert Louis Stevenson's classic poem 'The Swing', rhyme pairs and joyful imagery of nature",
          "pageRange": "pp. 52–53",
          "lessons": [
            {
              "id": "c5-e-u10-l1",
              "name": "Lesson 1: How do you like to go up in a swing?",
              "page": "p. 52",
              "description": "Poem recitation of all three stanzas with expression and rhythm"
            },
            {
              "id": "c5-e-u10-l2",
              "name": "Lesson 2: Rhyme, Nature Imagery & Comprehension",
              "page": "p. 53",
              "description": "Garden green, roof so brown, cattle, countryside and rhyming pairs"
            }
          ]
        },
        {
          "id": "c5-e-u11",
          "unitNumber": 11,
          "name": "Unit 11: Making Requests",
          "description": "Salma and Mamun making and responding politely to requests, giving directions to City Library and prepositions of place",
          "pageRange": "pp. 54–60",
          "lessons": [
            {
              "id": "c5-e-u11-l1",
              "name": "Lesson 1: Making & Responding to Polite Requests",
              "page": "pp. 54–57",
              "description": "Excuse me, Can I / Could you / May I, and polite affirmative/negative responses"
            },
            {
              "id": "c5-e-u11-l2",
              "name": "Lesson 2: Giving Directions & Prepositions of Place",
              "page": "pp. 58–60",
              "description": "Go straight, turn left/right, behind, in front of, next to, opposite to, outside"
            }
          ]
        },
        {
          "id": "c5-e-u12",
          "unitNumber": 12,
          "name": "Unit 12: Eating Healthy",
          "description": "Shihab, Sarah and Mong's tiffin discussion on healthy vs sugary food; Adjectives, Adverbs, Modal Verbs (should/must) & Letter Writing",
          "pageRange": "pp. 61–68",
          "lessons": [
            {
              "id": "c5-e-u12-l1",
              "name": "Lesson 1: Healthy Foods at Tiffin Break",
              "page": "pp. 61–64",
              "description": "Fruits, vegetables, describing taste (sour, bitter, spicy, sweet) and Adjectives"
            },
            {
              "id": "c5-e-u12-l2",
              "name": "Lesson 2: Adverbs, Modal Verbs & Health Letter",
              "page": "pp. 65–68",
              "description": "Frequency/manner adverbs, should/shouldn't/must and Nusair's letter to Sarah"
            }
          ]
        },
        {
          "id": "c5-e-u13",
          "unitNumber": 13,
          "name": "Unit 13: Quality Time Together",
          "description": "Twins Naima and Masuk overcoming tablet addiction through family time and outdoor play; Language Focus on Prefixes & Suffixes",
          "pageRange": "pp. 69–73",
          "lessons": [
            {
              "id": "c5-e-u13-l1",
              "name": "Lesson 1: Naima, Masuk and the Black Tablet",
              "page": "pp. 69–71",
              "description": "Gift from Mr. Rakib in Italy, excessive screen time effects and parents' gentle guidance"
            },
            {
              "id": "c5-e-u13-l2",
              "name": "Lesson 2: Language Focus - Prefixes & Suffixes",
              "page": "pp. 72–73",
              "description": "Forming new words with un-, dis-, re-, ir- and -ly, -ness, -ment, -tion, -ful"
            }
          ]
        },
        {
          "id": "c5-e-u14",
          "unitNumber": 14,
          "name": "Unit 14: The Champion Girl",
          "description": "Lipi uses a wheelchair, gets kind support from Ms. Anita and classmates, wins the school chess competition; 'want to be...'",
          "pageRange": "pp. 74–78",
          "lessons": [
            {
              "id": "c5-e-u14-l1",
              "name": "Lesson 1: Lipi's School Life and Chess Victory",
              "page": "pp. 74–76",
              "description": "Winning the chess contest (crest & wooden chess set) and dreaming of becoming a teacher"
            },
            {
              "id": "c5-e-u14-l2",
              "name": "Lesson 2: Language Focus - Talking About Professions (want to be)",
              "page": "pp. 77–78",
              "description": "Using 'want to be / wants to be' and helping friends with special needs at school"
            }
          ]
        },
        {
          "id": "c5-e-u15",
          "unitNumber": 15,
          "name": "Unit 15: Poem: The Secret Song",
          "description": "Recitation of Margaret Wise Brown's nature poem 'The Secret Song' (spider, fish, sea pigeon, night owl, gray fox) and rhyming words",
          "pageRange": "pp. 79–81",
          "lessons": [
            {
              "id": "c5-e-u15-l1",
              "name": "Lesson 1: Reading and Reciting 'The Secret Song'",
              "page": "pp. 79–80",
              "description": "Five creatures observing quiet wonders in nature and poem comprehension"
            },
            {
              "id": "c5-e-u15-l2",
              "name": "Lesson 2: Rhyming Words & Nature Vocabulary",
              "page": "p. 81",
              "description": "Rhyming pairs (rose-knows, bird-heard, sea-me, sun-one, stone-alone) and sentence making"
            }
          ]
        },
        {
          "id": "c5-e-u16",
          "unitNumber": 16,
          "name": "Unit 16: The Giving Tree",
          "description": "Adaptation of Shel Silverstein's moral tale of a selfless tree and a boy; Language Focus on making Wh-questions",
          "pageRange": "pp. 82–90",
          "lessons": [
            {
              "id": "c5-e-u16-l1",
              "name": "Lesson 1: The Boy and the Loving Tree",
              "page": "pp. 82–86",
              "description": "Giving leaves, apples, branches for a house, trunk for a boat, and a stump for rest"
            },
            {
              "id": "c5-e-u16-l2",
              "name": "Lesson 2: Language Focus - Wh-questions",
              "page": "pp. 87–90",
              "description": "Forming questions with Who, What, When, Where, Why, Which, How, Whom, Whose"
            }
          ]
        },
        {
          "id": "c5-e-u17",
          "unitNumber": 17,
          "name": "Unit 17: The Air We Share",
          "description": "Bidhan's newspaper article on air pollution (fossil fuels, asthma, global warming, ozone layer, planting trees) and Paragraph Writing",
          "pageRange": "pp. 91–96",
          "lessons": [
            {
              "id": "c5-e-u17-l1",
              "name": "Lesson 1: Air Pollution & Saving the Earth",
              "page": "pp. 91–93",
              "description": "Causes of air pollution, coal/oil/natural gas, cycling and role of trees absorbing harmful gases"
            },
            {
              "id": "c5-e-u17-l2",
              "name": "Lesson 2: Language Focus - Paragraph & Diary Writing",
              "page": "pp. 94–96",
              "description": "Topic sentence, supporting sentences, details, closing sentence and tree diary entry"
            }
          ]
        },
        {
          "id": "c5-e-u18",
          "unitNumber": 18,
          "name": "Unit 18: Nakshi Kantha",
          "description": "Adiba in New York receiving a handmade Nakshi Kantha stitched by her Bangladeshi grandmother; Language Focus on Simple Past Tense",
          "pageRange": "pp. 97–99",
          "lessons": [
            {
              "id": "c5-e-u18-l1",
              "name": "Lesson 1: Adiba's Birthday Gift from Bangladesh",
              "page": "pp. 97–98",
              "description": "Word meanings (stitch, quilt, wrap, pattern, tradition) and Adiba's story"
            },
            {
              "id": "c5-e-u18-l2",
              "name": "Lesson 2: Language Focus - Simple Past Tense",
              "page": "p. 99",
              "description": "Regular (-d/-ed) and irregular past verb forms (began, made, took, told, felt)"
            }
          ]
        },
        {
          "id": "c5-e-u19",
          "unitNumber": 19,
          "name": "Unit 19: The Wind and the Sun",
          "description": "Contest between the Wind and the Sun to remove a walking man's winter jacket; Language Focus on Comparison of Adjectives",
          "pageRange": "pp. 100–105",
          "lessons": [
            {
              "id": "c5-e-u19-l1",
              "name": "Lesson 1: Story of the Wind and the Sun",
              "page": "pp. 100–102",
              "description": "Gentle warmth succeeding where storm and harsh wind failed"
            },
            {
              "id": "c5-e-u19-l2",
              "name": "Lesson 2: Language Focus - Comparison of Adjectives",
              "page": "pp. 103–105",
              "description": "Positive, comparative (-er/more) and superlative (-est/most) degrees of adjectives"
            }
          ]
        },
        {
          "id": "c5-e-u20",
          "unitNumber": 20,
          "name": "Unit 20: Writing a Story",
          "description": "'The Crow and the Jar' model story, planning story elements (characters, setting, problem, solution) and writing picture stories",
          "pageRange": "pp. 106–112",
          "lessons": [
            {
              "id": "c5-e-u20-l1",
              "name": "Lesson 1: The Crow and the Jar & Story Elements",
              "page": "pp. 106–108",
              "description": "How the thirsty crow used pebbles to raise water to the brim and elements of a story"
            },
            {
              "id": "c5-e-u20-l2",
              "name": "Lesson 2: Planning & Writing a Picture Story",
              "page": "pp. 109–112",
              "description": "Title, Beginning, Middle, End and writing the rescued deer story from pictures"
            }
          ]
        }
      ]
    },
    {
      "subjectKey": "math",
      "subjectName": "প্রাথমিক গণিত",
      "chapters": [
        {
          "id": "c5-m-u1",
          "unitNumber": 1,
          "name": "অধ্যায় ১: গুণ ও ভাগ (পৃ. ১-১৬)",
          "description": "তিন ও চার অঙ্কের সংখ্যার গুণ-ভাগ এবং চার প্রক্রিয়াসংক্রান্ত সমস্যা",
          "pageRange": "পৃষ্ঠা ১-১৬"
        },
        {
          "id": "c5-m-u2",
          "unitNumber": 2,
          "name": "অধ্যায় ২: গাণিতিক বাক্য (পৃ. ১৭-৩০)",
          "description": "অক্ষর প্রতীক ও খোলা বাক্য ব্যবহার করে সমস্যার সমাধান",
          "pageRange": "পৃষ্ঠা ১৭-৩০"
        },
        {
          "id": "c5-m-u3",
          "unitNumber": 3,
          "name": "অধ্যায় ৩: গুণিতক ও গুণনীয়ক (পৃ. ৩১-৪৮)",
          "description": "মৌলিক উৎপাদক, ল.সা.গু. ও গ.সা.গু. নির্ণয় ও প্রয়োগ",
          "pageRange": "পৃষ্ঠা ৩১-৪৮"
        },
        {
          "id": "c5-m-u4",
          "unitNumber": 4,
          "name": "অধ্যায় ৪: সাধারণ ভগ্নাংশ (পৃ. ৪৯-৬২)",
          "description": "প্রকৃত, অপ্রকৃত, মিশ্র ভগ্নাংশ ও ভগ্নাংশের গুণ-ভাগ",
          "pageRange": "পৃষ্ঠা ৪৯-৬২"
        },
        {
          "id": "c5-m-u5",
          "unitNumber": 5,
          "name": "অধ্যায় ৫: দশমিক ভগ্নাংশ (পৃ. ৬৩-৯০)",
          "description": "দশমিক ভগ্নাংশের যোগ, বিয়োগ, গুণ ও ভাগ",
          "pageRange": "পৃষ্ঠা ৬৩-৯০"
        },
        {
          "id": "c5-m-u6",
          "unitNumber": 6,
          "name": "অধ্যায় ৬: শতকরা (পৃ. ৯১-১০৪)",
          "description": "শতকরা, লাভ-ক্ষতি ও সরল মুনাফা হিসাব",
          "pageRange": "পৃষ্ঠা ৯১-১০৪"
        },
        {
          "id": "c5-m-u7",
          "unitNumber": 7,
          "name": "অধ্যায় ৭: গড় (পৃ. ১০৫-১১৪)",
          "description": "রাশিগুলোর সমষ্টি ও গড় নির্ণয় সংক্রান্ত সমস্যা",
          "pageRange": "পৃষ্ঠা ১০৫-১১৪"
        },
        {
          "id": "c5-m-u8",
          "unitNumber": 8,
          "name": "অধ্যায় ৮: পরিমাপ (পৃ. ১১৫-১৪৮)",
          "description": "দৈর্ঘ্য, ওজন, ক্ষেত্রফল (ত্রিভুজ, আয়ত, সামান্তরিক) ও সময় পরিমাপ",
          "pageRange": "পৃষ্ঠা ১১৫-১৪৮"
        },
        {
          "id": "c5-m-u9",
          "unitNumber": 9,
          "name": "অধ্যায় ৯: জ্যামিতি (পৃ. ১৪৯-১৭০)",
          "description": "আয়ত, বর্গ, সামান্তরিক, রম্বস, ট্রাপিজিয়াম ও বৃত্ত পরিচিতি",
          "pageRange": "পৃষ্ঠা ১৪৯-১৭০"
        },
        {
          "id": "c5-m-u10",
          "unitNumber": 10,
          "name": "অধ্যায় ১০: উপাত্ত বিন্যস্তকরণ (পৃ. ১৭১-১৮০)",
          "description": "শ্রেণি ব্যবধান, সারণি তৈরি ও আয়তলেখ অঙ্কন",
          "pageRange": "পৃষ্ঠা ১৭১-১৮০"
        }
      ]
    },
    {
      "subjectKey": "science",
      "subjectName": "প্রাথমিক বিজ্ঞান",
      "chapters": [
        {
          "id": "c5-s-ch1",
          "chapterNumber": 1,
          "name": "অধ্যায় ১: জীবের আবাসস্থল",
          "description": "উদ্ভিদ ও প্রাণীর বিভিন্ন আবাসস্থল (জলজ, মরুভূমি, মেরু অঞ্চল, ছায়াযুক্ত স্থান ও সুন্দরবন) এবং পরিবেশের সাথে জীবের অভিযোজন",
          "pageRange": "পৃষ্ঠা ১-১০",
          "lessons": [
            {
              "id": "c5-s-ch1-l1",
              "name": "বিভিন্ন আবাসস্থলের উদ্ভিদ ও প্রাণী",
              "page": "পৃষ্ঠা ১-৫",
              "description": "জলজ উদ্ভিদের বায়ুকুঠুরি, সুন্দরীর শ্বাসমূল ও মাংসাশী প্রাণীর বৈশিষ্ট্য"
            },
            {
              "id": "c5-s-ch1-l2",
              "name": "পরিবেশের সাথে জীবের অভিযোজন ও সুরক্ষা",
              "page": "পৃষ্ঠা ৬-১০",
              "description": "মেরু প্রাণীর চর্বিস্তর, মরুভূমির ক্যাকটাস ও আবাসস্থল সংরক্ষণ"
            }
          ]
        },
        {
          "id": "c5-s-ch2",
          "chapterNumber": 2,
          "name": "অধ্যায় ২: জীব ও পরিবেশের পারস্পরিক নির্ভরশীলতা",
          "description": "সকল শক্তির উৎস সূর্য, উৎপাদক-তৃণভোজী-মাংসাশী খাদক, খাদ্যশৃঙ্খল ও খাদ্যজাল, অক্সিজেন-কার্বন ডাইঅক্সাইড বিনিময় ও বীজের বিস্তরণ",
          "pageRange": "পৃষ্ঠা ১১-২১",
          "lessons": [
            {
              "id": "c5-s-ch2-l1",
              "name": "খাদ্যশৃঙ্খল, খাদ্যজাল ও শক্তির প্রবাহ",
              "page": "পৃষ্ঠা ১১-১৬",
              "description": "সূর্য, সবুজ উদ্ভিদ (উৎপাদক), তৃণভোজী ও মাংসাশী খাদক"
            },
            {
              "id": "c5-s-ch2-l2",
              "name": "উদ্ভিদ ও প্রাণীর পারস্পরিক নির্ভরশীলতা",
              "page": "পৃষ্ঠা ১৭-২১",
              "description": "কার্বন ডাইঅক্সাইড-অক্সিজেন বিনিময়, পরাগায়ন ও পাখির মাধ্যমে বীজের বিস্তরণ"
            }
          ]
        },
        {
          "id": "c5-s-ch3",
          "chapterNumber": 3,
          "name": "অধ্যায় ৩: খাদ্য",
          "description": "খাদ্যের পুষ্টি উপাদান (শর্করা, আমিষ, ভিটামিন-সি ইত্যাদি), খাদ্য সংরক্ষণ (কিউরিং, ফ্রিজিং, শুকানো), সুষম খাদ্য ও অনিয়মিত খাদ্যাভ্যাসের ক্ষতি",
          "pageRange": "পৃষ্ঠা ২২-৩০",
          "lessons": [
            {
              "id": "c5-s-ch3-l1",
              "name": "পুষ্টি উপাদান, সুষম খাদ্য ও অনিয়মিত খাদ্যাভ্যাসের ক্ষতি",
              "page": "পৃষ্ঠা ২২-২৬",
              "description": "আলু (শর্করা), লেবু-আমলকী (ভিটামিন-সি) ও স্থূলতা-বিষণ্ণতা প্রতিরোধ"
            },
            {
              "id": "c5-s-ch3-l2",
              "name": "খাদ্য সংরক্ষণের পদ্ধতি ও গুরুত্ব",
              "page": "পৃষ্ঠা ২৭-৩০",
              "description": "কিউরিং (লবণ), রোদে শুকানো ও ফ্রিজে হিমায়িত করে খাদ্য সংরক্ষণ"
            }
          ]
        },
        {
          "id": "c5-s-ch4",
          "chapterNumber": 4,
          "name": "অধ্যায় ৪: বয়ঃসন্ধিকাল",
          "description": "কৈশোর ও বয়ঃসন্ধিকাল (মেয়েদের ৮–১৩ ও ছেলেদের ৯–১৬ বছর), শারীরিক ও মানসিক পরিবর্তন, পরিচ্ছন্নতা এবং মা-বাবা বা বড়োদের সাথে পরামর্শ",
          "pageRange": "পৃষ্ঠা ৩১-৩৯",
          "lessons": [
            {
              "id": "c5-s-ch4-l1",
              "name": "বয়ঃসন্ধিকাল ও স্বাভাবিক পরিবর্তনসমূহ",
              "page": "পৃষ্ঠা ৩১-৩৫",
              "description": "কৈশোরের বয়সসীমা ও ব্যক্তিগত পর্যায়ে ভিন্ন ভিন্ন পরিবর্তন"
            },
            {
              "id": "c5-s-ch4-l2",
              "name": "বয়ঃসন্ধিকালে স্বাস্থ্যবিধি ও সচেতনতা",
              "page": "পৃষ্ঠা ৩৬-৩৯",
              "description": "রোগমুক্ত থাকতে পরিচ্ছন্নতা, পুষ্টিকর খাদ্য ও অভিভাবকের পরামর্শ"
            }
          ]
        },
        {
          "id": "c5-s-ch5",
          "chapterNumber": 5,
          "name": "অধ্যায় ৫: পদার্থের গঠন",
          "description": "পরমাণু ও অণু (হাইড্রোজেন ও পানির অণু), কঠিন-তরল-বায়বীয় অবস্থায় অণুর আকর্ষণ ও বিন্যাস, শরবত থেকে চিনি পৃথকীকরণ ও দ্রব্যের পুনর্ব্যবহার",
          "pageRange": "পৃষ্ঠা ৪০-৪৭",
          "lessons": [
            {
              "id": "c5-s-ch5-l1",
              "name": "অণু-পরমাণু ও পদার্থের তিন অবস্থায় অণুর বিন্যাস",
              "page": "পৃষ্ঠা ৪০-৪৩",
              "description": "কঠিনে অণুর আকর্ষণ সর্বোচ্চ, বায়বীয়তে অণু দূরে ও পানির অণুর গঠন"
            },
            {
              "id": "c5-s-ch5-l2",
              "name": "পদার্থ পৃথকীকরণ, নিরাপদ পানি ও পুনর্ব্যবহার",
              "page": "পৃষ্ঠা ৪৪-৪৭",
              "description": "তাপ দিয়ে দ্রবণ থেকে চিনি পৃথক, পানি ফুটানো ও পরিবেশ রক্ষায় পুনর্ব্যবহার"
            }
          ]
        },
        {
          "id": "c5-s-ch6",
          "chapterNumber": 6,
          "name": "অধ্যায় ৬: শক্তির রূপান্তর",
          "description": "কাজ করার সামর্থ্য (শক্তি), যান্ত্রিক শক্তি (গতিশক্তি ও স্থিতিশক্তি), রাসায়নিক ও বায়ুশক্তি এবং তাপ সঞ্চালনের পরিবহণ, পরিচলন ও বিকিরণ প্রক্রিয়া",
          "pageRange": "পৃষ্ঠা ৪৮-৬০",
          "lessons": [
            {
              "id": "c5-s-ch6-l1",
              "name": "শক্তির বিভিন্ন রূপ, রূপান্তর ও সংরক্ষণ",
              "page": "পৃষ্ঠা ৪৮-৫৪",
              "description": "যান্ত্রিক শক্তি, তালপাতার চরকিতে বায়ুশক্তি ও রাসায়নিক শক্তির উৎস"
            },
            {
              "id": "c5-s-ch6-l2",
              "name": "তাপ সঞ্চালনের পদ্ধতি: পরিবহণ, পরিচলন ও বিকিরণ",
              "page": "পৃষ্ঠা ৫৫-৬০",
              "description": "কঠিনে পরিবহণ, তরল-বায়বীয়তে পরিচলন ও সূর্য থেকে বিকিরণ"
            }
          ]
        },
        {
          "id": "c5-s-ch7",
          "chapterNumber": 7,
          "name": "অধ্যায় ৭: বলের ধারণা",
          "description": "টান ও ধাক্কা বল, গতির পরিবর্তন, ঘর্ষণ বল (মসৃণ বনাম অমসৃণ/ঘাস), অভিকর্ষ বলের বিরুদ্ধে কাজ এবং লিভার ও কপিকলসহ সরল যন্ত্র",
          "pageRange": "পৃষ্ঠা ৬১-৭১",
          "lessons": [
            {
              "id": "c5-s-ch7-l1",
              "name": "বলের প্রকৃতি, ঘর্ষণ ও অভিকর্ষ বল",
              "page": "পৃষ্ঠা ৬১-৬৬",
              "description": "টান-ধাক্কা, বিপরীতমুখী ঘর্ষণ বল ও পৃথিবীর অভিকর্ষ টান"
            },
            {
              "id": "c5-s-ch7-l2",
              "name": "সরল যন্ত্র: লিভার ও কপিকলের ব্যবহার",
              "page": "পৃষ্ঠা ৬৭-৭১",
              "description": "কম শক্তিতে কাজ সহজ করতে লিভার, ভিত্তিবিন্দু ও কপিকল"
            }
          ]
        },
        {
          "id": "c5-s-ch8",
          "chapterNumber": 8,
          "name": "অধ্যায় ৮: ভূমিরূপ",
          "description": "পৃথিবীর ভূমিরূপ (সমভূমি, পাহাড়, মালভূমি), ভূমিরূপ পরিবর্তনের প্রাকৃতিক ও মানবসৃষ্ট কারণ (অগ্ন্যুৎপাত, ভূমিকম্প, পাহাড় কাটা, নদী খনন) ও সংরক্ষণ",
          "pageRange": "পৃষ্ঠা ৭২-৮৪",
          "lessons": [
            {
              "id": "c5-s-ch8-l1",
              "name": "সমভূমি, মালভূমি ও বিভিন্ন ভূমিরূপ",
              "page": "পৃষ্ঠা ৭২-৭৭",
              "description": "চাষাবাদের উপযোগী সমভূমি এবং উঁচু সমতল মালভূমির বৈশিষ্ট্য"
            },
            {
              "id": "c5-s-ch8-l2",
              "name": "ভূমিরূপ পরিবর্তনের কারণ ও সুরক্ষা",
              "page": "পৃষ্ঠা ৭৮-৮৪",
              "description": "আগ্নেয়গিরি-ভূমিকম্প, পাহাড় ধ্বস, অনিয়ন্ত্রিত নদী খনন ও সচেতনতা"
            }
          ]
        },
        {
          "id": "c5-s-ch9",
          "chapterNumber": 9,
          "name": "অধ্যায় ৯: পরিবেশ সংরক্ষণ",
          "description": "বায়ু, মাটি ও পানি দূষণের কারণ (ধোঁয়া, অতিরিক্ত সার, পলিথিন ও শিল্পবর্জ্য) এবং পরিবেশ সংরক্ষণে বনায়ন ও ৩-আর (3R) নীতি",
          "pageRange": "পৃষ্ঠা ৮৫-৯০",
          "lessons": [
            {
              "id": "c5-s-ch9-l1",
              "name": "মাটি, পানি ও বায়ু দূষণের কারণ",
              "page": "পৃষ্ঠা ৮৫-৮৭",
              "description": "পলিথিন, রাসায়নিক সার ও শিল্পকারখানার ধোঁয়া-বর্জ্যের প্রভাব"
            },
            {
              "id": "c5-s-ch9-l2",
              "name": "৩-আর (3R) নীতি ও পরিবেশ সংরক্ষণের উপায়",
              "page": "পৃষ্ঠা ৮৮-৯০",
              "description": "ব্যবহার কমানো, পুনর্ব্যবহার, পুনঃপ্রক্রিয়াকরণ ও বনায়ন"
            }
          ]
        },
        {
          "id": "c5-s-ch10",
          "chapterNumber": 10,
          "name": "অধ্যায় ১০: পৃথিবীর গতি",
          "description": "সৌরজগতের কেন্দ্রে সূর্য, পৃথিবীর দুই প্রকার গতি (আহ্নিক গতি ও বার্ষিক গতি), দিন-রাত ও বিপরীত গোলার্ধের সময় এবং বাংলাদেশের ছয় ঋতু",
          "pageRange": "পৃষ্ঠা ৯১-১০১",
          "lessons": [
            {
              "id": "c5-s-ch10-l1",
              "name": "আহ্নিক গতি ও দিন-রাত সংঘটন",
              "page": "পৃষ্ঠা ৯১-৯৫",
              "description": "২৪ ঘণ্টায় নিজ অক্ষে আবর্তন এবং বাংলাদেশ ও যুক্তরাষ্ট্রে দিন-রাতের পার্থক্য"
            },
            {
              "id": "c5-s-ch10-l2",
              "name": "বার্ষিক গতি ও ঋতু পরিবর্তন",
              "page": "পৃষ্ঠা ৯৬-১০১",
              "description": "জানুয়ারি ও অক্টোবর মাসে পৃথিবীর অবস্থান এবং গ্রীষ্ম-বর্ষা-শরৎ-হেমন্ত চক্র"
            }
          ]
        },
        {
          "id": "c5-s-ch11",
          "chapterNumber": 11,
          "name": "অধ্যায় ১১: জলবায়ু পরিবর্তন",
          "description": "ভৌগোলিক অবস্থান (দক্ষিণে বঙ্গোপসাগর), জলবায়ুর উপাদান (বায়ুর আর্দ্রতা ও উচ্চতাভেদে তাপমাত্রা হ্রাস), মৌসুমি বায়ু, ঘূর্ণিঝড়, খরা ও জলবায়ু পরিবর্তন",
          "pageRange": "পৃষ্ঠা ১০২-১১৭",
          "lessons": [
            {
              "id": "c5-s-ch11-l1",
              "name": "আবহাওয়া ও জলবায়ুর উপাদান এবং বৈশিষ্ট্য",
              "page": "পৃষ্ঠা ১০২-১০৯",
              "description": "বঙ্গোপসাগর, বায়ুর আর্দ্রতা, উচ্চতা অনুযায়ী তাপমাত্রা ও মৌসুমি বায়ু"
            },
            {
              "id": "c5-s-ch11-l2",
              "name": "জলবায়ু পরিবর্তনের ঝুঁকি: তাপদাহ, খরা ও ঘূর্ণিঝড়",
              "page": "পৃষ্ঠা ১১০-১১৭",
              "description": "উত্তরাঞ্চলে খরা, দক্ষিণাঞ্চলে ঘূর্ণিঝড় ও অভিযোজনের পদক্ষেপ"
            }
          ]
        },
        {
          "id": "c5-s-ch12",
          "chapterNumber": 12,
          "name": "অধ্যায় ১২: আমাদের জীবনে প্রযুক্তি",
          "description": "কম্পিউটারের অংশ (ইনপুট, প্রসেসিং, মেমোরি, আউটপুট), রেডিও-হোয়াটসঅ্যাপ, ড্রোন, রোবট, অ্যানিমেশন, ভার্চুয়াল রিয়েলিটি (VR) ও কৃষিতে কৃত্রিম বুদ্ধিমত্তা (AI)",
          "pageRange": "পৃষ্ঠা ১১৮-১২৮",
          "lessons": [
            {
              "id": "c5-s-ch12-l1",
              "name": "কম্পিউটার, যোগাযোগ ও বিনোদন প্রযুক্তি",
              "page": "পৃষ্ঠা ১১৮-১২৩",
              "description": "কম্পিউটারের ৪ ইউনিট, রেডিও, হোয়াটসঅ্যাপ ও অ্যানিমেশন-ভিআর"
            },
            {
              "id": "c5-s-ch12-l2",
              "name": "আধুনিক ক্ষেত্রে ড্রোন, রোবট ও কৃত্রিম বুদ্ধিমত্তা (AI)",
              "page": "পৃষ্ঠা ১২৪-১২৮",
              "description": "স্বাস্থ্যসেবায় ড্রোন, কৃষিতে AI ও রোবট পরিচালনায় প্রশিক্ষণ"
            }
          ]
        },
        {
          "id": "c5-s-ch13",
          "chapterNumber": 13,
          "name": "অধ্যায় ১৩: সমস্যা সমাধানে তথ্য ও যোগাযোগ প্রযুক্তি",
          "description": "বড়ো সংখ্যা নির্ণয়ে স্ক্র্যাচ ব্লক-কোড প্রোগ্রামিং, বিজ্ঞান ও প্রযুক্তির আন্তঃসম্পর্ক (দূরবীক্ষণ, বাষ্পীয় ইঞ্জিন, ইরি-ব্রি), সরকারি হেল্পলাইন (৯৯৯, ৩৩৩, ১৬১২৩, ১৬১৬৩, ১৬২৬৩, ১০৯) ও নিরাপদ ডিজিটাল অভ্যাস",
          "pageRange": "পৃষ্ঠা ১২৯-১৫৫",
          "lessons": [
            {
              "id": "c5-s-ch13-l1",
              "name": "স্ক্র্যাচ ব্লক-কোড ও বিজ্ঞান-প্রযুক্তির সম্পর্ক",
              "page": "পৃষ্ঠা ১২৯-১৪১",
              "description": "বড়ো সংখ্যা নির্ণয়ের অ্যালগরিদম, মানচিত্র অ্যাপ, দূরবীক্ষণ, বাষ্পীয় ইঞ্জিন ও উন্নত ধান"
            },
            {
              "id": "c5-s-ch13-l2",
              "name": "রাষ্ট্রীয় জরুরি সেবা ও নিরাপদ প্রযুক্তি ব্যবহার",
              "page": "পৃষ্ঠা ১৪২-১৫৫",
              "description": "সরকারি হেল্পলাইন (৯৯৯, ১৬১৬৩, ১৬২৬৩, ১০৯), শক্তিশালী পাসওয়ার্ড ও চোখের সুরক্ষা"
            }
          ]
        }
      ]
    },
    {
      "subjectKey": "bgs",
      "subjectName": "বাংলাদেশ ও বিশ্বপরিচয়",
      "chapters": [
        {
          "id": "c5-bgs-ch1",
          "chapterNumber": 1,
          "name": "অধ্যায় ১: জলবায়ু পরিবর্তন",
          "description": "জলবায়ু পরিবর্তন ও আর্থসামাজিক প্রভাব, বৈশ্বিক উষ্ণায়ন, সমুদ্রপৃষ্ঠের উচ্চতা বৃদ্ধি এবং পরিবেশ সংরক্ষণ",
          "pageRange": "পৃষ্ঠা ০১-০৮",
          "lessons": [
            {
              "id": "c5-bgs-ch1-l1",
              "name": "জলবায়ু পরিবর্তন ও আর্থসামাজিক প্রভাব",
              "page": "পৃষ্ঠা ০১-০৪",
              "description": "আবহাওয়া ও জলবায়ু, জীবাশ্ম জ্বালানি ও গ্রিনহাউস প্রভাব"
            },
            {
              "id": "c5-bgs-ch1-l2",
              "name": "জলবায়ু পরিবর্তন রোধ ও পরিবেশ সংরক্ষণ",
              "page": "পৃষ্ঠা ০৫-০৮",
              "description": "বৃক্ষরোপণ, সৌরবিদ্যুৎ ও পানি সংরক্ষণ"
            }
          ]
        },
        {
          "id": "c5-bgs-ch2",
          "chapterNumber": 2,
          "name": "অধ্যায় ২: আমরা মানুষ",
          "description": "বিশেষ চাহিদাসম্পন্ন মানুষের প্রতি আচরণ এবং ছেলেমেয়ের সমতাভিত্তিক শিখন পরিবেশের গুরুত্ব ও সৃষ্টি",
          "pageRange": "পৃষ্ঠা ০৯-১৮",
          "lessons": [
            {
              "id": "c5-bgs-ch2-l1",
              "name": "বিশেষ চাহিদাসম্পন্ন মানুষ ও অটিস্টিক শিশু",
              "page": "পৃষ্ঠা ০৯-১২",
              "description": "শারীরিক, দৃষ্টি, শ্রবণ, বাক, বুদ্ধি প্রতিবন্ধিতা ও অটিজম"
            },
            {
              "id": "c5-bgs-ch2-l2",
              "name": "ছেলেমেয়ের সমতাভিত্তিক শিখন পরিবেশ",
              "page": "পৃষ্ঠা ১৩-১৮",
              "description": "সমতা, সহযোগিতা ও বৈষম্যহীন বিদ্যালয় পরিবেশ"
            }
          ]
        },
        {
          "id": "c5-bgs-ch3",
          "chapterNumber": 3,
          "name": "অধ্যায় ৩: বাংলাদেশের ক্ষুদ্র নৃগোষ্ঠী",
          "description": "গারো, খাসি, ওঁরাও, ম্রো ও সাঁওতাল ক্ষুদ্র নৃগোষ্ঠীর সমাজ ব্যবস্থা, ভাষা, পোশাক ও উৎসব",
          "pageRange": "পৃষ্ঠা ১৯-৩১",
          "lessons": [
            {
              "id": "c5-bgs-ch3-l1",
              "name": "গারো, খাসি ও ওঁরাও জনগোষ্ঠী",
              "page": "পৃষ্ঠা ১৯-২৪",
              "description": "আচিক, মনখেমে ও কুড়ুখ-সাদরি ভাষা, ওয়ানগালা, নং ক্রেম ও কারাম"
            },
            {
              "id": "c5-bgs-ch3-l2",
              "name": "ম্রো ও সাঁওতাল জনগোষ্ঠী",
              "page": "পৃষ্ঠা ২৫-৩১",
              "description": "পিতৃতান্ত্রিক সমাজ, চাংক্রান ও সোহরাই উৎসব"
            }
          ]
        },
        {
          "id": "c5-bgs-ch4",
          "chapterNumber": 4,
          "name": "অধ্যায় ৪: আমাদের স্মরণীয় নেতা",
          "description": "এ কে ফজলুল হক, মওলানা আব্দুল হামিদ খান ভাসানী, হোসেন শহীদ সোহরাওয়ার্দী ও শেখ মুজিবুর রহমান",
          "pageRange": "পৃষ্ঠা ৩২-৪০",
          "lessons": [
            {
              "id": "c5-bgs-ch4-l1",
              "name": "এ কে ফজলুল হক ও মওলানা আব্দুল হামিদ খান ভাসানী",
              "page": "পৃষ্ঠা ৩২-৩৫",
              "description": "শেরে বাংলা ও মজলুম জননেতার সংগ্রাম ও অবদান"
            },
            {
              "id": "c5-bgs-ch4-l2",
              "name": "হোসেন শহীদ সোহরাওয়ার্দী ও শেখ মুজিবুর রহমান",
              "page": "পৃষ্ঠা ৩৬-৪০",
              "description": "গণতন্ত্রের সংগ্রাম, ৭ই মার্চের ভাষণ ও মুক্তিযুদ্ধের নেতৃত্ব"
            }
          ]
        },
        {
          "id": "c5-bgs-ch5",
          "chapterNumber": 5,
          "name": "অধ্যায় ৫: আমাদের মুক্তিযুদ্ধ",
          "description": "১৯৭১ সালের স্বাধীনতা ঘোষণা ও মুজিবনগর সরকার, মুক্তিবাহিনী, সাধারণ মানুষ, বিজয় অর্জন ও বীরশ্রেষ্ঠ",
          "pageRange": "পৃষ্ঠা ৪১-৬০",
          "lessons": [
            {
              "id": "c5-bgs-ch5-l1",
              "name": "স্বাধীনতা ঘোষণা, মুজিবনগর সরকার ও মুক্তিবাহিনী",
              "page": "পৃষ্ঠা ৪১-৫০",
              "description": "২৫ ও ২৬ মার্চ, ১০ ও ১৭ এপ্রিল, ১১টি সেক্টর ও অপারেশন জ্যাকপট"
            },
            {
              "id": "c5-bgs-ch5-l2",
              "name": "আমাদের বিজয় ও ৭ জন বীরশ্রেষ্ঠ",
              "page": "পৃষ্ঠা ৫১-৬০",
              "description": "১৪ ডিসেম্বর শহিদ বুদ্ধিজীবী দিবস, ১৬ ডিসেম্বর বিজয় ও বীরত্বসূচক উপাধি"
            }
          ]
        },
        {
          "id": "c5-bgs-ch6",
          "chapterNumber": 6,
          "name": "অধ্যায় ৬: বাংলাদেশের ঐতিহাসিক স্থান ও নিদর্শন",
          "description": "মহাস্থানগড়, উয়ারী-বটেশ্বর, পাহাড়পুর, ময়নামতি, পানামনগর ও লালবাগ কেল্লা",
          "pageRange": "পৃষ্ঠা ৬১-৭৬",
          "lessons": [
            {
              "id": "c5-bgs-ch6-l1",
              "name": "মহাস্থানগড়, উয়ারী-বটেশ্বর, পাহাড়পুর ও ময়নামতি",
              "page": "পৃষ্ঠা ৬১-৬৯",
              "description": "প্রাচীন নগর ও বৌদ্ধ বিহারসমূহ"
            },
            {
              "id": "c5-bgs-ch6-l2",
              "name": "পানামনগর, লালবাগ কেল্লা ও ঐতিহাসিক স্থান সংরক্ষণ",
              "page": "পৃষ্ঠা ৭০-৭৬",
              "description": "সোনারগাঁও, দুর্গ আওরঙ্গবাদ ও প্রত্নসম্পদ সংরক্ষণ"
            }
          ]
        },
        {
          "id": "c5-bgs-ch7",
          "chapterNumber": 7,
          "name": "অধ্যায় ৭: দক্ষিণ এশিয়ার সাংস্কৃতিক বৈচিত্র্য",
          "description": "দক্ষিণ এশিয়ার ৮টি দেশ (বাংলাদেশ, ভারত, পাকিস্তান, নেপাল, ভুটান, শ্রীলঙ্কা, মালদ্বীপ ও আফগানিস্তান)-এর ভাষা, খাবার ও উৎসব",
          "pageRange": "পৃষ্ঠা ৭৭-৮৬",
          "lessons": [
            {
              "id": "c5-bgs-ch7-l1",
              "name": "মানচিত্রে দক্ষিণ এশিয়ার দেশসমূহ",
              "page": "পৃষ্ঠা ৭৭-৮১",
              "description": "দক্ষিণ এশিয়ার ৮টি দেশের অবস্থান ও পরিচয়"
            },
            {
              "id": "c5-bgs-ch7-l2",
              "name": "দক্ষিণ এশিয়ার খাবার, পোশাক, ভাষা ও উৎসব",
              "page": "পৃষ্ঠা ৮২-৮৬",
              "description": "জোংখা, সিংহলি, দশইঁ, ভেসাক পোয়া ও সাংস্কৃতিক মিল"
            }
          ]
        },
        {
          "id": "c5-bgs-ch8",
          "chapterNumber": 8,
          "name": "অধ্যায় ৮: আঞ্চলিক ও আন্তর্জাতিক সংস্থা",
          "description": "সার্ক (SAARC), ওআইসি (OIC) এবং জাতিসংঘ (UN)-এর লক্ষ্য, কাজ ও বাংলাদেশের অংশগ্রহণ",
          "pageRange": "পৃষ্ঠা ৮৭-৯৩",
          "lessons": [
            {
              "id": "c5-bgs-ch8-l1",
              "name": "আঞ্চলিক সংস্থা: সার্ক (SAARC)",
              "page": "পৃষ্ঠা ৮৭-৮৯",
              "description": "দক্ষিণ এশীয় সহযোগিতা ও সার্কের সদস্যরাষ্ট্র"
            },
            {
              "id": "c5-bgs-ch8-l2",
              "name": "আন্তর্জাতিক সংস্থা: ওআইসি ও জাতিসংঘ",
              "page": "পৃষ্ঠা ৯০-৯৩",
              "description": "ওআইসি ও জাতিসংঘের কাজ এবং বাংলাদেশের সদস্যপদ"
            }
          ]
        },
        {
          "id": "c5-bgs-ch9",
          "chapterNumber": 9,
          "name": "অধ্যায় ৯: রাষ্ট্র এবং সমাজে আমার অধিকার ও কর্তব্য",
          "description": "রাষ্ট্রের উপাদান, নাগরিকের অধিকার ও কর্তব্য এবং সামাজিক সমস্যা (মাদক, শিশুশ্রম, বাল্যবিবাহ)",
          "pageRange": "পৃষ্ঠা ৯৪-১০৯",
          "lessons": [
            {
              "id": "c5-bgs-ch9-l1",
              "name": "রাষ্ট্রের ধারণা, নাগরিক অধিকার ও কর্তব্য",
              "page": "পৃষ্ঠা ৯৪-১০০",
              "description": "নির্দিষ্ট ভূখণ্ড, সরকার, কর প্রদান ও ভোটদান"
            },
            {
              "id": "c5-bgs-ch9-l2",
              "name": "সামাজিক সমস্যা ও বাল্যবিবাহ প্রতিরোধ",
              "page": "পৃষ্ঠা ১০১-১০৯",
              "description": "বাল্যবিবাহ, মাদক, বুলিং ও শিশু অধিকার রক্ষা"
            }
          ]
        },
        {
          "id": "c5-bgs-ch10",
          "chapterNumber": 10,
          "name": "অধ্যায় ১০: নৈতিক ও সামাজিক আচরণ",
          "description": "পরমতসহিষ্ণুতা ও গণতান্ত্রিক আচরণের ধারণা এবং শ্রেণিকক্ষ ও দৈনন্দিন জীবনে প্রয়োগ",
          "pageRange": "পৃষ্ঠা ১১০-১১৪",
          "lessons": [
            {
              "id": "c5-bgs-ch10-l1",
              "name": "পরমতসহিষ্ণুতা ও গণতান্ত্রিক আচরণ",
              "page": "পৃষ্ঠা ১১০-১১৪",
              "description": "সবার মতামত শোনা ও সংখ্যাগরিষ্ঠের মতে সিদ্ধান্ত নেওয়া"
            }
          ]
        },
        {
          "id": "c5-bgs-ch11",
          "chapterNumber": 11,
          "name": "অধ্যায় ১১: বাংলাদেশের যোগাযোগ মানচিত্র",
          "description": "সড়কপথ, রেলপথ, নৌপথ, আকাশপথের মানচিত্র এবং যোগাযোগের আধুনিক উপায় জিপিএস (GPS)-এর ধারণা",
          "pageRange": "পৃষ্ঠা ১১৫-১২৫",
          "lessons": [
            {
              "id": "c5-bgs-ch11-l1",
              "name": "যোগাযোগ মানচিত্রে সড়ক, রেল ও নৌপথ",
              "page": "পৃষ্ঠা ১১৫-১২১",
              "description": "সমুদ্রবন্দর ও দেশের যোগাযোগ নেটওয়ার্ক"
            },
            {
              "id": "c5-bgs-ch11-l2",
              "name": "আকাশপথ ও যোগাযোগে জিপিএস (GPS)",
              "page": "পৃষ্ঠা ১২২-১২৫",
              "description": "বিমানবন্দর ও জিপিএস-এর ব্যবহার"
            }
          ]
        },
        {
          "id": "c5-bgs-ch12",
          "chapterNumber": 12,
          "name": "অধ্যায় ১২: বাংলাদেশের বনভূমি ও প্রাকৃতিক পর্যটন স্থান",
          "description": "ক্রান্তীয় চিরসবুজ, পাতাঝরা, ম্যানগ্রোভ ও জলাবন এবং কক্সবাজার, কুয়াকাটা, সিলেট ও বান্দরবানের পর্যটন স্থান",
          "pageRange": "পৃষ্ঠা ১২৬-১৩২",
          "lessons": [
            {
              "id": "c5-bgs-ch12-l1",
              "name": "বাংলাদেশের চার ধরনের বনভূমি ও সংরক্ষণ",
              "page": "পৃষ্ঠা ১২৬-১২৮",
              "description": "চিরসবুজ, পাতাঝরা (শালবন), ম্যানগ্রোভ ও রাতারগুল জলাবন"
            },
            {
              "id": "c5-bgs-ch12-l2",
              "name": "প্রাকৃতিক পর্যটন স্থান: গুরুত্ব ও সংরক্ষণ",
              "page": "পৃষ্ঠা ১২৯-১৩২",
              "description": "কক্সবাজার, কুয়াকাটা (সাগরকন্যা), জাফলং, বান্দরবান ও সুন্দরবন"
            }
          ]
        },
        {
          "id": "c5-bgs-ch13",
          "chapterNumber": 13,
          "name": "অধ্যায় ১৩: বাংলাদেশের প্রাকৃতিক সম্পদ",
          "description": "খনিজ সম্পদ (গ্যাস, কয়লা, চুনাপাথর), বনজ, পানি ও সমুদ্র সম্পদের গুরুত্ব ও সংরক্ষণ",
          "pageRange": "পৃষ্ঠা ১৩৩-১৪০",
          "lessons": [
            {
              "id": "c5-bgs-ch13-l1",
              "name": "খনিজ, বনজ, পানি ও সমুদ্র সম্পদ",
              "page": "পৃষ্ঠা ১৩৩-১৩৬",
              "description": "প্রাকৃতিক গ্যাস, লবণ ও নবায়নযোগ্য-অনবায়নযোগ্য সম্পদ"
            },
            {
              "id": "c5-bgs-ch13-l2",
              "name": "প্রাকৃতিক সম্পদের গুরুত্ব ও সংরক্ষণ",
              "page": "পৃষ্ঠা ১৩৭-১৪০",
              "description": "সম্পদের সুষ্ঠু ব্যবহার ও অপচয় রোধ"
            }
          ]
        },
        {
          "id": "c5-bgs-ch14",
          "chapterNumber": 14,
          "name": "অধ্যায় ১৪: বাংলাদেশের জনসংখ্যা ও জনসম্পদ",
          "description": "অর্থনৈতিক উন্নয়নে জনসম্পদ, শিক্ষা ও প্রশিক্ষণের ভূমিকা (প্রকৌশল, কৃষি, বৃত্তিমূলক ও স্বাস্থ্য শিক্ষা)",
          "pageRange": "পৃষ্ঠা ১৪১-১৪৭",
          "lessons": [
            {
              "id": "c5-bgs-ch14-l1",
              "name": "জনসংখ্যাকে জনসম্পদে রূপান্তর",
              "page": "পৃষ্ঠা ১৪১-১৪৪",
              "description": "কারিগরি ও বৃত্তিমূলক শিক্ষার গুরুত্ব"
            },
            {
              "id": "c5-bgs-ch14-l2",
              "name": "বিনিয়োগ ও দক্ষ জনবল তৈরি",
              "page": "পৃষ্ঠা ১৪৫-১৪৭",
              "description": "কর্মসংস্থান ও বৈদেশিক মুদ্রা অর্জন"
            }
          ]
        },
        {
          "id": "c5-bgs-ch15",
          "chapterNumber": 15,
          "name": "অধ্যায় ১৫: ব্যক্তিগত বাজেট ও ব্যাংক",
          "description": "ব্যক্তিগত বাজেট তৈরি, সঞ্চয়ের সুবিধা এবং ব্যাংকের আর্থিক লেনদেন (জমা স্লিপ ও চেক)",
          "pageRange": "পৃষ্ঠা ১৪৮-১৫৩",
          "lessons": [
            {
              "id": "c5-bgs-ch15-l1",
              "name": "ব্যক্তিগত বাজেট ও সঞ্চয়",
              "page": "পৃষ্ঠা ১৪৮-১৫০",
              "description": "আয়-ব্যয়ের লিখিত পরিকল্পনা ও উদ্বৃত্ত সঞ্চয়"
            },
            {
              "id": "c5-bgs-ch15-l2",
              "name": "ব্যাংক ও আর্থিক লেনদেন",
              "page": "পৃষ্ঠা ১৫১-১৫৩",
              "description": "জমা স্লিপ, চেক ও মুনাফা"
            }
          ]
        },
        {
          "id": "c5-bgs-ch16",
          "chapterNumber": 16,
          "name": "অধ্যায় ১৬: জরুরি পরিস্থিতি",
          "description": "জলোচ্ছ্বাস ও বজ্রপাতের কারণ, ক্ষয়ক্ষতি ও দুর্যোগ মোকাবিলায় করণীয় (৯৯৯ ও ১০৯০ সহায়তা)",
          "pageRange": "পৃষ্ঠা ১৫৪-১৫৯",
          "lessons": [
            {
              "id": "c5-bgs-ch16-l1",
              "name": "জলোচ্ছ্বাস ও আশ্রয়কেন্দ্রের করণীয়",
              "page": "পৃষ্ঠা ১৫৪-১৫৬",
              "description": "উপকূলীয় দুর্যোগ ও জরুরি সেবা নম্বর"
            },
            {
              "id": "c5-bgs-ch16-l2",
              "name": "বজ্রপাতের সময় সতর্কতা ও করণীয়",
              "page": "পৃষ্ঠা ১৫৭-১৫৯",
              "description": "খোলা মাঠ ও বড়ো গাছ এড়িয়ে পাকা ঘরে অবস্থান"
            }
          ]
        }
      ]
    },
    {
      "subjectKey": "islamic",
      "subjectName": "ইসলাম ও নৈতিক শিক্ষা",
      "chapters": [
        {
          "id": "c5-isl-ch1",
          "chapterNumber": 1,
          "name": "প্রথম অধ্যায়: আকাইদ ও ইবাদত",
          "description": "মহান আল্লাহ ও তাঁর একত্ববাদ (তাওহিদ), শিরক বর্জন, সালাতের ১৪ ওয়াজিব ও দু'আ, সাওম, জাকাত ও ৮ মাশারিফ, হজ, কুরবানি, তাজবিদ (মাখরাজ-ইজহার-ইদগাম-ইখফা) ও সূরা আল-কাওসার",
          "pageRange": "পৃষ্ঠা ১-৩৫",
          "lessons": [
            {
              "id": "c5-isl-ch1-l1",
              "name": "মহান আল্লাহ, তাওহিদ ও শিরক বর্জন",
              "page": "পৃষ্ঠা ১-৬",
              "description": "তাওহিদ ও সূরা ইখলাস, শিরক জুলুম হওয়ার কারণ এবং শিরক থেকে বেঁচে থাকার উপায়"
            },
            {
              "id": "c5-isl-ch1-l2",
              "name": "সালাত, সাওম, জাকাত, হজ ও কুরবানি",
              "page": "পৃষ্ঠা ৭-২৩",
              "description": "সালাতের ১৪ ওয়াজিব, তাশাহহুদ, দু'আ কুনুত ও মুনাজাত, সাওম ভঙ্গের কারণ, জাকাতের নিসাব ও মাশারিফ এবং হজ ও কুরবানি"
            },
            {
              "id": "c5-isl-ch1-l3",
              "name": "পবিত্র কুরআন তিলাওয়াত ও সূরা আল-কাওসার",
              "page": "পৃষ্ঠা ২৩-৩৫",
              "description": "তাজবিদ, ১৭টি মাখরাজ, গুন্নাহ, মিম-নুন সাকিন ও তানবিনের বিধান (ইজহার, ইদগাম, ইকলাব, ইখফা) এবং সূরা আল-কাওসার"
            }
          ]
        },
        {
          "id": "c5-isl-ch2",
          "chapterNumber": 2,
          "name": "দ্বিতীয় অধ্যায়: নবি, রাসুল ও মহানবি (স.)-এর সাহাবিগণের জীবনচরিত",
          "description": "হজরত দাউদ (আ.), হজরত ঈসা (আ.), মহানবি হজরত মুহাম্মদ (স.)-এর যৌবন ও নবুয়ত থেকে বিদায় হজ, হজরত উসমান (রা.), হজরত আলী (রা.) ও হজরত ফাতেমা (রা.)-এর জীবনাদর্শ",
          "pageRange": "পৃষ্ঠা ৩৬-৫৩",
          "lessons": [
            {
              "id": "c5-isl-ch2-l1",
              "name": "হজরত দাউদ (আ.) ও হজরত ঈসা (আ.)-এর জীবনাদর্শ",
              "page": "পৃষ্ঠা ৩৬-৪০",
              "description": "যাবুর কিতাব, হজরত দাউদ (আ.)-এর নিজ হাতে উপার্জন, বেথলেহেমে ঈসা (আ.)-এর জন্ম, ইনজিল ও আর্তমানবতার সেবা"
            },
            {
              "id": "c5-isl-ch2-l2",
              "name": "মহানবি হজরত মুহাম্মদ (স.)-এর নবুয়ত, হিজরত ও আদর্শ",
              "page": "পৃষ্ঠা ৪০-৪৪",
              "description": "আল-আমিন, ৬১০ খ্রি. নবুয়ত, ৬২১ খ্রি. মিরাজ, ৬২২ খ্রি. মদিনায় হিজরত, মদিনা সনদ, হুদায়বিয়া ও বিদায় হজ"
            },
            {
              "id": "c5-isl-ch2-l3",
              "name": "হজরত উসমান (রা.), হজরত আলী (রা.) ও হজরত ফাতেমা (রা.)",
              "page": "পৃষ্ঠা ৪৫-৫৩",
              "description": "জুন্নুরাইন উসমান ও কুরআন সংকলন, আসাদুল্লাহ আলী ও খন্দক-খায়বর, এবং সাইয়িদাতুন্ নিসা ফাতেমা (রা.)"
            }
          ]
        },
        {
          "id": "c5-isl-ch3",
          "chapterNumber": 3,
          "name": "তৃতীয় অধ্যায়: নৈতিক ও মানবিক গুণাবলি অর্জন",
          "description": "আত্মত্যাগ, পারস্পরিক শ্রদ্ধাবোধ, পরমতসহিষ্ণুতা এবং দেশের আইন-শৃঙ্খলা মানা ও সম্পদ সংরক্ষণের মাধ্যমে দেশপ্রেম চর্চা",
          "pageRange": "পৃষ্ঠা ৫৪-৬৫",
          "lessons": [
            {
              "id": "c5-isl-ch3-l1",
              "name": "আত্মত্যাগ ও পারস্পরিক শ্রদ্ধাবোধ",
              "page": "পৃষ্ঠা ৫৪-৫৮",
              "description": "নিজের প্রিয় বস্তু দান (আবু তালহা), সাহাবিগণের ত্যাগ এবং ছোটো-বড়ো সবার প্রতি সম্মান ও মূল্যায়ন"
            },
            {
              "id": "c5-isl-ch3-l2",
              "name": "পরমতসহিষ্ণুতা ও দেশপ্রেম",
              "page": "পৃষ্ঠা ৫৯-৬৫",
              "description": "ভিন্ন মত ও দৃষ্টিভঙ্গির প্রতি সহনশীলতা এবং দেশের আইন-শৃঙ্খলা পালন ও জাতীয় সম্পদ সংরক্ষণ"
            }
          ]
        },
        {
          "id": "c5-isl-ch4",
          "chapterNumber": 4,
          "name": "চতুর্থ অধ্যায়: ধর্মীয় সম্প্রীতি",
          "description": "ধর্মীয় সম্প্রীতির পরিচয় ও গুরুত্ব, ঐতিহাসিক মদিনা সনদের ধারাসমূহ ও অমুসলিমদের নাগরিক ও ধর্মীয় অধিকার রক্ষা",
          "pageRange": "পৃষ্ঠা ৬৬-৭১",
          "lessons": [
            {
              "id": "c5-isl-ch4-l1",
              "name": "ধর্মীয় সম্প্রীতির পরিচয় ও গুরুত্ব",
              "page": "পৃষ্ঠা ৬৬-৬৭",
              "description": "সূরা মায়িদার ন্যায়বিচারের নির্দেশ, ভিন্ন ধর্মের প্রতি শ্রদ্ধা ও বাংলাদেশে ধর্মীয় সম্প্রীতি"
            },
            {
              "id": "c5-isl-ch4-l2",
              "name": "মদিনা সনদ ও ধর্মীয় সম্প্রীতি",
              "page": "পৃষ্ঠা ৬৭-৭১",
              "description": "মদিনা সনদের প্রধান ধারা, মুসলিম-অমুসলিম এক জাতিগোষ্ঠী ও উপাসনালয় ধ্বংস না করার শিক্ষা"
            }
          ]
        },
        {
          "id": "c5-isl-ch5",
          "chapterNumber": 5,
          "name": "পঞ্চম অধ্যায়: জীবজগৎ ও প্রকৃতির প্রতি ভালোবাসা",
          "description": "জীববৈচিত্র্যের গুরুত্ব, পরিবেশের ভারসাম্য রক্ষা, হাদিসের আলোকে মানুষ ও প্রাণিজগতের প্রতি দয়া এবং বৃক্ষরোপণ",
          "pageRange": "পৃষ্ঠা ৭২-৮০",
          "lessons": [
            {
              "id": "c5-isl-ch5-l1",
              "name": "জীববৈচিত্র্যের গুরুত্ব ও পরিবেশের ভারসাম্য",
              "page": "পৃষ্ঠা ৭২-৭৫",
              "description": "পবিত্র কুরআনে প্রাণীর নামাঙ্কিত সূরা (সূরা ফিল, বাকারাহ, নাহল, নামল), ২৫% বনভূমি ও জলবায়ু রক্ষা"
            },
            {
              "id": "c5-isl-ch5-l2",
              "name": "মানুষ ও জীবজগতের প্রতি দয়া ও ভালোবাসা",
              "page": "পৃষ্ঠা ৭৫-৮০",
              "description": "বৃক্ষরোপণকে সদকা ঘোষণা, ক্ষুধার্ত বিড়াল ও পাখির ছানার প্রতি দয়া এবং হজরত আবু বকর (রা.)-এর নির্দেশ"
            }
          ]
        }
      ]
    },
    {
      "subjectKey": "hindu",
      "subjectName": "হিন্দুধর্ম ও নৈতিক শিক্ষা",
      "chapters": [
        {
          "id": "c5-hin-ch1",
          "chapterNumber": 1,
          "name": "প্রথম অধ্যায়: সৃষ্টিকর্তা ও হিন্দুধর্মের স্বরূপ",
          "description": "হিন্দুধর্ম ও সৃষ্টিকর্তা-ঈশ্বরের স্বরূপ, জন্মান্তর ও কর্মফল (গান্ধারীর কাহিনি), হিন্দুধর্মের অনুশাসন (ষড়্‌কৃত্য) ও স্তব-স্তোত্র-প্রার্থনা",
          "pageRange": "পৃষ্ঠা ১-২০",
          "lessons": [
            {
              "id": "c5-hin-ch1-l1",
              "name": "হিন্দুধর্ম, সৃষ্টিকর্তা ও ঈশ্বরের স্বরূপ এবং জন্মান্তর ও কর্মফল",
              "page": "পৃষ্ঠা ১-৯",
              "description": "একং সদ্‌ বিপ্রা বহুধা বদন্তি, সগুণ-নির্গুণ ব্রহ্ম, জাতিস্মর গান্ধারী ও গীতার বাসাংসি জীর্ণানি শ্লোক"
            },
            {
              "id": "c5-hin-ch1-l2",
              "name": "হিন্দুধর্মের অনুশাসন এবং স্তব-স্তোত্র ও প্রার্থনা",
              "page": "পৃষ্ঠা ১০-২০",
              "description": "প্রাতঃকৃত্য থেকে রাত্রিকৃত্য (ষড়্‌কৃত্য), গুরুভক্তি, শ্রীচণ্ডী-গীতার স্তোত্র ও রবীন্দ্রনাথের প্রার্থনা"
            }
          ]
        },
        {
          "id": "c5-hin-ch2",
          "chapterNumber": 2,
          "name": "দ্বিতীয় অধ্যায়: অবতার ও আদর্শ জীবনচরিত",
          "description": "দশাবতার (পরশুরাম ও শ্রীরামচন্দ্র) এবং মহাপুরুষ ও মহীয়সী নারীর জীবনচরিত (স্বামী বিবেকানন্দ, হরিচাঁদ ঠাকুর ও ভগিনী নিবেদিতা)",
          "pageRange": "পৃষ্ঠা ২১-৪০",
          "lessons": [
            {
              "id": "c5-hin-ch2-l1",
              "name": "অবতার: পরশুরাম ও শ্রীরামচন্দ্র",
              "page": "পৃষ্ঠা ২১-২৭",
              "description": "গীতার যদা যদা হি ধর্মস্য, দশাবতারের নাম, জমদগ্নিপুত্র পরশুরাম ও পিতৃসত্যপালক শ্রীরামচন্দ্র"
            },
            {
              "id": "c5-hin-ch2-l2",
              "name": "আদর্শ জীবনচরিত: স্বামী বিবেকানন্দ, হরিচাঁদ ঠাকুর ও ভগিনী নিবেদিতা",
              "page": "পৃষ্ঠা ২৮-৪০",
              "description": "১৮৯৩ শিকাগো ভাষণ, ওড়াকান্দির হরিচাঁদ ঠাকুর ও দ্বাদশ আজ্ঞা এবং মার্গারেট নোবেল (লোকমাতা)"
            }
          ]
        },
        {
          "id": "c5-hin-ch3",
          "chapterNumber": 3,
          "name": "তৃতীয় অধ্যায়: নৈতিক ও মানবিক গুণাবলি",
          "description": "সহমর্মিতা (জয়ের কাহিনি), পারস্পরিক শ্রদ্ধাবোধ (রাজা দশরথ ও বিশ্বামিত্র মুনি) এবং সদাচার (যুধিষ্ঠিরের সদাচার)",
          "pageRange": "পৃষ্ঠা ৪১-৫৫",
          "lessons": [
            {
              "id": "c5-hin-ch3-l1",
              "name": "সহমর্মিতা ও পারস্পরিক শ্রদ্ধাবোধ",
              "page": "পৃষ্ঠা ৪১-৫১",
              "description": "মণিঠাকুরমার প্রতি জয়ের সহমর্মিতা এবং বিশ্বামিত্র ও রাজা দশরথের পারস্পরিক শ্রদ্ধা"
            },
            {
              "id": "c5-hin-ch3-l2",
              "name": "সদাচার",
              "page": "পৃষ্ঠা ৫২-৫৫",
              "description": "সৎ+আচার এবং কুরুক্ষেত্র যুদ্ধে জ্যেষ্ঠ ভীষ্ম, দ্রোণ ও কৃপাচার্যের প্রতি যুধিষ্ঠিরের প্রণাম ও সদাচার"
            }
          ]
        },
        {
          "id": "c5-hin-ch4",
          "chapterNumber": 4,
          "name": "চতুর্থ অধ্যায়: ধর্মগ্রন্থ, দেব-দেবী ও পূজা, মন্দির ও তীর্থক্ষেত্র",
          "description": "পুরাণ (১৮ মহাপুরাণ), ভাগবত ও শ্রীমদ্ভগবদ্গীতা (১৮ অধ্যায়, ৭০০ শ্লোক), বৈদিক দেবতা অগ্নি ও লৌকিক দেবী মনসা, এবং কান্তজী, পুরী, লাঙ্গলবন্দ ও মথুরা",
          "pageRange": "পৃষ্ঠা ৫৬-৮১",
          "lessons": [
            {
              "id": "c5-hin-ch4-l1",
              "name": "হিন্দুধর্মগ্রন্থ: পুরাণ, ভাগবত ও শ্রীমদ্ভগবদ্গীতা",
              "page": "পৃষ্ঠা ৫৬-৬২",
              "description": "আঠারো মহাপুরাণ, বারো স্কন্ধ ভাগবত ও সাতশত শ্লোকের শ্রীমদ্ভগবদ্গীতা"
            },
            {
              "id": "c5-hin-ch4-l2",
              "name": "দেব-দেবী ও পূজা: অগ্নি ও মনসা",
              "page": "পৃষ্ঠা ৬৩-৬৯",
              "description": "সপ্তরশ্মি-ছাগবাহন বৈদিক অগ্নিদেবতা এবং হংসবাহিনী ও সর্পপরিবেষ্টিতা মা মনসা"
            },
            {
              "id": "c5-hin-ch4-l3",
              "name": "মন্দির ও তীর্থক্ষেত্র",
              "page": "পৃষ্ঠা ৭০-৮১",
              "description": "দিনাজপুরের নবরত্ন কান্তজী মন্দির, পুরীর জগন্নাথ মন্দির, নারায়ণগঞ্জের লাঙ্গলবন্দ ও মথুরা"
            }
          ]
        },
        {
          "id": "c5-hin-ch5",
          "chapterNumber": 5,
          "name": "পঞ্চম অধ্যায়: জীবসেবা ও দেশপ্রেম",
          "description": "মানুষ, প্রকৃতি ও ঈশ্বর (শুক পাখির বৃক্ষপ্রেম), জীবসেবা (শ্রীকৃষ্ণ ও অমল) এবং প্রবীরের দেশপ্রেম থেকে বিশ্বপ্রেমের আদর্শ",
          "pageRange": "পৃষ্ঠা ৮২-৯৬",
          "lessons": [
            {
              "id": "c5-hin-ch5-l1",
              "name": "মানুষ, প্রকৃতি ও ঈশ্বর এবং জীবসেবা",
              "page": "পৃষ্ঠা ৮২-৯১",
              "description": "কাশিরাজ্যে শুক পাখির বৃক্ষপ্রেম, বালক শ্রীকৃষ্ণের দয়া ও শীতের সকালে অমলের বিড়ালছানা উদ্ধার"
            },
            {
              "id": "c5-hin-ch5-l2",
              "name": "দেশপ্রেম ও বিশ্বপ্রেম",
              "page": "পৃষ্ঠা ৯২-৯৬",
              "description": "রামায়ণের দেশপ্রেম, মাহিষ্মতীপুরের রাজা নীলধ্বজ-পুত্র প্রবীরের অশ্বমেধ-যুদ্ধ ও 'সর্বে ভবন্তু সুখিনঃ'"
            }
          ]
        }
      ]
    },
    {
      "subjectKey": "buddhist",
      "subjectName": "বৌদ্ধধর্ম ও নৈতিক শিক্ষা",
      "chapters": [
        {
          "id": "c5-bud-ch1",
          "chapterNumber": 1,
          "name": "প্রথম অধ্যায়: গৌতম বুদ্ধের মহাজীবন ও শিক্ষা",
          "description": "গৌতম বুদ্ধের জন্ম, ৬৪ বিদ্যাশিক্ষা, জীবে দয়া, গৃহত্যাগ, চতুরার্য সত্য, আর্য অষ্টাঙ্গিক মার্গ, মহাপরিনির্বাণ ও বিনয়-অভিধর্ম পিটক",
          "pageRange": "পৃষ্ঠা ১-২৯",
          "lessons": [
            {
              "id": "c5-bud-ch1-l1",
              "name": "গৌতম বুদ্ধের মহাজীবন ও চতুরার্য সত্য-অষ্টাঙ্গিক মার্গ",
              "page": "পৃষ্ঠা ১-১৫",
              "description": "লুম্বিনীতে জন্ম, জীবে দয়া (রাজহাঁস রক্ষা), চার নিমিত্ত, মধ্যম পন্থা, মার বিজয়, চতুরার্য সত্য, আর্য অষ্টাঙ্গিক মার্গ ও অন্তিম বাণী"
            },
            {
              "id": "c5-bud-ch1-l2",
              "name": "ত্রিপিটক পরিচয়: বিনয় ও অভিধর্ম পিটক",
              "page": "পৃষ্ঠা ১৬-২৯",
              "description": "বিনয়ের পাঁচটি গ্রন্থ (সুত্ত বিভঙ্গ, খন্ধক, পরিবার) ও অভিধর্মের সাতটি গ্রন্থ (ধম্মসঙ্গণি, বিভঙ্গ, ধাতুকথা, কথাবত্থু, পট্ঠান ইত্যাদি)"
            }
          ]
        },
        {
          "id": "c5-bud-ch2",
          "chapterNumber": 2,
          "name": "দ্বিতীয় অধ্যায়: আদর্শ জীবনচরিত",
          "description": "বিনয়ধর উপালি থের, ভিক্ষুণীসংঘের প্রতিষ্ঠাতা মহাপ্রজাপতি গৌতমী ও জেতবন বিহার দাতা অনাথপিণ্ডিকের জীবনাদর্শ",
          "pageRange": "পৃষ্ঠা ৩০-৪০",
          "lessons": [
            {
              "id": "c5-bud-ch2-l1",
              "name": "উপালি থের ও মহাপ্রজাপতি গৌতমী",
              "page": "পৃষ্ঠা ৩০-৩৫",
              "description": "প্রথম সংগীতিতে উপালি থের'র বিনয় আবৃত্তি ও ৫০০ শাক্য নারীসহ মহাপ্রজাপতি গৌতমীর ভিক্ষুণীসংঘ প্রতিষ্ঠা"
            },
            {
              "id": "c5-bud-ch2-l2",
              "name": "অনাথপিণ্ডিক ও জীবনচরিত পাঠের সুফল",
              "page": "পৃষ্ঠা ৩৫-৪০",
              "description": "সুদত্ত বা অনাথপিণ্ডিকের শ্রাবস্তীতে জেতবন বিহার ক্রয়-দান (উনিশটি বর্ষাবাস) ও মানবকল্যাণে আদর্শ অনুশীলন"
            }
          ]
        },
        {
          "id": "c5-bud-ch3",
          "chapterNumber": 3,
          "name": "তৃতীয় অধ্যায়: দশশীল, দান ও কর্মফল",
          "description": "শ্রমণ-শ্রামণীদের নিত্য পালনীয় দশশীল (প্রব্রজ্যা শীল), কঠিন চীবর দানের অষ্ট সুফল এবং কর্ম ও কর্মফল নীতি",
          "pageRange": "পৃষ্ঠা ৪১-৬৪",
          "lessons": [
            {
              "id": "c5-bud-ch3-l1",
              "name": "দশশীল (পালি-বাংলা ও গুরুত্ব)",
              "page": "পৃষ্ঠা ৪১-৪৮",
              "description": "দশশীল পরিচিতি, পালি ও বাংলা অনুবাদ এবং শ্রমণ-শ্রামণীদের নৈতিক জীবন গঠনে দশশীলের সুফল"
            },
            {
              "id": "c5-bud-ch3-l2",
              "name": "কঠিন চীবর দান",
              "page": "পৃষ্ঠা ৪৯-৫২",
              "description": "প্রবারণার পর এক মাস কঠিন চীবর দান, নাগিত স্থবির বর্ণিত ৮টি মহৎ সুফল ও সামাজিক ভ্রাতৃত্ববোধ"
            },
            {
              "id": "c5-bud-ch3-l3",
              "name": "কর্ম ও কর্মফল",
              "page": "পৃষ্ঠা ৫৩-৬৪",
              "description": "কর্মই আপন-বন্ধু-আশ্রয়, সুমন চাকমা ও রাখাল বালক-কৃষকের কাহিনির মাধ্যমে কুশল ও অকুশল কর্মের পার্থক্য"
            }
          ]
        },
        {
          "id": "c5-bud-ch4",
          "chapterNumber": 4,
          "name": "চতুর্থ অধ্যায়: ধর্মীয় আচার-অনুষ্ঠান ও মহাতীর্থ",
          "description": "সপ্তমহাস্থান ও বোধি বন্দনা, মধু ও প্রবারণা পূর্ণিমা, আন্তঃধর্মীয় সম্প্রীতি এবং চার মহাতীর্থ (লুম্বিনী, বুদ্ধগয়া, সারনাথ, কুশীনগর)",
          "pageRange": "পৃষ্ঠা ৬৫-৮২",
          "lessons": [
            {
              "id": "c5-bud-ch4-l1",
              "name": "বন্দনা ও ধর্মীয় উৎসব এবং আন্তঃধর্মীয় সম্প্রীতি",
              "page": "পৃষ্ঠা ৬৫-৭২",
              "description": "বোধিলাভের পর ৪৯ দিন অবস্থানকৃত সপ্তমহাস্থান বন্দনা, বোধিবন্দনা, মধু পূর্ণিমা (পারলেয়্য বন) ও প্রবারণা পূর্ণিমা"
            },
            {
              "id": "c5-bud-ch4-l2",
              "name": "চার মহাতীর্থ ও তীর্থস্থানের গুরুত্ব",
              "page": "পৃষ্ঠা ৭৩-৮২",
              "description": "লুম্বিনী (মায়াদেবী মন্দির, অশোক স্তম্ভ), বুদ্ধগয়া (মহাবোধি বিহার), সারনাথ (ধামেক স্তূপ) ও কুশীনগর (মহাপরিনির্বাণ স্তূপ)"
            }
          ]
        },
        {
          "id": "c5-bud-ch5",
          "chapterNumber": 5,
          "name": "পঞ্চম অধ্যায়: জাতকে জীব ও প্রকৃতি",
          "description": "জাতকের ঐতিহাসিক গুরুত্ব, সিংহচর্ম জাতক, মহাকপি জাতক ও বানরেন্দ্র জাতক এবং জীবজগৎ-প্রকৃতি সংরক্ষণ",
          "pageRange": "পৃষ্ঠা ৮৩-৯৮",
          "lessons": [
            {
              "id": "c5-bud-ch5-l1",
              "name": "জাতকের ভূমিকা, ঐতিহাসিক গুরুত্ব ও সিংহচর্ম জাতক",
              "page": "পৃষ্ঠা ৮৩-৮৮",
              "description": "৫৫০/৫৪৭টি জাতক, প্রাচীন ভারতের ষোলোটি জনপদ ও প্রতারণার কুফল হিসেবে সিংহচর্ম জাতকের শিক্ষা"
            },
            {
              "id": "c5-bud-ch5-l2",
              "name": "মহাকপি জাতক, বানরেন্দ্র জাতক ও প্রকৃতি সংরক্ষণ",
              "page": "পৃষ্ঠা ৮৯-৯৮",
              "description": "পরোপকারের প্রতীক মহাকপি ও বুদ্ধি-ধৈর্যের বানরেন্দ্র জাতক এবং বনরূপা ও চক্রবর্তী সূত্রে পরিবেশ সুরক্ষা"
            }
          ]
        }
      ]
    },
    {
      "subjectKey": "christian",
      "subjectName": "খ্রিষ্টধর্ম ও নৈতিক শিক্ষা",
      "chapters": [
        {
          "id": "c5-chr-ch1",
          "chapterNumber": 1,
          "name": "প্রথম অধ্যায়: বিশ্বাসমন্ত্র ও খ্রীষ্টবিশ্বাসীর জীবন",
          "description": "প্রেরিতিক বিশ্বাসমন্ত্র ও ত্রিত্ব পরমেশ্বর, সোনালি-রুনা-স্বর্ণা-তুষারের ঘটনা, পর্বতে অষ্টকল্যাণ বাণী, শেষ বিচারে ভ্রাতৃপ্রেম ও ইয়াকোবের বিশ্বাস",
          "pageRange": "পৃষ্ঠা ১-২৬",
          "lessons": [
            {
              "id": "c5-chr-ch1-l1",
              "name": "পাঠ ১: প্রেরিতিক বিশ্বাসমন্ত্র ও মণ্ডলী",
              "page": "পৃষ্ঠা ৩-৫",
              "description": "ত্রিত্ব এক ঈশ্বর, খ্রীষ্টমণ্ডলীর মূল শিক্ষা ও প্রেরিতিক বিশ্বাসমন্ত্র পাঠ"
            },
            {
              "id": "c5-chr-ch1-l2",
              "name": "পাঠ ২: ব্যক্তি জীবনে বিশ্বাসমন্ত্র",
              "page": "পৃষ্ঠা ৬-৮",
              "description": "সর্বশক্তিমান ও পরাক্রমশালী সৃষ্টিকর্তা ঈশ্বরের ওপর নির্ভরতা ও মানব স্বাধীনতা"
            },
            {
              "id": "c5-chr-ch1-l3",
              "name": "পাঠ ৩: বিশ্বাসমন্ত্রের মৌলিক শিক্ষা",
              "page": "পৃষ্ঠা ৯-১১",
              "description": "ত্রিত্ব পরমেশ্বরের কাজ, 'আমিই পথ, সত্য ও জীবন' ও সোনালির ভাইয়ের সুস্থতা"
            },
            {
              "id": "c5-chr-ch1-l4",
              "name": "পাঠ ৪: প্রাত্যহিক জীবনে বিশ্বাসমন্ত্র",
              "page": "পৃষ্ঠা ১২-১৪",
              "description": "কুমারী মারীয়ার গর্ভে যীশুর জন্ম ও গ্রামের অবহেলিত বৃদ্ধ মায়ের প্রতি রুনা-সহপাঠীদের সেবা"
            },
            {
              "id": "c5-chr-ch1-l5",
              "name": "পাঠ ৫: খ্রীষ্টধর্মের মৌলিক শিক্ষা",
              "page": "পৃষ্ঠা ১৫-১৭",
              "description": "মথি ৫:৩-১০ অনুসারে পর্বতের ওপর যীশুর অষ্টকল্যাণ বাণী (স্বর্গরাজ্যে প্রবেশের চাবিকাঠি)"
            },
            {
              "id": "c5-chr-ch1-l6",
              "name": "পাঠ ৬: বাস্তব জীবনে খ্রীষ্টধর্মের শিক্ষা",
              "page": "পৃষ্ঠা ১৮-২০",
              "description": "মথি ২৫:৩১-৪০ মতে ভ্রাতৃপ্রেমের মানদণ্ডে শেষ বিচার (ক্ষুধার্ত-তৃষ্ণার্ত-আতুড়ের সেবা)"
            },
            {
              "id": "c5-chr-ch1-l7",
              "name": "পাঠ ৭: জীবন বাস্তবতায় বিশ্বাসমন্ত্রের প্রতিফলন",
              "page": "পৃষ্ঠা ২১-২৩",
              "description": "যাকোব ২:১৭-২৩ মতে সৎকর্ম দ্বারা আব্রাহামের 'ঈশ্বরবন্ধু' হওয়া ও স্বর্ণার সিলেটে ঝড়ে রক্ষা"
            },
            {
              "id": "c5-chr-ch1-l8",
              "name": "পাঠ ৮: নিজ জীবনে বিশ্বাসমন্ত্রের চর্চা",
              "page": "পৃষ্ঠা ২৪-২৬",
              "description": "মার্ক ১৬:১৫-২০ মতে প্রেরিতিক দায়িত্ব ও বিদ্যালয়ে তুষারের সত্যের পক্ষে সাক্ষ্য"
            }
          ]
        },
        {
          "id": "c5-chr-ch2",
          "chapterNumber": 2,
          "name": "দ্বিতীয় অধ্যায়: যীশু খ্রীষ্টের ক্রুশীয় মৃত্যু ও পুনরুত্থান",
          "description": "যীশুর বিচার ও ক্রুশ বহন, কালভেরী/গলগথায় ক্রুশারোপণ ও মৃত্যু, জর্জের গল্পে দুঃখভোগ, পুনরুত্থান ও এম্মাউসের পথে দুই শিষ্য",
          "pageRange": "পৃষ্ঠা ২৭-৫৪",
          "lessons": [
            {
              "id": "c5-chr-ch2-l1",
              "name": "পাঠ ১: যীশু খ্রীষ্টের বিচার ও ক্রুশ বহন",
              "page": "পৃষ্ঠা ২৯-৩২",
              "description": "মহাযাজক ও প্রবীণদের বিচারে পিতরের অনুসরণ ও কালভেরী পাহাড়ে ক্রুশ বহন"
            },
            {
              "id": "c5-chr-ch2-l2",
              "name": "পাঠ ২: যীশু খ্রীষ্টের ক্রুশারোপণ ও মৃত্যু",
              "page": "পৃষ্ঠা ৩৩-৩৬",
              "description": "গলগথা (খুলিতলা) স্থানে সকাল নয়টায় দুই দস্যুর মাঝে ক্রুশারোপণ ও বেলা তিনটায় মৃত্যু"
            },
            {
              "id": "c5-chr-ch2-l3",
              "name": "পাঠ ৩: মানব জীবনে যীশু খ্রীষ্টের দুঃখভোগের শিক্ষা",
              "page": "পৃষ্ঠা ৩৭-৪০",
              "description": "গমের একটি দানার উপমা এবং 'আনন্দ স্টোর'-এর ম্যানেজার জর্জ ও লিটন-লিনার ধৈর্য-প্রার্থনা"
            },
            {
              "id": "c5-chr-ch2-l4",
              "name": "পাঠ ৪: যীশুর পুনরুত্থান",
              "page": "পৃষ্ঠা ৪১-৪৩",
              "description": "তৃতীয় দিনে মাগদালার মারীয়া ও নারীদের শূন্য কবর দর্শন এবং লিয়ন-লিমার পুকুরে পুনর্জীবন"
            },
            {
              "id": "c5-chr-ch2-l5",
              "name": "পাঠ ৫: যীশু খ্রীষ্টের পুনরুত্থানের প্রমাণ",
              "page": "পৃষ্ঠা ৪৪-৪৭",
              "description": "সাতটি অপদূতমুক্ত মাগদালার মারীয়া, দুই শিষ্য ও এগারো শিষ্যকে পুনরুত্থিত যীশুর দর্শন"
            },
            {
              "id": "c5-chr-ch2-l6",
              "name": "পাঠ ৬: জীবন বাস্তবতায় পুনরুত্থানের তাৎপর্য",
              "page": "পৃষ্ঠা ৪৮-৫০",
              "description": "যিরুশালেম থেকে ১২ কিমি দূরের এম্মাউস গ্রামে যাওয়ার পথে ক্লিওপাস-সঙ্গীর সাথে যীশুর রুটি ছেঁড়া"
            },
            {
              "id": "c5-chr-ch2-l7",
              "name": "পাঠ ৭: যীশুর পুনরুত্থান আমাদের আশীর্বাদ",
              "page": "পৃষ্ঠা ৫১-৫৪",
              "description": "গালীলে দর্শন ও সকল লোকের কাছে পরিত্রাণের সুখবর প্রচারের আশীর্বাদ"
            }
          ]
        },
        {
          "id": "c5-chr-ch3",
          "chapterNumber": 3,
          "name": "তৃতীয় অধ্যায়: পরমতসহিষ্ণুতা ও সম্প্রীতি",
          "description": "ভিন্নমত ও বিশ্বাসের প্রতি শ্রদ্ধা, অন্ধ বৃদ্ধের চশমার গল্প, জেরিখোর বরতীময় ও দায়ূদ, সুক্তি-তৃপ্তি, ধর্মীয় সম্প্রীতি ও দেবাশিসের জন্য মিল্টন-ডেনিসের সহায়তা",
          "pageRange": "পৃষ্ঠা ৫৫-৮২",
          "lessons": [
            {
              "id": "c5-chr-ch3-l1",
              "name": "পাঠ ১: পরমতসহিষ্ণুতা",
              "page": "পৃষ্ঠা ৫৭-৫৯",
              "description": "ভিন্নমত ও বিশ্বাসের প্রতি শ্রদ্ধা ও প্রেরিত পৌলের ভ্রাতৃপ্রেম-সহিষ্ণুতার শিক্ষা"
            },
            {
              "id": "c5-chr-ch3-l2",
              "name": "পাঠ ২: পরমতসহিষ্ণুতার তাৎপর্য",
              "page": "পৃষ্ঠা ৬০-৬২",
              "description": "সহনশীলতা ও বৃদ্ধের চশমা-চোখ-নাকের বিবাদ গল্পে পারস্পরিক সহযোগিতার শিক্ষা"
            },
            {
              "id": "c5-chr-ch3-l3",
              "name": "পাঠ ৩: পরমতসহিষ্ণুতার উপায়",
              "page": "পৃষ্ঠা ৬৩-৬৫",
              "description": "কলসীয় ৩:১২-১৪ অনুসারে কারো প্রতি বিবাদ ও অপবাদ না করে কোমল আচরণ"
            },
            {
              "id": "c5-chr-ch3-l4",
              "name": "পাঠ ৪: নিজ জীবনে পরমতসহিষ্ণুতা চর্চা",
              "page": "পৃষ্ঠা ৬৬-৬৯",
              "description": "জেরিখোয় তিময়ের ছেলে অন্ধ বরতীময়কে দৃষ্টিদান ও শৌল থেকে দায়ূদের ক্ষমা"
            },
            {
              "id": "c5-chr-ch3-l5",
              "name": "পাঠ ৫: সহনশীল আচরণের চর্চা",
              "page": "পৃষ্ঠা ৭০-৭২",
              "description": "শ্রেষ্ঠ বিদ্যালয় পরিবার, তৃপ্তির বাড়িতে যাওয়া সুক্তি ও মা-বাবার সহনশীল সংশোধন"
            },
            {
              "id": "c5-chr-ch3-l6",
              "name": "পাঠ ৬: সম্প্রীতি রক্ষার উপায়",
              "page": "পৃষ্ঠা ৭৩-৭৬",
              "description": "জাতি-ধর্ম-বর্ণ নির্বিশেষে ধনী-গরিব ভেদাভেদ ভুলে শান্তিতে বাস ও ভালোবাসা ধারণ"
            },
            {
              "id": "c5-chr-ch3-l7",
              "name": "পাঠ ৭: সম্প্রীতির ফলাফল",
              "page": "পৃষ্ঠা ৭৭-৭৯",
              "description": "সমপ্রীতি, কটুবাক্যের বদলে আশীর্বাদ ও মোশীর কঠোর বিধি বাতিল করে যীশুর শান্তি স্থাপন"
            },
            {
              "id": "c5-chr-ch3-l8",
              "name": "পাঠ ৮: সামাজিক জীবনে সম্প্রীতি চর্চা",
              "page": "পৃষ্ঠা ৮০-৮২",
              "description": "দরিদ্র সহপাঠী দেবাশিসের অসুস্থ মায়ের চিকিৎসায় মিল্টন, ডেনিস ও সহপাঠীদের সহায়তা"
            }
          ]
        },
        {
          "id": "c5-chr-ch4",
          "chapterNumber": 4,
          "name": "চতুর্থ অধ্যায়: সাক্রামেন্ত ও ধর্মীয় মূল্যবোধ",
          "description": "সাতটি সাক্রামেন্ত, দীক্ষাস্নান, খ্রীষ্টপ্রসাদ, বিবাহ ও যাজকবরণ, দীক্ষাস্নান-খ্রীষ্টপ্রসাদের তাৎপর্য, প্রেরিত ২ ও সামাজিক সম্প্রীতি",
          "pageRange": "পৃষ্ঠা ৮৩-১১০",
          "lessons": [
            {
              "id": "c5-chr-ch4-l1",
              "name": "পাঠ ১: দীক্ষাস্নান",
              "page": "পৃষ্ঠা ৮৫-৮৭",
              "description": "আদিপাপ ও ব্যক্তিগত পাপ থেকে মুক্তি দিয়ে মণ্ডলীতে প্রবেশের প্রথম সাক্রামেন্ত"
            },
            {
              "id": "c5-chr-ch4-l2",
              "name": "পাঠ ২: খ্রীষ্টপ্রসাদ",
              "page": "পৃষ্ঠা ৮৮-৯০",
              "description": "যীশুর শেষ ভোজ ও রুটি-দ্রাক্ষারসে তাঁর দেহ ও রক্ত গ্রহণের স্মরণানুষ্ঠান"
            },
            {
              "id": "c5-chr-ch4-l3",
              "name": "পাঠ ৩: বিবাহ ও যাজকবরণ",
              "page": "পৃষ্ঠা ৯১-৯৩",
              "description": "কানার বিবাহোৎসব, ১২ জন প্রেরিত দূতের উত্তরাধিকারী বিশপ ও যাজকদের দায়িত্ব"
            },
            {
              "id": "c5-chr-ch4-l4",
              "name": "পাঠ ৪: দীক্ষাস্নানের তাৎপর্য",
              "page": "পৃষ্ঠা ৯৪-৯৬",
              "description": "জর্দন নদীতে দীক্ষাগুরু যোহনের হাতে যীশুর দীক্ষাস্নান ও পবিত্র আত্মায় নবজন্ম"
            },
            {
              "id": "c5-chr-ch4-l5",
              "name": "পাঠ ৫: খ্রীষ্টপ্রসাদের তাৎপর্য",
              "page": "পৃষ্ঠা ৯৭-৯৯",
              "description": "১ করিন্থীয় ১১:২৩-২৬ অনুসারে নবসন্ধি স্থাপন ও যীশুর মানব-ঐশ স্বভাব ধারণ"
            },
            {
              "id": "c5-chr-ch4-l6",
              "name": "পাঠ ৬: বাস্তব জীবনে খ্রীষ্টপ্রসাদ",
              "page": "পৃষ্ঠা ১০০-১০২",
              "description": "রবিবার প্রভুর দিন ও প্রেরিত ২:৪২-৪৭ মতে আদি মণ্ডলীর একতা ও রুটি ছেঁড়ার অনুষ্ঠান"
            },
            {
              "id": "c5-chr-ch4-l7",
              "name": "পাঠ ৭: সাক্রামেন্তের তাৎপর্য",
              "page": "পৃষ্ঠা ১০৩-১০৪",
              "description": "দীক্ষাস্নান, হস্তার্পণ, খ্রীষ্টপ্রসাদ, পুনর্মিলন, রোগীলেপন, যাজকবরণ ও বিবাহ—সাত সাক্রামেন্ত"
            },
            {
              "id": "c5-chr-ch4-l8",
              "name": "পাঠ ৮: সাক্রামেন্ত ও সামাজিক সম্প্রীতি",
              "page": "পৃষ্ঠা ১০৫-১০৭",
              "description": "মানব পরিত্রাণের সংস্কার মণ্ডলী ও জনগণের উপস্থিতিতে সামাজিক সম্প্রীতির বন্ধন"
            },
            {
              "id": "c5-chr-ch4-l9",
              "name": "পাঠ ৯: সাক্রামেন্তীয় বিশ্বাসে জীবনযাপন",
              "page": "পৃষ্ঠা ১০৮-১১০",
              "description": "প্রাকৃতিক ও আধ্যাত্মিক জীবনের সাতটি সাক্রামেন্ত ও ঈশ্বরের আপনজন হয়ে ওঠা"
            }
          ]
        },
        {
          "id": "c5-chr-ch5",
          "chapterNumber": 5,
          "name": "পঞ্চম অধ্যায়: ঈশ্বরসৃষ্ট পৃথিবী আমাদের আবাসভূমি",
          "description": "পৃথিবী ও পরিবেশের যত্ন, আবাসভূমি বিপর্যয়ের কারণ ও করণীয় (প্যাট্রিক), জলবায়ু সুরক্ষা, প্রাণিকুলের প্রতি দায়িত্ব (বাবুল ও ঘুঘু), বাড়ি-শিক্ষাঙ্গন-পরিবেশ সুন্দর রাখা",
          "pageRange": "পৃষ্ঠা ১১১-১৪১",
          "lessons": [
            {
              "id": "c5-chr-ch5-l1",
              "name": "পাঠ ১: পৃথিবী আমাদের আবাসভূমি",
              "page": "পৃষ্ঠা ১১৩-১১৫",
              "description": "গীতসংহিতা ও আদিপুস্তক অনুসারে মানুষের জন্য ঈশ্বরের জল-বাতাস-উদ্ভিদ ও খাদ্য সৃষ্টি"
            },
            {
              "id": "c5-chr-ch5-l2",
              "name": "পাঠ ২: আবাসভূমির যত্ন",
              "page": "পৃষ্ঠা ১১৬-১১৮",
              "description": "পৃথিবীর প্রতিনিধি হিসেবে পরিচ্ছন্ন পরিবেশ গড়া ও গাছ কেটে আর কয়েকটি গাছ লাগানো"
            },
            {
              "id": "c5-chr-ch5-l3",
              "name": "পাঠ ৩: আবাসভূমি বিপর্যয়ের কারণ",
              "page": "পৃষ্ঠা ১১৯-১২১",
              "description": "অধর্ম, পলিথিন-বর্জ্য ও ইটভাটা-শব্দদূষণ-বৃক্ষনিধনে পরিবেশ বিপর্যয়"
            },
            {
              "id": "c5-chr-ch5-l4",
              "name": "পাঠ ৪: আবাসভূমি সুরক্ষায় করণীয়",
              "page": "পৃষ্ঠা ১২২-১২৪",
              "description": "অনুতপ্ত হয়ে সৃষ্টির যত্ন ও মিশনারি স্কুলের পঞ্চম শ্রেণির প্যাট্রিকের পরিচ্ছন্নতার গল্প"
            },
            {
              "id": "c5-chr-ch5-l5",
              "name": "পাঠ ৫: জলবায়ু সুরক্ষায় করণীয়",
              "page": "পৃষ্ঠা ১২৫-১২৭",
              "description": "বনায়ন, জীবাশ্ম জ্বালানি অপচয় রোধ, ইঞ্জিনগাড়ি সীমিতকরণ, রিসাইকেলিং ও বর্জ্য পরিশোধন"
            },
            {
              "id": "c5-chr-ch5-l6",
              "name": "পাঠ ৬: প্রাণিকুলের প্রতি আমাদের দায়িত্ব",
              "page": "পৃষ্ঠা ১২৮-১৩০",
              "description": "দ্বিতীয় বিবরণ ২৫:৪ ও বাবুল-সৈকতের আহত ঘুঘু পাখিকে চিকিৎসার মাধ্যমে প্রাণীপ্রেম"
            },
            {
              "id": "c5-chr-ch5-l7",
              "name": "পাঠ ৭: নিজ বাড়ি বাসযোগ্য করা",
              "page": "পৃষ্ঠা ১৩১-১৩৩",
              "description": "পরিচ্ছন্নতা ও পবিত্রতা রক্ষা করে পর্যাপ্ত আলো-বাতাসের সুন্দর-শান্তির বসতবাড়ি গড়া"
            },
            {
              "id": "c5-chr-ch5-l8",
              "name": "পাঠ ৮: শিক্ষাঙ্গন সুন্দর রাখা আমাদের দায়িত্ব",
              "page": "পৃষ্ঠা ১৩৪-১৩৭",
              "description": "ডেভিডের গ্রাম্য বিদ্যালয়ের ফুল-সবজি বাগানের মাধ্যমে বিদ্যালয়কে মনোমুগ্ধকর রাখা"
            },
            {
              "id": "c5-chr-ch5-l9",
              "name": "পাঠ ৯: পরিবেশ সুন্দর রাখা আমাদের দায়িত্ব ও পরিশিষ্ট",
              "page": "পৃষ্ঠা ১৩৮-১৪১",
              "description": "পলিথিন বর্জন, ডোবানালা পরিষ্কার, গাছ লাগানো ও বাইবেলে রোমান ক্যাথলিক-প্রটেস্ট্যান্ট নাম"
            }
          ]
        }
      ]
    }
  ]
};
