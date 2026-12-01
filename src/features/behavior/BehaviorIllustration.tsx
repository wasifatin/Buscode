import { motion } from 'motion/react';
import type { BehaviorScenario } from '@/types';

export function BehaviorIllustration({
  visualId,
  decoded,
}: {
  visualId: BehaviorScenario['visualId'];
  decoded: boolean;
}) {
  const accent = decoded ? '#35D6A0' : '#83E8C0';

  if (visualId === 'offer-seat') {
    return (
      <svg
        viewBox="0 0 560 220"
        className="w-full h-44 sm:h-52 rounded-xl bg-[#07110E] border border-[rgba(150,190,170,0.14)]"
        role="img"
        aria-label="Illustration of a younger passenger standing to offer a seat to an older adult inside a bus"
      >
        <rect width="560" height="220" fill="#07110E" />
        <rect x="40" y="34" width="480" height="152" rx="14" fill="#0B1713" stroke="#96BEAA" strokeOpacity="0.18" />
        {/* Bus Seat */}
        <path d="M130 105 H190 V155 H130 Z" fill="#10221B" stroke={accent} strokeWidth="2" />
        <rect x="122" y="88" width="14" height="68" rx="5" fill="#152C23" stroke={accent} strokeWidth="1.5" />
        {/* Younger Passenger Stepping Up */}
        <motion.g
          animate={{ x: decoded ? 48 : 0 }}
          transition={{ duration: 0.6 }}
        >
          <circle cx="245" cy="76" r="14" fill="#83E8C0" />
          <rect x="231" y="94" width="28" height="58" rx="9" fill="#35D6A0" fillOpacity="0.45" stroke="#35D6A0" />
          <path d="M231 114 L196 122" stroke="#83E8C0" strokeWidth="4" strokeLinecap="round" />
        </motion.g>
        {/* Older Passenger Approaching */}
        <motion.g
          animate={{ x: decoded ? 45 : 0 }}
          transition={{ duration: 0.7 }}
        >
          <circle cx="355" cy="80" r="14" fill="#F1F7F3" />
          <rect x="341" y="98" width="28" height="54" rx="9" fill="#9CAFA5" fillOpacity="0.45" stroke="#F1F7F3" strokeOpacity="0.6" />
          <line x1="335" y1="120" x2="326" y2="164" stroke="#E5B567" strokeWidth="3" strokeLinecap="round" />
        </motion.g>
        <path d="M210 66 Q180 48 160 72" stroke="#35D6A0" strokeWidth="2" strokeDasharray="4 4" fill="none" />
        <text x="280" y="206" textAnchor="middle" fill="#9CAFA5" fontSize="11" fontFamily="monospace">
          PRIORITY RESPECT // SHARED CARE
        </text>
      </svg>
    );
  }

  if (visualId === 'queue') {
    return (
      <svg
        viewBox="0 0 560 220"
        className="w-full h-44 sm:h-52 rounded-xl bg-[#07110E] border border-[rgba(150,190,170,0.14)]"
        role="img"
        aria-label="Illustration of passengers waiting calmly in an orderly line at a transit counter"
      >
        <rect width="560" height="220" fill="#07110E" />
        <rect x="40" y="34" width="480" height="152" rx="14" fill="#0B1713" stroke="#96BEAA" strokeOpacity="0.18" />
        {/* Counter / Boarding Gate */}
        <rect x="410" y="70" width="76" height="92" rx="8" fill="#10221B" stroke="#35D6A0" strokeWidth="2" />
        <text x="448" y="102" textAnchor="middle" fill="#83E8C0" fontSize="10" fontFamily="monospace">
          BOARD
        </text>
        {[120, 185, 250, 315, 370].map((x, idx) => (
          <motion.g
            key={x}
            animate={{ y: decoded ? [0, -2, 0] : 0 }}
            transition={{ duration: 1.5, delay: idx * 0.15, repeat: Infinity }}
          >
            <circle cx={x} cy="92" r="12" fill={idx === 4 ? '#35D6A0' : '#83E8C0'} opacity={0.45 + idx * 0.12} />
            <rect x={x - 12} y="108" width="24" height="48" rx="8" fill="#152C23" stroke={accent} strokeOpacity="0.65" />
          </motion.g>
        ))}
        <path d="M105 170 H390" stroke="#35D6A0" strokeWidth="2" strokeDasharray="6 6" />
        <text x="280" y="206" textAnchor="middle" fill="#9CAFA5" fontSize="11" fontFamily="monospace">
          SEQUENTIAL ORDER // FAIRNESS & FLOW
        </text>
      </svg>
    );
  }

  if (visualId === 'share-space') {
    return (
      <svg
        viewBox="0 0 560 220"
        className="w-full h-44 sm:h-52 rounded-xl bg-[#07110E] border border-[rgba(150,190,170,0.14)]"
        role="img"
        aria-label="Illustration of commuters holding overhead rails and tucking bags neatly in a shared aisle"
      >
        <rect width="560" height="220" fill="#07110E" />
        <rect x="40" y="34" width="480" height="152" rx="14" fill="#0B1713" stroke="#96BEAA" strokeOpacity="0.18" />
        <line x1="70" y1="58" x2="490" y2="58" stroke="#83E8C0" strokeWidth="3" />
        {[165, 280, 395].map((x, i) => (
          <g key={x}>
            <line x1={x - 16} y1="58" x2={x - 16} y2="82" stroke="#35D6A0" strokeWidth="2.5" />
            <circle cx={x} cy="94" r="13" fill="#83E8C0" opacity="0.8" />
            <rect x={x - 15} y="110" width="30" height="52" rx="9" fill="#10221B" stroke="#35D6A0" strokeWidth="1.5" />
            <rect x={x - 10} y="122" width="20" height="22" rx="5" fill="#35D6A0" fillOpacity="0.35" />
            <circle cx={x} cy="128" r={decoded ? 28 : 34} fill="none" stroke={accent} strokeOpacity="0.28" strokeDasharray="4 4" />
            {i < 2 && (
              <path d={`M${x + 36} 130 H${x + 78}`} stroke="#83E8C0" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="3 3" />
            )}
          </g>
        ))}
        <text x="280" y="206" textAnchor="middle" fill="#9CAFA5" fontSize="11" fontFamily="monospace">
          MINIMAL FOOTPRINT // SHARED BOUNDARIES
        </text>
      </svg>
    );
  }

  if (visualId === 'polite-speech') {
    return (
      <svg
        viewBox="0 0 560 220"
        className="w-full h-44 sm:h-52 rounded-xl bg-[#07110E] border border-[rgba(150,190,170,0.14)]"
        role="img"
        aria-label="Illustration of two strangers exchanging respectful greetings in public transit"
      >
        <rect width="560" height="220" fill="#07110E" />
        <rect x="40" y="34" width="480" height="152" rx="14" fill="#0B1713" stroke="#96BEAA" strokeOpacity="0.18" />
        <circle cx="170" cy="112" r="16" fill="#35D6A0" />
        <rect x="152" y="132" width="36" height="44" rx="10" fill="#152C23" stroke="#35D6A0" />
        <circle cx="390" cy="112" r="16" fill="#F1F7F3" opacity="0.85" />
        <rect x="372" y="132" width="36" height="44" rx="10" fill="#152C23" stroke="#83E8C0" />
        <motion.g
          animate={{ scale: decoded ? [1, 1.03, 1] : 1 }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <rect x="198" y="54" width="136" height="32" rx="10" fill="#10221B" stroke="#35D6A0" />
          <text x="266" y="74" textAnchor="middle" fill="#83E8C0" fontSize="11" fontFamily="monospace">
            "Excuse me..."
          </text>
          <rect x="242" y="96" width="124" height="30" rx="10" fill="#35D6A0" fillOpacity="0.2" stroke="#83E8C0" />
          <text x="304" y="115" textAnchor="middle" fill="#F1F7F3" fontSize="11" fontFamily="monospace">
            "Dhonnobad!"
          </text>
        </motion.g>
        <text x="280" y="206" textAnchor="middle" fill="#9CAFA5" fontSize="11" fontFamily="monospace">
          RESPECTFUL TONE // COOPERATION UNLOCKED
        </text>
      </svg>
    );
  }

  // give-room
  return (
    <svg
      viewBox="0 0 560 220"
      className="w-full h-44 sm:h-52 rounded-xl bg-[#07110E] border border-[rgba(150,190,170,0.14)]"
      role="img"
      aria-label="Illustration of standing passengers shifting deeper down the aisle to clear the doorway"
    >
      <rect width="560" height="220" fill="#07110E" />
      <rect x="40" y="34" width="480" height="152" rx="14" fill="#0B1713" stroke="#96BEAA" strokeOpacity="0.18" />
      {/* Door Opening on Left */}
      <rect x="64" y="64" width="76" height="114" rx="8" fill="#07110E" stroke="#35D6A0" strokeDasharray="5 4" />
      <text x="102" y="125" textAnchor="middle" fill="#35D6A0" fontSize="10" fontFamily="monospace">
        ENTRY CLEAR
      </text>
      {/* Shifting Riders */}
      <motion.g
        animate={{ x: decoded ? 44 : 0 }}
        transition={{ duration: 0.7 }}
      >
        <circle cx="240" cy="94" r="13" fill="#83E8C0" />
        <rect x="226" y="110" width="28" height="48" rx="9" fill="#152C23" stroke="#35D6A0" />
        <circle cx="310" cy="94" r="13" fill="#F1F7F3" opacity="0.85" />
        <rect x="296" y="110" width="28" height="48" rx="9" fill="#152C23" stroke="#83E8C0" />
      </motion.g>
      <path d="M165 130 H218" stroke="#35D6A0" strokeWidth="3" strokeLinecap="round" />
      <polygon points="218,124 230,130 218,136" fill="#35D6A0" />
      <text x="280" y="206" textAnchor="middle" fill="#9CAFA5" fontSize="11" fontFamily="monospace">
        STEPPING INWARD // COLLECTIVE ACCESS
      </text>
    </svg>
  );
}
