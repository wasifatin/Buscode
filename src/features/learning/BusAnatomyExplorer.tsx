import { CheckCircle, Crosshair, Link as LinkIcon } from '@phosphor-icons/react';
import { useState } from 'react';
import { BUS_ANATOMY_HOTSPOTS } from '@/data/lessons';
import { UI_COPY } from '@/data/translations';
import { useLanguage } from '@/hooks/useLanguage';
import { useProgress } from '@/hooks/useProgress';
import { useSound } from '@/hooks/useSound';
import { cn } from '@/lib/utils';

export function BusAnatomyExplorer() {
  const { text, num } = useLanguage();
  const { state, markBusPartExplored } = useProgress();
  const { playScan } = useSound(state.sound, state.language);
  const [selectedId, setSelectedId] = useState<string>(BUS_ANATOMY_HOTSPOTS[8].id); // Start focused on Bus Stop!

  const activeSpot =
    BUS_ANATOMY_HOTSPOTS.find((spot) => spot.id === selectedId) ?? BUS_ANATOMY_HOTSPOTS[0];

  const handleSelect = (id: string) => {
    playScan();
    setSelectedId(id);
    markBusPartExplored(id);
  };

  const inspectedCount = Array.from(new Set([...state.exploredBusParts, activeSpot.id])).length;

  return (
    <div className="rounded-2xl border border-[rgba(150,190,170,0.18)] bg-[#07110E] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Crosshair size={16} weight="duotone" className="text-[#35D6A0]" aria-hidden="true" />
          <p className="text-xs sm:text-sm font-medium text-[#F1F7F3]">
            {text(UI_COPY.learning.selectHotspotPrompt)}
          </p>
        </div>
        <span className="font-mono text-xs text-[#83E8C0] rounded-full border border-[#35D6A0]/35 bg-[#10221B] px-2.5 py-0.5">
          {num(inspectedCount)} / {num(BUS_ANATOMY_HOTSPOTS.length)}
        </span>
      </div>

      {/* Interactive SVG Diagram with Overlaid Accessible Hotspot Buttons */}
      <div className="relative w-full aspect-[16/9] min-h-[230px] rounded-xl border border-[rgba(150,190,170,0.16)] bg-[#0B1713] overflow-hidden">
        <svg
          viewBox="0 0 800 450"
          className="h-full w-full"
          role="img"
          aria-label="Interactive diagram of a simulated Dhaka bus, passengers, conductor, driver, and roadside bus stop"
        >
          <defs>
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#07110E" />
              <stop offset="100%" stopColor="#10221B" />
            </linearGradient>
          </defs>
          <rect width="800" height="450" fill="url(#skyGrad)" />

          {/* Subtle Dhaka Skyline Silhouette */}
          <g fill="#0D1D17" opacity="0.9">
            <rect x="30" y="90" width="55" height="190" rx="2" />
            <rect x="100" y="130" width="70" height="150" rx="2" />
            <rect x="190" y="75" width="48" height="205" rx="2" />
            <rect x="520" y="105" width="66" height="175" rx="2" />
            <rect x="610" y="135" width="58" height="145" rx="2" />
            <rect x="695" y="95" width="75" height="185" rx="2" />
          </g>

          {/* Roadway & Corridor Line */}
          <rect x="0" y="295" width="800" height="155" fill="#091511" />
          <line x1="0" y1="300" x2="800" y2="300" stroke="#35D6A0" strokeOpacity="0.28" strokeWidth="2" />
          <path
            d="M40 375 H760"
            stroke="#35D6A0"
            strokeOpacity={selectedId === 'bus-route' ? 0.95 : 0.35}
            strokeWidth={selectedId === 'bus-route' ? 4 : 2}
            strokeDasharray="16 12"
          />

          {/* Bus Stop Shelter on Right */}
          <g>
            <rect
              x="640"
              y="185"
              width="120"
              height="112"
              rx="6"
              fill="#10221B"
              stroke={selectedId === 'bus-stop' ? '#35D6A0' : '#96BEAA'}
              strokeOpacity={selectedId === 'bus-stop' ? 1 : 0.3}
              strokeWidth={selectedId === 'bus-stop' ? 2.5 : 1.2}
            />
            <rect x="650" y="166" width="100" height="18" rx="4" fill="#152C23" stroke="#35D6A0" strokeOpacity="0.4" />
            <text x="700" y="179" textAnchor="middle" fill="#83E8C0" fontSize="10" fontFamily="monospace">
              BUS STOP
            </text>
            {/* Waiting human silhouettes */}
            <circle cx="672" cy="242" r="8" fill="#83E8C0" opacity="0.7" />
            <rect x="664" y="252" width="16" height="36" rx="6" fill="#35D6A0" opacity="0.45" />
            <circle cx="712" cy="246" r="8" fill="#F1F7F3" opacity="0.7" />
            <rect x="704" y="256" width="16" height="32" rx="6" fill="#9CAFA5" opacity="0.45" />
          </g>

          {/* Main Bus Body */}
          <g>
            <rect
              x="120"
              y="145"
              width="465"
              height="168"
              rx="20"
              fill="#10221B"
              stroke={selectedId === 'bus' ? '#35D6A0' : '#83E8C0'}
              strokeOpacity={selectedId === 'bus' ? 1 : 0.45}
              strokeWidth={selectedId === 'bus' ? 3 : 1.6}
            />
            {/* Roof AC / Accent Strip */}
            <rect x="160" y="135" width="380" height="10" rx="5" fill="#152C23" stroke="#35D6A0" strokeOpacity="0.35" />

            {/* Front Destination Sign */}
            <rect
              x="148"
              y="158"
              width="122"
              height="24"
              rx="5"
              fill="#07110E"
              stroke={selectedId === 'destination' ? '#35D6A0' : '#83E8C0'}
              strokeWidth={selectedId === 'destination' ? 2.4 : 1.2}
            />
            <text x="209" y="174" textAnchor="middle" fill="#35D6A0" fontSize="10.5" fontFamily="monospace">
              B-04 PLAZA
            </text>

            {/* Driver Windshield & Driver */}
            <rect
              x="142"
              y="192"
              width="95"
              height="68"
              rx="10"
              fill="#07110E"
              stroke={selectedId === 'driver' ? '#35D6A0' : '#96BEAA'}
              strokeOpacity={selectedId === 'driver' ? 1 : 0.35}
              strokeWidth={selectedId === 'driver' ? 2.5 : 1.2}
            />
            <circle cx="195" cy="224" r="10" fill="#83E8C0" opacity="0.85" />
            <path d="M180 252 C180 238, 210 238, 210 252" fill="#35D6A0" opacity="0.55" />

            {/* Passenger Windows */}
            {[252, 342, 432, 512].map((xPos, idx) => (
              <rect
                key={idx}
                x={xPos}
                y="188"
                width={idx === 3 ? 52 : 76}
                height="58"
                rx="8"
                fill="#07110E"
                stroke={selectedId === 'passenger' ? '#35D6A0' : '#96BEAA'}
                strokeOpacity={selectedId === 'passenger' ? 0.9 : 0.3}
                strokeWidth={selectedId === 'passenger' ? 2 : 1.2}
              />
            ))}

            {/* Passengers inside windows */}
            <circle cx="380" cy="215" r="9" fill="#F1F7F3" opacity="0.75" />
            <rect x="370" y="226" width="20" height="18" rx="4" fill="#35D6A0" opacity="0.5" />
            <circle cx="468" cy="215" r="9" fill="#F1F7F3" opacity="0.75" />
            <rect x="458" y="226" width="20" height="18" rx="4" fill="#83E8C0" opacity="0.45" />

            {/* Boarding Door (Front-Mid) */}
            <rect
              x="258"
              y="192"
              width="66"
              height="112"
              rx="6"
              fill="#07110E"
              stroke={selectedId === 'boarding' || selectedId === 'conductor' ? '#35D6A0' : '#96BEAA'}
              strokeOpacity={selectedId === 'boarding' || selectedId === 'conductor' ? 1 : 0.4}
              strokeWidth={selectedId === 'boarding' || selectedId === 'conductor' ? 2.4 : 1.2}
            />
            {/* Conductor figure near doorway */}
            <circle cx="305" cy="232" r="8" fill="#E5B567" />
            <rect x="296" y="242" width="18" height="32" rx="5" fill="#E5B567" opacity="0.65" />

            {/* Exiting Door (Rear-Mid) */}
            <rect
              x="498"
              y="206"
              width="54"
              height="98"
              rx="6"
              fill="#07110E"
              stroke={selectedId === 'exiting' ? '#35D6A0' : '#96BEAA'}
              strokeOpacity={selectedId === 'exiting' ? 1 : 0.35}
              strokeWidth={selectedId === 'exiting' ? 2.4 : 1.2}
            />

            {/* Fare exchange pulse badge */}
            <circle
              cx="408"
              cy="282"
              r="14"
              fill="#152C23"
              stroke={selectedId === 'fare' ? '#35D6A0' : '#83E8C0'}
              strokeWidth={selectedId === 'fare' ? 2.5 : 1.2}
            />
            <text x="408" y="286" textAnchor="middle" fill="#83E8C0" fontSize="11" fontFamily="monospace">
              ৳
            </text>

            {/* Wheels */}
            <circle cx="215" cy="316" r="24" fill="#07110E" stroke="#96BEAA" strokeOpacity="0.4" strokeWidth="4" />
            <circle cx="215" cy="316" r="10" fill="#35D6A0" opacity="0.5" />
            <circle cx="485" cy="316" r="24" fill="#07110E" stroke="#96BEAA" strokeOpacity="0.4" strokeWidth="4" />
            <circle cx="485" cy="316" r="10" fill="#35D6A0" opacity="0.5" />

            {/* Headlight Beam */}
            <polygon points="120,275 30,248 30,305 120,289" fill="#E5B567" opacity="0.18" />
          </g>
        </svg>

        {/* Interactive Hotspot Pins */}
        {BUS_ANATOMY_HOTSPOTS.map((spot, idx) => {
          const active = spot.id === activeSpot.id;
          const explored = state.exploredBusParts.includes(spot.id) || active;
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => handleSelect(spot.id)}
              aria-label={text(spot.label)}
              aria-pressed={active}
              style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
              className={cn(
                'absolute -translate-x-1/2 -translate-y-1/2 h-7 min-w-7 px-1.5 rounded-full font-mono text-[10px] font-semibold flex items-center justify-center transition-all cursor-pointer border',
                active
                  ? 'bg-[#35D6A0] text-[#07110E] border-[#F1F7F3] scale-115 shadow-[0_0_20px_rgba(53,214,160,0.8)] z-20'
                  : explored
                  ? 'bg-[#10221B]/95 text-[#83E8C0] border-[#35D6A0]/60 hover:scale-110 z-10'
                  : 'bg-[#07110E]/90 text-[#F1F7F3] border-[#35D6A0]/45 hover:border-[#35D6A0] hover:scale-110 z-10'
              )}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {/* Accessible Pill Bar for Mobile & Keyboard Inspection */}
      <div className="flex flex-wrap gap-1.5">
        {BUS_ANATOMY_HOTSPOTS.map((spot, idx) => {
          const active = spot.id === activeSpot.id;
          const explored = state.exploredBusParts.includes(spot.id) || active;
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => handleSelect(spot.id)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs transition-colors cursor-pointer',
                active
                  ? 'border-[#35D6A0] bg-[#35D6A0]/15 text-[#F1F7F3] font-medium'
                  : 'border-[rgba(150,190,170,0.14)] bg-[#0B1713] text-[#9CAFA5] hover:text-[#F1F7F3]'
              )}
            >
              <span className="font-mono text-[10px] text-[#35D6A0]">{idx + 1}.</span>
              <span>{text(spot.label)}</span>
              {explored && <CheckCircle size={12} weight="fill" className="text-[#35D6A0]" />}
            </button>
          );
        })}
      </div>

      {/* Selected Component Readout */}
      <div className="rounded-xl border border-[#35D6A0]/30 bg-[#10221B]/80 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#35D6A0]">
              {text(activeSpot.role)}
            </span>
            <h4 className="text-base sm:text-lg font-semibold text-[#F1F7F3]">
              {text(activeSpot.label)}
            </h4>
          </div>
          <span className="rounded-full border border-[rgba(150,190,170,0.18)] bg-[#07110E] px-2.5 py-1 font-mono text-[10px] uppercase text-[#83E8C0]">
            {activeSpot.category}
          </span>
        </div>

        <p className="text-sm text-[#F1F7F3]/95 leading-relaxed">{text(activeSpot.explanation)}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[rgba(150,190,170,0.12)] text-xs">
          <div className="rounded-lg bg-[#07110E]/70 p-3 space-y-1">
            <p className="font-mono uppercase text-[10px] text-[#35D6A0]">
              {text(UI_COPY.learning.whyDoesThisMatter)}
            </p>
            <p className="text-[#9CAFA5] leading-relaxed">{text(activeSpot.whyItMatters)}</p>
          </div>
          <div className="rounded-lg bg-[#07110E]/70 p-3 space-y-1">
            <p className="font-mono uppercase text-[10px] text-[#83E8C0] inline-flex items-center gap-1">
              <LinkIcon size={12} aria-hidden="true" />
              System Connection
            </p>
            <p className="text-[#9CAFA5] leading-relaxed">{text(activeSpot.relationship)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
