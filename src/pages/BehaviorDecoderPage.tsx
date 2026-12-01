import {
  ArrowRight,
  CheckCircle,
  GlobeHemisphereEast,
  Handshake,
  Sparkle,
  WarningCircle,
} from '@phosphor-icons/react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import { NarrationButton } from '@/components/common/NarrationButton';
import { ProgressIndicator } from '@/components/common/ProgressIndicator';
import { SectionHeading } from '@/components/common/SectionHeading';
import { BEHAVIOR_SCENARIOS } from '@/data/scenarios';
import { UI_COPY } from '@/data/translations';
import { BehaviorIllustration } from '@/features/behavior/BehaviorIllustration';
import { useLanguage } from '@/hooks/useLanguage';
import { useProgress } from '@/hooks/useProgress';
import { useSound } from '@/hooks/useSound';
import { cn } from '@/lib/utils';

export function BehaviorDecoderPage() {
  const navigate = useNavigate();
  const { text, num } = useLanguage();
  const { state, recordBehaviorAnswer } = useProgress();
  const { playClick, playError, playSuccess, playComplete } = useSound(
    state.sound,
    state.language
  );

  const [activeIndex, setActiveIndex] = useState(0);

  const scenario = BEHAVIOR_SCENARIOS[activeIndex] ?? BEHAVIOR_SCENARIOS[0];
  const savedAnswer = state.behavior.answers[scenario.id];
  const selectedOption = scenario.options.find(
    (opt) => opt.id === savedAnswer?.selectedOptionId
  );
  const isDecoded = state.behavior.completedScenarioIds.includes(scenario.id);
  const allDecoded =
    state.behavior.completedScenarioIds.length >= BEHAVIOR_SCENARIOS.length;

  const handleSelectOption = (optionId: string, isCorrect: boolean) => {
    recordBehaviorAnswer(scenario.id, optionId, isCorrect);
    if (isCorrect) {
      const willFinishAll =
        !isDecoded && state.behavior.completedScenarioIds.length + 1 >= BEHAVIOR_SCENARIOS.length;
      if (willFinishAll) {
        playComplete();
      } else {
        playSuccess();
      }
    } else {
      playError();
    }
  };

  const handleNext = () => {
    if (activeIndex < BEHAVIOR_SCENARIOS.length - 1) {
      playClick();
      setActiveIndex((idx) => idx + 1);
    } else {
      playComplete();
      navigate('/final-mission');
    }
  };

  const narrationSummary = `${text(scenario.title)}. ${text(scenario.observation)} ${text(
    scenario.question
  )}`;

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="SOCIAL TELEMETRY // STAGE 04"
        title={text(UI_COPY.behavior.title)}
        subtitle={text(UI_COPY.behavior.subtitle)}
        narrationText={narrationSummary}
      />

      {/* Case Switcher & Progress */}
      <div className="rounded-2xl border border-[rgba(150,190,170,0.16)] bg-[#0B1713] p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {BEHAVIOR_SCENARIOS.map((item, idx) => {
            const active = idx === activeIndex;
            const done = state.behavior.completedScenarioIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  playClick();
                  setActiveIndex(idx);
                }}
                className={cn(
                  'rounded-xl border px-3 py-2.5 text-left transition-all cursor-pointer flex items-center justify-between gap-1.5',
                  active
                    ? 'border-[#35D6A0] bg-[#35D6A0]/15 text-[#F1F7F3]'
                    : done
                    ? 'border-[#35D6A0]/40 bg-[#10221B] text-[#83E8C0]'
                    : 'border-[rgba(150,190,170,0.14)] bg-[#07110E] text-[#9CAFA5] hover:border-[#35D6A0]/40'
                )}
              >
                <div className="min-w-0">
                  <span className="font-mono text-[10px] text-[#35D6A0] block">{item.code}</span>
                  <span className="text-xs font-medium truncate block">{text(item.title)}</span>
                </div>
                {done && <CheckCircle size={14} weight="fill" className="text-[#35D6A0] shrink-0" />}
              </button>
            );
          })}
        </div>

        <ProgressIndicator
          size="sm"
          value={(state.behavior.completedScenarioIds.length / BEHAVIOR_SCENARIOS.length) * 100}
          label="UNWRITTEN RULES DECODED"
          valueLabel={`${num(state.behavior.completedScenarioIds.length)} / ${num(
            BEHAVIOR_SCENARIOS.length
          )}`}
        />
      </div>

      {/* Main Observation & Decoder Card */}
      <motion.section
        key={scenario.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="rounded-3xl border border-[rgba(150,190,170,0.16)] bg-[#0B1713] p-5 sm:p-7 space-y-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#35D6A0]">
              {scenario.code} // {text(UI_COPY.behavior.observationLabel)}
            </span>
            <h2 className="text-xl sm:text-2xl font-semibold text-[#F1F7F3] mt-1">
              {text(scenario.title)}
            </h2>
          </div>
          <NarrationButton content={narrationSummary} />
        </div>

        <BehaviorIllustration visualId={scenario.visualId} decoded={isDecoded} />

        <div className="rounded-2xl border border-[#35D6A0]/25 bg-[#10221B]/75 p-4 sm:p-5 space-y-2">
          <p className="text-sm sm:text-base text-[#F1F7F3] leading-relaxed">
            {text(scenario.observation)}
          </p>
          <p className="text-base sm:text-lg font-semibold text-[#83E8C0] pt-1">
            {text(scenario.question)}
          </p>
        </div>

        {/* Interpretations */}
        <div className="space-y-2.5">
          {scenario.options.map((opt) => {
            const isChosen = savedAnswer?.selectedOptionId === opt.id;
            const isRight = isChosen && opt.isCorrect;
            const isWrong = isChosen && !opt.isCorrect;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelectOption(opt.id, opt.isCorrect)}
                aria-pressed={isChosen}
                className={cn(
                  'w-full text-left rounded-xl border p-4 text-sm transition-all cursor-pointer flex items-start justify-between gap-3',
                  isRight
                    ? 'border-[#35D6A0] bg-[#35D6A0]/15 text-[#F1F7F3]'
                    : isWrong
                    ? 'border-[#E57A6D]/70 bg-[#E57A6D]/12 text-[#F1F7F3]'
                    : 'border-[rgba(150,190,170,0.16)] bg-[#07110E] text-[#F1F7F3]/90 hover:border-[#35D6A0]/45 hover:bg-[#10221B]'
                )}
              >
                <span className="leading-relaxed">{text(opt.label)}</span>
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
              'rounded-2xl border p-4 sm:p-5 space-y-4',
              selectedOption.isCorrect
                ? 'border-[#35D6A0]/45 bg-[#35D6A0]/10'
                : 'border-[#E57A6D]/45 bg-[#E57A6D]/10'
            )}
          >
            <div className="flex items-center gap-2 font-mono text-xs uppercase">
              {selectedOption.isCorrect ? (
                <>
                  <CheckCircle size={16} weight="fill" className="text-[#35D6A0]" />
                  <span className="text-[#35D6A0]">{text(UI_COPY.learning.correctBadge)}</span>
                </>
              ) : (
                <>
                  <WarningCircle size={16} weight="fill" className="text-[#E57A6D]" />
                  <span className="text-[#E57A6D]">{text(UI_COPY.learning.tryAnotherBadge)}</span>
                </>
              )}
            </div>
            <p className="text-sm sm:text-base text-[#F1F7F3] leading-relaxed">
              {text(selectedOption.feedback)}
            </p>

            {selectedOption.isCorrect && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-[rgba(150,190,170,0.16)]">
                <div className="rounded-xl bg-[#07110E]/80 p-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase text-[#35D6A0]">
                    <Handshake size={15} weight="duotone" aria-hidden="true" />
                    <span>{text(UI_COPY.behavior.whyBehaveTitle)}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#9CAFA5] leading-relaxed">
                    {text(scenario.whyHumansBehaveThisWay)}
                  </p>
                </div>
                <div className="rounded-xl bg-[#07110E]/80 p-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase text-[#83E8C0]">
                    <GlobeHemisphereEast size={15} weight="duotone" aria-hidden="true" />
                    <span>{text(UI_COPY.behavior.culturalNoteTitle)}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#9CAFA5] leading-relaxed">
                    {text(scenario.culturalVariationNote)}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[rgba(150,190,170,0.12)]">
          <div className="text-xs text-[#9CAFA5]">
            {allDecoded && (
              <span className="inline-flex items-center gap-1.5 text-[#35D6A0] font-mono">
                <Sparkle size={14} weight="fill" />
                ALL 5 HUMAN CONVENTIONS DECODED
              </span>
            )}
          </div>

          <Button onClick={handleNext} disabled={!isDecoded}>
            {activeIndex < BEHAVIOR_SCENARIOS.length - 1
              ? text(UI_COPY.behavior.nextScenario)
              : text(UI_COPY.nav.finalMission)}
            <ArrowRight size={16} weight="bold" aria-hidden="true" />
          </Button>
        </div>
      </motion.section>
    </div>
  );
}
