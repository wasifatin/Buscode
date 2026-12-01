import {
  ArrowRight,
  CaretLeft,
  CheckCircle,
  Eye,
  Lightbulb,
  Sparkle,
  WarningCircle,
} from '@phosphor-icons/react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/common/Button';
import { NarrationButton } from '@/components/common/NarrationButton';
import { ProgressIndicator } from '@/components/common/ProgressIndicator';
import { UI_COPY } from '@/data/translations';
import { LessonVisuals } from '@/features/learning/LessonVisuals';
import { useLanguage } from '@/hooks/useLanguage';
import { useProgress } from '@/hooks/useProgress';
import { useSound } from '@/hooks/useSound';
import { cn } from '@/lib/utils';
import type { LearningModule } from '@/types';

interface LearningEngineProps {
  module: LearningModule;
  onCompleteModule: () => void;
  nextCtaLabel: string;
}

export function LearningEngine({
  module,
  onCompleteModule,
  nextCtaLabel,
}: LearningEngineProps) {
  const { text, num } = useLanguage();
  const {
    state,
    setModuleStepProgress,
    recordModuleQuiz,
    completeModule,
  } = useProgress();
  const { playClick, playError, playSuccess, playComplete } = useSound(
    state.sound,
    state.language
  );

  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    setStepIndex(0);
  }, [module.id]);

  const step = module.steps[stepIndex] ?? module.steps[0];
  const savedQuiz = state.moduleQuizzes[step.id];
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(
    savedQuiz?.selectedOptionId ?? null
  );

  useEffect(() => {
    const existing = state.moduleQuizzes[step.id];
    setSelectedOptionId(existing?.selectedOptionId ?? null);
    setModuleStepProgress(module.id, stepIndex + 1);
  }, [step.id, module.id, stepIndex, state.moduleQuizzes, setModuleStepProgress]);

  const selectedOption = step.options.find((opt) => opt.id === selectedOptionId);
  const stepPassed = Boolean(savedQuiz?.isCorrect || selectedOption?.isCorrect);
  const allModuleStepsPassed = module.steps.every((s) => state.moduleQuizzes[s.id]?.isCorrect);
  const isModuleCompleted = state.completedModules.includes(module.id) || allModuleStepsPassed;

  const handleChooseOption = (optionId: string, isCorrect: boolean) => {
    setSelectedOptionId(optionId);
    recordModuleQuiz(step.id, optionId, isCorrect);
    if (isCorrect) {
      playSuccess();
      const willFinishAll = module.steps.every((s) =>
        s.id === step.id ? true : Boolean(state.moduleQuizzes[s.id]?.isCorrect)
      );
      if (willFinishAll) {
        completeModule(module.id);
      }
    } else {
      playError();
    }
  };

  const handleNextStep = () => {
    if (stepIndex < module.steps.length - 1) {
      playClick();
      setStepIndex((i) => i + 1);
    } else {
      playComplete();
      completeModule(module.id);
      onCompleteModule();
    }
  };

  const narrationSummary = `${text(step.title)}. ${text(step.alienObservation)}. ${text(
    step.explanation
  )} ${text(step.whyHumansDoThis)}`;

  return (
    <div className="space-y-6">
      {/* Module Progress Header & Objectives */}
      <div className="rounded-2xl border border-[rgba(150,190,170,0.16)] bg-[#0B1713] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {module.steps.map((s, idx) => {
              const active = idx === stepIndex;
              const solved = Boolean(state.moduleQuizzes[s.id]?.isCorrect);
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    playClick();
                    setStepIndex(idx);
                  }}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                    active
                      ? 'border-[#35D6A0] bg-[#35D6A0]/15 text-[#F1F7F3]'
                      : solved
                      ? 'border-[#35D6A0]/40 bg-[#10221B] text-[#83E8C0]'
                      : 'border-[rgba(150,190,170,0.16)] bg-[#07110E] text-[#9CAFA5]'
                  )}
                >
                  {solved && <CheckCircle size={13} weight="fill" className="text-[#35D6A0]" />}
                  <span>
                    {num(idx + 1)}. {text(s.title)}
                  </span>
                </button>
              );
            })}
          </div>
          <NarrationButton content={narrationSummary} />
        </div>

        <ProgressIndicator
          size="sm"
          value={((stepIndex + (stepPassed ? 1 : 0)) / module.steps.length) * 100}
          label={`MODULE ${module.number} PROGRESS`}
          valueLabel={`${num(stepIndex + 1)} / ${num(module.steps.length)}`}
        />
      </div>

      {/* Main Lesson Card */}
      <motion.article
        key={step.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="rounded-3xl border border-[rgba(150,190,170,0.16)] bg-[#0B1713] p-5 sm:p-7 space-y-6"
      >
        {/* 1. Alien Observation */}
        <div className="rounded-2xl border border-[#35D6A0]/30 bg-[#10221B]/80 p-4 sm:p-5 space-y-1.5">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#35D6A0]">
            <Eye size={16} weight="duotone" aria-hidden="true" />
            <span>{text(UI_COPY.learning.alienObservation)}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-semibold text-[#F1F7F3]">{text(step.title)}</h2>
          <p className="text-sm sm:text-base text-[#83E8C0] leading-relaxed italic">
            “{text(step.alienObservation)}”
          </p>
        </div>

        {/* 2. Interactive Visual Representation */}
        <LessonVisuals visualType={step.visualType} />

        {/* 3 & 4. Basic Explanation & Why Humans Do This */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-[rgba(150,190,170,0.14)] bg-[#07110E]/80 p-4 sm:p-5 space-y-2">
            <p className="font-mono text-xs uppercase tracking-wider text-[#83E8C0]">
              {text(UI_COPY.learning.buscodeExplanation)}
            </p>
            <p className="text-sm sm:text-base text-[#F1F7F3] leading-relaxed">
              {text(step.explanation)}
            </p>
          </div>

          <div className="rounded-2xl border border-[#35D6A0]/25 bg-[#10221B]/60 p-4 sm:p-5 space-y-2">
            <p className="font-mono text-xs uppercase tracking-wider text-[#35D6A0]">
              {text(UI_COPY.learning.whyHumansDoThis)}
            </p>
            <p className="text-sm sm:text-base text-[#F1F7F3]/95 leading-relaxed">
              {text(step.whyHumansDoThis)}
            </p>
          </div>
        </div>

        {/* Zero-Knowledge Grounding Emphasized When Requested */}
        {(state.initialKnowledge === 'zero' || state.initialKnowledge === 'basic') && (
          <div
            className={cn(
              'rounded-2xl border p-4 flex items-start gap-3',
              state.initialKnowledge === 'zero'
                ? 'border-[#35D6A0]/45 bg-[#35D6A0]/10'
                : 'border-[rgba(150,190,170,0.14)] bg-[#07110E]/60'
            )}
          >
            <Lightbulb
              size={18}
              weight="duotone"
              className="text-[#35D6A0] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-0.5 text-xs sm:text-sm">
              <p className="font-mono uppercase text-[11px] text-[#35D6A0]">
                {text(UI_COPY.learning.zeroKnowledgeHighlight)}
              </p>
              <p className="text-[#F1F7F3]/90 leading-relaxed">{text(step.zeroKnowledgeNote)}</p>
            </div>
          </div>
        )}

        {/* 5, 6 & 7. Real-World Scenario & Decision Knowledge Check */}
        <div className="rounded-2xl border border-[rgba(150,190,170,0.18)] bg-[#07110E] p-4 sm:p-6 space-y-4">
          <div className="space-y-1.5">
            <p className="font-mono text-xs uppercase tracking-wider text-[#83E8C0]">
              {text(UI_COPY.learning.scenarioLabel)} / {text(UI_COPY.learning.knowledgeCheck)}
            </p>
            <p className="text-sm text-[#9CAFA5]">{text(step.scenarioPrompt)}</p>
            <h3 className="text-base sm:text-lg font-semibold text-[#F1F7F3] pt-1">
              {text(step.question)}
            </h3>
          </div>

          <div className="space-y-2.5">
            {step.options.map((option) => {
              const isChosen = selectedOptionId === option.id;
              const isRight = isChosen && option.isCorrect;
              const isWrong = isChosen && !option.isCorrect;

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleChooseOption(option.id, option.isCorrect)}
                  aria-pressed={isChosen}
                  className={cn(
                    'w-full text-left rounded-xl border p-3.5 sm:p-4 text-sm transition-all cursor-pointer flex items-start justify-between gap-3',
                    isRight
                      ? 'border-[#35D6A0] bg-[#35D6A0]/15 text-[#F1F7F3]'
                      : isWrong
                      ? 'border-[#E57A6D]/70 bg-[#E57A6D]/12 text-[#F1F7F3]'
                      : 'border-[rgba(150,190,170,0.16)] bg-[#0B1713] text-[#F1F7F3]/90 hover:border-[#35D6A0]/45 hover:bg-[#10221B]'
                  )}
                >
                  <span className="leading-relaxed">{text(option.label)}</span>
                  {isRight && (
                    <CheckCircle size={18} weight="fill" className="text-[#35D6A0] shrink-0 mt-0.5" />
                  )}
                  {isWrong && (
                    <WarningCircle
                      size={18}
                      weight="fill"
                      className="text-[#E57A6D] shrink-0 mt-0.5"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {selectedOption && (
            <div
              role="status"
              className={cn(
                'rounded-xl border p-4 space-y-1.5 text-sm',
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
                    <span className="text-[#E57A6D]">{text(UI_COPY.learning.tryAnotherBadge)}</span>
                  </>
                )}
              </div>
              <p className="leading-relaxed text-[#F1F7F3]/95">{text(selectedOption.feedback)}</p>
            </div>
          )}
        </div>

        {/* Footer Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[rgba(150,190,170,0.12)]">
          <Button
            variant="secondary"
            onClick={() => {
              playClick();
              setStepIndex((i) => Math.max(0, i - 1));
            }}
            disabled={stepIndex === 0}
          >
            <CaretLeft size={16} aria-hidden="true" />
            {text(UI_COPY.common.previous)}
          </Button>

          <div className="flex items-center gap-3">
            {isModuleCompleted && stepIndex === module.steps.length - 1 && (
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#35D6A0]">
                <Sparkle size={14} weight="fill" aria-hidden="true" />
                {text(UI_COPY.learning.moduleCompleteTitle)}
              </span>
            )}
            <Button onClick={handleNextStep} disabled={!stepPassed}>
              {stepIndex < module.steps.length - 1 ? text(UI_COPY.common.next) : nextCtaLabel}
              <ArrowRight size={16} weight="bold" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
