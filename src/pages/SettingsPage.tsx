import * as Dialog from '@radix-ui/react-dialog';
import * as Switch from '@radix-ui/react-switch';
import { SpeakerHigh, Trash } from '@phosphor-icons/react';
import { useState } from 'react';
import { Button } from '@/components/common/Button';
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher';
import { SectionHeading } from '@/components/common/SectionHeading';
import { UI_COPY } from '@/data/translations';
import { useBuscode } from '@/features/progress/BuscodeContext';
import { useLanguage } from '@/hooks/useLanguage';
import { useSound } from '@/hooks/useSound';
import { cn } from '@/lib/utils';

export function SettingsPage() {
  const { text, language } = useLanguage();
  const { state, updateSound, setInitialKnowledge, resetAllProgress } = useBuscode();
  const { speechSupported, speak, playClick } = useSound(state.sound, state.language);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const toggleSwitchClass =
    'relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border border-[rgba(150,190,170,0.22)] bg-[#07110E] transition-colors data-[state=checked]:bg-[#35D6A0] data-[state=checked]:border-[#35D6A0]';

  const thumbClass =
    'pointer-events-none block h-4 w-4 translate-x-1 rounded-full bg-[#F1F7F3] transition-transform data-[state=checked]:translate-x-6 data-[state=checked]:bg-[#07110E]';

  return (
    <div className="space-y-6 max-w-3xl">
      <SectionHeading
        eyebrow="PREFERENCES // SYSTEM CONFIG"
        title={text(UI_COPY.settings.title)}
        subtitle={text(UI_COPY.settings.subtitle)}
      />

      {/* Language Section */}
      <section className="rounded-2xl border border-[rgba(150,190,170,0.16)] bg-[#0B1713] p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-base font-semibold text-[#F1F7F3]">
            {text(UI_COPY.settings.languageSection)}
          </h2>
          <p className="text-xs sm:text-sm text-[#9CAFA5]">
            {language === 'bn'
              ? 'পুরো শিক্ষণ অভিজ্ঞতা, সিমুলেটর এবং রিপোর্ট সাথে সাথে অনূদিত হবে।'
              : 'Switches all lessons, simulator controls, behavior cases, and reports cleanly.'}
          </p>
        </div>
        <LanguageSwitcher />
      </section>

      {/* Audio & Narration */}
      <section className="rounded-2xl border border-[rgba(150,190,170,0.16)] bg-[#0B1713] p-5 sm:p-6 space-y-5">
        <h2 className="text-base font-semibold text-[#F1F7F3]">
          {text(UI_COPY.settings.audioSection)}
        </h2>

        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <label htmlFor="ambience-switch" className="text-sm font-medium text-[#F1F7F3]">
                {text(UI_COPY.settings.ambienceLabel)}
              </label>
              <p className="text-xs text-[#9CAFA5]">
                {language === 'bn'
                  ? 'হালকা মহাকাশ ও পরিবেশগত ধ্বনি (কখনো স্বয়ংক্রিয়ভাবে বাজে না)।'
                  : 'Gentle low-frequency orbital pad synthesized offline. Never autoplays.'}
              </p>
            </div>
            <Switch.Root
              id="ambience-switch"
              checked={state.sound.ambienceEnabled}
              onCheckedChange={(checked) => updateSound({ ambienceEnabled: checked })}
              className={toggleSwitchClass}
            >
              <Switch.Thumb className={thumbClass} />
            </Switch.Root>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-[rgba(150,190,170,0.12)] pt-4">
            <div>
              <label htmlFor="effects-switch" className="text-sm font-medium text-[#F1F7F3]">
                {text(UI_COPY.settings.effectsLabel)}
              </label>
              <p className="text-xs text-[#9CAFA5]">
                {language === 'bn'
                  ? 'বাটন ক্লিক ও কুইজের সঠিক/ভুল প্রতিক্রিয়া ধ্বনি।'
                  : 'Tactile confirmation tones for telemetry scans and quiz checks.'}
              </p>
            </div>
            <Switch.Root
              id="effects-switch"
              checked={state.sound.effectsEnabled}
              onCheckedChange={(checked) => updateSound({ effectsEnabled: checked })}
              className={toggleSwitchClass}
            >
              <Switch.Thumb className={thumbClass} />
            </Switch.Root>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-[rgba(150,190,170,0.12)] pt-4">
            <div>
              <label htmlFor="narration-switch" className="text-sm font-medium text-[#F1F7F3]">
                {text(UI_COPY.settings.narrationLabel)}
              </label>
              <p className="text-xs text-[#9CAFA5]">
                {speechSupported
                  ? language === 'bn'
                    ? 'ব্রাউজারের স্পিচ সিন্থেসিস সক্রিয় রয়েছে।'
                    : 'Browser Web Speech synthesis supported for lesson read-aloud.'
                  : language === 'bn'
                  ? 'এই ব্রাউজারে স্পিচ সিন্থেসিস পাওয়া যায়নি।'
                  : 'Speech synthesis is unavailable in this browser environment.'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {speechSupported && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    speak(
                      language === 'bn'
                        ? 'বাসকোড অডিও পরীক্ষা সফল হয়েছে।'
                        : 'BUSCODE voice narration telemetry online.'
                    )
                  }
                >
                  <SpeakerHigh size={14} />
                  {language === 'bn' ? 'পরীক্ষা' : 'Test'}
                </Button>
              )}
              <Switch.Root
                id="narration-switch"
                disabled={!speechSupported}
                checked={state.sound.narrationEnabled}
                onCheckedChange={(checked) => updateSound({ narrationEnabled: checked })}
                className={toggleSwitchClass}
              >
                <Switch.Thumb className={thumbClass} />
              </Switch.Root>
            </div>
          </div>
        </div>
      </section>

      {/* Explanation Depth */}
      <section className="rounded-2xl border border-[rgba(150,190,170,0.16)] bg-[#0B1713] p-5 sm:p-6 space-y-4">
        <h2 className="text-base font-semibold text-[#F1F7F3]">
          {text(UI_COPY.settings.knowledgeSection)}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {UI_COPY.briefing.knowledgeOptions.map((opt) => {
            const active = state.initialKnowledge === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  playClick();
                  setInitialKnowledge(opt.id);
                }}
                aria-pressed={active}
                className={cn(
                  'rounded-xl border p-3.5 text-left transition-colors cursor-pointer',
                  active
                    ? 'border-[#35D6A0] bg-[#35D6A0]/15 text-[#F1F7F3]'
                    : 'border-[rgba(150,190,170,0.14)] bg-[#07110E] text-[#9CAFA5] hover:border-[#35D6A0]/40'
                )}
              >
                <span className="font-mono text-[10px] text-[#35D6A0] uppercase block">
                  {opt.id}
                </span>
                <span className="text-xs font-medium mt-1 block">{text(opt.title)}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Reset LocalStorage Progress */}
      <section className="rounded-2xl border border-[#E57A6D]/30 bg-[#0B1713] p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-base font-semibold text-[#F1F7F3]">
            {text(UI_COPY.settings.resetSection)}
          </h2>
          <p className="text-xs sm:text-sm text-[#9CAFA5]">
            {language === 'bn'
              ? 'লোকাল স্টোরেজে সংরক্ষিত সব মডিউল, সিমুলেটর ও পরীক্ষার অগ্রগতি মুছে ফেলুন।'
              : 'Clears stored module completions, simulator accuracy, and final assessment scores.'}
          </p>
        </div>

        <Dialog.Root open={confirmOpen} onOpenChange={setConfirmOpen}>
          <Dialog.Trigger asChild>
            <Button variant="danger" size="sm">
              <Trash size={15} aria-hidden="true" />
              {text(UI_COPY.settings.resetButton)}
            </Button>
          </Dialog.Trigger>

          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-40 bg-black/75 backdrop-blur-xs" />
            <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[#E57A6D]/45 bg-[#0B1713] p-6 space-y-4 focus:outline-none">
              <Dialog.Title className="text-lg font-semibold text-[#F1F7F3]">
                {text(UI_COPY.settings.resetButton)}?
              </Dialog.Title>
              <Dialog.Description className="text-sm text-[#9CAFA5] leading-relaxed">
                {language === 'bn'
                  ? 'এই কাজটি আপনার বর্তমান সব অগ্রগতি ও কুইজের ফলাফল রিসেট করবে (ভাষা পছন্দ অপরিবর্তিত থাকবে)।'
                  : 'This resets all completed modules, simulator runs, behavior scores, and final mission records while keeping your language preference.'}
              </Dialog.Description>
              <div className="flex items-center justify-end gap-2.5 pt-2">
                <Dialog.Close asChild>
                  <Button variant="secondary" size="sm">
                    {language === 'bn' ? 'বাতিল' : 'Cancel'}
                  </Button>
                </Dialog.Close>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => {
                    resetAllProgress(true);
                    setConfirmOpen(false);
                  }}
                >
                  {language === 'bn' ? 'নিশ্চিত রিসেট' : 'Confirm Reset'}
                </Button>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </section>
    </div>
  );
}
