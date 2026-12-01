import type { BuscodeState, InitialKnowledgeLevel, Language, ModuleId } from '@/types';

export const STORAGE_KEY = 'buscode.progress.v1';
export const STATE_VERSION = 1;

export function createDefaultState(
  language: Language = 'en',
  initialKnowledge: InitialKnowledgeLevel = 'zero'
): BuscodeState {
  return {
    version: STATE_VERSION,
    briefingAccepted: false,
    initialKnowledge,
    language,
    sound: {
      ambienceEnabled: false,
      effectsEnabled: true,
      narrationEnabled: false,
    },
    completedModules: [],
    moduleStepProgress: {
      transportation: 0,
      'bus-system': 0,
      journey: 0,
    },
    moduleQuizzes: {},
    exploredBusParts: [],
    exploredGlossaryTerms: [],
    simulator: {
      mode: 'guided',
      completed: false,
      currentStepIndex: 0,
      decisions: {},
      runsCompleted: 0,
      bestAccuracy: 0,
    },
    behavior: {
      completedScenarioIds: [],
      answers: {},
    },
    finalMission: {
      completed: false,
      score: 0,
      answers: {},
      completedAt: null,
    },
  };
}

function isModuleId(value: unknown): value is ModuleId {
  return value === 'transportation' || value === 'bus-system' || value === 'journey';
}

export function normalizeState(raw: unknown): BuscodeState {
  const fallback = createDefaultState();
  if (!raw || typeof raw !== 'object') return fallback;

  const data = raw as Partial<BuscodeState>;
  const language: Language = data.language === 'bn' ? 'bn' : 'en';
  const initialKnowledge: InitialKnowledgeLevel =
    data.initialKnowledge === 'basic' || data.initialKnowledge === 'independent'
      ? data.initialKnowledge
      : 'zero';

  const completedModules = Array.isArray(data.completedModules)
    ? Array.from(new Set(data.completedModules.filter(isModuleId)))
    : [];

  return {
    version: STATE_VERSION,
    briefingAccepted: Boolean(data.briefingAccepted),
    initialKnowledge,
    language,
    sound: {
      ambienceEnabled: Boolean(data.sound?.ambienceEnabled),
      effectsEnabled: data.sound?.effectsEnabled !== undefined ? Boolean(data.sound.effectsEnabled) : true,
      narrationEnabled: Boolean(data.sound?.narrationEnabled),
    },
    completedModules,
    moduleStepProgress: {
      transportation: Number(data.moduleStepProgress?.transportation) || 0,
      'bus-system': Number(data.moduleStepProgress?.['bus-system']) || 0,
      journey: Number(data.moduleStepProgress?.journey) || 0,
    },
    moduleQuizzes:
      data.moduleQuizzes && typeof data.moduleQuizzes === 'object' ? data.moduleQuizzes : {},
    exploredBusParts: Array.isArray(data.exploredBusParts)
      ? Array.from(new Set(data.exploredBusParts.filter((v): v is string => typeof v === 'string')))
      : [],
    exploredGlossaryTerms: Array.isArray(data.exploredGlossaryTerms)
      ? Array.from(new Set(data.exploredGlossaryTerms.filter((v): v is string => typeof v === 'string')))
      : [],
    simulator: {
      mode: data.simulator?.mode === 'practice' ? 'practice' : 'guided',
      completed: Boolean(data.simulator?.completed),
      currentStepIndex: Number(data.simulator?.currentStepIndex) || 0,
      decisions:
        data.simulator?.decisions && typeof data.simulator.decisions === 'object'
          ? data.simulator.decisions
          : {},
      runsCompleted: Number(data.simulator?.runsCompleted) || 0,
      bestAccuracy: Number(data.simulator?.bestAccuracy) || 0,
    },
    behavior: {
      completedScenarioIds: Array.isArray(data.behavior?.completedScenarioIds)
        ? Array.from(
            new Set(
              data.behavior.completedScenarioIds.filter((v): v is string => typeof v === 'string')
            )
          )
        : [],
      answers:
        data.behavior?.answers && typeof data.behavior.answers === 'object'
          ? data.behavior.answers
          : {},
    },
    finalMission: {
      completed: Boolean(data.finalMission?.completed),
      score: Number(data.finalMission?.score) || 0,
      answers:
        data.finalMission?.answers && typeof data.finalMission.answers === 'object'
          ? data.finalMission.answers
          : {},
      completedAt:
        typeof data.finalMission?.completedAt === 'string' ? data.finalMission.completedAt : null,
    },
  };
}

export function loadProgressState(): BuscodeState {
  if (typeof window === 'undefined' || !window.localStorage) {
    return createDefaultState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    return normalizeState(JSON.parse(raw));
  } catch {
    return createDefaultState();
  }
}

export function saveProgressState(state: BuscodeState): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-browsing errors cleanly
  }
}

export function clearProgressState(preservePreferences = false): BuscodeState {
  const current = loadProgressState();
  const next = preservePreferences
    ? {
        ...createDefaultState(current.language, 'zero'),
        sound: current.sound,
      }
    : createDefaultState();
  saveProgressState(next);
  return next;
}
