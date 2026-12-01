import { Info } from '@phosphor-icons/react';
import { UI_COPY } from '@/data/translations';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/lib/utils';

export function DisclaimerBanner({ className }: { className?: string }) {
  const { text } = useLanguage();

  return (
    <div
      role="note"
      className={cn(
        'flex items-start gap-2.5 rounded-xl border border-[rgba(150,190,170,0.14)] bg-[#0B1713]/90 px-3.5 py-2.5 text-xs text-[#9CAFA5]',
        className
      )}
    >
      <Info size={16} weight="duotone" className="text-[#83E8C0] shrink-0 mt-0.5" aria-hidden="true" />
      <p className="leading-relaxed">{text(UI_COPY.common.fictionalDisclaimer)}</p>
    </div>
  );
}
