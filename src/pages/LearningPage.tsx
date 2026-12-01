import { CheckCircle } from '@phosphor-icons/react';
import { useNavigate, useParams } from 'react-router-dom';
import { DisclaimerBanner } from '@/components/common/DisclaimerBanner';
import { SectionHeading } from '@/components/common/SectionHeading';
import { LEARNING_MODULES } from '@/data/lessons';
import { UI_COPY } from '@/data/translations';
import { LearningEngine } from '@/features/learning/LearningEngine';
import { useLanguage } from '@/hooks/useLanguage';
import { useProgress } from '@/hooks/useProgress';
import { cn } from '@/lib/utils';
import type { ModuleId } from '@/types';

export function LearningPage() {
  const { stageId } = useParams<{ stageId?: string }>();
  const navigate = useNavigate();
  const { text } = useLanguage();
  const { state } = useProgress();

  const activeId: ModuleId =
    stageId === 'bus-system' || stageId === 'journey' ? stageId : 'transportation';

  const activeModule =
    LEARNING_MODULES.find((m) => m.id === activeId) ?? LEARNING_MODULES[0];

  const handleModuleComplete = () => {
    if (activeId === 'transportation') {
      navigate('/learn/bus-system');
    } else if (activeId === 'bus-system') {
      navigate('/learn/journey');
    } else {
      navigate('/simulator');
    }
  };

  const nextLabel =
    activeId === 'transportation'
      ? text(UI_COPY.nav.understandBus)
      : activeId === 'bus-system'
      ? text(UI_COPY.nav.learnJourney)
      : text(UI_COPY.nav.journeySimulator);

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow={`LEARNING ENGINE // MODULE ${activeModule.number}`}
        title={text(activeModule.title)}
        subtitle={text(activeModule.subtitle)}
      />

      {/* Module Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Learning modules"
        className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
      >
        {LEARNING_MODULES.map((mod) => {
          const isCurrent = mod.id === activeModule.id;
          const isDone = state.completedModules.includes(mod.id);
          return (
            <button
              key={mod.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => navigate(`/learn/${mod.id}`)}
              className={cn(
                'flex items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left transition-all cursor-pointer',
                isCurrent
                  ? 'border-[#35D6A0] bg-[#35D6A0]/12 text-[#F1F7F3]'
                  : 'border-[rgba(150,190,170,0.16)] bg-[#0B1713] text-[#9CAFA5] hover:border-[#35D6A0]/40 hover:text-[#F1F7F3]'
              )}
            >
              <div className="min-w-0">
                <span className="font-mono text-[10px] text-[#35D6A0] block">
                  MODULE {mod.number}
                </span>
                <span className="text-sm font-medium truncate block">{text(mod.title)}</span>
              </div>
              {isDone && (
                <CheckCircle size={17} weight="fill" className="text-[#35D6A0] shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      <DisclaimerBanner />

      <LearningEngine
        module={activeModule}
        onCompleteModule={handleModuleComplete}
        nextCtaLabel={nextLabel}
      />
    </div>
  );
}
