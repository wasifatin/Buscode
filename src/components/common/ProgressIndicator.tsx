import * as ProgressPrimitive from '@radix-ui/react-progress';
import { cn } from '@/lib/utils';

interface ProgressIndicatorProps {
  value: number;
  label?: string;
  valueLabel?: string;
  className?: string;
  size?: 'sm' | 'md';
}

export function ProgressIndicator({
  value,
  label,
  valueLabel,
  className,
  size = 'md',
}: ProgressIndicatorProps) {
  const clamped = Math.min(100, Math.max(0, Math.round(value)));

  return (
    <div className={cn('w-full space-y-2', className)}>
      {(label || valueLabel) && (
        <div className="flex items-center justify-between gap-2 text-xs">
          {label ? <span className="text-[#9CAFA5] font-medium">{label}</span> : <span />}
          {valueLabel && (
            <span className="font-mono text-[#83E8C0] tabular-nums">{valueLabel}</span>
          )}
        </div>
      )}
      <ProgressPrimitive.Root
        value={clamped}
        className={cn(
          'relative w-full overflow-hidden rounded-full bg-[#152C23] border border-[rgba(150,190,170,0.14)]',
          size === 'sm' ? 'h-2' : 'h-2.5'
        )}
      >
        <ProgressPrimitive.Indicator
          className="h-full w-full rounded-full bg-gradient-to-r from-[#35D6A0] to-[#83E8C0] transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${100 - clamped}%)` }}
        />
      </ProgressPrimitive.Root>
    </div>
  );
}
