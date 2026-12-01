import type {
  AchievementBadge,
  BuscodeState,
  KnowledgeReportSummary,
  LocalizedText,
  ModuleId,
} from '@/types';

const TOTAL_BEHAVIOR_SCENARIOS = 5;
const MODULE_IDS: ModuleId[] = ['transportation', 'bus-system', 'journey'];

export function calculateOverallCompletion(state: BuscodeState): number {
  let score = 0;

  if (state.briefingAccepted) score += 5;

  for (const modId of MODULE_IDS) {
    if (state.completedModules.includes(modId)) {
      score += 15;
    } else if ((state.moduleStepProgress[modId] ?? 0) > 0) {
      score += 5;
    }
  }

  if (state.simulator.completed) {
    score += 15;
  } else {
    const answeredSimSteps = Object.keys(state.simulator.decisions).length;
    score += Math.min(12, Math.round((answeredSimSteps / 5) * 12));
  }

  const behaviorDone = Math.min(TOTAL_BEHAVIOR_SCENARIOS, state.behavior.completedScenarioIds.length);
  score += Math.round((behaviorDone / TOTAL_BEHAVIOR_SCENARIOS) * 15);

  if (state.finalMission.completed) {
    score += 20;
  } else {
    const finalAnswered = Object.keys(state.finalMission.answers).length;
    score += Math.min(14, Math.round((finalAnswered / 7) * 14));
  }

  return Math.min(100, Math.max(0, score));
}

export function calculateCompletedMissionStages(state: BuscodeState): number {
  let count = 0;
  if (state.completedModules.includes('transportation')) count += 1;
  if (state.completedModules.includes('bus-system')) count += 1;
  if (state.completedModules.includes('journey') && state.simulator.completed) {
    count += 1;
  }
  if (state.behavior.completedScenarioIds.length >= TOTAL_BEHAVIOR_SCENARIOS) count += 1;
  if (state.finalMission.completed) count += 1;
  return count;
}

export function calculateAccuracyFromRecords(
  records: Record<string, { isCorrect: boolean; attempts?: number }>
): number {
  const entries = Object.values(records);
  if (entries.length === 0) return 0;

  const points = entries.reduce((sum, item) => {
    if (!item.isCorrect) return sum;
    const attempts = item.attempts ?? 1;
    if (attempts <= 1) return sum + 1;
    if (attempts === 2) return sum + 0.7;
    return sum + 0.5;
  }, 0);

  return Math.round((points / entries.length) * 100);
}

export function getKnowledgeLevel(
  completion: number,
  finalScore: number,
  finalCompleted: boolean
): { code: string; title: LocalizedText } {
  if (finalCompleted && finalScore >= 85 && completion >= 90) {
    return {
      code: 'RANK 05',
      title: {
        en: 'Earth Transit Envoy',
        bn: 'পৃথিবী যাত্রা দূত',
      },
    };
  }
  if (completion >= 75 || (finalCompleted && finalScore >= 60)) {
    return {
      code: 'RANK 04',
      title: {
        en: 'Dhaka Corridor Navigator',
        bn: 'ঢাকা রুট ন্যাভিগেটর',
      },
    };
  }
  if (completion >= 50) {
    return {
      code: 'RANK 03',
      title: {
        en: 'Transit Systems Apprentice',
        bn: 'গণপরিবহন শিক্ষানবিস',
      },
    };
  }
  if (completion >= 20) {
    return {
      code: 'RANK 02',
      title: {
        en: 'Urban Field Observer',
        bn: 'নগর পর্যবেক্ষক',
      },
    };
  }
  return {
    code: 'RANK 01',
    title: {
      en: 'First Contact Cadet',
      bn: 'প্রথম সংযোগ অভিযাত্রী',
    },
  };
}

export function getRecommendedNextRoute(state: BuscodeState): {
  path: string;
  label: LocalizedText;
} {
  if (!state.briefingAccepted) {
    return {
      path: '/briefing',
      label: {
        en: 'Accept First Contact Briefing',
        bn: 'মিশন ব্রিফিং গ্রহণ করুন',
      },
    };
  }
  if (!state.completedModules.includes('transportation')) {
    return {
      path: '/learn/transportation',
      label: {
        en: 'Module 01: Understanding Transportation',
        bn: 'মডিউল ০১: পরিবহন ব্যবস্থা বোঝা',
      },
    };
  }
  if (!state.completedModules.includes('bus-system')) {
    return {
      path: '/learn/bus-system',
      label: {
        en: 'Module 02: Recognizing the Bus System',
        bn: 'মডিউল ০২: বাস ব্যবস্থা চেনা',
      },
    };
  }
  if (!state.completedModules.includes('journey')) {
    return {
      path: '/learn/journey',
      label: {
        en: 'Module 03: Learning the Journey',
        bn: 'মডিউল ০৩: যাত্রার ধাপ শেখা',
      },
    };
  }
  if (!state.simulator.completed) {
    return {
      path: '/simulator',
      label: {
        en: 'Launch Interactive Bus Simulator',
        bn: 'ইন্টারঅ্যাক্টিভ বাস সিমুলেটর চালু করুন',
      },
    };
  }
  if (state.behavior.completedScenarioIds.length < TOTAL_BEHAVIOR_SCENARIOS) {
    return {
      path: '/behavior',
      label: {
        en: 'Decode Human Social Behavior',
        bn: 'মানবিক আচরণ ডিকোড করুন',
      },
    };
  }
  if (!state.finalMission.completed) {
    return {
      path: '/final-mission',
      label: {
        en: 'Begin Final Independent Mission',
        bn: 'চূড়ান্ত স্বাধীন মিশন শুরু করুন',
      },
    };
  }
  return {
    path: '/report',
    label: {
      en: 'Review Knowledge Report',
      bn: 'জ্ঞান প্রতিবেদন দেখুন',
    },
  };
}

