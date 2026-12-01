import { Translate } from '@phosphor-icons/react';
import { useBuscode } from '@/features/progress/BuscodeContext';
import { useSound } from '@/hooks/useSound';
import { cn } from '@/lib/utils';

interface LanguageSwitcherProps {
  compact?: boolean;
  className?: string;
}

export function LanguageSwitcher({ compact = false, className }: LanguageSwitcherProps) {
  const { state, setLanguage } = useBuscode();
  const { playClick } = useSound(state.sound, state.language);

  const handleSelect = (lang: 'en' | 'bn') => {
    if (state.language === lang) return;
    playClick();
    setLanguage(lang);
  };

  return (
    <div
      role="group"
      aria-label="Language selection"
      className={cn(
        'inline-flex items-center rounded-xl border border-[rgba(150,190,170,0.16)] bg-[#0B1713] p-0.5',
        className
      )}
    >
      {!compact && (
        <span className="px-2 text-[#9CAFA5]" aria-hidden="true">
          <Translate size={14} weight="duotone" />
        </span>
      )}
      <button
        type="button"
        onClick={() => handleSelect('en')}
        aria-pressed={state.language === 'en'}
        className={cn(
          'rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer',
          state.language === 'en'
            ? 'bg-[#35D6A0] text-[#07110E] font-semibold'
            : 'text-[#9CAFA5] hover:text-[#F1F7F3]'
        )}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => handleSelect('bn')}
        aria-pressed={state.language === 'bn'}
        className={cn(
          'rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer',
          state.language === 'bn'
            ? 'bg-[#35D6A0] text-[#07110E] font-semibold'
            : 'text-[#9CAFA5] hover:text-[#F1F7F3]'
        )}
      >
        বাংলা
      </button>
    </div>
  );
}
