import { ArrowRight, CheckCircle, Clock, Compass, LockOpen, Sparkle } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { UI_COPY } from '@/data/translations';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/lib/utils';

export type MissionStatus = 'completed' | 'recommended' | 'available' | 'advisory';

interface MissionCardProps {
  stageNumber: string;
  title: string;
  description: string;
  durationMinutes: number;
  status: MissionStatus;
  to: string;
  icon: React.ReactNode;
  featured?: boolean;
  progressText?: string;
}

export function MissionCard({
  stageNumber,
  title,
  description,
  durationMinutes,
  status,
  to,
  icon,
  featured = false,
  progressText,
}: MissionCardProps) {
  const { text, num } = useLanguage();

  const statusMeta = {
    completed: {
      label: text(UI_COPY.common.completed),
      badgeClass: 'border-[#35D6A0]/40 bg-[#35D6A0]/15 text-[#83E8C0]',
      ctaLabel: text(UI_COPY.dashboard.reviewAction),
      badgeIcon: <CheckCircle size={13} weight="fill" aria-hidden="true" />,
    },
    recommended: {
      label: text(UI_COPY.common.recommended),
      badgeClass: 'border-[#35D6A0]/60 bg-[#35D6A0]/20 text-[#35D6A0]',
      ctaLabel: text(UI_COPY.dashboard.continueAction),
      badgeIcon: <Sparkle size={13} weight="fill" aria-hidden="true" />,
    },
    available: {
      label: text(UI_COPY.common.available),
      badgeClass: 'border-[rgba(150,190,170,0.22)] bg-[#10221B] text-[#9CAFA5]',
      ctaLabel: text(UI_COPY.dashboard.startAction),
      badgeIcon: <LockOpen size={13} weight="duotone" aria-hidden="true" />,
    },
    advisory: {
      label: text(UI_COPY.common.advisory),
      badgeClass: 'border-[#E5B567]/35 bg-[#E5B567]/12 text-[#E5B567]',
      ctaLabel: text(UI_COPY.dashboard.startAction),
      badgeIcon: <Compass size={13} weight="duotone" aria-hidden="true" />,
    },
  }[status];

  return (
    <Link
      to={to}
      className={cn(
        'group relative flex flex-col justify-between rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#35D6A0]',
        featured
          ? 'border-[#35D6A0]/45 bg-gradient-to-br from-[#10221B] via-[#0B1713] to-[#0B1713] emerald-glow'
          : 'border-[rgba(150,190,170,0.14)] bg-[#0B1713] hover:border-[#35D6A0]/35 hover:bg-[#10221B]/75'
      )}
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={cn(
                'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border',
                status === 'completed' || featured
                  ? 'border-[#35D6A0]/40 bg-[#35D6A0]/15 text-[#83E8C0]'
                  : 'border-[rgba(150,190,170,0.16)] bg-[#10221B] text-[#83E8C0]'
              )}
            >
              {icon}
            </div>
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9CAFA5]">
                STAGE {stageNumber}
              </span>
              <h3 className="text-base sm:text-lg font-semibold text-[#F1F7F3] group-hover:text-[#83E8C0] transition-colors">
                {title}
              </h3>
            </div>
          </div>
          <span
            className={cn(
              'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium shrink-0',
              statusMeta.badgeClass
            )}
          >
            {statusMeta.badgeIcon}
            {statusMeta.label}
          </span>
        </div>

        <p className="text-sm text-[#9CAFA5] leading-relaxed">{description}</p>
      </div>

      <div className="mt-5 pt-3.5 border-t border-[rgba(150,190,170,0.1)] flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-3 text-[#9CAFA5]">
          <span className="inline-flex items-center gap-1 font-mono">
            <Clock size={13} weight="duotone" aria-hidden="true" />
            {num(durationMinutes)}m
          </span>
          {progressText && <span className="font-mono text-[#83E8C0]">{progressText}</span>}
        </div>
        <span className="inline-flex items-center gap-1.5 font-medium text-[#35D6A0] group-hover:translate-x-0.5 transition-transform">
          {statusMeta.ctaLabel}
          <ArrowRight size={14} weight="bold" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
