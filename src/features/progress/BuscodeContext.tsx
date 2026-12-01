import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { calculateAccuracyFromRecords, computeKnowledgeReport } from '@/lib/scoring';
import { clearProgressState, loadProgressState, saveProgressState } from '@/lib/storage';
import type {
  BuscodeState,
  FinalMissionAnswerRecord,
  InitialKnowledgeLevel,
  KnowledgeReportSummary,
  Language,
  ModuleId,
  SoundPreferences,
} from '@/types';

interface BuscodeContextValue {
  state: BuscodeState;
  report: KnowledgeReportSummary;
  acceptBriefing: (level: InitialKnowledgeLevel) => void;
  setInitialKnowledge: (level: InitialKnowledgeLevel) => void;
  setLanguage: (language: Language) => void;
  updateSound: (partial: Partial<SoundPreferences>) => void;
  markGlossaryTermExplored: (termId: string) => void;
  markBusPartExplored: (partId: string) => void;
  setModuleStepProgress: (moduleId: ModuleId, stepIndex: number) => void;
  recordModuleQuiz: (quizId: string, selectedOptionId: string, isCorrect: boolean) => void;
  completeModule: (moduleId: ModuleId) => void;
  setSimulatorMode: (mode: 'guided' | 'practice') => void;
  recordSimulatorDecision: (
    scenarioId: string,
    selectedOptionId: string,
    isCorrect: boolean,
    nextStepIndex: number,
    isFinalStep: boolean
  ) => void;
  restartSimulator: () => void;
  recordBehaviorAnswer: (scenarioId: string, selectedOptionId: string, isCorrect: boolean) => void;
  submitFinalMission: (answers: Record<string, FinalMissionAnswerRecord>, score: number) => void;
  resetFinalMission: () => void;
  resetAllProgress: (preservePrefs?: boolean) => void;
}

const BuscodeContext = createContext<BuscodeContextValue | null>(null);

