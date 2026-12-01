import { SpeakerHigh, StopCircle } from '@phosphor-icons/react';
import { UI_COPY } from '@/data/translations';
import { useBuscode } from '@/features/progress/BuscodeContext';
import { useLanguage } from '@/hooks/useLanguage';
import { useSound } from '@/hooks/useSound';
import { cn } from '@/lib/utils';

interface NarrationButtonProps {
  content: string;
  className?: string;
}

export function NarrationButton({ content, className }: NarrationButtonProps) {
  const { state } = useBuscode();
  const { text } = useLanguage();
  const { isSpeaking, speechSupported, speak } = useSound(state.sound, state.language);

  if (!speechSupported) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={() => speak(content)}
      aria-label={isSpeaking ? text(UI_COPY.common.stopNarration) : text(UI_COPY.common.listen)}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer',
        isSpeaking
          ? 'border-[#35D6A0]/60 bg-[#35D6A0]/15 text-[#83E8C0]'
          : 'border-[rgba(150,190,170,0.16)] bg-[#10221B] text-[#9CAFA5] hover:text-[#F1F7F3] hover:border-[#35D6A0]/40',
        className
      )}
    >
      {isSpeaking ? (
        <StopCircle size={15} weight="fill" aria-hidden="true" />
      ) : (
        <SpeakerHigh size={15} weight="duotone" aria-hidden="true" />
      )}
      <span>{isSpeaking ? text(UI_COPY.common.stopNarration) : text(UI_COPY.common.listen)}</span>
    </button>
  );
}
