import { MapPin } from '@phosphor-icons/react';
import { SIMULATOR_ROUTES, SIMULATOR_TARGET_STOP } from '@/data/scenarios';
import { UI_COPY } from '@/data/translations';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/lib/utils';

interface RouteDisplayProps {
  currentStepIndex: number;
  selectedBusCode: string | null;
}

export function RouteDisplay({ currentStepIndex, selectedBusCode }: RouteDisplayProps) {
  const { text } = useLanguage();
  const b04 = SIMULATOR_ROUTES.find((r) => r.code === 'B-04')!;

  // Map simulator step (0..4) to stop index along B-04 (0..3)
  const activeStopIndex =
    currentStepIndex <= 1 ? 0 : currentStepIndex === 2 ? 1 : currentStepIndex === 3 ? 2 : 3;

  return (
    <div className="rounded-2xl border border-[rgba(150,190,170,0.16)] bg-[#0B1713] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <MapPin size={16} weight="duotone" className="text-[#35D6A0]" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-wider text-[#83E8C0]">
            {text(UI_COPY.simulator.targetDestination)}: {text(SIMULATOR_TARGET_STOP)}
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#9CAFA5]">
          {selectedBusCode ? `VEHICLE: ${selectedBusCode}` : 'CORRIDOR RADAR'}
        </span>
      </div>

      {/* Fictional Corridor Cards */}
      {currentStepIndex === 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {SIMULATOR_ROUTES.map((route) => (
            <div
              key={route.code}
              className={cn(
                'rounded-xl border p-3 space-y-1.5 bg-[#07110E]/85',
                selectedBusCode === route.code
                  ? route.isTarget
                    ? 'border-[#35D6A0]'
                    : 'border-[#E57A6D]'
                  : 'border-[rgba(150,190,170,0.14)]'
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-[#35D6A0]">
                  LINE {route.code}
                </span>
                <span className="font-mono text-[10px] text-[#9CAFA5]">SIMULATED</span>
              </div>
              <p className="text-xs font-semibold text-[#F1F7F3]">{text(route.name)}</p>
              <p className="text-[11px] text-[#9CAFA5]">
                {route.stops.map((s) => text(s)).join(' → ')}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="pt-1">
          <div className="grid grid-cols-5 gap-2">
            {b04.stops.map((stop, idx) => {
              const reached = idx < activeStopIndex;
              const current = idx === activeStopIndex;
              const isGoal = idx === 3;
              return (
                <div
                  key={stop.en}
                  className={cn(
                    'rounded-xl border px-2.5 py-2 text-center transition-colors',
                    current
                      ? 'border-[#35D6A0] bg-[#35D6A0]/15 text-[#F1F7F3]'
                      : reached
                      ? 'border-[#35D6A0]/40 bg-[#10221B] text-[#83E8C0]'
                      : isGoal
                      ? 'border-[#83E8C0]/35 bg-[#07110E] text-[#83E8C0]'
                      : 'border-[rgba(150,190,170,0.12)] bg-[#07110E] text-[#9CAFA5]'
                  )}
                >
                  <span className="font-mono text-[10px] block text-[#35D6A0]">
                    0{idx + 1}
                  </span>
                  <span className="text-[11px] font-medium leading-tight block mt-0.5">
                    {text(stop)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
