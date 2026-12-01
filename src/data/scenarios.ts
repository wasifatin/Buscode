import type { BehaviorScenario, LocalizedText, SimulatorScenario } from '@/types';

export interface FictionalRouteInfo {
  code: string;
  name: LocalizedText;
  destination: LocalizedText;
  stops: LocalizedText[];
  colorAccent: string;
  isTarget: boolean;
}

export const SIMULATOR_TARGET_STOP: LocalizedText = {
  en: 'University Plaza (Simulated Stop)',
  bn: 'ইউনিভার্সিটি প্লাজা (কাল্পনিক স্টপ)',
};

export const SIMULATOR_ROUTES: FictionalRouteInfo[] = [
  {
    code: 'A-12',
    name: { en: 'River Terminal Express', bn: 'রিভার টার্মিনাল এক্সপ্রেস' },
    destination: { en: 'Southern River Terminal', bn: 'দক্ষিণ রিভার টার্মিনাল' },
    stops: [
      { en: 'Arrival Gate', bn: 'অ্যারাইভাল গেট' },
      { en: 'Old Harbor', bn: 'ওল্ড হারবার' },
      { en: 'River Terminal', bn: 'রিভার টার্মিনাল' },
    ],
    colorAccent: '#9CAFA5',
    isTarget: false,
  },
  {
    code: 'B-04',
    name: { en: 'Greenline Echo (Simulated)', bn: 'গ্রিনলাইন ইকো (কাল্পনিক)' },
    destination: { en: 'University Plaza -> North Ridge', bn: 'ইউনিভার্সিটি প্লাজা -> নর্থ রিজ' },
    stops: [
      { en: 'Arrival Gate', bn: 'অ্যারাইভাল গেট' },
      { en: 'Midpoint Bazaar', bn: 'মিডপয়েন্ট বাজার' },
      { en: 'Cultural Gate', bn: 'কালচারাল গেট' },
      { en: 'University Plaza', bn: 'ইউনিভার্সিটি প্লাজা' },
      { en: 'North Ridge', bn: 'নর্থ রিজ' },
    ],
    colorAccent: '#35D6A0',
    isTarget: true,
  },
  {
    code: 'C-09',
    name: { en: 'Crescent Industrial Shuttle', bn: 'ক্রিসেন্ট ইন্ডাস্ট্রিয়াল শাটল' },
    destination: { en: 'Eastern Freight Park', bn: 'ইস্টার্ন ফ্রেইট পার্ক' },
    stops: [
      { en: 'Arrival Gate', bn: 'অ্যারাইভাল গেট' },
      { en: 'Depot East', bn: 'ডিপো ইস্ট' },
      { en: 'Freight Park', bn: 'ফ্রেইট পার্ক' },
    ],
    colorAccent: '#E5B567',
    isTarget: false,
  },
];

