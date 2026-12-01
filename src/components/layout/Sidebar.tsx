import { CaretLeft, CaretRight, CheckCircle } from '@phosphor-icons/react';
import { Link, useLocation } from 'react-router-dom';
import { ProgressIndicator } from '@/components/common/ProgressIndicator';
import { PRIMARY_NAV_ITEMS, SETTINGS_NAV_ITEM } from '@/components/layout/navigation';
import { UI_COPY } from '@/data/translations';
import { useLanguage } from '@/hooks/useLanguage';
import { useProgress } from '@/hooks/useProgress';
import { useSound } from '@/hooks/useSound';
import { cn } from '@/lib/utils';

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export function Sidebar({ collapsed, onToggleCollapse }: SidebarProps) {
  const { pathname } = useLocation();
  const { text, num } = useLanguage();
  const { state, report } = useProgress();
  const { playClick } = useSound(state.sound, state.language);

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
    <aside
      aria-label="Mission Navigation"
      className={cn(
        'hidden md:flex flex-col shrink-0 border-r border-[rgba(150,190,170,0.14)] bg-[#0B1713] transition-all duration-300 sticky top-0 h-dvh z-30',
        collapsed ? 'w-[76px]' : 'w-64'
      )}
    >
      <div className="flex items-center justify-between gap-2 px-4 h-16 border-b border-[rgba(150,190,170,0.12)]">
        <Link
          to="/"
          onClick={playClick}
          className={cn(
            'flex items-center gap-2.5 overflow-hidden rounded-lg focus-visible:outline-2 focus-visible:outline-[#35D6A0]',
            collapsed && 'justify-center w-full'
          )}
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#35D6A0]/45 bg-[#10221B] text-[#35D6A0]">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
              <rect x="4" y="5" width="16" height="12" rx="3" stroke="currentColor" strokeWidth="1.8" />
              <path d="M7 10H17" stroke="#83E8C0" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="8" cy="14" r="1.2" fill="currentColor" />
              <circle cx="16" cy="14" r="1.2" fill="currentColor" />
              <path d="M12 2V5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </span>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-sm font-semibold tracking-wider text-[#F1F7F3] truncate">
                {text(UI_COPY.brand.name)}
              </p>
              <p className="font-mono text-[10px] text-[#35D6A0] truncate">EARTH-01 OS</p>
            </div>
          )}
        </Link>

        {!collapsed && (
          <button
            type="button"
            onClick={() => {
              playClick();
              onToggleCollapse();
            }}
            aria-label="Collapse navigation"
            className="flex h-7 w-7 items-center justify-center rounded-lg text-[#9CAFA5] hover:bg-[#10221B] hover:text-[#F1F7F3] cursor-pointer"
          >
            <CaretLeft size={15} />
          </button>
        )}
      </div>

      {collapsed && (
        <div className="px-2 pt-3 flex justify-center">
          <button
            type="button"
            onClick={() => {
              playClick();
              onToggleCollapse();
            }}
            aria-label="Expand navigation"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[rgba(150,190,170,0.16)] bg-[#10221B] text-[#9CAFA5] hover:text-[#F1F7F3] cursor-pointer"
          >
            <CaretRight size={15} />
          </button>
        </div>
      )}

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {PRIMARY_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            pathname === item.to ||
            (item.id === 'basics' && pathname === '/learn');
          const done = isNavDone(item.id);

          return (
            <Link
              key={item.id}
              to={item.to}
              onClick={playClick}
              title={collapsed ? text(item.label) : undefined}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'group flex items-center justify-between gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150',
                active
                  ? 'bg-[#35D6A0]/15 text-[#F1F7F3] border border-[#35D6A0]/40'
                  : 'text-[#9CAFA5] border border-transparent hover:bg-[#10221B] hover:text-[#F1F7F3]',
                collapsed && 'justify-center px-2'
              )}
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon
                  size={19}
                  weight={active ? 'fill' : 'duotone'}
                  className={cn(
                    'shrink-0 transition-colors',
                    active ? 'text-[#35D6A0]' : 'text-[#9CAFA5] group-hover:text-[#83E8C0]'
                  )}
                />
                {!collapsed && <span className="truncate">{text(item.label)}</span>}
              </span>
              {!collapsed && done && (
                <CheckCircle
                  size={15}
                  weight="fill"
                  className="text-[#35D6A0] shrink-0"
                  aria-label="Completed"
                />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-[rgba(150,190,170,0.12)] space-y-3">
        {!collapsed && (
          <div className="rounded-xl border border-[rgba(150,190,170,0.12)] bg-[#10221B]/80 p-3 space-y-2">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-mono text-[#35D6A0]">{report.knowledgeLevelCode}</span>
              <span className="font-mono text-[#83E8C0]">{num(report.completionPercentage)}%</span>
            </div>
            <p className="text-xs font-medium text-[#F1F7F3] truncate">
              {text(report.knowledgeLevelTitle)}
            </p>
            <ProgressIndicator value={report.completionPercentage} size="sm" />
          </div>
        )}

        <Link
          to={SETTINGS_NAV_ITEM.to}
          onClick={playClick}
          title={collapsed ? text(SETTINGS_NAV_ITEM.label) : undefined}
          aria-current={pathname === SETTINGS_NAV_ITEM.to ? 'page' : undefined}
          className={cn(
            'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
            pathname === SETTINGS_NAV_ITEM.to
              ? 'bg-[#35D6A0]/15 text-[#F1F7F3] border border-[#35D6A0]/40'
              : 'text-[#9CAFA5] border border-transparent hover:bg-[#10221B] hover:text-[#F1F7F3]',
            collapsed && 'justify-center px-2'
          )}
        >
          <SETTINGS_NAV_ITEM.icon size={19} weight="duotone" className="shrink-0" />
          {!collapsed && <span className="truncate">{text(SETTINGS_NAV_ITEM.label)}</span>}
        </Link>
      </div>
    </aside>
  );
}
