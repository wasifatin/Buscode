import { useState } from 'react';
import dhakaStopImg from '@/assets/images/dhaka-bus-stop.webp';
import { BusAnatomyExplorer } from '@/features/learning/BusAnatomyExplorer';
import { JourneySequencer } from '@/features/learning/JourneySequencer';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/lib/utils';
import type { LessonStep } from '@/types';

export function LessonVisuals({ visualType }: { visualType: LessonStep['visualType'] }) {
  const { language, num } = useLanguage();
  const [compareMode, setCompareMode] = useState<'bus' | 'cars'>('bus');
  const [segmentStops, setSegmentStops] = useState<number>(3);

  if (visualType === 'bus-anatomy') {
    return <BusAnatomyExplorer />;
  }

  if (visualType === 'journey-timeline') {
    return <JourneySequencer />;
  }

  if (visualType === 'shared-capacity') {
    return (
      <div className="rounded-2xl border border-[rgba(150,190,170,0.16)] bg-[#07110E] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs text-[#35D6A0]">
            {language === 'bn'
              ? 'ধারণক্ষমতা তুলনা: ৪০ জন যাত্রী পরিবহন'
              : 'CAPACITY SIMULATION: MOVING 40 HUMANS'}
          </p>
          <div className="inline-flex rounded-xl border border-[rgba(150,190,170,0.18)] bg-[#0B1713] p-0.5">
            <button
              type="button"
              onClick={() => setCompareMode('bus')}
              className={cn(
                'px-3 py-1 rounded-lg text-xs font-medium cursor-pointer transition-colors',
                compareMode === 'bus' ? 'bg-[#35D6A0] text-[#07110E]' : 'text-[#9CAFA5]'
              )}
            >
              {language === 'bn' ? '১টি যৌথ বাস' : '1 Shared Bus'}
            </button>
            <button
              type="button"
              onClick={() => setCompareMode('cars')}
              className={cn(
                'px-3 py-1 rounded-lg text-xs font-medium cursor-pointer transition-colors',
                compareMode === 'cars' ? 'bg-[#E5B567] text-[#07110E]' : 'text-[#9CAFA5]'
              )}
            >
              {language === 'bn' ? '৪০টি ব্যক্তিগত গাড়ি' : '40 Private Pods'}
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-[rgba(150,190,170,0.14)] bg-[#0B1713] p-4">
          {compareMode === 'bus' ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-[#83E8C0]">
                <span>
                  {language === 'bn' ? 'সড়কে ব্যবহৃত জায়গা: ১টি বাস দৈর্ঘ্য' : 'Road footprint: 1 bus lane length'}
                </span>
                <span className="font-mono">40 PASSENGERS // 1 ENGINE</span>
              </div>
              <div className="h-14 rounded-xl border border-[#35D6A0]/50 bg-[#10221B] px-4 flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {Array.from({ length: 20 }).map((_, idx) => (
                    <span key={idx} className="h-2.5 w-2.5 rounded-full bg-[#35D6A0]" />
                  ))}
                </div>
                <span className="font-mono text-xs text-[#35D6A0] shrink-0">×2 DECK ROWS</span>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-[#E5B567]">
                <span>
                  {language === 'bn'
                    ? 'সড়কে ব্যবহৃত জায়গা: ~১০ গুণ বেশি যানজট'
                    : 'Road footprint: ~10x wider street congestion'}
                </span>
                <span className="font-mono">40 VEHICLES // 40 ENGINES</span>
              </div>
              <div className="grid grid-cols-8 sm:grid-cols-10 gap-1.5">
                {Array.from({ length: 40 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-6 rounded border border-[#E5B567]/40 bg-[#E5B567]/15 flex items-center justify-center"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E5B567]" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (visualType === 'dhaka-corridor') {
    return (
      <div className="rounded-2xl border border-[rgba(150,190,170,0.16)] bg-[#07110E] overflow-hidden grid grid-cols-1 sm:grid-cols-12">
        <div className="sm:col-span-6 aspect-[16/10] sm:aspect-auto">
          <img
            src={dhakaStopImg}
            alt="Diverse commuters waiting beside a sheltered bus stop bay in Dhaka as a green public bus approaches"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="sm:col-span-6 p-4 flex flex-col justify-center space-y-2.5 bg-[#0B1713]">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#35D6A0]">
            OPEN PUBLIC CORRIDOR
          </p>
          <p className="text-sm font-medium text-[#F1F7F3]">
            {language === 'bn'
              ? 'বিভিন্ন পেশা ও বয়সের মানুষ একসাথে স্টপে অপেক্ষা করছেন।'
              : 'Students, elders, and workers share one public avenue.'}
          </p>
          <p className="text-xs text-[#9CAFA5] leading-relaxed">
            {language === 'bn'
              ? 'কোনো ব্যক্তিগত মালিকানা বা অনুমতির দরকার নেই—শুধু রুট মিলিয়ে ওঠা ও ভাড়া দেওয়া।'
              : 'No vehicle ownership required—just identify the route, board calmly, and contribute the trip fare.'}
          </p>
        </div>
      </div>
    );
  }

  if (visualType === 'fare-relationship') {
    const simulatedFare = 10 + segmentStops * 5;
    return (
      <div className="rounded-2xl border border-[rgba(150,190,170,0.16)] bg-[#07110E] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs text-[#35D6A0]">
            {language === 'bn'
              ? 'কাল্পনিক ভাড়া ও দূরত্ব স্লাইডার (প্রশিক্ষণ উদাহরণ)'
              : 'SIMULATED DISTANCE-TO-FARE EXPLORER (TRAINING MODEL)'}
          </p>
          <span className="font-mono text-sm font-semibold text-[#83E8C0]">
            {num(segmentStops)} {language === 'bn' ? 'স্টপ' : 'Stops'} → {num(simulatedFare)} BDT*
          </span>
        </div>

        <input
          type="range"
          min={1}
          max={5}
          value={segmentStops}
          onChange={(e) => setSegmentStops(Number(e.target.value))}
          aria-label="Simulated bus stops traveled"
          className="w-full accent-[#35D6A0] cursor-pointer"
        />

        <div className="grid grid-cols-5 gap-2">
          {[1, 2, 3, 4, 5].map((stop) => (
            <div
              key={stop}
              className={cn(
                'rounded-lg border px-2 py-2 text-center font-mono text-[11px] transition-colors',
                stop <= segmentStops
                  ? 'border-[#35D6A0]/60 bg-[#35D6A0]/15 text-[#F1F7F3]'
                  : 'border-[rgba(150,190,170,0.14)] bg-[#0B1713] text-[#9CAFA5]'
              )}
            >
              STOP 0{num(stop)}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 'movement' or 'destination-sign'
  return (
    <div className="rounded-2xl border border-[rgba(150,190,170,0.16)] bg-[#07110E] p-4 sm:p-5">
      <svg
        viewBox="0 0 640 160"
        className="w-full h-36 sm:h-40"
        role="img"
        aria-label={
          visualType === 'movement'
            ? 'Diagram showing humans moving between home, school, market, and workplace hubs'
            : 'Diagram showing destination placard matching stop landmarks'
        }
      >
        <rect width="640" height="160" rx="12" fill="#0B1713" />
        <path
          d="M80 80 H560"
          stroke="#35D6A0"
          strokeOpacity="0.45"
          strokeWidth="3"
          strokeDasharray="10 8"
        />
        {[
          { x: 85, label: language === 'bn' ? 'বাড়ি' : 'HOME' },
          { x: 245, label: language === 'bn' ? 'বাজার' : 'MARKET' },
          { x: 405, label: language === 'bn' ? 'ক্যাম্পাস' : 'CAMPUS' },
          { x: 555, label: language === 'bn' ? 'গন্তব্য' : 'CENTER' },
        ].map((node, i) => (
          <g key={node.label}>
            <circle
              cx={node.x}
              cy="80"
              r={i === 3 ? 16 : 12}
              fill="#10221B"
              stroke="#35D6A0"
              strokeWidth="2.5"
            />
            <text
              x={node.x}
              y="122"
              textAnchor="middle"
              fill="#F1F7F3"
              fontSize="11"
              fontFamily="monospace"
            >
              {node.label}
            </text>
          </g>
        ))}
        <rect x="295" y="34" width="60" height="24" rx="6" fill="#35D6A0" />
        <text x="325" y="50" textAnchor="middle" fill="#07110E" fontSize="10" fontWeight="700" fontFamily="monospace">
          BUS →
        </text>
      </svg>
    </div>
  );
}
