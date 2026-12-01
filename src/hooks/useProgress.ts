import { useBuscode } from '@/features/progress/BuscodeContext';

export function useProgress() {
  const {
    state,
    report,
    acceptBriefing,
    setInitialKnowledge,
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
  } = useBuscode();

  return {
    state,
    report,
    acceptBriefing,
    setInitialKnowledge,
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
  };
}
