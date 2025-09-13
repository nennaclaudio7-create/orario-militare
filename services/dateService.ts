
import { HolidayMap } from '../types';

export const getEaster = (year: number): Date => {
  const f = Math.floor;
  const G = year % 19;
  const C = f(year / 100);
  const H = (C - f(C / 4) - f((8 * C + 13) / 25) + 19 * G + 15) % 30;
  const I = H - f(H / 28) * (1 - f(29 / (H + 1)) * f((21 - G) / 11));
  const J = (year + f(year / 4) + I + 2 - C + f(C / 4)) % 7;
  const L = I - J;
  const month = 3 + f((L + 40) / 44);
  const day = L + 28 - 31 * f(month / 4);
  return new Date(year, month - 1, day);
};

export const getHolidaysForYear = (year: number, patronSaintDate: string): HolidayMap => {
  const easter = getEaster(year);
  const pasquetta = new Date(easter);
  pasquetta.setDate(pasquetta.getDate() + 1);
  const holidays: HolidayMap = {
    '1-1': 'Capodanno',
    '1-6': 'Epifania',
    [`${easter.getMonth() + 1}-${easter.getDate()}`]: 'Pasqua',
    [`${pasquetta.getMonth() + 1}-${pasquetta.getDate()}`]: 'Pasquetta',
    '4-25': 'Liberazione',
    '5-1': 'Lavoratori',
    '6-2': 'Repubblica',
    '8-15': 'Ferragosto',
    '11-1': 'Santi',
    '12-8': 'Immacolata',
    '12-25': 'Natale',
    '12-26': 'S. Stefano',
  };
  if (patronSaintDate && patronSaintDate.match(/^\d{1,2}-\d{1,2}$/)) {
    const parts = patronSaintDate.split('-');
    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10);
    holidays[`${month}-${day}`] = 'SANTO PATRONO';
  }
  return holidays;
};

export const parseTimeToMinutes = (timeString?: string): number => {
  if (!timeString) return 0;
  const parts = String(timeString).split(':');
  const hours = parseInt(parts[0], 10) || 0;
  const minutes = parseInt(parts[1], 10) || 0;
  return (hours * 60) + minutes;
};

export const formatMinutesToHHMM = (totalMinutes?: number): string => {
  if (totalMinutes === undefined || isNaN(totalMinutes)) return "0:00";
  const sign = totalMinutes < 0 ? "-" : "";
  const absMinutes = Math.abs(Math.round(totalMinutes));
  const hours = Math.floor(absMinutes / 60);
  const minutes = absMinutes % 60;
  return `${sign}${hours}:${String(minutes).padStart(2, '0')}`;
};