export function BuscodeProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<BuscodeState>(() => loadProgressState());

  useEffect(() => {
    saveProgressState(state);
  }, [state]);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = state.language === 'bn' ? 'bn' : 'en';
    }
  }, [state.language]);

  const acceptBriefing = useCallback((level: InitialKnowledgeLevel) => {
    setState((prev) => ({
      ...prev,
      briefingAccepted: true,
      initialKnowledge: level,
    }));
  }, []);

  const setInitialKnowledge = useCallback((level: InitialKnowledgeLevel) => {
    setState((prev) => ({ ...prev, initialKnowledge: level }));
  }, []);

  const setLanguage = useCallback((language: Language) => {
    setState((prev) => ({ ...prev, language }));
  }, []);

  const updateSound = useCallback((partial: Partial<SoundPreferences>) => {
    setState((prev) => ({
      ...prev,
      sound: { ...prev.sound, ...partial },
    }));
  }, []);

  const markGlossaryTermExplored = useCallback((termId: string) => {
    setState((prev) => {
      if (prev.exploredGlossaryTerms.includes(termId)) return prev;
      return {
        ...prev,
        exploredGlossaryTerms: [...prev.exploredGlossaryTerms, termId],
      };
    });
  }, []);

  const markBusPartExplored = useCallback((partId: string) => {
    setState((prev) => {
      if (prev.exploredBusParts.includes(partId)) return prev;
      return {
        ...prev,
        exploredBusParts: [...prev.exploredBusParts, partId],
      };
    });
  }, []);

  const setModuleStepProgress = useCallback((moduleId: ModuleId, stepIndex: number) => {
    setState((prev) => ({
      ...prev,
      moduleStepProgress: {
        ...prev.moduleStepProgress,
        [moduleId]: Math.max(prev.moduleStepProgress[moduleId] ?? 0, stepIndex),
      },
    }));
  }, []);

  const recordModuleQuiz = useCallback(
    (quizId: string, selectedOptionId: string, isCorrect: boolean) => {
      setState((prev) => {
        const existing = prev.moduleQuizzes[quizId];
        return {
          ...prev,
          moduleQuizzes: {
            ...prev.moduleQuizzes,
            [quizId]: {
              selectedOptionId,
              isCorrect,
              attempts: (existing?.attempts ?? 0) + 1,
            },
          },
        };
      });
    },
    []
  );

  const completeModule = useCallback((moduleId: ModuleId) => {
    setState((prev) => {
      if (prev.completedModules.includes(moduleId)) return prev;
      return {
        ...prev,
        completedModules: [...prev.completedModules, moduleId],
      };
    });
  }, []);

  const setSimulatorMode = useCallback((mode: 'guided' | 'practice') => {
    setState((prev) => ({
      ...prev,
      simulator: {
        ...prev.simulator,
        mode,
      },
    }));
  }, []);

  const recordSimulatorDecision = useCallback(
    (
      scenarioId: string,
      selectedOptionId: string,
      isCorrect: boolean,
      nextStepIndex: number,
      isFinalStep: boolean
    ) => {
      setState((prev) => {
        const prevDecision = prev.simulator.decisions[scenarioId];
        const nextDecisions = {
          ...prev.simulator.decisions,
          [scenarioId]: {
            selectedOptionId,
            isCorrect,
            attempts: (prevDecision?.attempts ?? 0) + 1,
          },
        };

        const runCompletedNow = isCorrect && isFinalStep;
        const runAccuracy = runCompletedNow ? calculateAccuracyFromRecords(nextDecisions) : 0;

        return {
          ...prev,
          simulator: {
            ...prev.simulator,
            decisions: nextDecisions,
            currentStepIndex: isCorrect ? nextStepIndex : prev.simulator.currentStepIndex,
            completed: prev.simulator.completed || runCompletedNow,
            runsCompleted: runCompletedNow
              ? prev.simulator.runsCompleted + 1
              : prev.simulator.runsCompleted,
            bestAccuracy: runCompletedNow
              ? Math.max(prev.simulator.bestAccuracy, runAccuracy)
              : prev.simulator.bestAccuracy,
          },
        };
      });
    },
    []
  );

  const restartSimulator = useCallback(() => {
    setState((prev) => ({
      ...prev,
      simulator: {
        ...prev.simulator,
        currentStepIndex: 0,
        decisions: {},
      },
    }));
  }, []);

  const recordBehaviorAnswer = useCallback(
    (scenarioId: string, selectedOptionId: string, isCorrect: boolean) => {
      setState((prev) => {
        const existing = prev.behavior.answers[scenarioId];
        const nextCompleted =
          isCorrect && !prev.behavior.completedScenarioIds.includes(scenarioId)
            ? [...prev.behavior.completedScenarioIds, scenarioId]
            : prev.behavior.completedScenarioIds;

        return {
          ...prev,
          behavior: {
            completedScenarioIds: nextCompleted,
            answers: {
              ...prev.behavior.answers,
              [scenarioId]: {
                selectedOptionId,
                isCorrect,
                attempts: (existing?.attempts ?? 0) + 1,
              },
            },
          },
        };
      });
    },
    []
  );

  const submitFinalMission = useCallback(
    (answers: Record<string, FinalMissionAnswerRecord>, score: number) => {
      setState((prev) => ({
        ...prev,
        finalMission: {
          completed: true,
          score,
          answers,
          completedAt: new Date().toISOString(),
        },
      }));
    },
    []
  );

  const resetFinalMission = useCallback(() => {
    setState((prev) => ({
      ...prev,
      finalMission: {
        completed: false,
        score: 0,
        answers: {},
        completedAt: null,
      },
    }));
  }, []);

  const resetAllProgress = useCallback((preservePrefs = true) => {
    const fresh = clearProgressState(preservePrefs);
    setState(fresh);
  }, []);

  const report = useMemo(() => computeKnowledgeReport(state), [state]);

  const value = useMemo<BuscodeContextValue>(
    () => ({
      state,
      report,
      acceptBriefing,
      setInitialKnowledge,
      setLanguage,
      updateSound,
      markGlossaryTermExplored,
      markBusPartExplored,
      setModuleStepProgress,
      recordModuleQuiz,
      completeModule,
      setSimulatorMode,
      recordSimulatorDecision,
      restartSimulator,
      recordBehaviorAnswer,
      submitFinalMission,
      resetFinalMission,
      resetAllProgress,
    }),
    [
      state,
      report,
      acceptBriefing,
      setInitialKnowledge,
      setLanguage,
      updateSound,
      markGlossaryTermExplored,
      markBusPartExplored,
      setModuleStepProgress,
      recordModuleQuiz,
      completeModule,
      setSimulatorMode,
      recordSimulatorDecision,
      restartSimulator,
      recordBehaviorAnswer,
      submitFinalMission,
      resetFinalMission,
      resetAllProgress,
    ]
  );

  return <BuscodeContext.Provider value={value}>{children}</BuscodeContext.Provider>;
}

export function useBuscode(): BuscodeContextValue {
  const ctx = useContext(BuscodeContext);
  if (!ctx) {
    throw new Error('useBuscode must be used inside a BuscodeProvider');
  }
  return ctx;
}
