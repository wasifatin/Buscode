import { GearSix, SpeakerHigh, SpeakerSlash } from '@phosphor-icons/react';
import { Link, useLocation } from 'react-router-dom';
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher';
import { PRIMARY_NAV_ITEMS, SETTINGS_NAV_ITEM } from '@/components/layout/navigation';
import { UI_COPY } from '@/data/translations';
import { useLanguage } from '@/hooks/useLanguage';
import { useBuscode } from '@/features/progress/BuscodeContext';
import { useSound } from '@/hooks/useSound';

export function Topbar() {
  const { pathname } = useLocation();
  const { state, updateSound } = useBuscode();
  const { text } = useLanguage();
  const { playClick } = useSound(state.sound, state.language);

  const currentNav =
    [...PRIMARY_NAV_ITEMS, SETTINGS_NAV_ITEM].find((item) => pathname.startsWith(item.to)) ??
    PRIMARY_NAV_ITEMS[0];

  const toggleAudio = () => {
    const nextMuted = state.sound.effectsEnabled || state.sound.ambienceEnabled;
    updateSound({
      effectsEnabled: !nextMuted,
      ambienceEnabled: false,
    });
  };

  const audioActive = state.sound.effectsEnabled || state.sound.ambienceEnabled;

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-[rgba(150,190,170,0.14)] bg-[#07110E]/88 backdrop-blur-md px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3 min-w-0">
        <Link
          to="/dashboard"
          onClick={playClick}
          className="md:hidden flex items-center gap-2 shrink-0"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#35D6A0]/40 bg-[#10221B] text-[#35D6A0]">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
              <rect x="4" y="5" width="16" height="12" rx="3" stroke="currentColor" strokeWidth="1.8" />
              <path d="M7 10H17" stroke="#83E8C0" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="8" cy="14" r="1.2" fill="currentColor" />
              <circle cx="16" cy="14" r="1.2" fill="currentColor" />
            </svg>
          </span>
          <span className="text-sm font-semibold tracking-wider text-[#F1F7F3]">
            {text(UI_COPY.brand.name)}
          </span>
        </Link>

        <div className="hidden sm:flex items-center gap-2.5 min-w-0">
          <span className="h-2 w-2 rounded-full bg-[#35D6A0] animate-beacon-pulse shrink-0" />
          <span className="font-mono text-xs text-[#9CAFA5] truncate">
            {text(UI_COPY.brand.protocolTag)}
          </span>
          <span className="text-[#9CAFA5]/40" aria-hidden="true">
            /
          </span>
          <span className="text-sm font-medium text-[#F1F7F3] truncate">
            {text(currentNav.label)}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        <LanguageSwitcher compact />

        <button
          type="button"
          onClick={toggleAudio}
          aria-label={audioActive ? text(UI_COPY.common.soundOn) : text(UI_COPY.common.soundOff)}
          title={audioActive ? text(UI_COPY.common.soundOn) : text(UI_COPY.common.soundOff)}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-[rgba(150,190,170,0.16)] bg-[#0B1713] text-[#9CAFA5] hover:text-[#F1F7F3] hover:border-[#35D6A0]/40 transition-colors cursor-pointer"
        >
          {audioActive ? (
            <SpeakerHigh size={17} weight="duotone" className="text-[#35D6A0]" />
          ) : (
            <SpeakerSlash size={17} weight="duotone" />
          )}
        </button>

        <Link
          to="/settings"
          onClick={playClick}
          aria-label={text(UI_COPY.nav.settings)}
          className="hidden sm:flex h-9 w-9 items-center justify-center rounded-xl border border-[rgba(150,190,170,0.16)] bg-[#0B1713] text-[#9CAFA5] hover:text-[#F1F7F3] hover:border-[#35D6A0]/40 transition-colors"
        >
          <GearSix size={17} weight="duotone" />
        </Link>
      </div>
    </header>
  );
}