export const SIMULATOR_SCENARIOS: SimulatorScenario[] = [
  {
    id: 'sim-choose-bus',
    stepNumber: 1,
    phase: 'choose-bus',
    title: {
      en: 'Scenario 1: Choosing the Right Bus',
      bn: 'দৃশ্য ১: সঠিক বাস নির্বাচন',
    },
    locationLabel: {
      en: 'Arrival Gate Stop Bay (Simulated)',
      bn: 'অ্যারাইভাল গেট বাস স্টপ (কাল্পনিক)',
    },
    situation: {
      en: 'Three fictional training buses approach the Dhaka stop bay. Your objective is to reach "University Plaza". Inspect each route corridor and destination sign carefully.',
      bn: 'তিনটি কাল্পনিক প্রশিক্ষণ বাস স্টপেজে আসছে। আপনার লক্ষ্য হলো "ইউনিভার্সিটি প্লাজা"-তে পৌঁছানো। প্রতিটি বাসের রুট ও গন্তব্য বোর্ড ভালোভাবে যাচাই করুন।',
    },
    guidedHint: {
      en: 'Check which bus explicitly lists "University Plaza" along its northbound corridor on the route display.',
      bn: 'রুট ডিসপ্লেতে দেখুন কোন বাসের স্টপ তালিকায় "ইউনিভার্সিটি প্লাজা" রয়েছে।',
    },
    question: {
      en: 'Which simulated vehicle should you choose to reach University Plaza?',
      bn: 'ইউনিভার্সিটি প্লাজায় যাওয়ার জন্য কোন সিমুলেটেড বাসটি বেছে নেবেন?',
    },
    conceptTag: 'Route & Destination Verification',
    options: [
      {
        id: 'bus-a12',
        label: {
          en: 'Board Route A-12 (River Terminal Express)',
          bn: 'রুট A-12 (রিভার টার্মিনাল এক্সপ্রেস)-এ উঠুন',
        },
        detail: {
          en: 'Heads south toward Old Harbor & River Terminal',
          bn: 'দক্ষিণ দিকে ওল্ড হারবার ও রিভার টার্মিনালে যায়',
        },
        isCorrect: false,
        outcomeType: 'wrong-bus',
        feedback: {
          en: 'Course deviation! Route A-12 travels south to River Terminal—away from University Plaza. Always match your stop with the route placard before stepping aboard.',
          bn: 'ভুল রুট! রুট A-12 দক্ষিণ দিকে রিভার টার্মিনালে যায়, ইউনিভার্সিটি প্লাজায় নয়। ওঠার আগেই স্টপের সাথে রুট মিলিয়ে নিন।',
        },
      },
      {
        id: 'bus-b04',
        label: {
          en: 'Board Route B-04 (Greenline Echo)',
          bn: 'রুট B-04 (গ্রিনলাইন ইকো)-এ উঠুন',
        },
        detail: {
          en: 'Serves Midpoint Bazaar -> Cultural Gate -> University Plaza',
          bn: 'মিডপয়েন্ট বাজার -> কালচারাল গেট হয়ে ইউনিভার্সিটি প্লাজায় যায়',
        },
        isCorrect: true,
        outcomeType: 'boarded',
        feedback: {
          en: 'Target corridor locked! Route B-04 serves Cultural Gate and stops directly at University Plaza.',
          bn: 'সঠিক রুট শনাক্ত হয়েছে! রুট B-04 কালচারাল গেট হয়ে সরাসরি ইউনিভার্সিটি প্লাজায় থামে।',
        },
      },
      {
        id: 'bus-c09',
        label: {
          en: 'Board Route C-09 (Crescent Industrial Shuttle)',
          bn: 'রুট C-09 (ক্রিসেন্ট ইন্ডাস্ট্রিয়াল শাটল)-এ উঠুন',
        },
        detail: {
          en: 'Travels east to Freight Park',
          bn: 'পূর্ব দিকে ফ্রেইট পার্কে যায়',
        },
        isCorrect: false,
        outcomeType: 'wrong-bus',
        feedback: {
          en: 'Route C-09 heads east to Freight Park. Getting on an unverified bus wastes both time and fare.',
          bn: 'রুট C-09 পূর্ব দিকে ফ্রেইট পার্কে যায়। যাচাই না করে উঠলে সময় ও ভাড়া দুটোই নষ্ট হয়।',
        },
      },
    ],
  },
  {
    id: 'sim-boarding',
    stepNumber: 2,
    phase: 'boarding',
    title: {
      en: 'Scenario 2: Safe Boarding Protocol',
      bn: 'দৃশ্য ২: নিরাপদভাবে বাসে ওঠা',
    },
    locationLabel: {
      en: 'Arrival Gate Boarding Door',
      bn: 'অ্যারাইভাল গেট প্রবেশ দরজা',
    },
    situation: {
      en: 'Route B-04 slows as it nears the curb. Two seated passengers inside stand by the doorway preparing to step out onto the pavement.',
      bn: 'রুট B-04 ফুটপাতের পাশে থামতে ধীর হচ্ছে। ভেতর থেকে দুজন যাত্রী নামার জন্য দরজার কাছে দাঁড়িয়ে আছেন।',
    },
    guidedHint: {
      en: 'Priority belongs to stability and flow: let the bus stop completely and let exiting riders clear the steps first.',
      bn: 'আগে বাস পুরো থামতে দিন এবং ভেতর থেকে নামতে চাওয়া যাত্রীদের পথ ছেড়ে দিন।',
    },
    question: {
      en: 'What should you do as Route B-04 arrives at the stop?',
      bn: 'রুট B-04 স্টপে এসে পৌঁছানোর মুহূর্তে আপনি কী করবেন?',
    },
    conceptTag: 'Safe Boarding Behavior',
    options: [
      {
        id: 'board-early',
        label: {
          en: 'Step off the curb into the traffic lane and grab the door while the bus is still rolling.',
          bn: 'রাস্তায় নেমে বাস পুরো থামার আগেই চলন্ত অবস্থায় দরজা ধরে উঠে পড়ুন।',
        },
        isCorrect: false,
        outcomeType: 'unsafe',
        feedback: {
          en: 'Safety alert! Stepping into moving traffic or boarding before a bus stops risks slips and collisions.',
          bn: 'নিরাপত্তা সতর্কতা! চলন্ত অবস্থায় রাস্তায় নামা বা উঠতে যাওয়া বিপজ্জনক।',
        },
      },
      {
        id: 'board-push',
        label: {
          en: 'Force your way inside before the two exiting passengers can step down.',
          bn: 'ভেতরের দুজন যাত্রী নামার আগেই ধাক্কা দিয়ে ওপরে উঠে পড়ুন।',
        },
        isCorrect: false,
        outcomeType: 'crowded',
        feedback: {
          en: 'Doorway congestion slows boarding for everyone. Allowing riders off first creates room inside immediately.',
          bn: 'দরজায় ধাক্কাধাক্কি সবার চলাচল ধীর করে। আগে নামতে দিলে ভেতরে দ্রুত জায়গা তৈরি হয়।',
        },
      },
      {
        id: 'board-orderly',
        label: {
          en: 'Wait on the curb until it halts, step aside for exiting passengers, then board holding the rail.',
          bn: 'বাস থামা পর্যন্ত ফুটপাতে অপেক্ষা করুন, নামার যাত্রীদের পথ ছেড়ে দিয়ে হ্যান্ডরেইল ধরে উঠুন।',
        },
        isCorrect: true,
        outcomeType: 'boarded',
        feedback: {
          en: 'Smooth entry! You boarded safely without blocking anyone and secured your balance.',
          bn: 'চমৎকার! কাউকে বাধা না দিয়ে নিরাপদভাবে ভারসাম্য রেখে বাসে উঠেছেন।',
        },
      },
    ],
  },
  {
    id: 'sim-fare',
    stepNumber: 3,
    phase: 'paying-fare',
    title: {
      en: 'Scenario 3: Paying the Simulated Fare',
      bn: 'দৃশ্য ৩: কাল্পনিক ভাড়া পরিশোধ',
    },
    locationLabel: {
      en: 'Inside Route B-04 Cabin',
      bn: 'রুট B-04 বাসের ভেতর',
    },
    situation: {
      en: 'You are aboard Route B-04. The conductor walks down the aisle asking passengers their destination. Simulated Training Fare Matrix: 15 BDT (Midpoint Bazaar) | 25 BDT (University Plaza) | 35 BDT (North Ridge).',
      bn: 'আপনি রুট B-04-এ উঠেছেন। কন্ডাক্টর সবার গন্তব্য জানতে চাইছেন। কাল্পনিক প্রশিক্ষণ ভাড়া তালিকা: ১৫ টাকা (মিডপয়েন্ট বাজার) | ২৫ টাকা (ইউনিভার্সিটি প্লাজা) | ৩৫ টাকা (নর্থ রিজ)।',
    },
    guidedHint: {
      en: 'Always state your true stop name ("University Plaza") clearly and match the simulated segment fare (25 BDT).',
      bn: 'নিজের সঠিক গন্তব্য ("ইউনিভার্সিটি প্লাজা") স্পষ্ট করে বলুন এবং নির্ধারিত ২৫ টাকা দিন।',
    },
    question: {
      en: 'How should you complete the fare interaction with the conductor?',
      bn: 'কন্ডাক্টরের সাথে ভাড়া বিনিময়ের কাজটি কীভাবে সম্পন্ন করবেন?',
    },
    conceptTag: 'Fare Communication & Exchange',
    options: [
      {
        id: 'fare-ignore',
        label: {
          en: 'Stay completely silent and pretend not to see the conductor.',
          bn: 'চুপচাপ থাকুন এবং কন্ডাক্টরকে না দেখার ভান করুন।',
        },
        isCorrect: false,
        outcomeType: 'fare-error',
        feedback: {
          en: 'Avoiding fare breaks social trust and leaves the conductor unaware of your stop. Public transit relies on everyone contributing their share.',
          bn: 'ভাড়া না দেওয়া সামাজিক বিশ্বাসের পরিপন্থী এবং এতে কন্ডাক্টর আপনার গন্তব্যও জানতে পারেন না।',
        },
      },
      {
        id: 'fare-wrong-stop',
        label: {
          en: 'Say "Midpoint Bazaar" and hand 15 BDT even though you plan to ride to University Plaza.',
          bn: 'ইউনিভার্সিটি প্লাজা যাওয়ার পরিকল্পনা থাকলেও "মিডপয়েন্ট বাজার" বলে ১৫ টাকা দিন।',
        },
        isCorrect: false,
        outcomeType: 'fare-error',
        feedback: {
          en: 'Under-stating your destination misleads the fare calculation and creates conflict later when you remain past Midpoint Bazaar.',
          bn: 'কম দূরত্ব বললে ভুল ভাড়া হিসাব হয় এবং স্টপ পার হওয়ার পর বিব্রতকর পরিস্থিতির সৃষ্টি হয়।',
        },
      },
      {
        id: 'fare-exact',
        label: {
          en: 'Say "University Plaza, please" and hand the simulated 25 BDT fare to the conductor.',
          bn: 'ভদ্রভাবে "ইউনিভার্সিটি প্লাজা যাব" বলে কন্ডাক্টরকে কাল্পনিক ২৫ টাকা দিন।',
        },
        isCorrect: true,
        outcomeType: 'fare-paid',
        feedback: {
          en: 'Fare verified! The conductor hands you a simulated route receipt and notes University Plaza on your corridor segment.',
          bn: 'ভাড়া পরিশোধ সফল! কন্ডাক্টর আপনার গন্তব্য মনে রাখলেন এবং একটি কাল্পনিক টিকিট দিলেন।',
        },
      },
    ],
  },
  {
    id: 'sim-etiquette',
    stepNumber: 4,
    phase: 'etiquette',
    title: {
      en: 'Scenario 4: Shared Passenger Etiquette',
      bn: 'দৃশ্য ৪: সহযাত্রীদের সাথে শিষ্টাচার',
    },
    locationLabel: {
      en: 'Midpoint Bazaar -> Cultural Gate',
      bn: 'মিডপয়েন্ট বাজার -> কালচারাল গেট',
    },
    situation: {
      en: 'At Midpoint Bazaar, more commuters board and the aisle fills up. You have a window seat near the front while an older passenger enters carrying a heavy cloth bag and looking for balance.',
      bn: 'মিডপয়েন্ট বাজার থেকে আরও যাত্রী ওঠায় ভেতরে ভিড় বেড়েছে। আপনি সামনের দিকের একটি আসনে বসে আছেন, আর একজন প্রবীণ যাত্রী ভারী ব্যাগ নিয়ে উঠে দাঁড়িয়ে ভারসাম্য রাখার চেষ্টা করছেন।',
    },
    guidedHint: {
      en: 'Offering priority comfort to elders or riders carrying heavy loads is one of Dhaka’s most respected everyday transit courtesies.',
      bn: 'প্রবীণ বা ভারী বোঝা বহনকারী যাত্রীকে আসন ছেড়ে দেওয়া মানবিক সহমর্মিতার একটি সুন্দর উদাহরণ।',
    },
    question: {
      en: 'What is the most considerate human-aligned response?',
      bn: 'এই পরিস্থিতিতে সবচেয়ে বিবেচনাপূর্ণ মানবিক আচরণ কোনটি?',
    },
    conceptTag: 'Shared Space & Consideration',
    options: [
      {
        id: 'etiq-offer',
        label: {
          en: 'Politely offer your seat to the older passenger, tuck your small satchel close, and hold the overhead rail.',
          bn: 'বিনয়ের সাথে প্রবীণ যাত্রীকে আসনটি ছেড়ে দিন, নিজের ব্যাগ গুছিয়ে রাখুন এবং ওপরের হাতল ধরে দাঁড়ান।',
        },
        isCorrect: true,
        outcomeType: 'courteous',
        feedback: {
          en: 'Compassionate navigation! The older rider smiles and says "Dhonnobad" (Thank you), reinforcing peaceful shared space.',
          bn: 'চমৎকার মানবিক বোধ! প্রবীণ যাত্রীটি হাসিমুখে "ধন্যবাদ" জানালেন, যা সবার জন্য সুন্দর পরিবেশ তৈরি করল।',
        },
      },
      {
        id: 'etiq-block',
        label: {
          en: 'Spread your backpack onto the adjacent space and avoid eye contact.',
          bn: 'পাশের খালি জায়গায় ব্যাগ ছড়িয়ে রাখুন এবং কারও দিকে তাকাবেন না।',
        },
        isCorrect: false,
        outcomeType: 'crowded',
        feedback: {
          en: 'Spreading bags across seats or walkways prevents others from safely finding footing or seating.',
          bn: 'আসন বা হাঁটার পথে ব্যাগ রাখলে অন্য যাত্রীদের দাঁড়াতে ও বসতে অসুবিধা হয়।',
        },
      },
      {
        id: 'etiq-loud',
        label: {
          en: 'Play loud spacecraft telemetry audio over speaker to entertain the aisle.',
          bn: 'বাসের ভেতরে উচ্চ শব্দে স্পিকার চালিয়ে শব্দ তৈরি করুন।',
        },
        isCorrect: false,
        outcomeType: 'crowded',
        feedback: {
          en: 'Loud uninvited audio disturbs tired commuters trying to rest or stay alert for stop calls.',
          bn: 'উচ্চ শব্দ অন্য যাত্রীদের অস্বস্তি বাড়ায় এবং কন্ডাক্টরের স্টপ ঘোষণা শুনতে বাধা দেয়।',
        },
      },
    ],
  },
  {
    id: 'sim-exit',
    stepNumber: 5,
    phase: 'exiting',
    title: {
      en: 'Scenario 5: Reaching University Plaza',
      bn: 'দৃশ্য ৫: ইউনিভার্সিটি প্লাজায় নিরাপদে নামা',
    },
    locationLabel: {
      en: 'Approaching University Plaza',
      bn: 'ইউনিভার্সিটি প্লাজার কাছাকাছি',
    },
    situation: {
      en: 'Through the left window you spot Cultural Gate slipping behind. The conductor calls out: "Next stop: University Plaza!" The bus will reach the bay in roughly 20 seconds.',
      bn: 'বাম পাশের জানালা দিয়ে দেখলেন কালচারাল গেট পার হয়ে গেছে। কন্ডাক্টর ডাকছেন: "সামনে ইউনিভার্সিটি প্লাজা!" আর প্রায় ২০ সেকেন্ডের মধ্যে বাস স্টপে পৌঁছাবে।',
    },
    guidedHint: {
      en: 'Confirm with the conductor so the bus definitely stops, move carefully to the doorway, and wait until motion stops.',
      bn: 'কন্ডাক্টরকে নামার কথা নিশ্চিত করুন, সাবধানে দরজার কাছে যান এবং গাড়ি থামা পর্যন্ত অপেক্ষা করুন।',
    },
    question: {
      en: 'How do you complete the final step of your simulated Dhaka journey?',
      bn: 'আপনার সিমুলেটেড ঢাকা যাত্রার শেষ ধাপটি কীভাবে সম্পন্ন করবেন?',
    },
    conceptTag: 'Destination Recognition & Safe Exit',
    options: [
      {
        id: 'exit-early-jump',
        label: {
          en: 'Jump off immediately while the bus is still moving between stops.',
          bn: 'বাস পুরো গতিতে চলার সময়েই রাস্তায় লাফ দিন।',
        },
        isCorrect: false,
        outcomeType: 'unsafe',
        feedback: {
          en: 'Never jump from a moving bus! Forward momentum can throw you off balance into roadside traffic.',
          bn: 'চলন্ত বাস থেকে কখনো লাফ দেবেন না! গতির কারণে ভারসাম্য হারিয়ে দুর্ঘটনা ঘটতে পারে।',
        },
      },
      {
        id: 'exit-stay',
        label: {
          en: 'Remain standing silently in the back row and assume the bus waits ten minutes.',
          bn: 'পেছনের সারিতে চুপচাপ দাঁড়িয়ে থাকুন এই ভেবে যে বাস ১০ মিনিট থেমে থাকবে।',
        },
        isCorrect: false,
        outcomeType: 'missed-stop',
        feedback: {
          en: 'Bus stops are brief (often seconds). If you do not prepare near the exit and notify the conductor, the bus may continue toward North Ridge!',
          bn: 'বাস স্টপে খুব অল্প সময় থামে। আগে প্রস্তুতি না নিলে ও না জানালে বাস নর্থ রিজের দিকে চলে যেতে পারে!',
        },
      },
      {
        id: 'exit-safe',
        label: {
          en: 'Inform the conductor ("Excuse me, next stop"), step carefully to the exit, wait for a full stop, and alight onto the bay.',
          bn: 'কন্ডাক্টরকে বলুন ("সামনের স্টপে নামব"), সাবধানে দরজার কাছে আসুন, বাস পুরো থামলে নিরাপদে নামুন।',
        },
        isCorrect: true,
        outcomeType: 'exited',
        feedback: {
          en: 'Destination achieved! You safely exited Route B-04 at University Plaza with calm composure and full social awareness.',
          bn: 'গন্তব্যে সফল আগমন! আপনি শান্তভাবে ও সঠিক নিয়ম মেনে রুট B-04 থেকে ইউনিভার্সিটি প্লাজায় নেমেছেন।',
        },
      },
    ],
  },
];

