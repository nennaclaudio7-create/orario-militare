import React from 'react';
import { DayData, DayType } from '../types';
import { DAY_NAMES_SHORT, DAY_TYPE_SHORT_LABELS } from '../constants';
import { formatMinutesToHHMM } from '../services/dateService';

interface DayCellProps {
    dateString: string;
    dayData?: DayData;
    holidayName: string;
    onClick: (dateString: string) => void;
    isToday: boolean;
}

const DayCell: React.FC<DayCellProps> = ({ dateString, dayData, holidayName, onClick, isToday }) => {
    const date = new Date(dateString + 'T00:00:00'); // Ensure local timezone
    const day = date.getDate();
    const dayOfWeek = date.getDay();
    const dayName = DAY_NAMES_SHORT[dayOfWeek === 0 ? 6 : dayOfWeek - 1];

    const dayTypeLabel = dayData?.type ? DAY_TYPE_SHORT_LABELS[dayData.type] : null;

    let bgClass = 'bg-surface hover:bg-background';
    if (dayOfWeek === 6) bgClass = 'bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30'; // Saturday
    if (dayOfWeek === 0) bgClass = 'bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30'; // Sunday

    const hoursToShow = () => {
        if (!dayData) return null;
        const totalMinutes = (dayData.workedMinutes || 0) + (dayData.overtimeDeltaMinutes || 0);

        if (dayData.type === DayType.RIPOSO && (dayData.overtimeDeltaMinutes || 0) > 0) {
            return (
                <span className="text-special">{formatMinutesToHHMM(dayData.overtimeDeltaMinutes)}</span>
            );
        }

        if (totalMinutes > 0) {
            return (
                <span>{formatMinutesToHHMM(totalMinutes)}</span>
            );
        }

        return null;
    };

    return (
        <button 
            onClick={() => onClick(dateString)}
            className={`min-h-[7rem] flex flex-col rounded-md border p-1 text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent ${bgClass} ${holidayName ? 'border-danger/50' : 'border-border-color'}`}
        >
            {/* Top section: Date */}
            <div className="flex justify-between items-start">
                <div className="flex items-center gap-1">
                    <span className="text-xs text-secondary sm:hidden">{dayName}</span>
                    <span className={`
                        text-xs leading-none
                        ${isToday
                            ? 'bg-accent text-white h-5 w-5 flex items-center justify-center rounded-full'
                            : 'text-primary'}
                    `}>
                        {day}
                    </span>
                </div>
                {dayTypeLabel && (
                    <span className="text-[10px] font-bold bg-gray-200 dark:bg-gray-600 text-primary rounded-full px-1.5 py-0.5">{dayTypeLabel}</span>
                )}
            </div>

            {/* Bottom section: Info */}
            <div className="mt-auto text-center flex-grow flex flex-col justify-end">
                <div className="text-xs font-bold text-danger break-words leading-tight min-h-[1.5rem] flex items-end justify-center">
                    <span>{holidayName}</span>
                </div>
                <div className="text-sm font-bold text-primary mt-1">
                  {hoursToShow() || <span>&nbsp;</span>}
                </div>
            </div>
        </button>
    );
};

const MemoizedDayCell = React.memo(DayCell);
export default MemoizedDayCell;