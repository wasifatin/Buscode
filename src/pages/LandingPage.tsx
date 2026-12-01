import { ArrowDown, ArrowRight, Compass, Planet, Sparkle, UsersThree } from '@phosphor-icons/react';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import heroArrivalImg from '@/assets/images/hero-arrival.webp';
import { Button } from '@/components/common/Button';
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher';
import { NarrationButton } from '@/components/common/NarrationButton';
import { UI_COPY } from '@/data/translations';
import { useLanguage } from '@/hooks/useLanguage';
import { useProgress } from '@/hooks/useProgress';
import { useSound } from '@/hooks/useSound';

export function LandingPage() {
  const navigate = useNavigate();
  const { text } = useLanguage();
  const { state } = useProgress();
  const { playClick, playScan } = useSound(state.sound, state.language);
  const overviewRef = useRef<HTMLElement | null>(null);
  const [pillarsVisible, setPillarsVisible] = useState(false);

  useEffect(() => {
    const el = overviewRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setPillarsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setPillarsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleBegin = () => {
    playScan();
    navigate('/briefing');
  };

  const handleExploreScroll = () => {
    playClick();
    overviewRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const pillarIcons = [
    <Planet key="01" size={22} weight="duotone" className="text-[#35D6A0]" />,
    <UsersThree key="02" size={22} weight="duotone" className="text-[#35D6A0]" />,
    <Compass key="03" size={22} weight="duotone" className="text-[#35D6A0]" />,
  ];

  const heroNarration = `${text(UI_COPY.landing.eyebrow)}. ${text(UI_COPY.landing.headline)} ${text(
    UI_COPY.landing.description
  )} ${text(UI_COPY.landing.microcopy)}`;

  return (
    <div className="min-h-dvh bg-[#07110E] text-[#F1F7F3] flex flex-col">
      {/* Minimal Cinematic Header */}
      <header className="relative z-20 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#35D6A0]/45 bg-[#0B1713] text-[#35D6A0]">
            <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" aria-hidden="true">
              <rect x="4" y="5" width="16" height="12" rx="3" stroke="currentColor" strokeWidth="1.8" />
              <path d="M7 10H17" stroke="#83E8C0" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="8" cy="14" r="1.2" fill="currentColor" />
              <circle cx="16" cy="14" r="1.2" fill="currentColor" />
              <path d="M12 2V5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </span>
          <div>
            <span className="text-sm font-semibold tracking-wider text-[#F1F7F3]">
              {text(UI_COPY.brand.name)}
            </span>
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#83E8C0]">
              {text(UI_COPY.brand.hackathonTag)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <NarrationButton content={heroNarration} className="hidden sm:inline-flex" />
          <LanguageSwitcher compact />
        </div>
      </header>

      {/* First Viewport Cinematic Arrival */}
      <section className="relative flex-1 flex items-center py-8 sm:py-12 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-telemetry-grid opacity-55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-96 w-[760px] rounded-full bg-[#35D6A0]/10 blur-[120px]"
        />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#35D6A0]/35 bg-[#0B1713] px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#35D6A0] animate-beacon-pulse" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#83E8C0]">
                {text(UI_COPY.landing.eyebrow)}
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-tight text-[#F1F7F3] leading-[1.08]">
                {text(UI_COPY.landing.headline)}
              </h1>
              <p className="text-base sm:text-lg text-[#9CAFA5] leading-relaxed max-w-xl">
                {text(UI_COPY.landing.description)}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
              <Button size="lg" onClick={handleBegin} className="w-full sm:w-auto">
                <Sparkle size={18} weight="fill" aria-hidden="true" />
                {text(UI_COPY.landing.primaryCta)}
                <ArrowRight size={17} weight="bold" aria-hidden="true" />
              </Button>

              <Button
                variant="secondary"
                size="lg"
                onClick={handleExploreScroll}
                className="w-full sm:w-auto"
              >
                {text(UI_COPY.landing.secondaryCta)}
                <ArrowDown size={16} aria-hidden="true" />
              </Button>

              {state.briefingAccepted && (
                <Link
                  to="/dashboard"
                  onClick={playClick}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium text-[#83E8C0] hover:text-[#35D6A0] transition-colors"
                >
                  {text(UI_COPY.landing.resumeCta)}
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              )}
            </div>

            <p className="font-mono text-xs text-[#9CAFA5]/90 tracking-wide">
              {text(UI_COPY.landing.microcopy)}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl border border-[rgba(150,190,170,0.2)] bg-[#0B1713] p-2 sm:p-2.5 shadow-[0_24px_80px_-24px_rgba(53,214,160,0.22)]">
              <div className="relative overflow-hidden rounded-2xl aspect-[16/10] bg-[#07110E]">
                <img
                  src={heroArrivalImg}
                  alt="Alien reconnaissance vessel hovering quietly in twilight emerald atmosphere above Dhaka avenue with public buses moving below"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07110E]/85 via-transparent to-[#07110E]/20"
                />

                {/* Restrained Telemetry Frame */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="rounded-lg border border-[#35D6A0]/35 bg-[#07110E]/80 backdrop-blur-sm px-2.5 py-1 font-mono text-[10px] text-[#83E8C0]">
                    SECTOR: DHAKA // 23.8103° N
                  </span>
                  <span className="rounded-lg border border-[rgba(150,190,170,0.2)] bg-[#07110E]/80 backdrop-blur-sm px-2.5 py-1 font-mono text-[10px] text-[#9CAFA5]">
                    TRANSIT SCAN ACTIVE
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
                  <div className="rounded-xl border border-[rgba(150,190,170,0.18)] bg-[#07110E]/85 backdrop-blur-md px-3.5 py-2.5 max-w-sm">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#35D6A0]">
                      {text(UI_COPY.brand.tagline)}
                    </p>
                    <p className="text-xs text-[#F1F7F3] mt-0.5">
                      {text(UI_COPY.brand.supportingTagline)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Compact Scroll-Triggered Mission Overview */}
      <section
        ref={overviewRef}
        id="explore-mission"
        className="border-t border-[rgba(150,190,170,0.12)] bg-[#0B1713]/70 py-14 sm:py-16"
      >
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#35D6A0]">
              {text(UI_COPY.brand.protocolTag)}
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F1F7F3]">
              {text(UI_COPY.landing.scrollSectionTitle)}
            </h2>
            <p className="text-sm sm:text-base text-[#9CAFA5] leading-relaxed">
              {text(UI_COPY.landing.scrollSectionSubtitle)}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {UI_COPY.landing.pillars.map((pillar, idx) => (
              <motion.article
                key={pillar.code}
                initial={{ opacity: 0, y: 18 }}
                animate={pillarsVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="rounded-2xl border border-[rgba(150,190,170,0.14)] bg-[#07110E] p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#35D6A0]/30 bg-[#10221B]">
                    {pillarIcons[idx]}
                  </div>
                  <span className="font-mono text-xs text-[#35D6A0]">PHASE {pillar.code}</span>
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-lg font-semibold text-[#F1F7F3]">{text(pillar.title)}</h3>
                  <p className="text-sm text-[#9CAFA5] leading-relaxed">{text(pillar.body)}</p>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#35D6A0]/25 bg-[#10221B]/65 px-5 py-4">
            <p className="text-sm text-[#F1F7F3]">{text(UI_COPY.landing.microcopy)}</p>
            <Button onClick={handleBegin}>
              {text(UI_COPY.landing.primaryCta)}
              <ArrowRight size={16} weight="bold" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
