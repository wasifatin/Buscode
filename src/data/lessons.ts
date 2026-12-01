import type {
  BusAnatomyHotspot,
  JourneyStage,
  LearningModule,
  LocalizedText,
} from '@/types';

export interface BriefingTerm {
  id: string;
  term: LocalizedText;
  meaning: LocalizedText;
  whyItMatters: LocalizedText;
}

export const BRIEFING_GLOSSARY: BriefingTerm[] = [
  {
    id: 'earth',
    term: { en: 'Earth', bn: 'পৃথিবী (Earth)' },
    meaning: {
      en: 'A densely populated terrestrial planet where roughly eight billion humans live across continents and cities.',
      bn: 'একটি ঘনবসতিপূর্ণ গ্রহ যেখানে প্রায় আট বিলিয়ন মানুষ বিভিন্ন মহাদেশ ও শহরে বসবাস করে।',
    },
    whyItMatters: {
      en: 'Unlike single-organism hives, Earth societies depend on shared public infrastructure to move people safely.',
      bn: 'এখানকার সমাজে মানুষ প্রতিদিন নিরাপদে চলাচলের জন্য যৌথ অবকাঠামোর ওপর নির্ভর করে।',
    },
  },
  {
    id: 'human',
    term: { en: 'Human', bn: 'মানুষ (Human)' },
    meaning: {
      en: 'A bipedal social species communicating through spoken language, facial expression, and unspoken shared customs.',
      bn: 'একটি সামাজিক প্রজাতি যারা ভাষা, অঙ্গভঙ্গি ও অলিখিত সামাজিক নিয়মের মাধ্যমে যোগাযোগ ও বসবাস করে।',
    },
    whyItMatters: {
      en: 'Understanding human intent—politeness, urgency, caution—is just as important as understanding machines.',
      bn: 'যানবাহন বোঝার পাশাপাশি মানুষের বিনয়, তাড়া ও সতর্কতা বোঝাও সমান গুরুত্বপূর্ণ।',
    },
  },
  {
    id: 'city',
    term: { en: 'City (Dhaka)', bn: 'শহর (ঢাকা)' },
    meaning: {
      en: 'A compact area where millions of homes, markets, schools, and workplaces are connected by paved roads.',
      bn: 'এমন একটি ঘনবসতিপূর্ণ এলাকা যেখানে লক্ষ লক্ষ বাড়ি, বাজার, বিদ্যালয় ও কর্মস্থল সড়কের মাধ্যমে যুক্ত থাকে।',
    },
    whyItMatters: {
      en: 'In a vibrant metropolis like Dhaka, distances are too wide for everyone to walk everywhere on foot.',
      bn: 'ঢাকার মতো বিশাল শহরে সব দূরত্বে কেবল হেঁটে যাওয়া সম্ভব নয়; তাই যাতায়াত ব্যবস্থা অপরিহার্য।',
    },
  },
  {
    id: 'transportation',
    term: { en: 'Transportation', bn: 'পরিবহন (Transportation)' },
    meaning: {
      en: 'The organized system humans use to move bodies and goods from one location to another.',
      bn: 'মানুষ ও পণ্য এক স্থান থেকে অন্য স্থানে নিয়ে যাওয়ার সুসংগঠিত ব্যবস্থা।',
    },
    whyItMatters: {
      en: 'Without transportation, human education, work, healthcare, and community life would grind to a halt.',
      bn: 'পরিবহন ছাড়া শিক্ষা, কর্মসংস্থান, চিকিৎসা ও সামাজিক জীবন থমকে যেত।',
    },
  },
  {
    id: 'vehicle',
    term: { en: 'Vehicle', bn: 'যানবাহন (Vehicle)' },
    meaning: {
      en: 'A wheeled mechanical craft—such as a bus, bicycle, or rickshaw—built to carry humans along roads.',
      bn: 'চাকাযুক্ত যান্ত্রিক বাহন—যেমন বাস, সাইকেল বা রিকশা—যা মানুষ বা মালামাল সড়কে বহন করে।',
    },
    whyItMatters: {
      en: 'Different vehicles carry different capacities; a public bus specializes in moving many strangers together.',
      bn: 'ভিন্ন যানবাহনের ধারণক্ষমতা ভিন্ন; গণবাস একসাথে অনেক মানুষকে নিয়ে যাওয়ার জন্য তৈরি।',
    },
  },
  {
    id: 'passenger',
    term: { en: 'Passenger', bn: 'যাত্রী (Passenger)' },
    meaning: {
      en: 'A human riding inside a vehicle who is not steering it, trusting the crew and route to reach a destination.',
      bn: 'এমন একজন মানুষ যিনি যানবাহনটি না চালিয়ে ভেতরে বসে বা দাঁড়িয়ে নিজের গন্তব্যে যাচ্ছেন।',
    },
    whyItMatters: {
      en: 'When you ride a Dhaka bus as an observer, your social role is that of a Passenger.',
      bn: 'আপনি যখন ঢাকায় বাসে চড়বেন, তখন আপনার ভূমিকা হবে একজন যাত্রীর।',
    },
  },
];

