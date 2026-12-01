import { NarrationButton } from '@/components/common/NarrationButton';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  narrationText?: string;
  className?: string;
  actions?: React.ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  narrationText,
  className,
  actions,
}: SectionHeadingProps) {
  return (
    <div className={cn('flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between', className)}>
      <div className="space-y-1.5 max-w-3xl">
        {eyebrow && (
          <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#35D6A0]">
            {eyebrow}
          </p>
        )}
        <h1 className="text-2xl sm:text-3xl lg:text-[2rem] font-semibold tracking-tight text-[#F1F7F3] leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm sm:text-base text-[#9CAFA5] leading-relaxed">{subtitle}</p>
        )}
      </div>
      {(narrationText || actions) && (
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {narrationText && <NarrationButton content={narrationText} />}
          {actions}
        </div>
      )}
    </div>
  );
}
