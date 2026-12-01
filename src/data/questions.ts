import type { FinalMissionQuestion } from '@/types';

export const FINAL_MISSION_ORIGIN = {
  en: 'Dhaka Arrival Zone (Simulated)',
  bn: 'ঢাকা অ্যারাইভাল জোন (কাল্পনিক)',
};

export const FINAL_MISSION_DESTINATION = {
  en: 'Cultural Discovery Center (Simulated)',
  bn: 'কালচারাল ডিসকভারি সেন্টার (কাল্পনিক)',
};

export const FINAL_MISSION_QUESTIONS: FinalMissionQuestion[] = [
  {
    id: 'fm-1',
    stepNumber: 1,
    stageLabel: {
      en: 'Step 01 / Identify Bus Line',
      bn: 'ধাপ ০১ / বাস লাইন শনাক্তকরণ',
    },
    scenario: {
      en: 'You stand at the Dhaka Arrival Zone shelter. Your independent objective is Cultural Discovery Center. Three fictional vehicles are listed on the bay indicator: Line D-03 (Central Stadium Loop), Line D-07 (Arrival Zone -> Botanical Park -> Cultural Discovery Center), and Line D-11 (Harbor Freight Bypass).',
      bn: 'আপনি ঢাকা অ্যারাইভাল জোন বাস ছাউনিতে দাঁড়িয়ে আছেন। আপনার লক্ষ্য কালচারাল ডিসকভারি সেন্টার। বোর্ডে তিনটি কাল্পনিক বাস দেখা যাচ্ছে: লাইন D-03 (সেন্ট্রাল স্টেডিয়াম লুপ), লাইন D-07 (অ্যারাইভাল জোন -> বোটানিক্যাল পার্ক -> কালচারাল ডিসকভারি সেন্টার) এবং লাইন D-11 (হারবার ফ্রেইট বাইপাস)।',
    },
    question: {
      en: 'Which fictional transit line matches your mission destination?',
      bn: 'কোন কাল্পনিক বাস লাইনটি আপনার মিশনের গন্তব্যের সাথে মিলে যায়?',
    },
    conceptTag: 'Bus Line Identification',
    conceptLabel: {
      en: 'Identifying the appropriate bus line',
      bn: 'সঠিক বাস লাইন শনাক্তকরণ',
    },
    reviewPath: '/learn/bus-system',
    options: [
      {
        id: 'fm1-a',
        label: { en: 'Line D-03 (Central Stadium Loop)', bn: 'লাইন D-03 (সেন্ট্রাল স্টেডিয়াম লুপ)' },
        isCorrect: false,
        explanation: {
          en: 'Line D-03 loops around Central Stadium and never connects to Cultural Discovery Center.',
          bn: 'লাইন D-03 কেবল স্টেডিয়াম এলাকায় ঘোরে, কালচারাল ডিসকভারি সেন্টারে যায় না।',
        },
      },
      {
        id: 'fm1-b',
        label: {
          en: 'Line D-07 (via Botanical Park to Cultural Discovery Center)',
          bn: 'লাইন D-07 (বোটানিক্যাল পার্ক হয়ে কালচারাল ডিসকভারি সেন্টার)',
        },
        isCorrect: true,
        explanation: {
          en: 'Correct! Line D-07 explicitly connects Arrival Zone to Cultural Discovery Center.',
          bn: 'সঠিক! লাইন D-07 স্পষ্টভাবে অ্যারাইভাল জোনকে কালচারাল ডিসকভারি সেন্টারের সাথে যুক্ত করে।',
        },
      },
      {
        id: 'fm1-c',
        label: { en: 'Line D-11 (Harbor Freight Bypass)', bn: 'লাইন D-11 (হারবার ফ্রেইট বাইপাস)' },
        isCorrect: false,
        explanation: {
          en: 'Line D-11 serves Harbor Freight Bypass in the opposite corridor.',
          bn: 'লাইন D-11 বিপরীত দিকে হারবার ফ্রেইট বাইপাসে চলে।',
        },
      },
    ],
  },
  {
    id: 'fm-2',
    stepNumber: 2,
    stageLabel: {
      en: 'Step 02 / Interpret Destination Direction',
      bn: 'ধাপ ০২ / গন্তব্য ও দিক যাচাই',
    },
    scenario: {
      en: 'Two Line D-07 buses arrive on opposite sides of the avenue. Bus Alpha displays "D-07: Cultural Discovery Center -> Botanical Park -> Arrival Zone" on the outbound side, while Bus Beta displays "D-07: Arrival Zone -> Botanical Park -> Cultural Discovery Center" on your side.',
      bn: 'সড়কের দুই পাশে দুটি D-07 বাস দেখা যাচ্ছে। বিপরীত পাশের বাস আলফার বোর্ডে লেখা "কালচারাল ডিসকভারি সেন্টার -> অ্যারাইভাল জোন", আর আপনার পাশের বাস বেটার বোর্ডে লেখা "অ্যারাইভাল জোন -> বোটানিক্যাল পার্ক -> কালচারাল ডিসকভারি সেন্টার"।',
    },
    question: {
      en: 'How do you interpret which Line D-07 bus is traveling in your direction?',
      bn: 'কোন D-07 বাসটি আপনার কাঙ্ক্ষিত দিকে যাচ্ছে তা কীভাবে নিশ্চিত করবেন?',
    },
    conceptTag: 'Route Direction Interpretation',
    conceptLabel: {
      en: 'Interpreting destination direction signs',
      bn: 'গন্তব্যের দিকনির্দেশনা বোঝা',
    },
    reviewPath: '/learn/bus-system',
    options: [
      {
        id: 'fm2-a',
        label: {
          en: 'Board Bus Alpha across the median because it shows the same route number.',
          bn: 'একই রুট নম্বর দেখে রাস্তার ওপারের বাস আলফায় উঠে পড়া।',
        },
        isCorrect: false,
        explanation: {
          en: 'Same route number on the opposite lane travels in reverse! Always verify the direction arrow toward your target.',
          bn: 'বিপরীত লেনের একই নম্বরের বাস উল্টো দিকে যায়! সব সময় আপনার গন্তব্যের দিক নিশ্চিত করুন।',
        },
      },
      {
        id: 'fm2-b',
        label: {
          en: 'Choose Bus Beta because its route progression moves FROM Arrival Zone TOWARD Cultural Discovery Center.',
          bn: 'বাস বেটা বেছে নিন, কারণ এর দিক অ্যারাইভাল জোন থেকে কালচারাল ডিসকভারি সেন্টারের দিকে।',
        },
        isCorrect: true,
        explanation: {
          en: 'Spot on! Reading the origin-to-destination progression ensures you ride toward your goal rather than back to the start.',
          bn: 'একদম ঠিক! শুরু থেকে গন্তব্যের ক্রম দেখলে ভুল দিকে যাত্রা করা এড়ানো যায়।',
        },
      },
      {
        id: 'fm2-c',
        label: {
          en: 'Direction boards are purely decorative; any bus eventually reaches every landmark.',
          bn: 'বোর্ডের লেখা কেবল সাজসজ্জার জন্য; যেকোনো বাসই শেষে সব জায়গায় যায়।',
        },
        isCorrect: false,
        explanation: {
          en: 'Buses follow fixed linear or loop paths—direction matters enormously.',
          bn: 'বাস নির্দিষ্ট দিকে চলে; সঠিক দিক যাচাই ছাড়া গন্তব্যে যাওয়া যায় না।',
        },
      },
    ],
  },
  {
    id: 'fm-3',
    stepNumber: 3,
    stageLabel: {
      en: 'Step 03 / Waiting Position',
      bn: 'ধাপ ০৩ / নিরাপদে অপেক্ষার স্থান',
    },
    scenario: {
      en: 'Traffic flows steadily past the Arrival Zone shelter while Bus Beta (D-07) approaches 60 meters away.',
      bn: 'অ্যারাইভাল জোন ছাউনির পাশ দিয়ে দ্রুত গাড়ি চলছে এবং প্রায় ৬০ মিটার দূরে বাস বেটা (D-07) এগিয়ে আসছে।',
    },
    question: {
      en: 'Where should you stand while waiting for Bus Beta to pull in?',
      bn: 'বাস বেটা থামা পর্যন্ত আপনি কোথায় দাঁড়িয়ে অপেক্ষা করবেন?',
    },
    conceptTag: 'Safe Waiting Protocol',
    conceptLabel: {
      en: 'Understanding where and how to wait safely',
      bn: 'নিরাপদে বাসের জন্য অপেক্ষা করা',
    },
    reviewPath: '/learn/journey',
    options: [
      {
        id: 'fm3-a',
        label: {
          en: 'Inside the active middle lane so the driver notices you sooner.',
          bn: 'চালকের নজরে আসার জন্য ব্যস্ত রাস্তার মাঝের লেনে দাঁড়িয়ে পড়া।',
        },
        isCorrect: false,
        explanation: {
          en: 'Standing in live traffic lanes puts you in direct path of passing vehicles.',
          bn: 'চলন্ত গাড়ির লেনে দাঁড়ানো অত্যন্ত বিপজ্জনক।',
        },
      },
      {
        id: 'fm3-b',
        label: {
          en: 'On the raised sidewalk / designated stop bay safely out of traffic lanes, clearly visible as it pulls up.',
          bn: 'রাস্তার লেন থেকে নিরাপদে ফুটপাত বা বাস ছাউনির নির্ধারিত স্থানে দাঁড়িয়ে বাসটি কাছে আসা দেখা।',
        },
        isCorrect: true,
        explanation: {
          en: 'Correct! Curbside bays keep waiting travelers protected while staying visible to approaching drivers.',
          bn: 'সঠিক! ফুটপাত বা নির্ধারিত বে-তে দাঁড়ালে আপনি নিরাপদ ও দৃশ্যমান—দুই-ই থাকেন।',
        },
      },
      {
        id: 'fm3-c',
        label: {
          en: 'Hidden behind a parked wall out of sight from the street.',
          bn: 'রাস্তা থেকে আড়ালে একটি দেয়ালের পেছনে লুকিয়ে থাকা।',
        },
        isCorrect: false,
        explanation: {
          en: 'If no waiting passengers are visible at a stop bay, a driver may pass without halting.',
          bn: 'আড়ালে দাঁড়ালে চালক ভাবতে পারেন স্টপে কোনো যাত্রী নেই এবং বাস না থেমেই চলে যেতে পারে।',
        },
      },
    ],
  },
  {
    id: 'fm-4',
    stepNumber: 4,
    stageLabel: {
      en: 'Step 04 / Boarding Decision',
      bn: 'ধাপ ০৪ / বাসে ওঠার সিদ্ধান্ত',
    },
    scenario: {
      en: 'Bus Beta halts neatly alongside the curb. Three commuters inside step down from the door while four people beside you prepare to board.',
      bn: 'বাস বেটা ফুটপাতের পাশে এসে থেমেছে। ভেতর থেকে তিনজন যাত্রী নামছেন এবং আপনার পাশে থাকা চারজন ওঠার প্রস্তুতি নিচ্ছেন।',
    },
    question: {
      en: 'What is the proper boarding decision?',
      bn: 'এই মুহূর্তে বাসে ওঠার সঠিক পদ্ধতি কোনটি?',
    },
    conceptTag: 'Orderly Boarding Procedure',
    conceptLabel: {
      en: 'Making a safe, orderly boarding decision',
      bn: 'নিরাপদ ও শৃঙ্খলাবদ্ধভাবে বাসে ওঠা',
    },
    reviewPath: '/simulator',
    options: [
      {
        id: 'fm4-a',
        label: {
          en: 'Wait cleanly beside the steps until all three exiting passengers reach the pavement, then board in turn without shoving.',
          bn: 'সিঁড়ির পাশে অপেক্ষা করে তিনজন যাত্রী নামার পর নিজের পালায় ধাক্কাধাক্কি ছাড়া ভেতরে ওঠা।',
        },
        isCorrect: true,
        explanation: {
          en: 'Excellent discipline! Respecting exit flow and queueing prevents accidents on the steps.',
          bn: 'চমৎকার শৃঙ্খলা! আগে নামার সুযোগ দেওয়া ও পালা মেনে ওঠা সিঁড়ির দুর্ঘটনা রোধ করে।',
        },
      },
      {
        id: 'fm4-b',
        label: {
          en: 'Squeeze directly past the exiting riders while gripping both edges of the doorframe.',
          bn: 'দরজার দুই পাশ ধরে নামতে থাকা যাত্রীদের গায়ের পাশ ঘেঁষে ভেতরে ঢুকে পড়া।',
        },
        isCorrect: false,
        explanation: {
          en: 'Blocking the door forces exiting riders off balance and stalls the boarding queue.',
          bn: 'দরজা আটকে রাখলে নামার যাত্রীরা ভারসাম্য হারান এবং সবারই সময় নষ্ট হয়।',
        },
      },
      {
        id: 'fm4-c',
        label: {
          en: 'Wait until the bus starts accelerating again before leaping onto the bottom step.',
          bn: 'বাস আবার চলতে শুরু করা পর্যন্ত অপেক্ষা করে চলন্ত অবস্থায় সিঁড়িতে লাফ দেওয়া।',
        },
        isCorrect: false,
        explanation: {
          en: 'Boarding an accelerating vehicle is extremely hazardous.',
          bn: 'গতি বাড়ানো শুরু করা বাসে উঠতে যাওয়া মারাত্মক ঝুঁকিপূর্ণ।',
        },
      },
    ],
  },
  {
    id: 'fm-5',
    stepNumber: 5,
    stageLabel: {
      en: 'Step 05 / Fare Process',
      bn: 'ধাপ ০৫ / ভাড়া পরিশোধ প্রক্রিয়া',
    },
    scenario: {
      en: 'Once seated inside Bus Beta, the conductor approaches collecting fares. Simulated Line D-07 fare to Cultural Discovery Center is 30 BDT; you hold a simulated 50 BDT note.',
      bn: 'বাস বেটার ভেতর বসার পর কন্ডাক্টর ভাড়া নিতে এলেন। কাল্পনিক লাইন D-07-এ কালচারাল ডিসকভারি সেন্টারের ভাড়া ৩০ টাকা; আপনার হাতে আছে একটি কাল্পনিক ৫০ টাকার নোট।',
    },
    question: {
      en: 'What is the accurate way to handle the fare exchange?',
      bn: 'ভাড়া পরিশোধের সঠিক উপায় কী?',
    },
    conceptTag: 'Fare Exchange & Change',
    conceptLabel: {
      en: 'Completing the fare process accurately',
      bn: 'সঠিকভাবে ভাড়া বিনিময় সম্পন্ন করা',
    },
    reviewPath: '/simulator',
    options: [
      {
        id: 'fm5-a',
        label: {
          en: 'Tell the driver up front to pause traffic and calculate change while steering.',
          bn: 'সামনে গিয়ে গাড়ি চালানো অবস্থায় চালককে থামিয়ে ভাঙতি দিতে বলা।',
        },
        isCorrect: false,
        explanation: {
          en: 'Never distract the driver with fare transactions; handle fares directly with the conductor.',
          bn: 'ভাড়ার বিষয়ে চালকের মনোযোগ নষ্ট করবেন না; এটি কেবল কন্ডাক্টরের সাথেই সারুন।',
        },
      },
      {
        id: 'fm5-b',
        label: {
          en: 'State "Cultural Discovery Center", hand the 50 BDT note to the conductor, and wait calmly for your 20 BDT change / ticket.',
          bn: '"কালচারাল ডিসকভারি সেন্টার" বলে কন্ডাক্টরকে ৫০ টাকা দিন এবং শান্তভাবে ২০ টাকা ফেরত ও টিকিটের অপেক্ষা করুন।',
        },
        isCorrect: true,
        explanation: {
          en: 'Correct! Stating your stop clearly lets the conductor issue the right ticket and return 20 BDT change.',
          bn: 'সঠিক! স্পষ্টভাবে গন্তব্য বললে কন্ডাক্টর সঠিক টিকিট ও ২০ টাকা ভাঙতি ফিরিয়ে দেবেন।',
        },
      },
      {
        id: 'fm5-c',
        label: {
          en: 'Drop the 50 BDT note onto the floor near the rear window without speaking.',
          bn: 'কথা না বলে পেছনের জানালার পাশে মেঝেতে ৫০ টাকার নোট ফেলে রাখা।',
        },
        isCorrect: false,
        explanation: {
          en: 'Money on the floor can get lost and the conductor will not know who paid or where you are going.',
          bn: 'মেঝেতে টাকা রাখলে হারিয়ে যেতে পারে এবং কন্ডাক্টরও আপনার গন্তব্য বুঝতে পারবেন না।',
        },
      },
    ],
  },
  {
    id: 'fm-6',
    stepNumber: 6,
    stageLabel: {
      en: 'Step 06 / Passenger Conduct',
      bn: 'ধাপ ০৬ / সহযাত্রী আচরণ',
    },
    scenario: {
      en: 'Midway at Botanical Park, several students and a parent holding a small child board the bus. A standing passenger beside you shifts inward politely, and your bulky sensor pack sticks into the aisle.',
      bn: 'বোটানিক্যাল পার্ক স্টপে কয়েকজন শিক্ষার্থী ও কোলে শিশুসহ একজন অভিভাবক উঠলেন। আপনার পাশের যাত্রী ভেতরে সরে জায়গা দিলেন, কিন্তু আপনার বড় ব্যাগটি চলাচলের পথে আটকে আছে।',
    },
    question: {
      en: 'Which action demonstrates proper human transit behavior?',
      bn: 'এই অবস্থায় কোন আচরণটি সঠিক মানবিক ও গণপরিবহন শিষ্টাচারের পরিচয় দেয়?',
    },
    conceptTag: 'Shared Space & Consideration',
    conceptLabel: {
      en: 'Demonstrating respectful shared passenger behavior',
      bn: 'সহযাত্রীদের প্রতি সম্মান ও জায়গা ভাগ করে নেওয়া',
    },
    reviewPath: '/behavior',
    options: [
      {
        id: 'fm6-a',
        label: {
          en: 'Leave your pack blocking the aisle because you boarded earlier.',
          bn: 'আপনি আগে উঠেছেন এই যুক্তিতে ব্যাগ দিয়ে পথ আটকে রাখা।',
        },
        isCorrect: false,
        explanation: {
          en: 'Early boarding does not entitle someone to block shared aisles; cooperation keeps everyone balanced.',
          bn: 'আগে ওঠা মানেই পথ আটকে রাখার অধিকার নয়; সবার সহযোগিতাতেই চলাচল সহজ হয়।',
        },
      },
      {
        id: 'fm6-b',
        label: {
          en: 'Pull your pack cleanly onto your lap/front, keep the aisle clear, and offer your seat to the parent carrying the child.',
          bn: 'আপনার ব্যাগটি কোলে বা সামনে গুছিয়ে নিয়ে পথ খালি করুন এবং শিশু কোলে থাকা অভিভাবককে বসতে দিন।',
        },
        isCorrect: true,
        explanation: {
          en: 'Exemplary social understanding! Clearing the aisle and offering priority support makes the shared bus safer for vulnerable passengers.',
          bn: 'অনন্য সামাজিক বোধ! পথ খালি করা ও শিশু কোলে থাকা অভিভাবককে বসার জায়গা দেওয়া অত্যন্ত প্রশংসনীয় আচরণ।',
        },
      },
      {
        id: 'fm6-c',
        label: {
          en: 'Tap strangers repeatedly without speaking to inspect their bags.',
          bn: 'কিছু না বলে অপরিচিতদের গায়ে টোকা দিয়ে তাদের ব্যাগ পরীক্ষা করা।',
        },
        isCorrect: false,
        explanation: {
          en: 'Respecting personal space and privacy is fundamental in human public spaces.',
          bn: 'ব্যক্তিগত সীমা ও গোপনীয়তাকে সম্মান করা গণপরিবহনের মৌলিক নিয়ম।',
        },
      },
    ],
  },
  {
    id: 'fm-7',
    stepNumber: 7,
    stageLabel: {
      en: 'Step 07 / Identifying & Completing Exit',
      bn: 'ধাপ ০৭ / গন্তব্য চিনে নিরাপদে নামা',
    },
    scenario: {
      en: 'Looking ahead through the front windshield, you see the glowing obsidian arches of the Cultural Discovery Center approaching just past the upcoming signal.',
      bn: 'সামনের কাঁচ দিয়ে আপনি দেখতে পাচ্ছেন পরবর্তী সিগন্যালের ঠিক পরেই কালচারাল ডিসকভারি সেন্টারের উজ্জ্বল তোরণ দেখা যাচ্ছে।',
    },
    question: {
      en: 'How should you conclude your independent trip to the Cultural Discovery Center?',
      bn: 'কালচারাল ডিসকভারি সেন্টারে আপনার স্বাধীন যাত্রাটি কীভাবে সমাপ্ত করবেন?',
    },
    conceptTag: 'Independent Destination Exit',
    conceptLabel: {
      en: 'Identifying arrival and exiting safely',
      bn: 'গন্তব্য শনাক্ত করে নিরাপদে বাস থেকে নামা',
    },
    reviewPath: '/learn/journey',
    options: [
      {
        id: 'fm7-a',
        label: {
          en: 'Call out politely to the conductor ("Cultural Discovery Center, next stop please"), move carefully near the exit, and alight once stopped at the bay.',
          bn: 'কন্ডাক্টরকে ভদ্রভাবে জানান ("সামনে কালচারাল ডিসকভারি সেন্টারে নামব"), সতর্কভাবে দরজার কাছে আসুন এবং বাস থামার পর নেমে যান।',
        },
        isCorrect: true,
        explanation: {
          en: 'Touchdown confirmed! You navigated arrival, route matching, safe boarding, fare exchange, courtesy, and alighting completely on your own.',
          bn: 'সফল অবতরণ! আপনি নিজের দক্ষতায় রুট চেনা, ওঠা, ভাড়া দেওয়া, ভদ্রতা ও নিরাপদে নামার সব ধাপ সম্পন্ন করেছেন।',
        },
      },
      {
        id: 'fm7-b',
        label: {
          en: 'Pull the emergency window latch while cruising at 40 km/h.',
          bn: 'গাড়ি চলার সময়েই জরুরি জানালার হাতল টেনে বের হওয়ার চেষ্টা করা।',
        },
        isCorrect: false,
        explanation: {
          en: 'Emergency exits are strictly for emergencies—always use the regular doorway after a full stop.',
          bn: 'জরুরি পথ কেবল বড় বিপদের জন্য; সাধারণ অবস্থায় গাড়ি থামার পর দরজা দিয়েই নামতে হয়।',
        },
      },
      {
        id: 'fm7-c',
        label: {
          en: 'Wait silently until the bus passes the Cultural Discovery Center by two kilometers.',
          bn: 'গাড়ি কালচারাল ডিসকভারি সেন্টার দুই কিলোমিটার পার হয়ে যাওয়া পর্যন্ত চুপ করে বসে থাকা।',
        },
        isCorrect: false,
        explanation: {
          en: 'Recognizing landmarks and signaling beforehand ensures you exit right at your destination.',
          bn: 'গন্তব্য দেখে আগে থেকেই কন্ডাক্টরকে জানালে আপনি ঠিক জায়গায় নামতে পারবেন।',
        },
      },
    ],
  },
];
