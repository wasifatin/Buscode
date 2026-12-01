import { motion } from 'motion/react';
import busInteriorImg from '@/assets/images/bus-interior.webp';
import dhakaStopImg from '@/assets/images/dhaka-bus-stop.webp';
import type { SimulatorScenario, SimulatorScenarioOption } from '@/types';

interface BusSceneProps {
  scenario: SimulatorScenario;
  lastOption: SimulatorScenarioOption | null;
  completed: boolean;
}

export function BusScene({ scenario, lastOption, completed }: BusSceneProps) {
  const isCabinScene =
    (scenario.phase === 'paying-fare' || scenario.phase === 'etiquette') && !completed;

  const isWrongBus = lastOption?.outcomeType === 'wrong-bus';
  const isUnsafe = lastOption?.outcomeType === 'unsafe';
  const isCourteous = lastOption?.outcomeType === 'courteous';
  const isFarePaid = lastOption?.outcomeType === 'fare-paid';
  const isExited = lastOption?.outcomeType === 'exited' || completed;

  const busX = isWrongBus
    ? 490
    : scenario.phase === 'choose-bus'
    ? 175
    : scenario.phase === 'boarding'
    ? 255
    : isExited
    ? 280
    : 265;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[rgba(150,190,170,0.2)] bg-[#07110E] aspect-[16/9] min-h-[240px]">
      {/* Atmospheric Context Backdrop */}
      <img
        src={isCabinScene ? busInteriorImg : dhakaStopImg}
        alt={
          isCabinScene
            ? 'Inside simulated Dhaka public bus cabin with passengers seated and standing calmly'
            : 'Simulated Dhaka transit avenue and bus stop shelter at twilight'
        }
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#07110E] via-[#07110E]/60 to-[#07110E]/75"
      />

      {isCabinScene ? (
        /* Interactive Cabin View for Fare Exchange & Etiquette */
        <svg
          viewBox="0 0 720 405"
          className="relative z-10 h-full w-full"
          role="img"
          aria-label="Simulated Dhaka bus cabin showing passenger interaction and fare exchange"
        >
          {/* Cabin Window Frame */}
          <rect x="38" y="28" width="644" height="334" rx="18" fill="#0B1713" fillOpacity="0.72" stroke="#35D6A0" strokeOpacity="0.28" />
          <line x1="70" y1="68" x2="650" y2="68" stroke="#83E8C0" strokeOpacity="0.5" strokeWidth="3" />

          {/* Simulated Fare Matrix Header */}
          <rect x="64" y="42" width="290" height="28" rx="6" fill="#07110E" stroke="#35D6A0" strokeOpacity="0.45" />
          <text x="209" y="60" textAnchor="middle" fill="#83E8C0" fontSize="11" fontFamily="monospace">
            ROUTE B-04 CABIN // SIMULATED TRAINING
          </text>

          {/* Explorer Figure */}
          <motion.g
            animate={{
              x: isCourteous ? 65 : 0,
              y: isCourteous ? -8 : 0,
            }}
            transition={{ duration: 0.45 }}
          >
            <circle cx="195" cy="185" r="18" fill="#83E8C0" />
            <rect x="174" y="207" width="42" height="72" rx="12" fill="#10221B" stroke="#35D6A0" strokeWidth="2" />
            <text x="195" y="246" textAnchor="middle" fill="#35D6A0" fontSize="10" fontFamily="monospace">
              YOU
            </text>
          </motion.g>

          {/* Conductor or Older Passenger depending on phase */}
          {scenario.phase === 'paying-fare' ? (
            <g>
              <circle cx="490" cy="182" r="18" fill="#E5B567" />
              <rect x="469" y="204" width="42" height="75" rx="12" fill="#152C23" stroke="#E5B567" strokeWidth="2" />
              <text x="490" y="245" textAnchor="middle" fill="#E5B567" fontSize="9.5" fontFamily="monospace">
                CREW
              </text>
              {/* Animated Fare Exchange Pulse */}
              <motion.g
                animate={{
                  x: isFarePaid ? [0, 140] : [0, 12, 0],
                  opacity: isFarePaid ? [1, 1] : 0.75,
                }}
                transition={{ duration: isFarePaid ? 0.65 : 2, repeat: isFarePaid ? 0 : Infinity }}
              >
                <rect x="260" y="206" width="66" height="32" rx="7" fill="#35D6A0" fillOpacity={isFarePaid ? 0.95 : 0.22} stroke="#35D6A0" />
                <text
                  x="293"
                  y="226"
                  textAnchor="middle"
                  fill={isFarePaid ? '#07110E' : '#83E8C0'}
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  25 BDT*
                </text>
              </motion.g>
            </g>
          ) : (
            <g>
              {/* Priority Seat + Older Rider */}
              <rect x="158" y="232" width="76" height="58" rx="8" fill="#10221B" stroke="#35D6A0" strokeOpacity="0.5" />
              <motion.g
                animate={{
                  x: isCourteous ? -220 : 0,
                  y: isCourteous ? 6 : 0,
                }}
                transition={{ duration: 0.6 }}
              >
                <circle cx="430" cy="184" r="18" fill="#F1F7F3" />
                <rect x="409" y="206" width="42" height="72" rx="12" fill="#152C23" stroke="#F1F7F3" strokeOpacity="0.65" />
                <rect x="382" y="236" width="22" height="32" rx="5" fill="#E5B567" fillOpacity="0.45" stroke="#E5B567" />
              </motion.g>
            </g>
          )}

          {/* Status Overlay */}
          <rect x="64" y="314" width="592" height="32" rx="8" fill="#07110E" fillOpacity="0.88" stroke={lastOption && !lastOption.isCorrect ? '#E57A6D' : '#35D6A0'} strokeOpacity="0.45" />
          <text x="84" y="334" fill="#F1F7F3" fontSize="11.5" fontFamily="monospace">
            {lastOption
              ? isFarePaid
                ? 'STATUS: SIMULATED FARE PAID (25 BDT*) // RECEIPT ISSUED'
                : isCourteous
                ? 'STATUS: SEAT OFFERED // SHARED HARMONY +100%'
                : 'STATUS: FRICTION DETECTED — ADJUST APPROACH'
              : `STATUS: ${scenario.locationLabel.en.toUpperCase()}`}
          </text>
        </svg>
      ) : (
        /* Animated Dhaka Street & Bus Stop Simulation */
        <svg
          viewBox="0 0 720 405"
          className="relative z-10 h-full w-full"
          role="img"
          aria-label="Simulated Dhaka street with moving buses and roadside bus stop bay"
        >
          {/* Road Surface */}
          <rect x="0" y="255" width="720" height="150" fill="#07110E" fillOpacity="0.82" />
          <line x1="0" y1="258" x2="720" y2="258" stroke="#35D6A0" strokeOpacity="0.4" strokeWidth="2" />
          <line x1="0" y1="330" x2="720" y2="330" stroke="#96BEAA" strokeOpacity="0.22" strokeWidth="2" strokeDasharray="24 18" />

          {/* Stop Shelter */}
          <g>
            <rect x="515" y="138" width="165" height="118" rx="8" fill="#10221B" fillOpacity="0.88" stroke="#35D6A0" strokeOpacity="0.45" />
            <rect x="525" y="114" width="145" height="22" rx="5" fill="#07110E" stroke="#35D6A0" />
            <text x="598" y="129" textAnchor="middle" fill="#83E8C0" fontSize="10" fontFamily="monospace">
              {scenario.phase === 'exiting' || isExited ? 'UNIVERSITY PLAZA' : 'ARRIVAL BAY'}
            </text>
          </g>

          {/* Explorer Figure */}
          <motion.g
            animate={{
              x: isExited ? 540 : scenario.phase === 'boarding' && lastOption?.isCorrect ? 360 : 540,
              y: isUnsafe ? 32 : 0,
              opacity: scenario.phase === 'boarding' && lastOption?.isCorrect ? 0.35 : 1,
            }}
            transition={{ duration: 0.6 }}
          >
            <circle cx="0" cy="202" r="12" fill="#35D6A0" />
            <rect x="-11" y="216" width="22" height="38" rx="7" fill="#83E8C0" fillOpacity="0.8" />
            <text x="0" y="184" textAnchor="middle" fill="#35D6A0" fontSize="9" fontFamily="monospace">
              YOU
            </text>
          </motion.g>

          {/* Animated Active Bus */}
          <motion.g
            animate={{ x: busX }}
            transition={{ duration: 0.75, ease: 'easeInOut' }}
            className="animate-bus-bob"
          >
            <rect
              x="0"
              y="148"
              width="255"
              height="108"
              rx="16"
              fill="#10221B"
              stroke={isWrongBus ? '#E57A6D' : '#35D6A0'}
              strokeWidth="2.4"
            />
            <rect x="18" y="160" width="110" height="20" rx="4" fill="#07110E" stroke="#35D6A0" />
            <text x="73" y="174" textAnchor="middle" fill={isWrongBus ? '#E57A6D' : '#35D6A0'} fontSize="10" fontFamily="monospace">
              {isWrongBus ? 'WRONG ROUTE' : 'B-04 // UNIV. PLAZA'}
            </text>
            <rect x="18" y="188" width="52" height="44" rx="6" fill="#07110E" stroke="#96BEAA" strokeOpacity="0.4" />
            <rect x="82" y="188" width="58" height="44" rx="6" fill="#07110E" stroke="#96BEAA" strokeOpacity="0.4" />
            <rect x="152" y="188" width="44" height="66" rx="5" fill="#07110E" stroke="#83E8C0" strokeWidth="1.5" />
            <rect x="206" y="188" width="34" height="44" rx="6" fill="#07110E" stroke="#96BEAA" strokeOpacity="0.4" />
            <circle cx="52" cy="258" r="17" fill="#07110E" stroke="#83E8C0" strokeWidth="3" />
            <circle cx="195" cy="258" r="17" fill="#07110E" stroke="#83E8C0" strokeWidth="3" />
            <polygon points="255,222 330,204 330,248 255,238" fill="#E5B567" opacity="0.22" />
          </motion.g>

          {/* Live HUD Strip */}
          <rect x="24" y="20" width="380" height="30" rx="8" fill="#07110E" fillOpacity="0.86" stroke="#35D6A0" strokeOpacity="0.35" />
          <text x="40" y="39" fill="#83E8C0" fontSize="11" fontFamily="monospace">
            {isExited
              ? 'MISSION TELEMETRY: SAFELY EXITED AT UNIVERSITY PLAZA'
              : isWrongBus
              ? 'ALERT: VEHICLE DIVERTING FROM TARGET CORRIDOR'
              : isUnsafe
              ? 'SAFETY ALERT: VEHICLE IN MOTION — RETRY SAFE PROTOCOL'
              : `SIMULATION PHASE 0${scenario.stepNumber}: ${scenario.locationLabel.en.toUpperCase()}`}
          </text>
        </svg>
      )}
    </div>
  );
}
