import {
  BookOpenText,
  Bus,
  Compass,
  FlagCheckered,
  GearSix,
  Path,
  Planet,
  Trophy,
  UsersThree,
} from '@phosphor-icons/react';
import { UI_COPY } from '@/data/translations';
import type { LocalizedText } from '@/types';

export interface NavItemConfig {
  id: string;
  to: string;
  matchPrefix?: string;
  label: LocalizedText;
  icon: React.ComponentType<{
    size?: number;
    weight?: 'regular' | 'duotone' | 'fill';
    className?: string;
  }>;
  mobilePrimary?: boolean;
}

export const PRIMARY_NAV_ITEMS: NavItemConfig[] = [
  {
    id: 'overview',
    to: '/dashboard',
    label: UI_COPY.nav.missionOverview,
    icon: Planet,
    mobilePrimary: true,
  },
  {
    id: 'basics',
    to: '/learn/transportation',
    label: UI_COPY.nav.learnBasics,
    icon: BookOpenText,
    mobilePrimary: true,
  },
  {
    id: 'bus-system',
    to: '/learn/bus-system',
    label: UI_COPY.nav.understandBus,
    icon: Bus,
  },
  {
    id: 'journey',
    to: '/learn/journey',
    label: UI_COPY.nav.learnJourney,
    icon: Path,
  },
  {
    id: 'simulator',
    to: '/simulator',
    label: UI_COPY.nav.journeySimulator,
    icon: Compass,
    mobilePrimary: true,
  },
  {
    id: 'behavior',
    to: '/behavior',
    label: UI_COPY.nav.humanBehavior,
    icon: UsersThree,
    mobilePrimary: true,
  },
  {
    id: 'final-mission',
    to: '/final-mission',
    label: UI_COPY.nav.finalMission,
    icon: FlagCheckered,
  },
  {
    id: 'knowledge',
    to: '/report',
    label: UI_COPY.nav.myKnowledge,
    icon: Trophy,
  },
];

export const SETTINGS_NAV_ITEM: NavItemConfig = {
  id: 'settings',
  to: '/settings',
  label: UI_COPY.nav.settings,
  icon: GearSix,
};
