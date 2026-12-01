import { CaretLeft, CaretRight, Lightbulb } from '@phosphor-icons/react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Button } from '@/components/common/Button';
import { JOURNEY_SEQUENCE_STAGES } from '@/data/lessons';
import { UI_COPY } from '@/data/translations';
import { useLanguage } from '@/hooks/useLanguage';
import { useProgress } from '@/hooks/useProgress';
import { useSound } from '@/hooks/useSound';
import { cn } from '@/lib/utils';

export function JourneySequencer() {
  const { text, num } = useLanguage();
  const { state } = useProgress();
  const { playClick } = useSound(state.sound, state.language);
  const [stepIdx, setStepIdx] = useState(0);
  const [showWhy, setShowWhy] = useState(true);

  const current = JOURNEY_SEQUENCE_STAGES[stepIdx] ?? JOURNEY_SEQUENCE_STAGES[0];

  const goTo = (next: number) => {
    playClick();
    setStepIdx(Math.max(0, Math.min(JOURNEY_SEQUENCE_STAGES.length - 1, next)));
  };

  return (
    <div className="rounded-2xl border border-[rgba(150,190,170,0.18)] bg-[#07110E] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-xs uppercase tracking-wider text-[#35D6A0]">
          {text(UI_COPY.learning.journeySequenceTitle)}
        </p>
        <span className="font-mono text-xs text-[#83E8C0]">
          {num(current.step)} / {num(JOURNEY_SEQUENCE_STAGES.length)}
        </span>
      </div>

      {/* Nine-Step Sequence Rail */}
      <div className="grid grid-cols-9 gap-1.5">
        {JOURNEY_SEQUENCE_STAGES.map((stage, idx) => {
          const active = idx === stepIdx;
          const passed = idx < stepIdx;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => goTo(idx)}
              aria-label={`${stage.step}. ${text(stage.title)}`}
              aria-current={active ? 'step' : undefined}
              className={cn(
                'h-9 rounded-lg font-mono text-xs font-medium transition-all cursor-pointer border',
                active
                  ? 'border-[#35D6A0] bg-[#35D6A0] text-[#07110E] font-bold'
                  : passed
                  ? 'border-[#35D6A0]/45 bg-[#10221B] text-[#83E8C0]'
                  : 'border-[rgba(150,190,170,0.14)] bg-[#0B1713] text-[#9CAFA5] hover:border-[#35D6A0]/40'
              )}
            >
              {num(stage.step)}
            </button>
          );
        })}
      </div>

      {/* Animated Stage Focus Card */}
      <motion.div
        key={current.id}
        initial={{ opacity: 0, x: 8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.22 }}
        className="rounded-xl border border-[#35D6A0]/25 bg-[#10221B]/80 p-4 sm:p-5 space-y-4"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#35D6A0]">
              STEP 0{current.step}
            </span>
            <h4 className="text-lg font-semibold text-[#F1F7F3] mt-0.5">{text(current.title)}</h4>
          </div>
          <button
            type="button"
            onClick={() => {
              playClick();
              setShowWhy((w) => !w);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#35D6A0]/35 bg-[#07110E] px-2.5 py-1.5 text-xs text-[#83E8C0] cursor-pointer hover:border-[#35D6A0]"
          >
            <Lightbulb size={14} weight="duotone" aria-hidden="true" />
            {text(UI_COPY.learning.whyDoesThisMatter)}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-lg border border-[rgba(150,190,170,0.12)] bg-[#07110E]/75 p-3.5 space-y-1">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#83E8C0]">
              HUMAN ACTION
            </p>
            <p className="text-sm text-[#F1F7F3] leading-relaxed">{text(current.humanAction)}</p>
          </div>
          <div className="rounded-lg border border-[rgba(150,190,170,0.12)] bg-[#07110E]/75 p-3.5 space-y-1">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#9CAFA5]">
              {text(UI_COPY.learning.alienObservation)}
            </p>
            <p className="text-sm text-[#9CAFA5] italic leading-relaxed">
              {text(current.alienView)}
            </p>
          </div>
        </div>

        {showWhy && (
          <div className="rounded-lg border border-[#35D6A0]/30 bg-[#35D6A0]/10 p-3.5 text-sm text-[#F1F7F3] leading-relaxed">
            <span className="font-mono text-[11px] uppercase text-[#35D6A0] mr-2">
              {text(UI_COPY.learning.whyDoesThisMatter)}
            </span>
            {text(current.whyItMatters)}
          </div>
        )}
      </motion.div>

      <div className="flex items-center justify-between gap-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => goTo(stepIdx - 1)}
          disabled={stepIdx === 0}
        >
          <CaretLeft size={15} aria-hidden="true" />
          {text(UI_COPY.common.previous)}
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => goTo(stepIdx + 1)}
          disabled={stepIdx === JOURNEY_SEQUENCE_STAGES.length - 1}
        >
          {text(UI_COPY.common.next)}
          <CaretRight size={15} aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
