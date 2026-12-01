import * as Dialog from '@radix-ui/react-dialog';
import { CheckCircle, List, X } from '@phosphor-icons/react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PRIMARY_NAV_ITEMS, SETTINGS_NAV_ITEM } from '@/components/layout/navigation';
import { UI_COPY } from '@/data/translations';
import { useLanguage } from '@/hooks/useLanguage';
import { useProgress } from '@/hooks/useProgress';
import { cn } from '@/lib/utils';

export function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { text } = useLanguage();
  const { state } = useProgress();

  const primaryMobile = PRIMARY_NAV_ITEMS.filter((item) => item.mobilePrimary);

  const isNavDone = (id: string): boolean => {
    if (id === 'basics') return state.completedModules.includes('transportation');
    if (id === 'bus-system') return state.completedModules.includes('bus-system');
    if (id === 'journey') return state.completedModules.includes('journey');
    if (id === 'simulator') return state.simulator.completed;
    if (id === 'behavior') return state.behavior.completedScenarioIds.length >= 5;
    if (id === 'final-mission') return state.finalMission.completed;
    return false;
  };

  return (
    <>
      <nav
        aria-label="Mobile Bottom Navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 border-t border-[rgba(150,190,170,0.16)] bg-[#0B1713]/95 backdrop-blur-md px-2 pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-5 gap-1 py-1.5">
          {primaryMobile.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.to || (item.id === 'basics' && pathname.startsWith('/learn'));

            return (
              <Link
                key={item.id}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 px-1 min-h-[52px] text-[10px] font-medium transition-colors',
                  active ? 'text-[#35D6A0] bg-[#35D6A0]/12' : 'text-[#9CAFA5] hover:text-[#F1F7F3]'
                )}
              >
                <Icon size={20} weight={active ? 'fill' : 'duotone'} />
                <span className="truncate max-w-[64px]">{text(item.label)}</span>
              </Link>
            );
          })}

          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label={text(UI_COPY.nav.menu)}
                className="flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 px-1 min-h-[52px] text-[10px] font-medium text-[#9CAFA5] hover:text-[#F1F7F3] cursor-pointer"
              >
                <List size={20} weight="bold" />
                <span>{text(UI_COPY.nav.menu)}</span>
              </button>
            </Dialog.Trigger>

            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-40 bg-black/70 backdrop-blur-xs" />
              <Dialog.Content className="fixed inset-x-0 bottom-0 z-50 rounded-t-3xl border-t border-[rgba(150,190,170,0.2)] bg-[#0B1713] p-5 pb-8 max-h-[85dvh] overflow-y-auto focus:outline-none">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <Dialog.Title className="text-base font-semibold text-[#F1F7F3]">
                      {text(UI_COPY.brand.name)} — {text(UI_COPY.nav.menu)}
                    </Dialog.Title>
                    <Dialog.Description className="font-mono text-[11px] text-[#35D6A0]">
                      {text(UI_COPY.brand.protocolTag)}
                    </Dialog.Description>
                  </div>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close navigation drawer"
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-[rgba(150,190,170,0.18)] bg-[#10221B] text-[#9CAFA5] cursor-pointer"
                    >
                      <X size={18} />
                    </button>
                  </Dialog.Close>
                </div>

                <div className="grid grid-cols-1 gap-1.5">
                  {[...PRIMARY_NAV_ITEMS, SETTINGS_NAV_ITEM].map((item) => {
                    const Icon = item.icon;
                    const active = pathname === item.to;
                    const done = isNavDone(item.id);
                    return (
                      <Link
                        key={item.id}
                        to={item.to}
                        onClick={() => setOpen(false)}
                        className={cn(
                          'flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-medium border',
                          active
                            ? 'bg-[#35D6A0]/15 border-[#35D6A0]/45 text-[#F1F7F3]'
                            : 'bg-[#10221B]/60 border-[rgba(150,190,170,0.12)] text-[#9CAFA5]'
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <Icon size={20} weight={active ? 'fill' : 'duotone'} className="text-[#35D6A0]" />
                          <span>{text(item.label)}</span>
                        </span>
                        {done && <CheckCircle size={17} weight="fill" className="text-[#35D6A0]" />}
                      </Link>
                    );
                  })}
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </nav>
    </>
  );
}
