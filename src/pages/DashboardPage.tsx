import {
  ArrowRight,
  BookOpenText,
  Bus,
  Compass,
  FlagCheckered,
  Path,
  Sparkle,
  UsersThree,
} from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import alienGuideImg from '@/assets/images/alien-guide.webp';
import busStopImg from '@/assets/images/dhaka-bus-stop.webp';
import { Button } from '@/components/common/Button';
import { MissionCard, type MissionStatus } from '@/components/common/MissionCard';
import { ProgressIndicator } from '@/components/common/ProgressIndicator';
import { SectionHeading } from '@/components/common/SectionHeading';
import { UI_COPY } from '@/data/translations';
import { useLanguage } from '@/hooks/useLanguage';
import { useProgress } from '@/hooks/useProgress';
import { getRecommendedNextRoute } from '@/lib/scoring';

export function DashboardPage() {
  const { text, num } = useLanguage();
  const { state, report } = useProgress();
  const recommended = getRecommendedNextRoute(state);

  const stage1Done = state.completedModules.includes('transportation');
  const stage2Done = state.completedModules.includes('bus-system');
  const stage3Done = state.completedModules.includes('journey') && state.simulator.completed;
  const stage4Done = state.behavior.completedScenarioIds.length >= 5;
  const stage5Done = state.finalMission.completed;

  const getStageStatus = (
    done: boolean,
    targetPath: string,
    isFinalStage = false
  ): MissionStatus => {
    if (done) return 'completed';
    if (recommended.path === targetPath) return 'recommended';
    if (isFinalStage && (!stage1Done || !stage2Done || !stage4Done)) return 'advisory';
    return 'available';
  };

  const stageCards = [
    {
      stageNumber: '01',
      title: {
        en: 'Understanding Transportation',
        bn: 'পরিবহন ব্যবস্থা বোঝা',
      },
      description: {
        en: 'Learn why humans move between locations, what vehicles and passengers are, and why Dhaka relies on shared buses.',
        bn: 'মানুষ কেন যাতায়াত করে, যানবাহন ও যাত্রী কী এবং ঢাকায় কেন যৌথ বাস ব্যবস্থা প্রচলিত তা জানুন।',
      },
      durationMinutes: 4,
      status: getStageStatus(stage1Done, '/learn/transportation'),
      to: '/learn/transportation',
      icon: <BookOpenText size={21} weight="duotone" />,
      progressText: stage1Done ? '3/3' : `${num(state.moduleStepProgress.transportation)}/3`,
    },
    {
      stageNumber: '02',
      title: {
        en: 'Recognizing the Bus System',
        bn: 'বাস ব্যবস্থা ও অংশ চেনা',
      },
      description: {
        en: 'Explore an interactive Dhaka bus & stop diagram to understand signs, fares, conductor, driver, boarding, and exiting.',
        bn: 'ইন্টারঅ্যাক্টিভ চিত্রে বাস, স্টপ, গন্তব্য বোর্ড, ভাড়া, কন্ডাক্টর ও চালকের ভূমিকা চিনুন।',
      },
      durationMinutes: 5,
      status: getStageStatus(stage2Done, '/learn/bus-system'),
      to: '/learn/bus-system',
      icon: <Bus size={21} weight="duotone" />,
      progressText: `${num(state.exploredBusParts.length)}/10`,
    },
    {
      stageNumber: '03',
      title: {
        en: 'Learning the Journey',
        bn: 'সম্পূর্ণ যাত্রার ধাপ শেখা',
      },
      description: {
        en: 'Follow the nine-step bus travel sequence and practice choosing buses, paying fares, and exiting inside the Simulator.',
        bn: 'বাস যাত্রার ৯টি ধাপ শিখে সিমুলেটরে সঠিক বাস নির্বাচন, ভাড়া দেওয়া ও নামার অনুশীলন করুন।',
      },
      durationMinutes: 6,
      status: getStageStatus(
        stage3Done,
        !state.completedModules.includes('journey') ? '/learn/journey' : '/simulator'
      ),
      to: !state.completedModules.includes('journey') ? '/learn/journey' : '/simulator',
      icon: <Path size={21} weight="duotone" />,
      progressText: state.simulator.completed ? text(UI_COPY.common.completed) : undefined,
    },
    {
      stageNumber: '04',
      title: {
        en: 'Decoding Human Behavior',
        bn: 'মানবিক আচরণ ডিকোড করা',
      },
      description: {
        en: 'Uncover why strangers offer seats, wait in queues, share tight space politely, and communicate respectfully.',
        bn: 'কেন অপরিচিত মানুষ আসন ছাড়েন, লাইনে দাঁড়ান, জায়গা ভাগ করেন ও ভদ্রভাবে কথা বলেন তা বুঝুন।',
      },
      durationMinutes: 5,
      status: getStageStatus(stage4Done, '/behavior'),
      to: '/behavior',
      icon: <UsersThree size={21} weight="duotone" />,
      progressText: `${num(state.behavior.completedScenarioIds.length)}/5`,
    },
    {
      stageNumber: '05',
      title: {
        en: 'Independent Mission',
        bn: 'স্বাধীন চূড়ান্ত মিশন',
      },
      description: {
        en: 'Navigate from Dhaka Arrival Zone to the Cultural Discovery Center unassisted to earn your Earth Transit clearance.',
        bn: 'সাহায্য ছাড়াই ঢাকা অ্যারাইভাল জোন থেকে কালচারাল ডিসকভারি সেন্টারে পৌঁছে পূর্ণ মূল্যায়ন সম্পন্ন করুন।',
      },
      durationMinutes: 6,
      status: getStageStatus(stage5Done, '/final-mission', true),
      to: '/final-mission',
      icon: <FlagCheckered size={21} weight="duotone" />,
      progressText: state.finalMission.completed ? `${num(state.finalMission.score)}%` : undefined,
    },
  ];

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow={text(UI_COPY.brand.protocolTag)}
        title={text(UI_COPY.dashboard.welcome)}
        subtitle={text(UI_COPY.dashboard.subtitle)}
        narrationText={`${text(UI_COPY.dashboard.welcome)} ${text(
          UI_COPY.dashboard.subtitle
        )} ${text(UI_COPY.dashboard.nextRecommendedLabel)}: ${text(recommended.label)}`}
      />

      {!state.briefingAccepted && (
        <div className="rounded-2xl border border-[#35D6A0]/35 bg-[#10221B]/80 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-[#83E8C0]">
              {text(UI_COPY.dashboard.briefingBannerTitle)}
            </p>
            <p className="text-xs sm:text-sm text-[#9CAFA5]">
              {text(UI_COPY.dashboard.briefingBannerBody)}
            </p>
          </div>
          <Link to="/briefing" className="shrink-0">
            <Button size="sm" variant="outline">
              {text(UI_COPY.nav.briefing)}
              <ArrowRight size={14} aria-hidden="true" />
            </Button>
          </Link>
        </div>
      )}

      {/* Telemetry & Recommended Activity Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-2xl border border-[rgba(150,190,170,0.16)] bg-[#0B1713] p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <img
                src={alienGuideImg}
                alt="Explorer avatar"
                className="h-12 w-12 rounded-xl object-cover border border-[#35D6A0]/40 shrink-0"
              />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#35D6A0]">
                  {report.knowledgeLevelCode}
                </p>
                <p className="text-base sm:text-lg font-semibold text-[#F1F7F3]">
                  {text(report.knowledgeLevelTitle)}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-mono text-2xl font-semibold text-[#35D6A0] tabular-nums">
                {num(report.completionPercentage)}%
              </p>
              <p className="text-[11px] text-[#9CAFA5]">{text(UI_COPY.dashboard.completionLabel)}</p>
            </div>
          </div>

          <ProgressIndicator
            value={report.completionPercentage}
            label={text(UI_COPY.dashboard.currentStageLabel)}
            valueLabel={text(recommended.label)}
          />

          <div className="grid grid-cols-3 gap-3 pt-1">
            <div className="rounded-xl border border-[rgba(150,190,170,0.12)] bg-[#10221B]/65 p-3">
              <p className="text-[11px] text-[#9CAFA5]">
                {text(UI_COPY.dashboard.completedLessonsLabel)}
              </p>
              <p className="font-mono text-lg font-semibold text-[#F1F7F3] mt-0.5 tabular-nums">
                {num(report.completedStagesCount)} / {num(report.totalStagesCount)}
              </p>
            </div>
            <div className="rounded-xl border border-[rgba(150,190,170,0.12)] bg-[#10221B]/65 p-3">
              <p className="text-[11px] text-[#9CAFA5]">{text(UI_COPY.nav.journeySimulator)}</p>
              <p className="font-mono text-lg font-semibold text-[#83E8C0] mt-0.5 tabular-nums">
                {state.simulator.completed ? `${num(report.simulatorAccuracy)}%` : '—'}
              </p>
            </div>
            <div className="rounded-xl border border-[rgba(150,190,170,0.12)] bg-[#10221B]/65 p-3">
              <p className="text-[11px] text-[#9CAFA5]">{text(UI_COPY.nav.humanBehavior)}</p>
              <p className="font-mono text-lg font-semibold text-[#F1F7F3] mt-0.5 tabular-nums">
                {num(state.behavior.completedScenarioIds.length)} / {num(5)}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#35D6A0]/35 bg-gradient-to-br from-[#10221B] via-[#0B1713] to-[#07110E] p-5 sm:p-6 flex flex-col justify-between gap-5 emerald-glow">
          <div className="space-y-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#35D6A0]/40 bg-[#35D6A0]/15 px-3 py-1 font-mono text-[11px] text-[#83E8C0]">
              <Sparkle size={12} weight="fill" aria-hidden="true" />
              {text(UI_COPY.dashboard.nextRecommendedLabel)}
            </span>
            <h2 className="text-xl font-semibold text-[#F1F7F3]">{text(recommended.label)}</h2>
            <p className="text-sm text-[#9CAFA5] leading-relaxed">
              {text(UI_COPY.dashboard.simulatorHighlightDesc)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link to={recommended.path} className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto">
                {text(UI_COPY.common.continue)}
                <ArrowRight size={16} weight="bold" aria-hidden="true" />
              </Button>
            </Link>
            <Link to="/report" className="w-full sm:w-auto">
              <Button variant="secondary" className="w-full sm:w-auto">
                {text(UI_COPY.nav.myKnowledge)}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Five Progressive Mission Stages */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg sm:text-xl font-semibold text-[#F1F7F3]">
            {text(UI_COPY.dashboard.stagesHeading)}
          </h2>
          <span className="font-mono text-xs text-[#9CAFA5]">
            {num(report.completedStagesCount)} / {num(5)}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {stageCards.map((card, idx) => (
            <MissionCard
              key={card.stageNumber}
              stageNumber={card.stageNumber}
              title={text(card.title)}
              description={text(card.description)}
              durationMinutes={card.durationMinutes}
              status={card.status}
              to={card.to}
              icon={card.icon}
              featured={card.status === 'recommended' || (idx === 0 && !stage1Done)}
              progressText={card.progressText}
            />
          ))}
        </div>
      </section>

      {/* Dedicated Simulator Quick Access Showcase */}
      <section className="rounded-3xl border border-[rgba(150,190,170,0.16)] bg-[#0B1713] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 relative min-h-[200px]">
          <img
            src={busStopImg}
            alt="Stylized Dhaka street bus stop bay with commuters waiting calmly as a green public bus approaches"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0B1713]/90 hidden lg:block"
          />
        </div>
        <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-center gap-4">
          <div className="flex items-center gap-2 font-mono text-xs text-[#35D6A0]">
            <Compass size={16} weight="duotone" aria-hidden="true" />
            <span>DHAKA STREET CORRIDOR SIMULATION</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-semibold text-[#F1F7F3]">
            {text(UI_COPY.dashboard.simulatorHighlightTitle)}
          </h2>
          <p className="text-sm text-[#9CAFA5] leading-relaxed">
            {text(UI_COPY.dashboard.simulatorHighlightDesc)}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/simulator">
              <Button variant="outline">
                {text(UI_COPY.nav.journeySimulator)}
                <ArrowRight size={15} weight="bold" aria-hidden="true" />
              </Button>
            </Link>
            <Link to="/learn/journey">
              <Button variant="ghost">{text(UI_COPY.nav.learnJourney)}</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
