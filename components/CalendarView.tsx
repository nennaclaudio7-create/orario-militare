import React from 'react';
import { MONTH_NAMES, DAY_NAMES_SHORT } from '../constants';
import { AppSettings, DayData, HolidayMap } from '../types';
import DayCell from './DayCell';

interface SummaryData {
    totalWorkedHours: string;
    totalOvertimeHours: string;
    remainingLeaveDays: number;
    remainingPermissionDays: number;
    recoveryHolidaysBalance: number;
    totalSickDays: number;
    totalGuardiaDays: number;
}

interface CalendarViewProps {
    selectedYear: number;
    selectedMonth: number;
    onMonthChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
    yearData: { [dateString: string]: DayData };
    holidays: HolidayMap;
    onDayClick: (dateString: string) => void;
    summaryData: SummaryData;
    onGenerateReport: () => void;
    onResetMonth: () => void;
    isGeneratingReport: boolean;
}

const SummaryCard: React.FC<{ title: string; value: string | number; colorClass?: string; }> = ({ title, value, colorClass = '' }) => (
    <div className="bg-surface p-6 text-center rounded-xl shadow-md border border-border-color transition-transform duration-200 hover:scale-105">
        <h3 className="font-bold text-secondary uppercase text-xs mb-2 truncate">{title}</h3>
        <p className={`text-4xl font-bold ${colorClass}`}>{value}</p>
    </div>
);


const CalendarView: React.FC<CalendarViewProps> = ({
    selectedYear, selectedMonth, onMonthChange, yearData, holidays, onDayClick, summaryData, onGenerateReport, onResetMonth, isGeneratingReport
}) => {

    const firstDayOfMonth = new Date(selectedYear, selectedMonth, 1).getDay();
    const startingDay = (firstDayOfMonth === 0) ? 6 : firstDayOfMonth - 1;
    const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();

    const today = new Date();
    const todayString = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

    return (
        <div>
            {/* Summary Panel */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-8 px-1 sm:px-0">
                <SummaryCard title="Ore Ordinarie" value={summaryData.totalWorkedHours} />
                <SummaryCard title="Straordinario" value={summaryData.totalOvertimeHours} colorClass="text-special" />
                <SummaryCard title="Licenza Residua" value={summaryData.remainingLeaveDays} colorClass="text-success" />
                <SummaryCard title="937/77 Residui" value={summaryData.remainingPermissionDays} colorClass="text-warning" />
                <SummaryCard title="Rec. Festività" value={summaryData.recoveryHolidaysBalance} colorClass="text-info" />
                <SummaryCard title="Giorni Malattia" value={summaryData.totalSickDays} colorClass="text-danger" />
                <SummaryCard title="Guardia" value={summaryData.totalGuardiaDays} colorClass="text-orange-500" />
            </div>

            {/* Controls */}
            <div className="bg-surface p-4 mb-8 rounded-xl shadow-md flex flex-wrap justify-center items-center gap-4 border border-border-color mx-1 sm:mx-0">
                <select 
                    id="month-selector"
                    value={selectedMonth}
                    onChange={onMonthChange}
                    className="bg-background border border-border-color text-primary rounded-md px-4 py-2 font-semibold uppercase appearance-none"
                >
                    {MONTH_NAMES.map((name, index) => (
                        <option key={index} value={index}>{name}</option>
                    ))}
                </select>
                <button onClick={onGenerateReport} disabled={isGeneratingReport} className="bg-accent text-white font-bold py-2 px-4 rounded-lg uppercase tracking-wider shadow-md hover:bg-opacity-90 disabled:bg-gray-400 transition-all duration-200">
                    {isGeneratingReport ? 'Generando...' : 'Report Mese'}
                </button>
                <button onClick={onResetMonth} className="bg-danger text-white font-bold py-2 px-4 rounded-lg uppercase tracking-wider shadow-md hover:bg-opacity-90 transition-all duration-200">
                    Reset Mese
                </button>
            </div>

            {/* Calendar */}
            <main className="bg-surface p-1 sm:p-4 md:p-6 rounded-xl shadow-lg border border-border-color">
                <h2 className="text-2xl font-oswald font-bold text-center mb-6 text-primary uppercase">{MONTH_NAMES[selectedMonth]} {selectedYear}</h2>
                <div className="hidden sm:grid grid-cols-7 gap-1 text-center font-bold text-secondary mb-2">
                    {DAY_NAMES_SHORT.map(day => <div key={day}>{day}</div>)}
                </div>
                <div className="grid grid-cols-7 gap-0.5">
                    {Array.from({ length: startingDay }).map((_, i) => <div key={`empty-${i}`} className="bg-transparent border-none"></div>)}
                    {Array.from({ length: daysInMonth }).map((_, i) => {
                        const day = i + 1;
                        const dateString = `${selectedYear}-${String(selectedMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                        const holidayKey = `${selectedMonth + 1}-${day}`;
                        const holidayName = holidays[holidayKey] || '';
                        const isToday = dateString === todayString;
                        
                        return (
                            <DayCell 
                                key={dateString}
                                dateString={dateString}
                                dayData={yearData[dateString]}
                                holidayName={holidayName}
                                onClick={onDayClick}
                                isToday={isToday}
                            />
                        );
                    })}
                </div>
            </main>
        </div>
    );
};

export default CalendarView;