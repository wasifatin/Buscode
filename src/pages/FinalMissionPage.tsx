import {
  ArrowCounterClockwise,
  ArrowRight,
  CheckCircle,
  FlagCheckered,
  ShieldCheck,
  Sparkle,
  WarningCircle,
} from '@phosphor-icons/react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import culturalCenterImg from '@/assets/images/cultural-center.webp';
import { Button } from '@/components/common/Button';
import { DisclaimerBanner } from '@/components/common/DisclaimerBanner';
import { ProgressIndicator } from '@/components/common/ProgressIndicator';
import { SectionHeading } from '@/components/common/SectionHeading';
import {
  FINAL_MISSION_DESTINATION,
  FINAL_MISSION_ORIGIN,
  FINAL_MISSION_QUESTIONS,
} from '@/data/questions';
import { UI_COPY } from '@/data/translations';
import { useLanguage } from '@/hooks/useLanguage';
import { useProgress } from '@/hooks/useProgress';
import { useSound } from '@/hooks/useSound';
import { cn } from '@/lib/utils';
import type { FinalMissionAnswerRecord } from '@/types';

export function FinalMissionPage() {
  const { text, num, language } = useLanguage();
  const { state, submitFinalMission, resetFinalMission } = useProgress();
  const { playClick, playComplete, playError } = useSound(state.sound, state.language);

  const [stepIdx, setStepIdx] = useState(0);
  const [draftAnswers, setDraftAnswers] = useState<Record<string, FinalMissionAnswerRecord>>(
    () => (state.finalMission.completed ? state.finalMission.answers : {})
  );

  const isEvaluated = state.finalMission.completed;
  const question = FINAL_MISSION_QUESTIONS[stepIdx] ?? FINAL_MISSION_QUESTIONS[0];
  const currentDraft = draftAnswers[question.id];
  const allAnswered = FINAL_MISSION_QUESTIONS.every((q) => Boolean(draftAnswers[q.id]));

  const handleChoose = (optionId: string, isCorrect: boolean) => {
    playClick();
    setDraftAnswers((prev) => ({
      ...prev,
      [question.id]: {
        selectedOptionId: optionId,
        isCorrect,
        conceptTag: question.conceptTag,
      },
    }));
  };

  const handleSubmit = () => {
    const correctCount = FINAL_MISSION_QUESTIONS.filter(
      (q) => draftAnswers[q.id]?.isCorrect
    ).length;
    const score = Math.round((correctCount / FINAL_MISSION_QUESTIONS.length) * 100);
    submitFinalMission(draftAnswers, score);
    if (score >= 70) {
      playComplete();
    } else {
      playError();
    }
  };

  const handleRetry = () => {
    playClick();
    resetFinalMission();
    setDraftAnswers({});
    setStepIdx(0);
  };

  if (isEvaluated) {
    const evaluatedAnswers = state.finalMission.answers;
    const correctItems = FINAL_MISSION_QUESTIONS.filter(
      (q) => evaluatedAnswers[q.id]?.isCorrect
    );
    const incorrectItems = FINAL_MISSION_QUESTIONS.filter(
      (q) => !evaluatedAnswers[q.id]?.isCorrect
    );
    const passed = state.finalMission.score >= 70;

    return (
      <div className="space-y-6">
        <SectionHeading
          eyebrow="FINAL MISSION EVALUATION // STAGE 05"
          title={
            passed
              ? language === 'bn'
                ? 'কালচারাল ডিসকভারি সেন্টারে সফল আগমন'
                : 'Arrival Confirmed: Cultural Discovery Center'
              : language === 'bn'
              ? 'মিশন পর্যালোচনা প্রয়োজন'
              : 'Mission Calibration Incomplete'
          }
          subtitle={
            passed
              ? language === 'bn'
                ? 'আপনি সাহায্য ছাড়াই একটি সম্পূর্ণ ঢাকা বাস যাত্রার মূল সিদ্ধান্তগুলো সফলভাবে সম্পন্ন করেছেন।'
                : 'You navigated the complete unassisted journey from Arrival Zone to Cultural Discovery Center.'
              : language === 'bn'
              ? 'সব ধাপ বুঝতে নিচের ফলাফল দেখে পুনরালোচনা করুন এবং আবার চেষ্টা করুন।'
              : 'Review the missed checkpoints below and retry the independent mission to strengthen readiness.'
          }
        />

        <div className="rounded-3xl border border-[#35D6A0]/35 bg-[#0B1713] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 relative min-h-[210px]">
            <img
              src={culturalCenterImg}
              alt="Dhaka Cultural Discovery Center architectural pavilion illuminated at twilight"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-5 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs',
                  passed
                    ? 'border-[#35D6A0]/50 bg-[#35D6A0]/15 text-[#83E8C0]'
                    : 'border-[#E5B567]/50 bg-[#E5B567]/15 text-[#E5B567]'
                )}
              >
                {passed ? <ShieldCheck size={15} weight="fill" /> : <WarningCircle size={15} />}
                {passed
                  ? language === 'bn'
                    ? 'মিশন সফল'
                    : 'MISSION PASSED'
                  : language === 'bn'
                  ? 'পুনরায় অনুশীলন প্রয়োজন'
                  : 'NEEDS REVISION'}
              </span>
              <span className="font-mono text-2xl font-bold text-[#35D6A0]">
                {num(state.finalMission.score)}%
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[#35D6A0]/30 bg-[#10221B] p-3.5">
                <p className="font-mono text-[11px] text-[#9CAFA5]">
                  {language === 'bn' ? 'সঠিক সিদ্ধান্ত' : 'CORRECT DECISIONS'}
                </p>
                <p className="font-mono text-xl font-semibold text-[#35D6A0] mt-1">
                  {num(correctItems.length)} / {num(FINAL_MISSION_QUESTIONS.length)}
                </p>
              </div>
              <div className="rounded-xl border border-[rgba(150,190,170,0.16)] bg-[#07110E] p-3.5">
                <p className="font-mono text-[11px] text-[#9CAFA5]">
                  {language === 'bn' ? 'ভুল সিদ্ধান্ত' : 'INCORRECT DECISIONS'}
                </p>
                <p className="font-mono text-xl font-semibold text-[#E57A6D] mt-1">
                  {num(incorrectItems.length)} / {num(FINAL_MISSION_QUESTIONS.length)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-[rgba(150,190,170,0.14)] bg-[#07110E]/80 p-3.5 space-y-2">
                <p className="font-mono uppercase text-[#35D6A0]">
                  {text(UI_COPY.report.conceptsLearned)}
                </p>
                {correctItems.length > 0 ? (
                  <ul className="space-y-1 text-[#F1F7F3]/90">
                    {correctItems.map((item) => (
                      <li key={item.id} className="flex items-start gap-1.5">
                        <CheckCircle size={13} weight="fill" className="text-[#35D6A0] shrink-0 mt-0.5" />
                        <span>{text(item.conceptLabel)}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[#9CAFA5]">—</p>
                )}
              </div>

              <div className="rounded-xl border border-[rgba(150,190,170,0.14)] bg-[#07110E]/80 p-3.5 space-y-2">
                <p className="font-mono uppercase text-[#E57A6D]">
                  {text(UI_COPY.report.conceptsRevision)}
                </p>
                {incorrectItems.length > 0 ? (
                  <ul className="space-y-1.5 text-[#F1F7F3]/90">
                    {incorrectItems.map((item) => (
                      <li key={item.id}>
                        <Link
                          to={item.reviewPath}
                          className="text-[#83E8C0] underline underline-offset-2 hover:text-[#35D6A0]"
                        >
                          {text(item.conceptLabel)} →
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[#35D6A0]">
                    {language === 'bn'
                      ? 'সবগুলো ধারণা সঠিকভাবে আয়ত্ত হয়েছে!'
                      : 'All concepts verified with zero errors!'}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link to="/report">
                <Button>
                  <Sparkle size={16} weight="fill" aria-hidden="true" />
                  {text(UI_COPY.finalMission.viewReport)}
                  <ArrowRight size={16} weight="bold" aria-hidden="true" />
                </Button>
              </Link>
              <Button variant="secondary" onClick={handleRetry}>
                <ArrowCounterClockwise size={16} aria-hidden="true" />
                {text(UI_COPY.finalMission.retakeMission)}
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="INDEPENDENT ASSESSMENT // STAGE 05"
        title={text(UI_COPY.finalMission.title)}
        subtitle={text(UI_COPY.finalMission.subtitle)}
      />

      <DisclaimerBanner />

      {/* Route Context Banner */}
      <div className="rounded-2xl border border-[#35D6A0]/30 bg-[#0B1713] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-8 space-y-1">
          <div className="flex items-center gap-2 font-mono text-xs text-[#35D6A0]">
            <FlagCheckered size={16} weight="duotone" aria-hidden="true" />
            <span>UNASSISTED EVALUATION // HINTS DISABLED</span>
          </div>
          <p className="text-sm sm:text-base font-medium text-[#F1F7F3]">
            {text(FINAL_MISSION_ORIGIN)} → {text(FINAL_MISSION_DESTINATION)}
          </p>
        </div>
        <div className="md:col-span-4">
          <ProgressIndicator
            size="sm"
            value={(Object.keys(draftAnswers).length / FINAL_MISSION_QUESTIONS.length) * 100}
            label="CHECKPOINTS ANSWERED"
            valueLabel={`${num(Object.keys(draftAnswers).length)} / ${num(
              FINAL_MISSION_QUESTIONS.length
            )}`}
          />
        </div>
      </div>

      {/* Step Selector Pills */}
      <div className="grid grid-cols-7 gap-1.5">
        {FINAL_MISSION_QUESTIONS.map((item, idx) => {
          const active = idx === stepIdx;
          const answered = Boolean(draftAnswers[item.id]);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                playClick();
                setStepIdx(idx);
              }}
              className={cn(
                'h-9 rounded-lg border font-mono text-xs font-medium transition-colors cursor-pointer',
                active
                  ? 'border-[#35D6A0] bg-[#35D6A0] text-[#07110E] font-bold'
                  : answered
                  ? 'border-[#35D6A0]/45 bg-[#10221B] text-[#83E8C0]'
                  : 'border-[rgba(150,190,170,0.16)] bg-[#0B1713] text-[#9CAFA5]'
              )}
            >
              0{num(item.stepNumber)}
            </button>
          );
        })}
      </div>

      {/* Active Assessment Checkpoint */}
      <motion.section
        key={question.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="rounded-3xl border border-[rgba(150,190,170,0.16)] bg-[#0B1713] p-5 sm:p-7 space-y-5"
      >
        <div className="space-y-1.5">
          <p className="font-mono text-xs uppercase tracking-wider text-[#35D6A0]">
            {text(question.stageLabel)}
          </p>
          <p className="text-sm sm:text-base text-[#9CAFA5] leading-relaxed">
            {text(question.scenario)}
          </p>
          <h2 className="text-lg sm:text-xl font-semibold text-[#F1F7F3] pt-2">
            {text(question.question)}
          </h2>
        </div>

        <div className="space-y-2.5">
          {question.options.map((opt) => {
            const chosen = currentDraft?.selectedOptionId === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleChoose(opt.id, opt.isCorrect)}
                aria-pressed={chosen}
                className={cn(
                  'w-full text-left rounded-xl border p-4 text-sm transition-all cursor-pointer flex items-start justify-between gap-3',
                  chosen
                    ? 'border-[#35D6A0] bg-[#35D6A0]/15 text-[#F1F7F3]'
                    : 'border-[rgba(150,190,170,0.16)] bg-[#07110E] text-[#F1F7F3]/90 hover:border-[#35D6A0]/45 hover:bg-[#10221B]'
                )}
              >
                <span className="leading-relaxed">{text(opt.label)}</span>
                {chosen && (
                  <CheckCircle size={18} weight="fill" className="text-[#35D6A0] shrink-0 mt-0.5" />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[rgba(150,190,170,0.12)]">
          <Button
            variant="secondary"
            onClick={() => {
              playClick();
              setStepIdx((i) => Math.max(0, i - 1));
            }}
            disabled={stepIdx === 0}
          >
            {text(UI_COPY.common.previous)}
          </Button>

          {stepIdx < FINAL_MISSION_QUESTIONS.length - 1 ? (
            <Button
              onClick={() => {
                playClick();
                setStepIdx((i) => Math.min(FINAL_MISSION_QUESTIONS.length - 1, i + 1));
              }}
              disabled={!currentDraft}
            >
              {text(UI_COPY.common.next)}
              <ArrowRight size={16} weight="bold" aria-hidden="true" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={!allAnswered}>
              <FlagCheckered size={17} weight="duotone" aria-hidden="true" />
              {text(UI_COPY.finalMission.submitMission)}
            </Button>
          )}
        </div>
      </motion.section>
    </div>
  );
}
