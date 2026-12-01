import { ArrowCounterClockwise, ArrowRight, CheckCircle, Compass } from '@phosphor-icons/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import { DisclaimerBanner } from '@/components/common/DisclaimerBanner';
import { ProgressIndicator } from '@/components/common/ProgressIndicator';
import { SectionHeading } from '@/components/common/SectionHeading';
import { BusScene } from '@/components/simulation/BusScene';
import { JourneyControls } from '@/components/simulation/JourneyControls';
import { PassengerScene } from '@/components/simulation/PassengerScene';
import { RouteDisplay } from '@/components/simulation/RouteDisplay';
import { SIMULATOR_SCENARIOS } from '@/data/scenarios';
import { UI_COPY } from '@/data/translations';
import { useLanguage } from '@/hooks/useLanguage';
import { useProgress } from '@/hooks/useProgress';
import { useSound } from '@/hooks/useSound';
import { calculateAccuracyFromRecords } from '@/lib/scoring';
import { cn } from '@/lib/utils';
import type { SimulatorScenarioOption } from '@/types';

export function SimulatorPage() {
  const { text, num } = useLanguage();
  const {
    state,
    setSimulatorMode,
    recordSimulatorDecision,
    restartSimulator,
  } = useProgress();
  const { playClick, playError, playSuccess, playComplete } = useSound(
    state.sound,
    state.language
  );

  const [stepIdx, setStepIdx] = useState(() =>
    Math.min(state.simulator.currentStepIndex, SIMULATOR_SCENARIOS.length - 1)
  );
  const [runFinished, setRunFinished] = useState(false);

  const scenario = SIMULATOR_SCENARIOS[stepIdx] ?? SIMULATOR_SCENARIOS[0];
  const savedDecision = state.simulator.decisions[scenario.id];
  const selectedOption =
    scenario.options.find((opt) => opt.id === savedDecision?.selectedOptionId) ?? null;
  const canAdvance = Boolean(savedDecision?.isCorrect);
  const isFinalStep = stepIdx === SIMULATOR_SCENARIOS.length - 1;

  const selectedBusCode =
    state.simulator.decisions['sim-choose-bus']?.selectedOptionId === 'bus-b04'
      ? 'B-04'
      : state.simulator.decisions['sim-choose-bus']?.selectedOptionId === 'bus-a12'
      ? 'A-12'
      : state.simulator.decisions['sim-choose-bus']?.selectedOptionId === 'bus-c09'
      ? 'C-09'
      : null;

  const liveAccuracy = calculateAccuracyFromRecords(state.simulator.decisions);

  const handleSelectOption = (option: SimulatorScenarioOption) => {
    const nextIdx = isFinalStep ? stepIdx : stepIdx + 1;
    recordSimulatorDecision(scenario.id, option.id, option.isCorrect, nextIdx, isFinalStep);
    if (option.isCorrect) {
      if (isFinalStep) {
        playComplete();
      } else {
        playSuccess();
      }
    } else {
      playError();
    }
  };

  const handleAdvance = () => {
    if (!canAdvance) return;
    if (isFinalStep) {
      playComplete();
      setRunFinished(true);
    } else {
      playClick();
      setStepIdx((i) => Math.min(SIMULATOR_SCENARIOS.length - 1, i + 1));
    }
  };

  const handleRestart = () => {
    playClick();
    restartSimulator();
    setStepIdx(0);
    setRunFinished(false);
  };

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="CORRIDOR SIMULATION // TRAINING BAY"
        title={text(UI_COPY.simulator.title)}
        subtitle={text(UI_COPY.simulator.subtitle)}
        actions={
          <div
            role="group"
            aria-label="Simulator mode"
            className="inline-flex rounded-xl border border-[rgba(150,190,170,0.18)] bg-[#0B1713] p-0.5"
          >
            <button
              type="button"
              onClick={() => {
                playClick();
                setSimulatorMode('guided');
              }}
              aria-pressed={state.simulator.mode === 'guided'}
              className={cn(
                'rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                state.simulator.mode === 'guided'
                  ? 'bg-[#35D6A0] text-[#07110E] font-semibold'
                  : 'text-[#9CAFA5] hover:text-[#F1F7F3]'
              )}
            >
              {text(UI_COPY.simulator.guidedMode)}
            </button>
            <button
              type="button"
              onClick={() => {
                playClick();
                setSimulatorMode('practice');
              }}
              aria-pressed={state.simulator.mode === 'practice'}
              className={cn(
                'rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                state.simulator.mode === 'practice'
                  ? 'bg-[#35D6A0] text-[#07110E] font-semibold'
                  : 'text-[#9CAFA5] hover:text-[#F1F7F3]'
              )}
            >
              {text(UI_COPY.simulator.practiceMode)}
            </button>
          </div>
        }
      />

      <DisclaimerBanner />

      <ProgressIndicator
        value={((stepIdx + (canAdvance ? 1 : 0)) / SIMULATOR_SCENARIOS.length) * 100}
        label={`SIMULATION SCENARIO ${num(stepIdx + 1)} / ${num(SIMULATOR_SCENARIOS.length)}`}
        valueLabel={
          state.simulator.completed ? `${num(state.simulator.bestAccuracy)}% BEST` : undefined
        }
      />

      <BusScene scenario={scenario} lastOption={selectedOption} completed={runFinished} />

      <PassengerScene
        stepIndex={stepIdx}
        completed={runFinished}
        accuracy={liveAccuracy || state.simulator.bestAccuracy}
      />

      <RouteDisplay currentStepIndex={stepIdx} selectedBusCode={selectedBusCode} />

      {runFinished ? (
        <div className="rounded-3xl border border-[#35D6A0]/45 bg-gradient-to-br from-[#10221B] to-[#0B1713] p-6 sm:p-8 space-y-5 emerald-glow">
          <div className="flex items-center gap-3 text-[#35D6A0]">
            <CheckCircle size={28} weight="fill" aria-hidden="true" />
            <div>
              <p className="font-mono text-xs uppercase tracking-wider">CORRIDOR VERIFIED</p>
              <h2 className="text-2xl font-semibold text-[#F1F7F3]">
                {text(UI_COPY.simulator.journeyCompleteTitle)}
              </h2>
            </div>
          </div>

          <p className="text-sm sm:text-base text-[#9CAFA5] leading-relaxed">
            {state.language === 'bn'
              ? `আপনি রুট B-04-এ বাস নির্বাচন, নিরাপদ ওঠা, কাল্পনিক ভাড়া বিনিময়, ভদ্র আচরণ এবং ইউনিভার্সিটি প্লাজায় নামার সব ধাপ ${num(
                  liveAccuracy
                )}% নির্ভুলতায় সম্পন্ন করেছেন।`
              : `You completed route identification, safe boarding, simulated fare exchange, respectful passenger interaction, and destination exit at University Plaza with ${liveAccuracy}% first-try accuracy.`}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link to="/behavior">
              <Button>
                <Compass size={17} weight="duotone" aria-hidden="true" />
                {text(UI_COPY.nav.humanBehavior)}
                <ArrowRight size={16} weight="bold" aria-hidden="true" />
              </Button>
            </Link>
            <Button variant="secondary" onClick={handleRestart}>
              <ArrowCounterClockwise size={16} aria-hidden="true" />
              {text(UI_COPY.simulator.restartSimulation)}
            </Button>
          </div>
        </div>
      ) : (
        <JourneyControls
          scenario={scenario}
          mode={state.simulator.mode}
          selectedOption={selectedOption}
          canAdvance={canAdvance}
          isFinalStep={isFinalStep}
          onSelectOption={handleSelectOption}
          onAdvance={handleAdvance}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}
