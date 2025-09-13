import { DayType } from './types';

export const MONTH_NAMES = [
  "Gennaio", "Febbraio", "Marzo", "Aprile", "Maggio", "Giugno",
  "Luglio", "Agosto", "Settembre", "Ottobre", "Novembre", "Dicembre"
];

export const DAY_NAMES_SHORT = ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"];

export const DAY_TYPE_OPTIONS = [
  { value: DayType.PLACEHOLDER, label: '-----' },
  { value: DayType.LAVORO, label: 'LAVORO' },
  { value: DayType.LICENZA_ORDINARIA, label: 'LICENZA ORDINARIA' },
  { value: DayType.PERMESSO_937, label: '937/77' },
  { value: DayType.RECUPERO_FESTIVITA, label: 'RECUPERO FESTIVITÀ' },
  { value: DayType.RECUPERO_ORE, label: 'RECUPERO ORE' },
  { value: DayType.RIPOSO, label: 'RIPOSO' },
  { value: DayType.MALATTIA, label: 'MALATTIA' },
  { value: DayType.GUARDIA, label: 'GUARDIA' },
];

export const DAY_TYPE_SHORT_LABELS: { [key in DayType]?: string } = {
  [DayType.LICENZA_ORDINARIA]: 'F',
  [DayType.PERMESSO_937]: 'P',
  [DayType.RECUPERO_FESTIVITA]: 'RF',
  [DayType.RECUPERO_ORE]: 'R',
  [DayType.RIPOSO]: 'RP',
  [DayType.MALATTIA]: 'M',
  [DayType.GUARDIA]: 'G',
};


export const STANDARD_WORK_MINUTES_WEEKDAY = 480; // 8 hours
export const STANDARD_WORK_MINUTES_FRIDAY = 360; // 6 hours