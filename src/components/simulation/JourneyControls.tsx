import {
  ArrowCounterClockwise,
  ArrowRight,
  CheckCircle,
  Lightbulb,
  WarningCircle,
} from '@phosphor-icons/react';
import { useState } from 'react';
import { Button } from '@/components/common/Button';
import { NarrationButton } from '@/components/common/NarrationButton';
import { UI_COPY } from '@/data/translations';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/lib/utils';
import type { SimulatorScenario, SimulatorScenarioOption } from '@/types';

interface JourneyControlsProps {
  scenario: SimulatorScenario;
  mode: 'guided' | 'practice';
  selectedOption: SimulatorScenarioOption | null;
  canAdvance: boolean;
  isFinalStep: boolean;
  onSelectOption: (option: SimulatorScenarioOption) => void;
  onAdvance: () => void;
  onRestart: () => void;
}

export function JourneyControls({
  scenario,
  mode,
  selectedOption,
  canAdvance,
  isFinalStep,
  onSelectOption,
  onAdvance,
  onRestart,
}: JourneyControlsProps) {
  const { text } = useLanguage();
  const [hintOpen, setHintOpen] = useState(false);

  const narrationSummary = `${text(scenario.title)}. ${text(scenario.situation)} ${text(
    scenario.question
  )}`;

  return (
    <div className="rounded-2xl border border-[rgba(150,190,170,0.16)] bg-[#0B1713] p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <span className="font-mono text-xs uppercase tracking-wider text-[#35D6A0]">
            {text(scenario.locationLabel)}
          </span>
          <h2 className="text-lg sm:text-xl font-semibold text-[#F1F7F3]">
            {text(scenario.title)}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <NarrationButton content={narrationSummary} />
          {mode === 'guided' && (
            <button
              type="button"
              onClick={() => setHintOpen((h) => !h)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#35D6A0]/35 bg-[#10221B] px-2.5 py-1.5 text-xs font-medium text-[#83E8C0] cursor-pointer hover:border-[#35D6A0]"
            >
              <Lightbulb size={14} weight="duotone" aria-hidden="true" />
              {text(UI_COPY.simulator.showHint)}
            </button>
          )}
        </div>
      </div>

      <p className="text-sm sm:text-base text-[#9CAFA5] leading-relaxed">
        {text(scenario.situation)}
      </p>

      {mode === 'guided' && hintOpen && (
        <div className="rounded-xl border border-[#35D6A0]/40 bg-[#35D6A0]/10 p-3.5 text-xs sm:text-sm text-[#F1F7F3]">
          <span className="font-mono text-[11px] uppercase text-[#35D6A0] mr-2">HINT:</span>
          {text(scenario.guidedHint)}
        </div>
      )}

      <div className="space-y-2.5">
        <p className="text-sm font-semibold text-[#F1F7F3]">{text(scenario.question)}</p>
        {scenario.options.map((opt) => {
          const isChosen = selectedOption?.id === opt.id;
          const isRight = isChosen && opt.isCorrect;
          const isWrong = isChosen && !opt.isCorrect;

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelectOption(opt)}
              aria-pressed={isChosen}
              className={cn(
                'w-full text-left rounded-xl border p-3.5 sm:p-4 transition-all cursor-pointer flex items-start justify-between gap-3',
                isRight
                  ? 'border-[#35D6A0] bg-[#35D6A0]/15 text-[#F1F7F3]'
                  : isWrong
                  ? 'border-[#E57A6D]/70 bg-[#E57A6D]/12 text-[#F1F7F3]'
                  : 'border-[rgba(150,190,170,0.16)] bg-[#07110E] text-[#F1F7F3]/90 hover:border-[#35D6A0]/45 hover:bg-[#10221B]'
              )}
            >
              <div>
                <span className="text-sm font-medium block">{text(opt.label)}</span>
                {opt.detail && (
                  <span className="text-xs text-[#9CAFA5] block mt-0.5">{text(opt.detail)}</span>
                )}
              </div>
              {isRight && (
                <CheckCircle size={18} weight="fill" className="text-[#35D6A0] shrink-0 mt-0.5" />
              )}
              {isWrong && (
                <WarningCircle size={18} weight="fill" className="text-[#E57A6D] shrink-0 mt-0.5" />
              )}
            </button>
          );
        })}
      </div>

      {selectedOption && (
        <div
          role="status"
          className={cn(
            'rounded-xl border p-4 text-sm space-y-1',
            selectedOption.isCorrect
              ? 'border-[#35D6A0]/45 bg-[#35D6A0]/10 text-[#F1F7F3]'
              : 'border-[#E57A6D]/45 bg-[#E57A6D]/10 text-[#F1F7F3]'
          )}
        >
          <div className="flex items-center gap-2 font-mono text-xs uppercase">
            {selectedOption.isCorrect ? (
              <>
                <CheckCircle size={15} weight="fill" className="text-[#35D6A0]" />
                <span className="text-[#35D6A0]">{text(UI_COPY.learning.correctBadge)}</span>
              </>
            ) : (
              <>
                <WarningCircle size={15} weight="fill" className="text-[#E57A6D]" />
                <span className="text-[#E57A6D]">{text(UI_COPY.common.retry)}</span>
              </>
            )}
          </div>
          <p className="leading-relaxed">{text(selectedOption.feedback)}</p>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[rgba(150,190,170,0.12)]">
        <Button variant="ghost" size="sm" onClick={onRestart}>
          <ArrowCounterClockwise size={15} aria-hidden="true" />
          {text(UI_COPY.simulator.restartSimulation)}
        </Button>

        <Button onClick={onAdvance} disabled={!canAdvance}>
          {isFinalStep ? text(UI_COPY.simulator.journeyCompleteTitle) : text(UI_COPY.common.next)}
          <ArrowRight size={16} weight="bold" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