export const LEARNING_MODULES: LearningModule[] = [
  {
    id: 'transportation',
    number: '01',
    title: {
      en: 'Understanding Transportation',
      bn: 'পরিবহন ব্যবস্থা বোঝা',
    },
    subtitle: {
      en: 'Why humans travel between locations and gather inside enormous shared vehicles.',
      bn: 'মানুষ কেন এক স্থান থেকে অন্য স্থানে যায় এবং বড় যৌথ যানবাহনে চড়ে।',
    },
    estimatedMinutes: 4,
    objectives: [
      {
        en: 'Understand why humans move across a city every day.',
        bn: 'মানুষ প্রতিদিন শহরে কেন যাতায়াত করে তা বোঝা।',
      },
      {
        en: 'Distinguish between a vehicle, a passenger, and shared public transit.',
        bn: 'যানবাহন, যাত্রী ও যৌথ গণপরিবহনের পার্থক্য বোঝা।',
      },
      {
        en: 'Discover why Dhaka relies heavily on shared buses.',
        bn: 'ঢাকায় কেন যৌথ বাস ব্যবস্থা এত গুরুত্বপূর্ণ তা জানা।',
      },
    ],
    steps: [
      {
        id: 'trans-1',
        title: {
          en: 'Why Humans Move Between Places',
          bn: 'মানুষ কেন স্থানে স্থানে যাতায়াত করে',
        },
        alienObservation: {
          en: 'Sensor Log 01: Millions of Earth inhabitants leave their sleeping shelters at sunrise and relocate kilometers away, then return at dusk.',
          bn: 'সেন্সর লগ ০১: সূর্যোদয়ের পর লক্ষ লক্ষ মানুষ তাদের বাসস্থান ছেড়ে কয়েক কিলোমিটার দূরে যায় এবং সন্ধ্যায় আবার ফিরে আসে।',
        },
        visualType: 'movement',
        explanation: {
          en: 'Human life is distributed across separate locations: homes for resting, schools for learning, markets for food, and workplaces for creating goods or services. Moving between these places is called travel.',
          bn: 'মানুষের দৈনন্দিন কাজগুলো আলাদা আলাদা জায়গায় ছড়িয়ে থাকে—ঘরে বিশ্রাম, বিদ্যালয়ে পড়াশোনা, বাজারে কেনাকাটা এবং অফিসে কাজ। এই জায়গাগুলোর মধ্যে যাতায়াতকেই ভ্রমণ বলে।',
        },
        whyHumansDoThis: {
          en: 'Instead of placing every resource inside one single building, cities specialize neighborhoods—making shared movement essential for cooperation.',
          bn: 'সবকিছু একটি ভবনে না রেখে শহরকে বিভিন্ন এলাকায় ভাগ করা হয়; তাই সবার মধ্যে সংযোগ রাখতে যাতায়াত জরুরি।',
        },
        zeroKnowledgeNote: {
          en: 'On Earth, walking covers short distances, while motorized vehicles help humans travel several kilometers without exhaustion.',
          bn: 'পৃথিবীতে অল্প দূরত্ব মানুষ হেঁটে পার হয়, আর বেশি দূরত্বের জন্য চাকাযুক্ত যান্ত্রিক বাহন ব্যবহার করে।',
        },
        scenarioPrompt: {
          en: 'A student lives 7 kilometers from a university campus in Dhaka and must arrive in 35 minutes.',
          bn: 'ঢাকায় একজন শিক্ষার্থী তার বিশ্ববিদ্যালয় থেকে ৭ কিলোমিটার দূরে থাকে এবং ৩৫ মিনিটে পৌঁছাতে চায়।',
        },
        question: {
          en: 'Why does the student look for transportation rather than walking the entire route?',
          bn: 'শিক্ষার্থীটি পুরো পথ হেঁটে না গিয়ে কেন পরিবহন খোঁজে?',
        },
        conceptTag: 'Movement & Transportation Purpose',
        options: [
          {
            id: 'a',
            label: {
              en: 'Because vehicles preserve time and energy across long urban distances.',
              bn: 'কারণ যানবাহন দীর্ঘ শহুরে দূরত্বে সময় ও শারীরিক শক্তি বাঁচায়।',
            },
            isCorrect: true,
            feedback: {
              en: 'Correct. Transportation extends human speed and endurance so distant parts of a city stay connected.',
              bn: 'সঠিক। পরিবহন মানুষের গতি ও নাগাল বাড়ায়, ফলে শহরের দূরের এলাকাগুলোও যুক্ত থাকে।',
            },
          },
          {
            id: 'b',
            label: {
              en: 'Because humans are biologically unable to walk outdoors.',
              bn: 'কারণ মানুষের পক্ষে বাইরে হাঁটা জৈবিকভাবে অসম্ভব।',
            },
            isCorrect: false,
            feedback: {
              en: 'Not quite. Humans walk short distances comfortably, but 7 kilometers in heat or tight schedules requires a vehicle.',
              bn: 'ঠিক নয়। মানুষ অল্প পথ হেঁটে যেতে পারে, কিন্তু ৭ কিলোমিটার দূরত্ব ও সময়ের তাড়ায় যানবাহন দরকার হয়।',
            },
          },
          {
            id: 'c',
            label: {
              en: 'Because walking on Earth roads is strictly forbidden.',
              bn: 'কারণ পৃথিবীর রাস্তায় হাঁটা সম্পূর্ণ নিষিদ্ধ।',
            },
            isCorrect: false,
            feedback: {
              en: 'Incorrect. Sidewalks and pedestrian crossings exist specifically for walking; vehicles are chosen for distance and speed.',
              bn: 'ভুল। ফুটপাত হাঁটার জন্যই তৈরি; মানুষ দূরত্ব ও সময়ের কারণে যানবাহন বেছে নেয়।',
            },
          },
        ],
      },
      {
        id: 'trans-2',
        title: {
          en: 'One Enormous Shared Moving Object',
          bn: 'একটি বড় যৌথ চলমান বাহন',
        },
        alienObservation: {
          en: 'Sensor Log 02: Why are forty unrelated humans entering one enormous metal rectangle instead of piloting forty separate small pods?',
          bn: 'সেন্সর লগ ০২: চল্লিশজন অপরিচিত মানুষ চল্লিশটি আলাদা ছোট যানে না উঠে কেন একটি বিশাল ধাতব বাহনের ভেতর ঢুকছে?',
        },
        visualType: 'shared-capacity',
        explanation: {
          en: 'That shared vehicle is a Public Bus. It travels along a predictable path so dozens of passengers can share one engine, one driver, and one stretch of road space.',
          bn: 'এই যৌথ যানটির নাম গণবাস (Public Bus)। এটি একটি নির্দিষ্ট পথে চলে যাতে বহু যাত্রী একটি ইঞ্জিন, একজন চালক ও সড়কের অল্প জায়গা ভাগ করে ব্যবহার করতে পারে।',
        },
        whyHumansDoThis: {
          en: 'Forty private cars consume roughly ten times the road space of a single bus and cost far more per person. Shared buses make urban travel affordable for students, workers, and families.',
          bn: 'চল্লিশটি ব্যক্তিগত গাড়ি একটি বাসের চেয়ে প্রায় দশ গুণ বেশি রাস্তা দখল করে এবং খরচও অনেক বেশি। তাই সাশ্রয়ী ও কার্যকর চলাচলের জন্য মানুষ যৌথ বাস ব্যবহার করে।',
        },
        zeroKnowledgeNote: {
          en: 'The people riding inside are called Passengers. Paying a small shared portion of the trip cost is called a Fare.',
          bn: 'ভেতরে ভ্রমণকারীদের যাত্রী (Passenger) বলা হয়, আর যাত্রার বিনিময়ে দেওয়া অর্থকে ভাড়া (Fare) বলে।',
        },
        scenarioPrompt: {
          en: 'During morning commute hours, fifty travelers are heading along the same avenue toward central offices.',
          bn: 'সকালের ব্যস্ত সময়ে পঞ্চাশজন মানুষ একই সড়ক ধরে কর্মস্থলের দিকে যাচ্ছেন।',
        },
        question: {
          en: 'What is the primary advantage of carrying these fifty humans inside one shared bus?',
          bn: 'পঞ্চাশজন মানুষকে একটি বাসে বহনের প্রধান সুবিধা কী?',
        },
        conceptTag: 'Shared Public Transit Efficiency',
        options: [
          {
            id: 'a',
            label: {
              en: 'It reduces road congestion and divides travel cost across many riders.',
              bn: 'এটি রাস্তার যানজট কমায় এবং অনেক যাত্রীর মধ্যে যাতায়াত খরচ ভাগ করে দেয়।',
            },
            isCorrect: true,
            feedback: {
              en: 'Precisely! Shared transit converts individual trips into collective efficiency—both spatially and economically.',
              bn: 'একদম ঠিক! যৌথ পরিবহন জায়গা ও অর্থ—উভয় দিক থেকেই শহরের চলাচল সহজ করে।',
            },
          },
          {
            id: 'b',
            label: {
              en: 'It prevents passengers from seeing where they are going.',
              bn: 'এটি যাত্রীদের রাস্তা দেখা থেকে বিরত রাখে।',
            },
            isCorrect: false,
            feedback: {
              en: 'Actually, buses have wide windows specifically so passengers can watch landmarks and recognize their stop.',
              bn: 'আসলে বাসে বড় জানালা থাকে যেন যাত্রীরা পথ চিনে নিজেদের স্টপ বুঝতে পারেন।',
            },
          },
          {
            id: 'c',
            label: {
              en: 'Because individual human vehicles cannot turn corners.',
              bn: 'কারণ ছোট যানবাহন রাস্তায় বাঁক নিতে পারে না।',
            },
            isCorrect: false,
            feedback: {
              en: 'Small vehicles turn easily, too—the key advantage of a bus is carrying high passenger volume using minimal road space.',
              bn: 'ছোট যানও বাঁক নিতে পারে—বাসের আসল সুবিধা হলো কম জায়গায় অনেক মানুষকে নিয়ে যাওয়া।',
            },
          },
        ],
      },
      {
        id: 'trans-3',
        title: {
          en: 'Public Access in Dhaka',
          bn: 'ঢাকায় সবার জন্য উন্মুক্ত পরিবহন',
        },
        alienObservation: {
          en: 'Sensor Log 03: People of different ages, professions, and attire board the same bus corridor without needing personal ownership.',
          bn: 'সেন্সর লগ ০৩: বিভিন্ন বয়স, পেশা ও পোশাকের মানুষ ব্যক্তিগত মালিকানা ছাড়াই একই বাসে চড়ছে।',
        },
        visualType: 'dhaka-corridor',
        explanation: {
          en: '"Public" means open to anyone in the community who follows basic rules and pays the trip fare. In Dhaka, buses serve as an everyday lifeline connecting neighborhoods across the city.',
          bn: '"গণ" বা "পাবলিক" মানে হলো সমাজের যেকোনো মানুষ সাধারণ নিয়ম মেনে ও ভাড়া দিয়ে এতে চড়তে পারবেন। ঢাকায় বাস বিভিন্ন এলাকাকে যুক্ত রাখার অন্যতম প্রধান মাধ্যম।',
        },
        whyHumansDoThis: {
          en: 'Not every citizen owns a car, and shared systems let elders, students, merchants, and visitors participate equally in city life.',
          bn: 'সবার ব্যক্তিগত গাড়ি থাকে না; যৌথ বাস ব্যবস্থা শিক্ষার্থী, প্রবীণ, কর্মজীবী ও নতুন দর্শনার্থী—সবার জন্যই সমান চলাচলের সুযোগ তৈরি করে।',
        },
        zeroKnowledgeNote: {
          en: 'Important distinction: Dhaka operates many different bus services along main avenues, while BUSCODE uses simplified training routes to teach the core system clearly.',
          bn: 'গুরুত্বপূর্ণ তথ্য: বাস্তব ঢাকায় অনেক রুট ও বাস সেবা রয়েছে; বাসকোড এখানে মূল নিয়ম বোঝাতে সরলীকৃত প্রশিক্ষণ উদাহরণ ব্যবহার করে।',
        },
        scenarioPrompt: {
          en: 'An unfamiliar visitor lands in Dhaka with no personal vehicle and needs to cross three city sectors.',
          bn: 'একজন নতুন আগন্তুক নিজের কোনো গাড়ি ছাড়াই ঢাকায় নেমে তিনটি এলাকা পার হতে চাইছেন।',
        },
        question: {
          en: 'Why can the visitor still use a public bus immediately?',
          bn: 'আগন্তুক কেন কোনো মালিকানা ছাড়াই তখনই গণবাসে চড়তে পারবেন?',
        },
        conceptTag: 'Public Access & Affordability',
        options: [
          {
            id: 'a',
            label: {
              en: 'Public buses are open to any passenger willing to board at stops, follow rules, and pay fare.',
              bn: 'স্টপেজে উঠে সাধারণ নিয়ম মানলে এবং ভাড়া দিলে যেকোনো যাত্রীই গণবাস ব্যবহার করতে পারেন।',
            },
            isCorrect: true,
            feedback: {
              en: 'Exactly. Accessibility without vehicle ownership is the essence of public transit.',
              bn: 'সঠিক। ব্যক্তিগত মালিকানা ছাড়াই সবার ব্যবহারযোগ্যতাই গণপরিবহনের মূল শক্তি।',
            },
          },
          {
            id: 'b',
            label: {
              en: 'Because buses only carry extraterrestrial researchers.',
              bn: 'কারণ বাস কেবল ভিনগ্রহী গবেষকদেরই বহন করে।',
            },
            isCorrect: false,
            feedback: {
              en: 'Buses serve everyday human residents first—aliens just learn to blend in respectfully!',
              bn: 'বাস মূলত শহরের সাধারণ মানুষদের জন্য; ভিনগ্রহীরা নিয়ম শিখে সবার সাথে মিলেমিশে চলেন।',
            },
          },
          {
            id: 'c',
            label: {
              en: 'Because passengers receive ownership of a bus after riding once.',
              bn: 'কারণ একবার চড়লেই যাত্রীরা বাসের মালিক হয়ে যান।',
            },
            isCorrect: false,
            feedback: {
              en: 'A fare pays for one shared trip, not ownership of the vehicle.',
              bn: 'ভাড়া কেবল ওই নির্দিষ্ট ভ্রমণের জন্য দেওয়া হয়, গাড়ির মালিকানার জন্য নয়।',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'bus-system',
    number: '02',
    title: {
      en: 'Recognizing the Bus System',
      bn: 'বাস ব্যবস্থা ও অংশসমূহ চেনা',
    },
    subtitle: {
      en: 'Inspect all ten core parts of a Dhaka bus ecosystem and understand how they connect.',
      bn: 'ঢাকার বাস ব্যবস্থার দশটি মূল অংশ এবং তাদের পারস্পরিক সম্পর্ক চিনুন।',
    },
    estimatedMinutes: 5,
    objectives: [
      {
        en: 'Identify key elements: bus, passenger, stop, route, destination, fare, conductor, driver, boarding, and exiting.',
        bn: 'বাস, যাত্রী, স্টপ, রুট, গন্তব্য, ভাড়া, কন্ডাক্টর, চালক, ওঠা ও নামা চিনতে পারা।',
      },
      {
        en: 'Understand how signs, staff roles, and stops coordinate without guesswork.',
        bn: 'সাইনবোর্ড, কর্মীদের দায়িত্ব ও স্টপেজ কীভাবে সমন্বয়ে কাজ করে তা বোঝা।',
      },
    ],
    steps: [
      {
        id: 'sys-1',
        title: {
          en: 'Interactive Bus & Stop System Explorer',
          bn: 'ইন্টারঅ্যাক্টিভ বাস ও স্টপেজ পর্যবেক্ষণ',
        },
        alienObservation: {
          en: 'Sensor Log 04: Humans wait at specific roadside bays, scan text on the front glass of approaching vehicles, speak briefly with a crew member inside, and exchange paper currency.',
          bn: 'সেন্সর লগ ০৪: মানুষ রাস্তার নির্দিষ্ট স্থানে অপেক্ষা করে, গাড়ির সামনের লেখা পড়ে, ভেতরের একজন কর্মীর সাথে কথা বলে এবং কাগজের নোট বিনিময় করে।',
        },
        visualType: 'bus-anatomy',
        explanation: {
          en: 'Every element in the bus system has a distinct purpose. Select hotspots on the interactive diagram above to inspect how the Driver, Conductor, Bus Stop, Destination Sign, and Fare interact.',
          bn: 'বাস ব্যবস্থার প্রতিটি অংশের নির্দিষ্ট কাজ রয়েছে। উপরের ইন্টারঅ্যাক্টিভ চিত্রে প্রতিটি চিহ্নিত স্থানে ক্লিক করে চালক, কন্ডাক্টর, বাস স্টপ, গন্তব্য বোর্ড ও ভাড়ার সম্পর্ক দেখুন।',
        },
        whyHumansDoThis: {
          en: 'When roles are clearly divided—one person focuses solely on driving safely while another handles fares and boarding—the vehicle keeps moving efficiently through busy traffic.',
          bn: 'কাজ ভাগ করা থাকলে—একজন নিরাপদে গাড়ি চালান এবং অন্যজন ভাড়া ও যাত্রী সামলান—ব্যস্ত সড়কেও যাত্রা সুশৃঙ্খল থাকে।',
        },
        zeroKnowledgeNote: {
          en: 'Remember: the examples labeled here (like Route B-04) are simplified training models designed to help you learn the underlying pattern.',
          bn: 'মনে রাখবেন: এখানে ব্যবহৃত রুট ও সংখ্যাগুলো (যেমন রুট B-04) শেখার সুবিধার্থে তৈরি সরলীকৃত প্রশিক্ষণ উদাহরণ।',
        },
        scenarioPrompt: {
          en: 'You stand at a roadside bus stop and want to know whether an approaching bus travels to your target neighborhood, and who collects the fare.',
          bn: 'আপনি বাস স্টপে দাঁড়িয়ে আছেন এবং জানতে চান সামনের বাসটি আপনার গন্তব্যে যাবে কি না ও ভাড়া কাকে দেবেন।',
        },
        question: {
          en: 'Which two elements answer those exact questions?',
          bn: 'কোন দুটি বিষয় আপনার এই দুটি প্রশ্নের সঠিক উত্তর দেবে?',
        },
        conceptTag: 'Bus Crew & Signboard Roles',
        options: [
          {
            id: 'a',
            label: {
              en: 'The front Destination Sign shows where the bus goes; the Conductor manages fares and stops.',
              bn: 'সামনের গন্তব্য বোর্ড বাসের পথ জানায়, আর কন্ডাক্টর ভাড়া সংগ্রহ ও স্টপ সমন্বয় করেন।',
            },
            isCorrect: true,
            feedback: {
              en: 'Correct! Never distract the Driver while the bus is moving—check the destination sign or ask the Conductor.',
              bn: 'সঠিক! গাড়ি চলার সময় চালকের মনোযোগ নষ্ট করা উচিত নয়; গন্তব্য বোর্ড দেখুন অথবা কন্ডাক্টরের সাথে কথা বলুন।',
            },
          },
          {
            id: 'b',
            label: {
              en: 'The Driver leaves the wheel at every seat to collect coins.',
              bn: 'চালক স্টিয়ারিং ছেড়ে প্রতিটি সিটে গিয়ে ভাড়া সংগ্রহ করেন।',
            },
            isCorrect: false,
            feedback: {
              en: 'Unsafe! The Driver must keep focus on the road; the Conductor walks or stands near the cabin to manage fares.',
              bn: 'অনিরাপদ! চালককে সড়কে পূর্ণ মনোযোগ রাখতে হয়; ভাড়ার কাজটি কন্ডাক্টর করেন।',
            },
          },
          {
            id: 'c',
            label: {
              en: 'The bus wheels automatically change destination based on passenger wishes.',
              bn: 'বাসের চাকা যাত্রীদের ইচ্ছামতো স্বয়ংক্রিয়ভাবে পথ বদলে নেয়।',
            },
            isCorrect: false,
            feedback: {
              en: 'Buses follow fixed routes along specific avenues rather than detouring to private doorsteps.',
              bn: 'বাস নির্দিষ্ট রুট অনুসরণ করে চলে, ব্যক্তিগত বাড়ির দরজায় গিয়ে থামে না।',
            },
          },
        ],
      },
      {
        id: 'sys-2',
        title: {
          en: 'How Route, Fare & Stop Connect',
          bn: 'রুট, ভাড়া ও স্টপেজের পারস্পরিক সম্পর্ক',
        },
        alienObservation: {
          en: 'Sensor Log 05: Two passengers inside the same vehicle hand different amounts of paper money to the conductor.',
          bn: 'সেন্সর লগ ০৫: একই বাসের দুজন যাত্রী কন্ডাক্টরকে ভিন্ন ভিন্ন পরিমাণ টাকা দিচ্ছেন।',
        },
        visualType: 'fare-relationship',
        explanation: {
          en: 'A Bus Route is a planned sequence of stops. A Passenger boards at Stop A and exits at Stop B. Because traveling farther uses more fuel and time, the Fare often corresponds to the distance between your boarding stop and exit stop.',
          bn: 'বাস রুট হলো নির্দিষ্ট কিছু স্টপের ধারাবাহিক পথ। আপনি যত বেশি স্টপ বা দূরত্ব অতিক্রম করবেন, ভাড়াও সাধারণত দূরত্ব অনুযায়ী নির্ধারিত হয়।',
        },
        whyHumansDoThis: {
          en: 'Distance-based or zone-based pricing keeps short neighborhood rides inexpensive while sustaining longer cross-city corridors.',
          bn: 'দূরত্বভিত্তিক ভাড়া স্বল্প দূরত্বের যাত্রাকে সাশ্রয়ী রাখে এবং দীর্ঘ পথের পরিবহন চালু রাখতে সাহায্য করে।',
        },
        zeroKnowledgeNote: {
          en: 'In Bangladesh, humans use currency called Taka (BDT). Always state your destination stop clearly when paying the conductor.',
          bn: 'বাংলাদেশে ব্যবহৃত মুদ্রার নাম টাকা (BDT)। ভাড়া দেওয়ার সময় কন্ডাক্টরকে আপনার গন্তব্য স্টপের নাম স্পষ্ট করে বলুন।',
        },
        scenarioPrompt: {
          en: 'Passenger X rides 2 stops on a simulated route, while Passenger Y rides 7 stops to the end of the corridor.',
          bn: 'একটি সিমুলেটেড রুটে যাত্রী X মাত্র ২টি স্টপ যান, আর যাত্রী Y পুরো ৭টি স্টপ পাড়ি দেন।',
        },
        question: {
          en: 'Why does the conductor ask "Where will you get off?" before confirming the simulated fare?',
          bn: 'ভাড়া বলার আগে কন্ডাক্টর কেন জিজ্ঞেস করেন "কোথায় নামবেন?"',
        },
        conceptTag: 'Distance-to-Fare Relationship',
        options: [
          {
            id: 'a',
            label: {
              en: 'Because the fare depends on how far along the route the passenger is traveling.',
              bn: 'কারণ যাত্রী রুটের কতটুকু দূরত্ব যাবেন তার ওপর ভাড়ার পরিমাণ নির্ভর করে।',
            },
            isCorrect: true,
            feedback: {
              en: 'Exactly. Naming your exit stop tells the conductor the distance segment AND alerts them when you plan to get off.',
              bn: 'একদম ঠিক। নামার জায়গা বললে সঠিক ভাড়া নির্ধারণ হয় এবং কন্ডাক্টরও আপনার নামার স্টপ সম্পর্কে সচেতন থাকেন।',
            },
          },
          {
            id: 'b',
            label: {
              en: 'Because the conductor needs your home address for telemetry.',
              bn: 'কারণ কন্ডাক্টর আপনার ব্যক্তিগত ঠিকানা রেকর্ড করতে চান।',
            },
            isCorrect: false,
            feedback: {
              en: 'No personal identification is needed—only the name of your destination bus stop!',
              bn: 'কোনো ব্যক্তিগত তথ্যের প্রয়োজন নেই—শুধু কোন বাস স্টপে নামবেন সেটিই বলতে হয়।',
            },
          },
          {
            id: 'c',
            label: {
              en: 'Because every seat inside a bus has a different secret fee.',
              bn: 'কারণ বাসের প্রতিটি আসনের জন্য আলাদা গোপন ফি রয়েছে।',
            },
            isCorrect: false,
            feedback: {
              en: 'Standard city buses charge by route segment, not by individual seat number.',
              bn: 'সাধারণ নগর বাসে নির্দিষ্ট সিট অনুযায়ী নয়, দূরত্ব বা স্টপ অনুযায়ী ভাড়া ধরা হয়।',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'journey',
    number: '03',
    title: {
      en: 'Learning the Journey',
      bn: 'সম্পূর্ণ যাত্রার ধাপ শেখা',
    },
    subtitle: {
      en: 'Follow the complete nine-step human transit cycle from planning to exiting safely.',
      bn: 'পরিকল্পনা থেকে নিরাপদে নামা পর্যন্ত বাস যাত্রার সম্পূর্ণ ৯টি ধাপ ধাপে ধাপে শিখুন।',
    },
    estimatedMinutes: 5,
    objectives: [
      {
        en: 'Master the chronological order of a safe public bus trip.',
        bn: 'নিরাপদ বাস যাত্রার সঠিক ধারাবাহিক ক্রম আয়ত্ত করা।',
      },
      {
        en: 'Recognize why preparation before boarding and exiting prevents confusion.',
        bn: 'বাসে ওঠা ও নামার আগের প্রস্তুতি কেন বিভ্রান্তি ও ঝুঁকি কমায় তা বোঝা।',
      },
    ],
    steps: [
      {
        id: 'jrn-1',
        title: {
          en: 'From Planning to Boarding',
          bn: 'পরিকল্পনা থেকে বাসে ওঠা',
        },
        alienObservation: {
          en: 'Sensor Log 06: Experienced travelers never run blindly after random vehicles. They follow a calm, predictable nine-step sequence.',
          bn: 'সেন্সর লগ ০৬: অভিজ্ঞ যাত্রীরা এলোমেলোভাবে যেকোনো গাড়ির পেছনে ছোটেন না; তারা একটি শান্ত ও নির্দিষ্ট ধাপ অনুসরণ করেন।',
        },
        visualType: 'journey-timeline',
        explanation: {
          en: 'Explore each of the 9 steps in the interactive timeline above: Decide destination -> Check route -> Walk to stop -> Wait safely -> Board after vehicle stops -> Pay fare -> Travel respectfully -> Watch for destination -> Exit safely.',
          bn: 'উপরের ইন্টারঅ্যাক্টিভ টাইমলাইনে ৯টি ধাপ দেখুন: গন্তব্য ঠিক করা -> সঠিক রুট জানা -> স্টপে যাওয়া -> নিরাপদে অপেক্ষা -> গাড়ি থামলে ওঠা -> ভাড়া দেওয়া -> ভদ্রভাবে ভ্রমণ -> গন্তব্য নজর রাখা -> নিরাপদে নামা।',
        },
        whyHumansDoThis: {
          en: 'Sequential habits keep chaotic city streets navigable. Waiting until exiting passengers clear the doorway, for instance, avoids bottlenecks at every stop.',
          bn: 'ধারাবাহিক অভ্যাস ব্যস্ত সড়কে শৃঙ্খলা বজায় রাখে। যেমন, নামার যাত্রীদের আগে নামতে দিলে দরজায় ভিড় ও ধাক্কাধাক্কি হয় না।',
        },
        zeroKnowledgeNote: {
          en: 'Step 8 (Recognizing your destination BEFORE it passes) is crucial: look out the window for landmarks and listen to the conductor’s stop announcements.',
          bn: 'ধাপ ৮ খুবই গুরুত্বপূর্ণ: আপনার গন্তব্য স্টপ চলে আসার আগেই জানালার বাইরে চিহ্ন দেখুন বা কন্ডাক্টরের ঘোষণা শুনুন।',
        },
        scenarioPrompt: {
          en: 'A bus pulls into your boarding stop. Inside the doorway, two passengers are preparing to step off onto the sidewalk.',
          bn: 'একটি বাস আপনার স্টপে থেমেছে। দরজার ভেতরে দুজন যাত্রী নামার জন্য দাঁড়িয়ে আছেন।',
        },
        question: {
          en: 'What is the safest and smartest action before stepping aboard?',
          bn: 'বাসে ওঠার আগে সবচেয়ে নিরাপদ ও বুদ্ধিমানের কাজ কী?',
        },
        conceptTag: 'Safe Boarding & Alighting Sequence',
        options: [
          {
            id: 'a',
            label: {
              en: 'Stand slightly to the side of the door, let exiting riders step out, then board smoothly.',
              bn: 'দরজার একটু পাশে সরে দাঁড়িয়ে নামার যাত্রীদের নামতে দিন, তারপর সহজে উঠে পড়ুন।',
            },
            isCorrect: true,
            feedback: {
              en: 'Model transit protocol! Letting passengers exit first creates instant space inside and keeps everyone balanced.',
              bn: 'চমৎকার! আগে যাত্রীদের নামতে দিলে ভেতরে জায়গা খালি হয় এবং সবাই নিরাপদে উঠতে পারেন।',
            },
          },
          {
            id: 'b',
            label: {
              en: 'Push directly up the stairs while exiting passengers are still stepping down.',
              bn: 'নামার যাত্রীদের মাঝখান দিয়েই তাড়াহুড়ো করে ওপরে উঠে পড়া।',
            },
            isCorrect: false,
            feedback: {
              en: 'This causes doorway collisions and slows everyone down. Always clear the exit path first.',
              bn: 'এতে দরজায় সংঘর্ষ হয় এবং সবার দেরি হয়। আগে নামার পথ খালি রাখাই নিয়ম।',
            },
          },
          {
            id: 'c',
            label: {
              en: 'Attempt to climb through an open passenger window.',
              bn: 'খোলা জানালা দিয়ে ভেতরে ঢোকার চেষ্টা করা।',
            },
            isCorrect: false,
            feedback: {
              en: 'Windows are for ventilation and visibility—never for entry or exit.',
              bn: 'জানালা বাতাস ও বাইরে দেখার জন্য; ওঠা-নামা কেবল দরজা দিয়েই করতে হয়।',
            },
          },
        ],
      },
      {
        id: 'jrn-2',
        title: {
          en: 'Recognizing & Exiting at Destination',
          bn: 'গন্তব্য চিনে নিরাপদে নামা',
        },
        alienObservation: {
          en: 'Sensor Log 07: Moments before a landmark arrives, seasoned passengers move calmly toward the door and communicate with the crew.',
          bn: 'সেন্সর লগ ০৭: গন্তব্য আসার একটু আগেই অভিজ্ঞ যাত্রীরা শান্তভাবে দরজার দিকে এগিয়ে যান এবং কন্ডাক্টরকে জানান।',
        },
        visualType: 'destination-sign',
        explanation: {
          en: 'Buses do not know automatically where each silent passenger wants to stop unless signaled. Moving near the exit one stop ahead—and waiting until the vehicle fully slows or halts—makes exiting smooth and safe.',
          bn: 'যাত্রী না জানালে বাস স্বয়ংক্রিয়ভাবে কার গন্তব্য কোথায় তা বুঝতে পারে না। এক স্টপ আগেই প্রস্তুতি নিয়ে কন্ডাক্টরকে জানানো এবং গাড়ি থামার পর নামা নিরাপদ।',
        },
        whyHumansDoThis: {
          en: 'Stepping off a moving vehicle risks serious injury due to forward momentum. Waiting for the stop keeps your balance aligned with Earth’s gravity.',
          bn: 'চলন্ত গাড়ি থেকে নামতে গেলে গতির জড়তায় পড়ে যাওয়ার ঝুঁকি থাকে। গাড়ি থামা পর্যন্ত অপেক্ষা করাই নিরাপদ।',
        },
        zeroKnowledgeNote: {
          en: 'Polite phrase in Dhaka: "Bhai/Mama, shamner stoppage-e nambo" ("Excuse me, I will get off at the next stop").',
          bn: 'ঢাকায় প্রচলিত ভদ্র বাক্য: "ভাই, সামনের স্টপেজে নামব" — এটি কন্ডাক্টরকে আগেই জানিয়ে দেয়।',
        },
        scenarioPrompt: {
          en: 'You notice your target stop approaching 150 meters ahead while seated near the back.',
          bn: 'আপনি পেছনের দিকের আসনে বসে আছেন এবং দেখলেন আপনার গন্তব্য স্টপ প্রায় ১৫০ মিটার সামনে।',
        },
        question: {
          en: 'How should you complete Stage 8 and Stage 9 of the journey?',
          bn: 'যাত্রার অষ্টম ও নবম ধাপ আপনি কীভাবে সম্পন্ন করবেন?',
        },
        conceptTag: 'Preparing & Exiting Safely',
        options: [
          {
            id: 'a',
            label: {
              en: 'Signal the conductor ahead of time, move cautiously toward the exit, and step down only after the bus halts.',
              bn: 'আগেই কন্ডাক্টরকে জানান, সাবধানে দরজার কাছে আসুন এবং বাস থামার পরই নিচে নামুন।',
            },
            isCorrect: true,
            feedback: {
              en: 'Excellent! You are now ready to test the entire sequence inside the Interactive Bus Simulator.',
              bn: 'অসাধারণ! আপনি এখন ইন্টারঅ্যাক্টিভ বাস সিমুলেটরে পুরো যাত্রা অনুশীলনের জন্য প্রস্তুত।',
            },
          },
          {
            id: 'b',
            label: {
              en: 'Stay seated silently until the bus passes three stops beyond your target.',
              bn: 'চুপচাপ বসে থাকুন যতক্ষণ না গন্তব্য থেকে আরও তিন স্টপ দূরে চলে যায়।',
            },
            isCorrect: false,
            feedback: {
              en: 'Waiting too long means missing your destination and needing a return trip.',
              bn: 'অতিরিক্ত দেরি করলে গন্তব্য পার হয়ে যাবে এবং আবার ফিরে আসতে হবে।',
            },
          },
          {
            id: 'c',
            label: {
              en: 'Jump off the steps while the bus is still cruising at full speed.',
              bn: 'বাস পুরো গতিতে চলার সময়েই সিঁড়ি থেকে লাফ দিন।',
            },
            isCorrect: false,
            feedback: {
              en: 'Danger! Never step off a fast-moving vehicle. Wait for the stop bay.',
              bn: 'বিপজ্জনক! চলন্ত গাড়ি থেকে কখনো নামবেন না; স্টপে থামার অপেক্ষা করুন।',
            },
          },
        ],
      },
    ],
  },
];

export const BUS_ANATOMY_HOTSPOTS: BusAnatomyHotspot[] = [
  {
    id: 'bus',
    label: { en: 'Public Bus', bn: 'গণবাস (Public Bus)' },
    role: { en: 'Shared Transit Vehicle', bn: 'যৌথ পরিবহন যান' },
    explanation: {
      en: 'A large motorized road vehicle engineered to carry 30 to 60+ seated and standing humans along a scheduled corridor.',
      bn: 'সড়কে চলাচলকারী বড় যান্ত্রিক বাহন যা একটি নির্দিষ্ট পথে একসাথে ৩০ থেকে ৬০+ মানুষকে বহন করতে পারে।',
    },
    whyItMatters: {
      en: 'Replaces dozens of single-rider vehicles with one shared cabin.',
      bn: 'একসাথে অনেক ব্যক্তিগত গাড়ির জায়গায় একটি যৌথ বাহনে যাতায়াত সম্ভব করে।',
    },
    relationship: {
      en: 'Operated by the Driver + Conductor, boarded by Passengers at Bus Stops.',
      bn: 'চালক ও কন্ডাক্টর এটি পরিচালনা করেন এবং যাত্রীরা বাস স্টপ থেকে এতে ওঠেন।',
    },
    xPercent: 48,
    yPercent: 45,
    category: 'vehicle',
  },
  {
    id: 'destination',
    label: { en: 'Destination Sign', bn: 'গন্তব্য সাইনবোর্ড' },
    role: { en: 'Route & Endpoint Indicator', bn: 'পথ ও শেষ স্টপ নির্দেশক' },
    explanation: {
      en: 'A placard or illuminated board mounted on the front windshield stating major stops and the final destination (simulated example: "B-04: University Plaza").',
      bn: 'বাসের সামনের কাঁচে লাগানো বোর্ড যেখানে প্রধান স্টপ ও চূড়ান্ত গন্তব্যের নাম লেখা থাকে (কাল্পনিক উদাহরণ: "B-04: ইউনিভার্সিটি প্লাজা")।',
    },
    whyItMatters: {
      en: 'Lets waiting humans confirm in seconds whether a bus goes their way before boarding.',
      bn: 'দাঁড়িয়ে থাকা মানুষ বাসে ওঠার আগেই দ্রুত নিশ্চিত হতে পারেন এটি তাদের গন্তব্যে যাচ্ছে কি না।',
    },
    relationship: {
      en: 'Summarizes the Bus Route so Passengers choose the right vehicle.',
      bn: 'পুরো বাস রুটের সারসংক্ষেপ দেখায় যাতে যাত্রী সঠিক গাড়ি বেছে নিতে পারেন।',
    },
    xPercent: 25,
    yPercent: 32,
    category: 'system',
  },
  {
    id: 'driver',
    label: { en: 'Driver', bn: 'চালক (Driver)' },
    role: { en: 'Vehicle Navigation & Safety', bn: 'গাড়ি চালনা ও নিরাপত্তা' },
    explanation: {
      en: 'The licensed human seated at the front controls who steers, brakes, monitors mirrors, and keeps passengers safe in traffic.',
      bn: 'সামনের আসনে বসা প্রশিক্ষিত কর্মী যিনি স্টিয়ারিং, ব্রেক ও ট্রাফিক সামলে গাড়ি নিরাপদে চালান।',
    },
    whyItMatters: {
      en: 'Requires uninterrupted visual concentration on Dhaka’s busy roads.',
      bn: 'ব্যস্ত সড়কে নিরাপদ যাত্রার জন্য চালকের পূর্ণ মনোযোগ থাকা অপরিহার্য।',
    },
    relationship: {
      en: 'Coordinates braking signals with the Conductor when stopping at Bus Stops.',
      bn: 'বাস স্টপে থামার জন্য কন্ডাক্টরের সংকেতের সাথে সমন্বয় করে ব্রেক করেন।',
    },
    xPercent: 27,
    yPercent: 52,
    category: 'human',
  },
  {
    id: 'conductor',
    label: { en: 'Conductor', bn: 'কন্ডাক্টর (Conductor)' },
    role: { en: 'Fare, Door & Stop Coordinator', bn: 'ভাড়া, দরজা ও স্টপ সমন্বয়কারী' },
    explanation: {
      en: 'A crew member who announces upcoming stops, guides passengers safely through the door, and collects fares inside the aisle.',
      bn: 'বাসের সহকারী কর্মী যিনি সামনের স্টপের নাম ঘোষণা করেন, ওঠা-নামায় সাহায্য করেন এবং ভাড়া সংগ্রহ করেন।',
    },
    whyItMatters: {
      en: 'Acts as the primary human bridge between passengers and the moving vehicle.',
      bn: 'যাত্রী ও চলন্ত বাসের মধ্যে প্রধান মানবিক সংযোগ হিসেবে কাজ করেন।',
    },
    relationship: {
      en: 'Collects Fares from Passengers and signals the Driver when all riders are clear.',
      bn: 'যাত্রীদের কাছ থেকে ভাড়া নেন এবং সবাই নিরাপদে উঠলে বা নামলে চালককে সংকেত দেন।',
    },
    xPercent: 41,
    yPercent: 60,
    category: 'human',
  },
  {
    id: 'boarding',
    label: { en: 'Boarding Door', bn: 'প্রবেশ বা ওঠার দরজা' },
    role: { en: 'Safe Entry Threshold', bn: 'নিরাপদ প্রবেশপথ' },
    explanation: {
      en: 'The designated step-in doorway where waiting humans enter once the vehicle has halted beside the curb.',
      bn: 'নির্ধারিত প্রবেশপথ যেখান দিয়ে বাস স্টপে থামার পর অপেক্ষমাণ যাত্রীরা ভেতরে প্রবেশ করেন।',
    },
    whyItMatters: {
      en: 'Boarding smoothly after exiting passengers clear the steps avoids crowding and falls.',
      bn: 'আগে নামার যাত্রীদের জায়গা ছেড়ে দিয়ে শান্তভাবে উঠলে দুর্ঘটনা এড়ানো যায়।',
    },
    relationship: {
      en: 'Connects the roadside Bus Stop to the passenger cabin.',
      bn: 'রাস্তার বাস স্টপকে বাসের ভেতরের যাত্রী অংশের সাথে যুক্ত করে।',
    },
    xPercent: 37,
    yPercent: 71,
    category: 'action',
  },
  {
    id: 'passenger',
    label: { en: 'Passenger', bn: 'যাত্রী (Passenger)' },
    role: { en: 'Shared Transit Rider', bn: 'গণপরিবহন ব্যবহারকারী' },
    explanation: {
      en: 'Any person traveling inside the bus—students, elders, workers, families—sharing seats, handrails, and aisle space.',
      bn: 'বাসে ভ্রমণকারী যেকোনো মানুষ—শিক্ষার্থী, প্রবীণ, কর্মজীবী—যারা আসন ও দাঁড়ানোর জায়গা ভাগ করে নেন।',
    },
    whyItMatters: {
      en: 'Mutual respect among passengers makes a crowded vehicle peaceful and predictable.',
      bn: 'যাত্রীদের পারস্পরিক সম্মান ভিড়ের মধ্যেও ভ্রমণকে স্বস্তিদায়ক রাখে।',
    },
    relationship: {
      en: 'Pays Fare to the Conductor and exits at the desired Destination stop.',
      bn: 'কন্ডাক্টরকে ভাড়া প্রদান করেন এবং নিজের গন্তব্য স্টপে নেমে যান।',
    },
    xPercent: 56,
    yPercent: 48,
    category: 'human',
  },
  {
    id: 'fare',
    label: { en: 'Fare Exchange', bn: 'ভাড়া বিনিময় (Fare)' },
    role: { en: 'Shared Trip Contribution', bn: 'যাত্রার বিনিময় মূল্য' },
    explanation: {
      en: 'Money paid in exchange for traveling from one stop to another. On Dhaka buses, conductors collect cash fares and often hand a paper ticket or change.',
      bn: 'এক স্টপ থেকে আরেক স্টপে ভ্রমণের বিনিময়ে প্রদত্ত অর্থ। সাধারণত কন্ডাক্টর নগদ ভাড়া নেন ও প্রয়োজনে ভাঙতি বা টিকিট দেন।',
    },
    whyItMatters: {
      en: 'Funds fuel, vehicle maintenance, and driver/conductor wages across the city.',
      bn: 'এই অর্থ দিয়েই জ্বালানি, গাড়ির রক্ষণাবেক্ষণ এবং চালক-কন্ডাক্টরের পারিশ্রমিক মেটানো হয়।',
    },
    relationship: {
      en: 'Calculated from your segment along the Bus Route.',
      bn: 'বাস রুটে আপনি কতটা পথ যাচ্ছেন তার ওপর ভিত্তি করে নির্ধারিত হয়।',
    },
    xPercent: 52,
    yPercent: 68,
    category: 'system',
  },
  {
    id: 'exiting',
    label: { en: 'Exiting / Alighting', bn: 'নামা / প্রস্থান (Exiting)' },
    role: { en: 'Completing the Ride', bn: 'যাত্রা সমাপ্তি' },
    explanation: {
      en: 'Preparing near the doorway just before your stop, notifying the conductor, and stepping onto the curb once the bus stops completely.',
      bn: 'গন্তব্যের আগে দরজার কাছে প্রস্তুতি নেওয়া, কন্ডাক্টরকে জানানো এবং গাড়ি পুরোপুরি থামার পর ফুটপাতে নামা।',
    },
    whyItMatters: {
      en: 'Waiting for a full halt protects your balance and prevents traffic hazards.',
      bn: 'পুরো থামার অপেক্ষা করলে ভারসাম্য ঠিক থাকে এবং দুর্ঘটনার ঝুঁকি কমে।',
    },
    relationship: {
      en: 'Marks your transition from Passenger back to pedestrian at the Bus Stop.',
      bn: 'বাস স্টপে নেমে আপনি পুনরায় সাধারণ পথচারীতে পরিণত হন।',
    },
    xPercent: 67,
    yPercent: 71,
    category: 'action',
  },
  {
    id: 'bus-stop',
    label: { en: 'Bus Stop', bn: 'বাস স্টপ (Bus Stop)' },
    role: { en: 'Designated Pickup & Drop Zone', bn: 'নির্ধারিত অপেক্ষা ও ওঠা-নামার স্থান' },
    explanation: {
      en: 'What you are observing is a bus stop. Humans use this roadside bay to wait safely out of moving traffic and board or leave a bus.',
      bn: 'আপনি যা দেখছেন সেটি একটি বাস স্টপ। মানুষ রাস্তার যানজট থেকে নিরাপদ দূরত্বে এখানে অপেক্ষা করে এবং বাসে ওঠে বা নামে।',
    },
    whyItMatters: {
      en: 'Consolidating stops keeps traffic flowing instead of stopping randomly every ten meters.',
      bn: 'নির্দিষ্ট স্টপে থামার ফলে পুরো শহরের ট্রাফিক প্রবাহ সচল থাকে।',
    },
    relationship: {
      en: 'Connects neighborhoods to multiple Bus Routes.',
      bn: 'একটি এলাকাকে একাধিক বাস রুটের সাথে যুক্ত করে।',
    },
    xPercent: 86,
    yPercent: 58,
    category: 'system',
  },
  {
    id: 'bus-route',
    label: { en: 'Bus Route', bn: 'বাস রুট (Bus Route)' },
    role: { en: 'Fixed Corridor Path', bn: 'নির্ধারিত সড়ক পথ' },
    explanation: {
      en: 'A repeatable chain of roads and stops assigned to a bus line (for example, our simulated Training Corridor B-04).',
      bn: 'একটি বাসের জন্য নির্ধারিত সড়ক ও স্টপগুলোর নির্দিষ্ট শৃঙ্খল (যেমন আমাদের কাল্পনিক প্রশিক্ষণ রুট B-04)।',
    },
    whyItMatters: {
      en: 'Predictability lets millions of people plan daily commutes reliably.',
      bn: 'নির্দিষ্ট রুট থাকার কারণে প্রতিদিন মানুষ নির্ভরযোগ্যভাবে যাতায়াতের পরিকল্পনা করতে পারেন।',
    },
    relationship: {
      en: 'Links Origin Bus Stop -> Intermediate Stops -> Final Destination.',
      bn: 'শুরুর স্টপ -> মধ্যবর্তী স্টপ -> চূড়ান্ত গন্তব্যকে একত্রে গেঁথে রাখে।',
    },
    xPercent: 14,
    yPercent: 82,
    category: 'system',
  },
];

export const JOURNEY_SEQUENCE_STAGES: JourneyStage[] = [
  {
    step: 1,
    id: 'decide-destination',
    title: { en: 'Decide Where to Travel', bn: 'গন্তব্য নির্ধারণ করা' },
    humanAction: {
      en: 'Before leaving home, a human identifies their starting point and target landmark.',
      bn: 'বাড়ি থেকে বের হওয়ার আগে মানুষ নিজের শুরুর স্থান ও গন্তব্যের নাম ঠিক করে।',
    },
    alienView: {
      en: 'Why do humans announce a location name before even touching a vehicle?',
      bn: 'গাড়ির কাছে যাওয়ার আগেই মানুষ গন্তব্যের নাম ঠিক করে রাখে কেন?',
    },
    whyItMatters: {
      en: 'Knowing your destination stop is essential because buses travel along fixed routes, not personalized paths.',
      bn: 'বাস নির্দিষ্ট পথে চলে, তাই আগে থেকেই নামার জায়গা জানা থাকা প্রয়োজন।',
    },
  },
  {
    step: 2,
    id: 'identify-route',
    title: { en: 'Identify a Suitable Route', bn: 'সঠিক রুট খুঁজে বের করা' },
    humanAction: {
      en: 'The traveler checks transit signs, asks locals, or checks a route guide to see which bus passes that landmark.',
      bn: 'যাত্রী বোর্ড পড়ে বা আশেপাশের মানুষের কাছে জেনে নেন কোন রুটের বাস তার গন্তব্যে যায়।',
    },
    alienView: {
      en: 'Different buses move along overlapping avenues yet head to completely different sectors.',
      bn: 'একই রাস্তায় চলা বিভিন্ন বাস একেক দিকে চলে যায়।',
    },
    whyItMatters: {
      en: 'Selecting the right route prevents riding miles in the wrong direction.',
      bn: 'সঠিক রুট বেছে নিলে ভুল দিকে চলে যাওয়ার ঝামেলা এড়ানো যায়।',
    },
  },
  {
    step: 3,
    id: 'reach-stop',
    title: { en: 'Reach a Bus Stop', bn: 'বাস স্টপে পৌঁছানো' },
    humanAction: {
      en: 'The human walks to the nearest designated roadside stop along that bus corridor.',
      bn: 'যাত্রী ওই রুটের নিকটবর্তী নির্ধারিত বাস স্টপে হেঁটে যান।',
    },
    alienView: {
      en: 'Humans cluster beside sheltered benches and marked curbs instead of standing in the middle of lanes.',
      bn: 'রাস্তার মাঝখানে না দাঁড়িয়ে মানুষ নির্দিষ্ট ছাউনি বা ফুটপাতের পাশে সমবেত হন।',
    },
    whyItMatters: {
      en: 'Waiting on the sidewalk or bay protects pedestrians from moving traffic.',
      bn: 'ফুটপাত বা ছাউনির নিচে দাঁড়ালে চলন্ত গাড়ির ঝুঁকি থেকে নিরাপদ থাকা যায়।',
    },
  },
  {
    step: 4,
    id: 'wait-bus',
    title: { en: 'Wait & Scan Approaching Buses', bn: 'অপেক্ষা করা ও বাস শনাক্ত করা' },
    humanAction: {
      en: 'While waiting calmly, the traveler watches oncoming vehicles and reads each destination signboard.',
      bn: 'শান্তভাবে অপেক্ষা করার সময় যাত্রী সামনের দিক থেকে আসা বাসগুলোর গন্তব্য বোর্ড পড়েন।',
    },
    alienView: {
      en: 'Several vehicles pass without stopping for this human—selective matching is happening.',
      bn: 'কিছু বাস পাশ দিয়ে চলে গেলেও যাত্রী ওঠেন না; তিনি নির্দিষ্ট মিল খুঁজছেন।',
    },
    whyItMatters: {
      en: 'Verifying the destination sign before boarding avoids confusion and wasted fare.',
      bn: 'ওঠার আগেই বোর্ড যাচাই করলে ভুল বাসে চড়া ও অতিরিক্ত ভাড়া খরচ বাঁচে।',
    },
  },
  {
    step: 5,
    id: 'board-bus',
    title: { en: 'Board Safely', bn: 'নিরাপদে বাসে ওঠা' },
    humanAction: {
      en: 'Once the right bus halts, waiting riders allow exiting passengers out first, then step aboard using the handrail.',
      bn: 'সঠিক বাস থামলে আগে নামার যাত্রীদের নামতে দিয়ে হ্যান্ডরেইল ধরে ভেতরে ওঠা হয়।',
    },
    alienView: {
      en: 'Humans synchronize counter-directional movement through one narrow portal.',
      bn: 'একটি সরু দরজা দিয়ে বিপরীতমুখী মানুষ কীভাবে শৃঙ্খলার সাথে আসা-যাওয়া করে!',
    },
    whyItMatters: {
      en: 'Orderly boarding keeps steps safe and prevents doorway jams.',
      bn: 'শৃঙ্খলাবদ্ধভাবে উঠলে সিঁড়িতে পড়ে যাওয়ার ঝুঁকি ও জটলা এড়ানো যায়।',
    },
  },
  {
    step: 6,
    id: 'pay-fare',
    title: { en: 'Pay the Required Fare', bn: 'নির্ধারিত ভাড়া পরিশোধ' },
    humanAction: {
      en: 'The passenger states their destination stop to the conductor and pays the appropriate fare.',
      bn: 'যাত্রী কন্ডাক্টরকে নিজের গন্তব্যের নাম বলে নির্ধারিত ভাড়া পরিশোধ করেন।',
    },
    alienView: {
      en: 'Paper tokens change hands mid-motion, accompanied by brief verbal confirmation.',
      bn: 'চলন্ত অবস্থাতেই অল্প কথার মাধ্যমে কাগজের মুদ্রা বিনিময় হচ্ছে।',
    },
    whyItMatters: {
      en: 'Clear communication about destination ensures fair pricing and mutual trust.',
      bn: 'স্পষ্টভাবে গন্তব্য বললে সঠিক ভাড়া নিশ্চিত হয় এবং কোনো ভুল বোঝাবুঝি থাকে না।',
    },
  },
  {
    step: 7,
    id: 'travel-shared',
    title: { en: 'Travel Alongside Other Passengers', bn: 'অন্য যাত্রীদের সাথে ভ্রমণ' },
    humanAction: {
      en: 'Riders take available seats or hold overhead handrails, tucking bags close and keeping aisles clear.',
      bn: 'যাত্রীরা খালি আসনে বসেন বা ওপরের হাতল ধরে দাঁড়ান, ব্যাগ গুছিয়ে রাখেন ও চলাচলের পথ খোলা রাখেন।',
    },
    alienView: {
      en: 'Dozens of strangers peacefully share tight physical space while moving across the city.',
      bn: 'অপরিচিত বহু মানুষ অল্প জায়গার মধ্যেও শান্তিপূর্ণভাবে একসাথে ভ্রমণ করছেন।',
    },
    whyItMatters: {
      en: 'Considerate posture, priority seating, and quiet presence keep everyone comfortable.',
      bn: 'সংযত ভঙ্গি ও অন্যের প্রতি মনোযোগ পুরো যাত্রাকে সবার জন্য সহনীয় করে তোলে।',
    },
  },
  {
    step: 8,
    id: 'identify-destination',
    title: { en: 'Identify the Upcoming Destination', bn: 'কাছাকাছি আসা গন্তব্য চেনা' },
    humanAction: {
      en: 'Watching street landmarks through windows and listening to stop calls, the rider prepares one stop ahead.',
      bn: 'জানালার বাইরে চেনা স্থাপনা ও কন্ডাক্টরের ঘোষণা শুনে যাত্রী এক স্টপ আগেই প্রস্তুতি নেন।',
    },
    alienView: {
      en: 'Waiters become preparers—sensing arrival before the vehicle stops.',
      bn: 'গাড়ি থামার আগেই যাত্রীরা কীভাবে বুঝে যান যে তাদের গন্তব্য এসে গেছে?',
    },
    whyItMatters: {
      en: 'Alerting the conductor early gives the driver time to pull safely into the bus stop bay.',
      bn: 'আগেই জানালে চালক নিরাপদে নির্দিষ্ট স্থানে বাস থামানোর সময় পান।',
    },
  },
  {
    step: 9,
    id: 'exit-bus',
    title: { en: 'Exit Safely at Your Stop', bn: 'গন্তব্যে নিরাপদে নামা' },
    humanAction: {
      en: 'Once the vehicle comes to a stop beside the curb, the passenger steps down carefully and checks surroundings.',
      bn: 'বাস ফুটপাতের পাশে থামলে যাত্রী সাবধানে সিঁড়ি দিয়ে নিচে নামেন এবং চারপাশ দেখে পথ চলেন।',
    },
    alienView: {
      en: 'Mission phase complete—the individual exits the collective capsule and resumes independent walking.',
      bn: 'যাত্রা সম্পন্ন—যাত্রী যৌথ বাহন থেকে নেমে আবার নিজস্ব গন্তব্যে হাঁটা শুরু করেন।',
    },
    whyItMatters: {
      en: 'Waiting for a full stop and checking for oncoming cyclists/pedestrians completes a safe transit loop.',
      bn: 'সম্পূর্ণ থামার পর আশেপাশ দেখে নামলে যাত্রার শেষ ধাপটিও নিরাপদ থাকে।',
    },
  },
];
