import { ArrowRight, Broadcast, CheckCircle, Sparkle } from '@phosphor-icons/react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import alienGuideImg from '@/assets/images/alien-guide.webp';
import { Button } from '@/components/common/Button';
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher';
import { NarrationButton } from '@/components/common/NarrationButton';
import { BRIEFING_GLOSSARY } from '@/data/lessons';
import { UI_COPY } from '@/data/translations';
import { useLanguage } from '@/hooks/useLanguage';
import { useProgress } from '@/hooks/useProgress';
import { useSound } from '@/hooks/useSound';
import { cn } from '@/lib/utils';
import type { InitialKnowledgeLevel } from '@/types';

export function MissionBriefing() {
  const navigate = useNavigate();
  const { text, num } = useLanguage();
  const { state, acceptBriefing, markGlossaryTermExplored } = useProgress();
  const { playClick, playComplete } = useSound(state.sound, state.language);

  const [selectedLevel, setSelectedLevel] = useState<InitialKnowledgeLevel>(
    state.initialKnowledge
  );
  const [activeTermId, setActiveTermId] = useState<string>(BRIEFING_GLOSSARY[0].id);

  const activeTerm =
    BRIEFING_GLOSSARY.find((item) => item.id === activeTermId) ?? BRIEFING_GLOSSARY[0];

  const handleSelectTerm = (id: string) => {
    playClick();
    setActiveTermId(id);
    markGlossaryTermExplored(id);
  };

  const handleAccept = () => {
    playComplete();
    acceptBriefing(selectedLevel);
    navigate('/dashboard');
  };

  const briefingNarration = `${text(UI_COPY.briefing.transmissionBadge)}. ${text(
    UI_COPY.briefing.greeting
  )}`;

  return (
    <div className="min-h-dvh bg-[#07110E] text-[#F1F7F3] relative">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-telemetry-grid opacity-35"
      />

      <header className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 pt-5 pb-3 flex items-center justify-between gap-3">
        <Link
          to="/"
          onClick={playClick}
          className="font-mono text-xs tracking-wider text-[#9CAFA5] hover:text-[#35D6A0] transition-colors"
        >
          ← {text(UI_COPY.brand.name)}
        </Link>
        <div className="flex items-center gap-2.5">
          <NarrationButton content={briefingNarration} />
          <LanguageSwitcher compact />
        </div>
      </header>

      <main className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
        {/* Incoming Transmission Card */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="rounded-3xl border border-[#35D6A0]/35 bg-[#0B1713] p-5 sm:p-8 emerald-glow"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-4 flex flex-col items-center md:items-start gap-3">
              <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-2xl overflow-hidden border border-[#35D6A0]/40 bg-[#10221B]">
                <img
                  src={alienGuideImg}
                  alt="BUSCODE extraterrestrial exploration envoy portrait"
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-2 left-2 right-2 rounded-lg bg-[#07110E]/85 border border-[#35D6A0]/30 px-2.5 py-1 font-mono text-[10px] text-[#83E8C0] text-center">
                  ENVOY ID: VISITOR-01
                </div>
              </div>
            </div>

            <div className="md:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#35D6A0]/40 bg-[#10221B] px-3 py-1">
                <Broadcast size={15} weight="duotone" className="text-[#35D6A0]" aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#83E8C0]">
                  {text(UI_COPY.briefing.transmissionBadge)}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F1F7F3]">
                {text(UI_COPY.briefing.title)}
              </h1>

              <p className="text-base sm:text-lg text-[#F1F7F3]/95 leading-relaxed">
                {text(UI_COPY.briefing.greeting)}
              </p>

              <p className="font-mono text-xs text-[#9CAFA5]">
                LOC: DHAKA, BANGLADESH // STATUS: ZERO PRIOR EARTH TRANSIT DATA
              </p>
            </div>
          </div>
        </motion.section>

        {/* Foundational Earth Lexicon */}
        <section className="rounded-3xl border border-[rgba(150,190,170,0.16)] bg-[#0B1713] p-5 sm:p-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-[#F1F7F3]">
                {text(UI_COPY.briefing.glossaryHeading)}
              </h2>
              <p className="text-sm text-[#9CAFA5] mt-1">
                {text(UI_COPY.briefing.glossarySubheading)}
              </p>
            </div>
            <span className="font-mono text-xs text-[#83E8C0] shrink-0">
              {num(
                Array.from(new Set([...state.exploredGlossaryTerms, activeTerm.id])).length
              )}{' '}
              / {num(BRIEFING_GLOSSARY.length)}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {BRIEFING_GLOSSARY.map((entry) => {
              const selected = entry.id === activeTerm.id;
              const visited = state.exploredGlossaryTerms.includes(entry.id) || selected;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => handleSelectTerm(entry.id)}
                  aria-pressed={selected}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition-all cursor-pointer',
                    selected
                      ? 'border-[#35D6A0] bg-[#35D6A0]/15 text-[#F1F7F3]'
                      : 'border-[rgba(150,190,170,0.16)] bg-[#10221B] text-[#9CAFA5] hover:text-[#F1F7F3] hover:border-[#35D6A0]/40'
                  )}
                >
                  {visited && (
                    <CheckCircle
                      size={14}
                      weight={selected ? 'fill' : 'duotone'}
                      className="text-[#35D6A0]"
                      aria-hidden="true"
                    />
                  )}
                  <span>{text(entry.term)}</span>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-[#35D6A0]/25 bg-[#10221B] p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base sm:text-lg font-semibold text-[#83E8C0]">
                {text(activeTerm.term)}
              </h3>
              <NarrationButton
                content={`${text(activeTerm.term)}. ${text(activeTerm.meaning)} ${text(
                  activeTerm.whyItMatters
                )}`}
              />
            </div>
            <p className="text-sm sm:text-base text-[#F1F7F3] leading-relaxed">
              {text(activeTerm.meaning)}
            </p>
            <p className="text-xs sm:text-sm text-[#9CAFA5] border-t border-[rgba(150,190,170,0.14)] pt-3">
              <span className="font-mono uppercase text-[11px] text-[#35D6A0] mr-2">
                {text(UI_COPY.learning.whyDoesThisMatter)}
              </span>
              {text(activeTerm.whyItMatters)}
            </p>
          </div>
        </section>

        {/* Initial Knowledge Calibration */}
        <section className="rounded-3xl border border-[rgba(150,190,170,0.16)] bg-[#0B1713] p-5 sm:p-7 space-y-5">
          <h2 className="text-lg sm:text-xl font-semibold text-[#F1F7F3]">
            {text(UI_COPY.briefing.knowledgePrompt)}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {UI_COPY.briefing.knowledgeOptions.map((option) => {
              const active = selectedLevel === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => {
                    playClick();
                    setSelectedLevel(option.id);
                  }}
                  aria-pressed={active}
                  className={cn(
                    'flex flex-col justify-between text-left rounded-2xl border p-4 transition-all cursor-pointer',
                    active
                      ? 'border-[#35D6A0] bg-[#35D6A0]/12 shadow-[0_0_24px_-12px_rgba(53,214,160,0.5)]'
                      : 'border-[rgba(150,190,170,0.16)] bg-[#10221B]/70 hover:border-[#35D6A0]/40'
                  )}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase text-[#35D6A0]">
                        {option.id.toUpperCase()}
                      </span>
                      {active && (
                        <CheckCircle size={17} weight="fill" className="text-[#35D6A0]" />
                      )}
                    </div>
                    <p className="text-sm font-semibold text-[#F1F7F3]">{text(option.title)}</p>
                    <p className="text-xs text-[#9CAFA5] leading-relaxed">{text(option.detail)}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[rgba(150,190,170,0.12)]">
            <p className="text-xs text-[#9CAFA5]">
              {text(UI_COPY.landing.microcopy)}
            </p>
            <Button size="lg" onClick={handleAccept} className="w-full sm:w-auto">
              <Sparkle size={18} weight="fill" aria-hidden="true" />
              {text(UI_COPY.briefing.acceptCta)}
              <ArrowRight size={17} weight="bold" aria-hidden="true" />
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
}
