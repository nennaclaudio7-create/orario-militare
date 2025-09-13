
export enum DayType {
  PLACEHOLDER = 'placeholder',
  LAVORO = '',
  LICENZA_ORDINARIA = 'F',
  PERMESSO_937 = 'P',
  RECUPERO_FESTIVITA = 'RF',
  RECUPERO_ORE = 'R',
  RIPOSO = 'RP',
  MALATTIA = 'M',
  GUARDIA = 'G',
}

export interface TimeEntry {
  start?: string;
  end?: string;
}

export interface DayData {
  type: DayType;
  entries: TimeEntry[];
  workedMinutes?: number;
  overtimeDeltaMinutes?: number;
}

export interface YearData {
  [dateString: string]: DayData;
}

export interface AppSettings {
  employeeName: string;
  availableLeaveDays: string;
  recoveryHolidays: string;
  previousOvertimeHours: string;
  patronSaintDate: string;
}

export interface HolidayMap {
  [key: string]: string;
}

export enum View {
  SETTINGS = 'settings',
  CALENDAR = 'calendar',
}
