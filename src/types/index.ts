export type Language = 'en' | 'bn';

export interface LocalizedText {
  en: string;
  bn: string;
}

export type InitialKnowledgeLevel = 'zero' | 'basic' | 'independent';

export type ModuleId = 'transportation' | 'bus-system' | 'journey';

export type MissionStageId =
  | 'transportation'
  | 'bus-system'
  | 'journey'
  | 'simulator'
  | 'behavior'
  | 'final-mission';

export interface QuizRecord {
  selectedOptionId: string;
  isCorrect: boolean;
  attempts: number;
}

export interface SimulatorDecisionRecord {
  selectedOptionId: string;
  isCorrect: boolean;
  attempts: number;
}

export interface SimulatorRecord {
  mode: 'guided' | 'practice';
  completed: boolean;
  currentStepIndex: number;
  decisions: Record<string, SimulatorDecisionRecord>;
  runsCompleted: number;
  bestAccuracy: number;
}

export interface BehaviorProgress {
  completedScenarioIds: string[];
  answers: Record<string, QuizRecord>;
}

export interface FinalMissionAnswerRecord {
  selectedOptionId: string;
  isCorrect: boolean;
  conceptTag: string;
}

export interface FinalMissionAttempt {
  completed: boolean;
  score: number;
  answers: Record<string, FinalMissionAnswerRecord>;
  completedAt: string | null;
}

export interface SoundPreferences {
  ambienceEnabled: boolean;
  effectsEnabled: boolean;
  narrationEnabled: boolean;
}

export interface BuscodeState {
  version: number;
  briefingAccepted: boolean;
  initialKnowledge: InitialKnowledgeLevel;
  language: Language;
  sound: SoundPreferences;
  completedModules: ModuleId[];
  moduleStepProgress: Record<ModuleId, number>;
  moduleQuizzes: Record<string, QuizRecord>;
  exploredBusParts: string[];
  exploredGlossaryTerms: string[];
  simulator: SimulatorRecord;
  behavior: BehaviorProgress;
  finalMission: FinalMissionAttempt;
}

export interface QuizOption {
  id: string;
  label: LocalizedText;
  isCorrect: boolean;
  feedback: LocalizedText;
}

export interface LessonStep {
  id: string;
  title: LocalizedText;
  alienObservation: LocalizedText;
  visualType:
    | 'movement'
    | 'shared-capacity'
    | 'dhaka-corridor'
    | 'bus-anatomy'
    | 'fare-relationship'
    | 'journey-timeline'
    | 'destination-sign';
  explanation: LocalizedText;
  whyHumansDoThis: LocalizedText;
  zeroKnowledgeNote: LocalizedText;
  scenarioPrompt: LocalizedText;
  question: LocalizedText;
  options: QuizOption[];
  conceptTag: string;
}

export interface LearningModule {
  id: ModuleId;
  number: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  estimatedMinutes: number;
  objectives: LocalizedText[];
  steps: LessonStep[];
}

export interface BusAnatomyHotspot {
  id: string;
  label: LocalizedText;
  role: LocalizedText;
  explanation: LocalizedText;
  whyItMatters: LocalizedText;
  relationship: LocalizedText;
  xPercent: number;
  yPercent: number;
  category: 'vehicle' | 'human' | 'system' | 'action';
}

export interface JourneyStage {
  step: number;
  id: string;
  title: LocalizedText;
  humanAction: LocalizedText;
  alienView: LocalizedText;
  whyItMatters: LocalizedText;
  cautionNote?: LocalizedText;
}

export interface SimulatorScenarioOption {
  id: string;
  label: LocalizedText;
  detail?: LocalizedText;
  isCorrect: boolean;
  outcomeType: 'boarded' | 'wrong-bus' | 'unsafe' | 'fare-paid' | 'fare-error' | 'courteous' | 'crowded' | 'exited' | 'missed-stop';
  feedback: LocalizedText;
}

export interface SimulatorScenario {
  id: string;
  stepNumber: number;
  phase: 'choose-bus' | 'boarding' | 'paying-fare' | 'etiquette' | 'exiting';
  title: LocalizedText;
  locationLabel: LocalizedText;
  situation: LocalizedText;
  guidedHint: LocalizedText;
  question: LocalizedText;
  options: SimulatorScenarioOption[];
  conceptTag: string;
}

export interface BehaviorOption {
  id: string;
  label: LocalizedText;
  isCorrect: boolean;
  feedback: LocalizedText;
}

export interface BehaviorScenario {
  id: string;
  code: string;
  title: LocalizedText;
  visualId: 'offer-seat' | 'queue' | 'share-space' | 'polite-speech' | 'give-room';
  observation: LocalizedText;
  question: LocalizedText;
  options: BehaviorOption[];
  whyHumansBehaveThisWay: LocalizedText;
  culturalVariationNote: LocalizedText;
  conceptTag: string;
}

export interface FinalMissionQuestion {
  id: string;
  stepNumber: number;
  stageLabel: LocalizedText;
  scenario: LocalizedText;
  question: LocalizedText;
  conceptTag: string;
  conceptLabel: LocalizedText;
  reviewPath: string;
  options: {
    id: string;
    label: LocalizedText;
    isCorrect: boolean;
    explanation: LocalizedText;
  }[];
}

export interface AchievementBadge {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  unlocked: boolean;
}

export interface KnowledgeReportSummary {
  completionPercentage: number;
  completedStagesCount: number;
  totalStagesCount: number;
  knowledgeLevelTitle: LocalizedText;
  knowledgeLevelCode: string;
  moduleQuizAccuracy: number;
  simulatorAccuracy: number;
  behaviorAccuracy: number;
  finalMissionScore: number;
  conceptsMastered: string[];
  conceptsNeedingRevision: string[];
  achievements: AchievementBadge[];
}