export function buildAchievements(state: BuscodeState): AchievementBadge[] {
  return [
    {
      id: 'first-contact',
      title: { en: 'First Contact Calibrated', bn: 'প্রথম সংযোগ সম্পন্ন' },
      description: {
        en: 'Accepted Earth-01 onboarding briefing and calibrated knowledge baseline.',
        bn: 'পৃথিবী-০১ অনবোর্ডিং ব্রিফিং গ্রহণ করে প্রস্তুতি সম্পন্ন করেছেন।',
      },
      unlocked: state.briefingAccepted,
    },
    {
      id: 'systems-scholar',
      title: { en: 'Transit Systems Analyst', bn: 'পরিবহন বিশ্লেষক' },
      description: {
        en: 'Completed all three foundational Dhaka bus learning modules.',
        bn: 'ঢাকার বাস পরিবহনের তিনটি মৌলিক শিক্ষণ মডিউল সম্পন্ন করেছেন।',
      },
      unlocked:
        state.completedModules.includes('transportation') &&
        state.completedModules.includes('bus-system') &&
        state.completedModules.includes('journey'),
    },
    {
      id: 'anatomy-explorer',
      title: { en: 'Anatomy Inspector', bn: 'বাস কাঠামো পর্যবেক্ষক' },
      description: {
        en: 'Inspected at least 8 interactive components of the Dhaka bus system.',
        bn: 'বাস ব্যবস্থার অন্তত ৮টি অংশ ইন্টারঅ্যাক্টিভভাবে পর্যবেক্ষণ করেছেন।',
      },
      unlocked: state.exploredBusParts.length >= 8,
    },
    {
      id: 'simulator-pilot',
      title: { en: 'Corridor Simulator Graduate', bn: 'সিমুলেটর উত্তীর্ণ' },
      description: {
        en: 'Completed a simulated Dhaka transit journey from stop to destination.',
        bn: 'স্টপ থেকে গন্তব্য পর্যন্ত একটি পূর্ণ সিমুলেটেড বাস যাত্রা সম্পন্ন করেছেন।',
      },
      unlocked: state.simulator.completed,
    },
    {
      id: 'culture-decoder',
      title: { en: 'Empathy & Etiquette Decoder', bn: 'মানবিক আচরণ ডিকোডার' },
      description: {
        en: 'Decoded all five unwritten social rules of shared public transit.',
        bn: 'গণপরিবহনের পাঁচটি অলিখিত সামাজিক নিয়ম সঠিকভাবে বিশ্লেষণ করেছেন।',
      },
      unlocked: state.behavior.completedScenarioIds.length >= TOTAL_BEHAVIOR_SCENARIOS,
    },
    {
      id: 'independent-traveler',
      title: { en: 'Independent Earth Traveler', bn: 'স্বাধীন পৃথিবী অভিযাত্রী' },
      description: {
        en: 'Passed the unassisted Final Mission to Cultural Discovery Center (>= 70%).',
        bn: 'সাহায্য ছাড়াই কালচারাল ডিসকভারি সেন্টারে চূড়ান্ত মিশনে সফল (>= ৭০%)।',
      },
      unlocked: state.finalMission.completed && state.finalMission.score >= 70,
    },
  ];
}

export function computeKnowledgeReport(state: BuscodeState): KnowledgeReportSummary {
  const completionPercentage = calculateOverallCompletion(state);
  const completedStagesCount = calculateCompletedMissionStages(state);

  const moduleQuizAccuracy = calculateAccuracyFromRecords(state.moduleQuizzes);
  const simulatorAccuracy =
    state.simulator.bestAccuracy > 0
      ? state.simulator.bestAccuracy
      : calculateAccuracyFromRecords(state.simulator.decisions);
  const behaviorAccuracy = calculateAccuracyFromRecords(state.behavior.answers);
  const finalMissionScore = state.finalMission.completed ? state.finalMission.score : 0;

  const level = getKnowledgeLevel(
    completionPercentage,
    finalMissionScore,
    state.finalMission.completed
  );

  const masteredSet = new Set<string>();
  const revisionSet = new Set<string>();

  for (const [, record] of Object.entries(state.finalMission.answers)) {
    if (record.isCorrect) {
      masteredSet.add(record.conceptTag);
    } else {
      revisionSet.add(record.conceptTag);
    }
  }

  for (const [id, record] of Object.entries(state.moduleQuizzes)) {
    if (record.isCorrect && !revisionSet.has(id)) {
      masteredSet.add(id);
    } else if (!record.isCorrect) {
      revisionSet.add(id);
    }
  }

  for (const tag of revisionSet) {
    masteredSet.delete(tag);
  }

  return {
    completionPercentage,
    completedStagesCount,
    totalStagesCount: 5,
    knowledgeLevelTitle: level.title,
    knowledgeLevelCode: level.code,
    moduleQuizAccuracy,
    simulatorAccuracy,
    behaviorAccuracy,
    finalMissionScore,
    conceptsMastered: Array.from(masteredSet),
    conceptsNeedingRevision: Array.from(revisionSet),
    achievements: buildAchievements(state),
  };
}
