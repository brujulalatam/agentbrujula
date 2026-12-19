import type { IconName } from '@/components/ui/icons';
import type { LandingCopy } from '@/i18n/landing';

/** A task chip of the composer and of the phone's hero. */
export type Chip = { label: string; icon: IconName };

export const chipsOf = (c: LandingCopy): Chip[] => [
  { label: c.chips.research, icon: 'search' },
  { label: c.chips.write, icon: 'pen' },
  { label: c.chips.rivals, icon: 'eye' },
  { label: c.chips.decide, icon: 'scale' },
];