export const BEHAVIOR_SCENARIOS: BehaviorScenario[] = [
  {
    id: 'behavior-a',
    code: 'CASE 01',
    title: { en: 'Offering a Seat', bn: 'বড়দের আসন ছেড়ে দেওয়া' },
    visualId: 'offer-seat',
    observation: {
      en: 'A younger seated passenger catches sight of an older adult standing in the aisle, immediately rises, and gestures warmly toward the empty seat.',
      bn: 'আসনে বসা এক তরুণ যাত্রী লক্ষ্য করলেন একজন বয়স্ক মানুষ দাঁড়িয়ে আছেন; তিনি তৎক্ষণাৎ উঠে দাঁড়িয়ে বসার ইশারা করলেন।',
    },
    question: {
      en: 'Why might a human willingly give up comfort they already secured?',
      bn: 'নিজের পাওয়া আরামদায়ক আসন একজন মানুষ স্বেচ্ছায় কেন অন্যকে ছেড়ে দিলেন?',
    },
    conceptTag: 'Priority Care & Respect for Elders',
    options: [
      {
        id: 'a1',
        label: {
          en: 'Social respect and care: standing is physically harder for elders, so younger riders share comfort to protect their wellbeing.',
          bn: 'সম্মান ও যত্ন: বয়স্কদের জন্য দাঁড়িয়ে থাকা কষ্টকর, তাই তাদের সুস্থতা ও সম্মানের জন্য তরুণরা আসন ছেড়ে দেন।',
        },
        isCorrect: true,
        feedback: {
          en: 'Decoded! Care for older adults, pregnant riders, or injured passengers turns individual seats into a compassionate community resource.',
          bn: 'সঠিক বিশ্লেষণ! প্রবীণ, গর্ভবতী বা অসুস্থ যাত্রীদের প্রতি যত্নশীলতাই এই সামাজিক প্রথার মূল ভিত্তি।',
        },
      },
      {
        id: 'a2',
        label: {
          en: 'Because seats inside buses automatically eject riders after five minutes.',
          bn: 'কারণ বাসের আসন প্রতি পাঁচ মিনিট পর স্বয়ংক্রিয়ভাবে যাত্রীদের উঠিয়ে দেয়।',
        },
        isCorrect: false,
        feedback: {
          en: 'No mechanical rule forces this—the gesture comes entirely from empathy and social respect.',
          bn: 'কোনো যান্ত্রিক নিয়ম নয়; এটি সম্পূর্ণ মানুষের সহানুভূতি ও সামাজিক মূল্যবোধ থেকে আসে।',
        },
      },
      {
        id: 'a3',
        label: {
          en: 'To test whether the seat cushion is structurally safe.',
          bn: 'আসনটি শক্তপোক্ত কি না তা পরীক্ষা করার জন্য।',
        },
        isCorrect: false,
        feedback: {
          en: 'Not a structural test—it is an intentional act of everyday kindness.',
          bn: 'এটি কোনো যান্ত্রিক পরীক্ষা নয়; এটি দৈনন্দিন সৌজন্য ও মায়ার প্রকাশ।',
        },
      },
    ],
    whyHumansBehaveThisWay: {
      en: 'Across Bangladesh and many societies worldwide, respecting elders and supporting physically vulnerable neighbors strengthens community cohesion and safety inside moving vehicles.',
      bn: 'বাংলাদেশসহ বিশ্বের বহু সমাজে বয়স্কদের সম্মান করা ও ঝুঁকিপূর্ণ অবস্থায় থাকা মানুষদের সহায়তা করা সমাজের বন্ধন দৃঢ় করে এবং যাত্রাকে নিরাপদ রাখে।',
    },
    culturalVariationNote: {
      en: 'Cultural Note: Some buses also mark dedicated priority seats near the front, while in other situations passengers offer any seat voluntarily. Not every crowded bus behaves identically, and polite gestures may take verbal or silent forms.',
      bn: 'সাংস্কৃতিক নোট: অনেক বাসে সামনের দিকে সংরক্ষিত আসন থাকে, আবার অনেক সময় যাত্রীরা স্বেচ্ছায় যেকোনো আসন ছেড়ে দেন। পরিস্থিতির ওপর নির্ভর করে এর প্রকাশভঙ্গি ভিন্ন হতে পারে।',
    },
  },
  {
    id: 'behavior-b',
    code: 'CASE 02',
    title: { en: 'Waiting in a Queue', bn: 'লাইনে দাঁড়িয়ে অপেক্ষা করা' },
    visualId: 'queue',
    observation: {
      en: 'At a ticket counter and busy terminal bay, strangers align themselves one behind another in a quiet line rather than rushing forward simultaneously.',
      bn: 'টিকিট কাউন্টার বা ব্যস্ত বাস টার্মিনালে অপরিচিত মানুষেরা একসাথে ঝাঁপিয়ে না পড়ে একে একে লাইনে দাঁড়িয়ে অপেক্ষা করছেন।',
    },
    question: {
      en: 'Why don’t humans all attempt to receive the service at the exact same moment?',
      bn: 'সবাই একসাথে একই মুহূর্তে সেবা বা টিকিট নেওয়ার চেষ্টা না করে লাইনে দাঁড়ান কেন?',
    },
    conceptTag: 'Fairness & Turn-Taking',
    options: [
      {
        id: 'b1',
        label: {
          en: 'Fairness and predictability: waiting in order ensures whoever arrived earlier is served without chaos or conflict.',
          bn: 'ন্যায্যতা ও শৃঙ্খলা: আগে আসা ব্যক্তি আগে সেবা পাবেন—এই নিয়ম ঝগড়া ও বিশৃঙ্খলা দূর করে।',
        },
        isCorrect: true,
        feedback: {
          en: 'Exactly. A queue replaces physical strength contests with fair arrival order—making service faster for everyone.',
          bn: 'একদম ঠিক। লাইন বা সারি সবার জন্য ন্যায্যতা নিশ্চিত করে এবং পুরো কাজটি দ্রুত সম্পন্ন করতে সাহায্য করে।',
        },
      },
      {
        id: 'b2',
        label: {
          en: 'Because humans are magnetized to stand behind shoes.',
          bn: 'কারণ মানুষের পা সামনের মানুষের জুতার প্রতি চুম্বকের মতো আকর্ষিত হয়।',
        },
        isCorrect: false,
        feedback: {
          en: 'There is no magnetism involved—only learned social cooperation for fairness.',
          bn: 'কোনো চুম্বক নয়; এটি ন্যায়বিচার ও সহযোগিতার একটি শিক্ষিত সামাজিক অভ্যাস।',
        },
      },
      {
        id: 'b3',
        label: {
          en: 'Because ticket counters only open when five people stand in shadow.',
          bn: 'কারণ পাঁচজন সারিতে না দাঁড়ালে কাউন্টার খোলে না।',
        },
        isCorrect: false,
        feedback: {
          en: 'Counters work regardless of line size, but queues prevent bottlenecks and misunderstandings.',
          bn: 'ভিড় সামলাতে ও সবার অধিকার রক্ষায় মানুষ সারি তৈরি করে।',
        },
      },
    ],
    whyHumansBehaveThisWay: {
      en: 'When twenty people rush one narrow opening simultaneously, everyone gets blocked. Taking turns creates predictable flow and lowers stress.',
      bn: 'একটি সরু জায়গায় বিশজন একসাথে ঢুকতে গেলে কারোরই কাজ হয় না। পালাক্রমে এগোলে সবারই সময় বাঁচে এবং মানসিক চাপ কমে।',
    },
    culturalVariationNote: {
      en: 'Cultural Note: Dedicated counter buses and BRTC/metro stations often maintain neat queues, while unmarked roadside stops can feel more fluid. Staying observant and non-pushy helps in every setting.',
      bn: 'সাংস্কৃতিক নোট: কাউন্টারভিত্তিক বাস স্টপ বা বড় টার্মিনালে সুশৃঙ্খল লাইন দেখা যায়, তবে সাধারণ রাস্তার মোড়ে ভিড় কিছুটা কম-বেশি হতে পারে। সব জায়গায় শান্ত থাকা কার্যকর।',
    },
  },
  {
    id: 'behavior-c',
    code: 'CASE 03',
    title: { en: 'Sharing Space Calmly', bn: 'যৌথ জায়গা শান্তভাবে ভাগ করে নেওয়া' },
    visualId: 'share-space',
    observation: {
      en: 'Inside a full bus aisle, passengers tuck backpacks onto their chests, hold rails steadily, and angle shoulders gently so strangers can pass without friction.',
      bn: 'ভর্তি বাসের ভেতরে যাত্রীরা পিঠের ব্যাগ বুকের সামনে নিয়ে আসছেন, হাতল ধরে স্থির থাকছেন এবং একটু পাশ ঘুরে অন্যদের চলাচলের পথ করে দিচ্ছেন।',
    },
    question: {
      en: 'What unwritten agreement is guiding these silent posture adjustments?',
      bn: 'এই নীরব ভঙ্গিমা পরিবর্তনের পেছনে কোন অলিখিত সামাজিক সমঝোতা কাজ করছে?',
    },
    conceptTag: 'Personal Boundaries in Shared Transit',
    options: [
      {
        id: 'c1',
        label: {
          en: 'Mutual spatial cooperation: minimizing one’s physical footprint respects everyone’s comfort and safety.',
          bn: 'পারস্পরিক জায়গা সমঝোতা: নিজের দখল করা জায়গা কমালে সবার দাঁড়ানো ও যাতায়াত নিরাপদ ও আরামদায়ক হয়।',
        },
        isCorrect: true,
        feedback: {
          en: 'Correct! Moving backpacks forward and respecting personal boundaries shows situational awareness in crowded cabins.',
          bn: 'সঠিক! ব্যাগ সামনে নেওয়া ও অন্যের ব্যক্তিগত সীমানাকে সম্মান জানানো সচেতন সহযাত্রীর লক্ষণ।',
        },
      },
      {
        id: 'c2',
        label: {
          en: 'Humans shrink physically when exposed to engine sound.',
          bn: 'ইঞ্জিনের শব্দে মানুষের শরীর প্রাকৃতিকভাবে সংকুচিত হয়ে যায়।',
        },
        isCorrect: false,
        feedback: {
          en: 'Body size does not shrink—passengers deliberately tuck bags and adjust stance out of consideration.',
          bn: 'শরীর সংকুচিত হয় না; যাত্রীরা সচেতনভাবে ব্যাগ গুছিয়ে অন্যদের জায়গা করে দেন।',
        },
      },
      {
        id: 'c3',
        label: {
          en: 'They are preparing to jump sideways at any moment.',
          bn: 'তারা যেকোনো মুহূর্তে পাশে লাফ দেওয়ার প্রস্তুতি নিচ্ছেন।',
        },
        isCorrect: false,
        feedback: {
          en: 'Quite the opposite: passengers hold handrails steadily to stay balanced when the bus brakes or turns.',
          bn: 'বরং উল্টোটা: ব্রেক বা বাঁকের সময় ভারসাম্য ধরে রাখতেই সবাই হাতল ধরে স্থির থাকেন।',
        },
      },
    ],
    whyHumansBehaveThisWay: {
      en: 'In shared environments, personal space shrinks temporarily. Respectful body awareness, avoiding leaning carelessly on strangers, and keeping aisles unobstructed maintain social harmony.',
      bn: 'গণপরিবহনের মতো সীমিত পরিসরে সবারই কিছুটা মানিয়ে নিতে হয়। অন্যের গায়ে হেলান না দেওয়া ও পথ খোলা রাখা পারস্পরিক স্বস্তি নিশ্চিত করে।',
    },
    culturalVariationNote: {
      en: 'Cultural Note: Comfort distance varies across individuals, genders, and cities. In Dhaka, separate seating sections or extra courtesy near women’s/reserved front seats are common norms to respect attentively.',
      bn: 'সাংস্কৃতিক নোট: ব্যক্তিগত দূরত্বের অনুভূতি ব্যক্তি ও শহরভেদে ভিন্ন হতে পারে। ঢাকায় নারী ও সংরক্ষিত আসনের প্রতি বাড়তি সম্মান ও সচেতনতা প্রদর্শন একটি প্রচলিত ও প্রশংসিত রীতি।',
    },
  },
  {
    id: 'behavior-d',
    code: 'CASE 04',
    title: { en: 'Communicating Respectfully', bn: 'সম্মানজনক ও ভদ্র যোগাযোগ' },
    visualId: 'polite-speech',
    observation: {
      en: 'A passenger gently says "Bhai, ektu jaiga diben?" ("Brother/friend, could you make a little room?") or "Dhonnobad" ("Thank you") with a calm expression, and strangers immediately cooperate.',
      bn: 'একজন যাত্রী শান্তভাবে বলেন "ভাই, একটু জায়গা দেবেন?" কিংবা "ধন্যবাদ"—আর অপরিচিত মানুষটিও সাথে সাথে হাসিমুখে সহযোগিতা করেন।',
    },
    question: {
      en: 'Why do brief polite words unlock cooperation far better than pushing or shouting?',
      bn: 'ধাক্কা দেওয়া বা চিৎকারের চেয়ে অল্প কিছু ভদ্র কথা কীভাবে এত দ্রুত সহযোগিতা এনে দেয়?',
    },
    conceptTag: 'Polite Communication & Social De-escalation',
    options: [
      {
        id: 'd1',
        label: {
          en: 'Respectful greetings signal peaceful intent and mutual dignity, reducing friction among strangers.',
          bn: 'ভদ্র সম্বোধন পারস্পরিক মর্যাদা ও শান্তিপূর্ণ উদ্দেশ্য প্রকাশ করে, ফলে অপরিচিতদের মধ্যে ভুল বোঝাবুঝি কমে।',
        },
        isCorrect: true,
        feedback: {
          en: 'Yes! Warm kinship terms like "Bhai" or "Apu" and "Dhonnobad" (Thank you) signal friendliness and respect in everyday Dhaka transit.',
          bn: 'একদম সঠিক! "ভাই", "আপু" বা "ধন্যবাদ"-এর মতো ভদ্র সম্বোধন অপরিচিতের সাথে মুহূর্তেই সৌহার্দ্য তৈরি করে।',
        },
      },
      {
        id: 'd2',
        label: {
          en: 'Because human ears only process acoustic waves below two words.',
          bn: 'কারণ মানুষের কান কেবল দুটি শব্দের বেশি শুনতে পায় না।',
        },
        isCorrect: false,
        feedback: {
          en: 'Humans understand full conversations, yet short polite requests work fast in noisy transit environments.',
          bn: 'মানুষ পুরো কথাই বোঝে, তবে ব্যস্ত গণপরিবহনে সংক্ষিপ্ত ভদ্র অনুরোধ দ্রুত ও কার্যকরভাবে কাজ করে।',
        },
      },
      {
        id: 'd3',
        label: {
          en: 'Because pushing gently gives passengers extra fare credits.',
          bn: 'কারণ ধাক্কা দিলে যাত্রীরা অতিরিক্ত ভাড়া ফেরত পান।',
        },
        isCorrect: false,
        feedback: {
          en: 'Politeness costs nothing and builds goodwill—whereas pushing creates frustration.',
          bn: 'ভদ্রতায় কোনো খরচ নেই অথচ তা আন্তরিকতা তৈরি করে; আর ধাক্কাধাক্কি কেবল বিরক্তিই বাড়ায়।',
        },
      },
    ],
    whyHumansBehaveThisWay: {
      en: 'When millions share tight infrastructure, tone of voice communicates whether someone is a respectful collaborator or a threat. Polite words instantly invite cooperation.',
      bn: 'লক্ষ মানুষের শহরে কথার সুর বলে দেয় আপনি সহযোগী নাকি বিরক্তিকর। বিনয়ী শব্দ তাৎক্ষণিকভাবে অন্যের সহযোগিতার মন তৈরি করে।',
    },
    culturalVariationNote: {
      en: 'Cultural Note: In Bangladesh, respectful address ("Bhai", "Apu", "Uncle/Chacha" for elders) paired with calm tone is appreciated, though individual communication styles vary across regions and personalities.',
      bn: 'সাংস্কৃতিক নোট: বাংলাদেশে অপরিচিতদের "ভাই", "আপু" বা বয়োজ্যেষ্ঠদের সম্মানজনক সম্বোধনে ডাকা প্রচলিত সৌজন্য; তবে ব্যক্তিভেদে প্রকাশভঙ্গি কিছুটা ভিন্ন হতে পারে।',
    },
  },
  {
    id: 'behavior-e',
    code: 'CASE 05',
    title: { en: 'Giving Up Personal Space for Flow', bn: 'অন্যের সুবিধার জন্য জায়গা করে দেওয়া' },
    visualId: 'give-room',
    observation: {
      en: 'Even though standing near the door feels breezy, two riders step deeper down the middle aisle when new passengers climb the steps at a crowded stop.',
      bn: 'দরজার কাছে দাঁড়ালে বাতাস পাওয়া যায় তবুও ভিড়ের স্টপে নতুন যাত্রী উঠতে দেখেই দুজন যাত্রী নিজেরাই ভেতরের দিকে সরে জায়গা করে দিলেন।',
    },
    question: {
      en: 'Why do passengers move deeper into the bus instead of guarding the doorway?',
      bn: 'দরজার কাছের জায়গা আঁকড়ে না ধরে যাত্রীরা কেন ভেতরের দিকে সরে যান?',
    },
    conceptTag: 'Collective Flow & Doorway Courtesy',
    options: [
      {
        id: 'e1',
        label: {
          en: 'So boarding and exiting passengers are not stranded on the steps; clearing the doorway benefits the whole group.',
          bn: 'যাতে নতুন যাত্রীরা সিঁড়িতে ঝুঁকির মধ্যে না থাকেন; দরজা খালি রাখলে পুরো বাসের সবার সুবিধা হয়।',
        },
        isCorrect: true,
        feedback: {
          en: 'Spot on! Keeping doorways clear speeds up every stop and keeps late-boarding riders safe inside the cabin.',
          bn: 'চমৎকার! দরজা ফাঁকা রাখলে প্রতিটি স্টপে সময় বাঁচে এবং সবাই নিরাপদে ভেতরে দাঁড়াতে পারেন।',
        },
      },
      {
        id: 'e2',
        label: {
          en: 'Because the center of a bus has zero gravity.',
          bn: 'কারণ বাসের মাঝখানে অভিকর্ষ বল শূন্য থাকে।',
        },
        isCorrect: false,
        feedback: {
          en: 'Gravity works everywhere inside the bus—people step inward purely to help newcomers board safely.',
          bn: 'বাসের ভেতরে সর্বত্রই অভিকর্ষ কাজ করে; মানুষ কেবল নতুন যাত্রীদের নিরাপত্তার কথা ভেবেই ভেতরে সরে যান।',
        },
      },
      {
        id: 'e3',
        label: {
          en: 'To stay as far from exits as possible until tomorrow.',
          bn: 'যাতে আগামীকাল পর্যন্ত দরজার কাছাকাছি না যেতে হয়।',
        },
        isCorrect: false,
        feedback: {
          en: 'When their own stop approaches later, riders step smoothly back toward the door—communication keeps flow moving.',
          bn: 'নিজের গন্তব্য এলে যাত্রীরা আবার বিনয়ের সাথে পথ চেয়ে দরজার দিকে এগিয়ে আসেন।',
        },
      },
    ],
    whyHumansBehaveThisWay: {
      en: 'Shared transit fails when doorway spots turn into bottlenecks. Voluntarily giving up slight convenience near the entrance keeps dozens of strangers safe on the steps.',
      bn: 'দরজা আটকে থাকলে পুরো বাস ব্যবস্থা অচল হয়ে পড়ে। একটু ভেতরে সরে যাওয়ার মতো ছোট ছাড় অনেক অপরিচিত মানুষের নিরাপত্তা নিশ্চিত করে।',
    },
    culturalVariationNote: {
      en: 'Cultural Note: In any dense city bus—whether Dhaka, Tokyo, or London—stepping down the aisle when others board is a hallmark of thoughtful urban citizenship, adapted to local customs.',
      bn: 'সাংস্কৃতিক নোট: ঢাকা, টোকিও কিংবা লন্ডন—যেকোনো ব্যস্ত শহরের বাসেই নতুন যাত্রীদের জন্য ভেতরে সরে যাওয়া দায়িত্বশীল নাগরিক আচরণের পরিচয়।',
    },
  },
];
