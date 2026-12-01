import {
  ArrowCounterClockwise,
  BookOpenText,
  CheckCircle,
  Lock,
  Medal,
  Sparkle,
  WarningCircle,
} from '@phosphor-icons/react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import alienGuideImg from '@/assets/images/alien-guide.webp';
import culturalCenterImg from '@/assets/images/cultural-center.webp';
import { Button } from '@/components/common/Button';
import { ProgressIndicator } from '@/components/common/ProgressIndicator';
import { SectionHeading } from '@/components/common/SectionHeading';
import { FINAL_MISSION_QUESTIONS } from '@/data/questions';
import { UI_COPY } from '@/data/translations';
import { useLanguage } from '@/hooks/useLanguage';
import { useProgress } from '@/hooks/useProgress';
import { cn } from '@/lib/utils';

export function MissionReportPage() {
  const navigate = useNavigate();
  const { text, num, language } = useLanguage();
  const { state, report, resetFinalMission } = useProgress();
  const [showReview, setShowReview] = useState(false);

  const missionDone = state.finalMission.completed && report.completionPercentage >= 75;

  const handleReplayMission = () => {
    resetFinalMission();
    navigate('/final-mission');
  };

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="MISSION TELEMETRY // KNOWLEDGE REPORT"
        title={
          missionDone
            ? text(UI_COPY.report.completedHeadline)
            : text(UI_COPY.report.inProgressHeadline)
        }
        subtitle={
          missionDone
            ? text(UI_COPY.report.completedMessage)
            : text(UI_COPY.report.inProgressMessage)
        }
        narrationText={
          missionDone
            ? `${text(UI_COPY.report.completedHeadline)} ${text(
                UI_COPY.report.completedMessage
              )}`
            : `${text(UI_COPY.report.inProgressHeadline)} ${text(
                UI_COPY.report.inProgressMessage
              )}`
        }
      />

      {/* Cinematic Completion Banner */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="rounded-3xl border border-[#35D6A0]/35 bg-[#0B1713] overflow-hidden grid grid-cols-1 lg:grid-cols-12 emerald-glow"
      >
        <div className="lg:col-span-5 relative min-h-[220px]">
          <img
            src={culturalCenterImg}
            alt="Cultural Discovery Center pavilion representing completion of the alien onboarding journey"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#07110E] via-[#07110E]/30 to-transparent"
          />
          <div className="absolute bottom-4 left-4 flex items-center gap-3">
            <img
              src={alienGuideImg}
              alt="Alien explorer portrait"
              className="h-12 w-12 rounded-xl object-cover border border-[#35D6A0]/60"
            />
            <div className="rounded-xl bg-[#07110E]/85 border border-[rgba(150,190,170,0.2)] px-3 py-1.5">
              <p className="font-mono text-[10px] text-[#35D6A0]">{report.knowledgeLevelCode}</p>
              <p className="text-xs font-semibold text-[#F1F7F3]">
                {text(report.knowledgeLevelTitle)}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 p-5 sm:p-7 space-y-5 flex flex-col justify-between">
          <ProgressIndicator
            value={report.completionPercentage}
            label={text(UI_COPY.dashboard.completionLabel)}
            valueLabel={`${num(report.completionPercentage)}%`}
          />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl border border-[rgba(150,190,170,0.14)] bg-[#10221B]/75 p-3">
              <p className="text-[11px] text-[#9CAFA5]">
                {language === 'bn' ? 'মডিউল কুইজ' : 'Module Checks'}
              </p>
              <p className="font-mono text-lg font-semibold text-[#F1F7F3] mt-0.5 tabular-nums">
                {Object.keys(state.moduleQuizzes).length > 0
                  ? `${num(report.moduleQuizAccuracy)}%`
                  : '—'}
              </p>
            </div>
            <div className="rounded-xl border border-[rgba(150,190,170,0.14)] bg-[#10221B]/75 p-3">
              <p className="text-[11px] text-[#9CAFA5]">{text(UI_COPY.nav.journeySimulator)}</p>
              <p className="font-mono text-lg font-semibold text-[#83E8C0] mt-0.5 tabular-nums">
                {state.simulator.completed || Object.keys(state.simulator.decisions).length > 0
                  ? `${num(report.simulatorAccuracy)}%`
                  : '—'}
              </p>
            </div>
            <div className="rounded-xl border border-[rgba(150,190,170,0.14)] bg-[#10221B]/75 p-3">
              <p className="text-[11px] text-[#9CAFA5]">{text(UI_COPY.nav.humanBehavior)}</p>
              <p className="font-mono text-lg font-semibold text-[#F1F7F3] mt-0.5 tabular-nums">
                {num(state.behavior.completedScenarioIds.length)} / {num(5)}
              </p>
            </div>
            <div className="rounded-xl border border-[rgba(150,190,170,0.14)] bg-[#10221B]/75 p-3">
              <p className="text-[11px] text-[#9CAFA5]">{text(UI_COPY.nav.finalMission)}</p>
              <p className="font-mono text-lg font-semibold text-[#35D6A0] mt-0.5 tabular-nums">
                {state.finalMission.completed ? `${num(report.finalMissionScore)}%` : '—'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button onClick={handleReplayMission}>
              <ArrowCounterClockwise size={16} aria-hidden="true" />
              {text(UI_COPY.finalMission.retakeMission)}
            </Button>

            {state.finalMission.completed && (
              <Button variant="outline" onClick={() => setShowReview((s) => !s)}>
                {text(UI_COPY.report.reviewIncorrectTitle)}
              </Button>
            )}

            <Link to="/learn/transportation">
              <Button variant="secondary">
                <BookOpenText size={16} aria-hidden="true" />
                {text(UI_COPY.nav.learnBasics)}
              </Button>
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Expandable Final Mission Decision Breakdown */}
      {showReview && state.finalMission.completed && (
        <section className="rounded-2xl border border-[rgba(150,190,170,0.18)] bg-[#0B1713] p-5 sm:p-6 space-y-4">
          <h2 className="text-lg font-semibold text-[#F1F7F3]">
            {text(UI_COPY.report.reviewIncorrectTitle)}
          </h2>
          <div className="space-y-3">
            {FINAL_MISSION_QUESTIONS.map((q) => {
              const ans = state.finalMission.answers[q.id];
              const chosenOpt = q.options.find((o) => o.id === ans?.selectedOptionId);
              const rightOpt = q.options.find((o) => o.isCorrect)!;
              const isOk = Boolean(ans?.isCorrect);
              return (
                <div
                  key={q.id}
                  className={cn(
                    'rounded-xl border p-4 space-y-2',
                    isOk
                      ? 'border-[#35D6A0]/30 bg-[#10221B]/50'
                      : 'border-[#E57A6D]/45 bg-[#E57A6D]/8'
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#83E8C0]">
                      {text(q.stageLabel)}
                    </span>
                    <span
                      className={cn(
                        'inline-flex items-center gap-1 font-mono text-xs',
                        isOk ? 'text-[#35D6A0]' : 'text-[#E57A6D]'
                      )}
                    >
                      {isOk ? (
                        <>
                          <CheckCircle size={14} weight="fill" /> PASS
                        </>
                      ) : (
                        <>
                          <WarningCircle size={14} weight="fill" /> REVIEW
                        </>
                      )}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[#F1F7F3]">{text(q.question)}</p>
                  {chosenOpt && (
                    <p className="text-xs text-[#9CAFA5]">
                      {language === 'bn' ? 'আপনার উত্তর:' : 'Your choice:'} {text(chosenOpt.label)}
                    </p>
                  )}
                  {!isOk && (
                    <p className="text-xs text-[#83E8C0]">
                      {language === 'bn' ? 'সঠিক পদক্ষেপ:' : 'Recommended:'}{' '}
                      {text(rightOpt.label)}
                    </p>
                  )}
                  <p className="text-xs text-[#9CAFA5] leading-relaxed">
                    {text(rightOpt.explanation)}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Learning Achievements */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Medal size={20} weight="duotone" className="text-[#35D6A0]" aria-hidden="true" />
          <h2 className="text-lg sm:text-xl font-semibold text-[#F1F7F3]">
            {text(UI_COPY.report.achievementsTitle)}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {report.achievements.map((badge) => (
            <div
              key={badge.id}
              className={cn(
                'rounded-2xl border p-4 space-y-2 transition-colors',
                badge.unlocked
                  ? 'border-[#35D6A0]/40 bg-[#10221B]/80'
                  : 'border-[rgba(150,190,170,0.12)] bg-[#0B1713]/70 opacity-75'
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[#F1F7F3]">{text(badge.title)}</span>
                {badge.unlocked ? (
                  <Sparkle size={16} weight="fill" className="text-[#35D6A0] shrink-0" />
                ) : (
                  <Lock size={15} weight="duotone" className="text-[#9CAFA5] shrink-0" />
                )}
              </div>
              <p className="text-xs text-[#9CAFA5] leading-relaxed">{text(badge.description)}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
