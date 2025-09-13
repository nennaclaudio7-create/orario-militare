import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { AppSettings, DayData, DayType, HolidayMap, View, YearData } from './types';
import { MONTH_NAMES, STANDARD_WORK_MINUTES_FRIDAY, STANDARD_WORK_MINUTES_WEEKDAY } from './constants';
import { getHolidaysForYear, parseTimeToMinutes, formatMinutesToHHMM } from './services/dateService';
import { generateMonthlyReportStream } from './services/geminiService';
import useLocalStorage from './hooks/useLocalStorage';
import SplashScreen from './components/SplashScreen';
import WelcomeScreen from './components/WelcomeScreen';
import Header from './components/Header';
import SettingsView from './components/SettingsView';
import CalendarView from './components/CalendarView';
import Modal from './components/Modal';
import EditDayModal from './components/EditDayModal';
import BottomNav from './components/BottomNav';

const AVAILABLE_PERMISSION_DAYS = 4;

const App: React.FC = () => {
    const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', 'light');
    const [isAppReady, setIsAppReady] = useState(false);
    const [showWelcome, setShowWelcome] = useState(false);

    const [currentView, setCurrentView] = useState<View>(View.CALENDAR);
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
    const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
    
    const [settings, setSettings] = useLocalStorage<AppSettings>(`workSchedule_settings_${selectedYear}`, {
        employeeName: '',
        availableLeaveDays: '32',
        recoveryHolidays: '4',
        previousOvertimeHours: '',
        patronSaintDate: '',
    });
    
    const [yearData, setYearData] = useLocalStorage<YearData>(`workSchedule_data_${selectedYear}`, {});

    const [isReportModalOpen, setReportModalOpen] = useState(false);
    const [isConfirmModalOpen, setConfirmModalOpen] = useState(false);
    const [reportContent, setReportContent] = useState('');
    const [isGeneratingReport, setIsGeneratingReport] = useState(false);
    const [editingDay, setEditingDay] = useState<string | null>(null);


    useEffect(() => {
        const timer = setTimeout(() => {
            setIsAppReady(true);
            setShowWelcome(true);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    const handleStartApp = () => {
        setShowWelcome(false);
    };

    useEffect(() => {
        document.body.classList.remove('light', 'dark');
        document.body.classList.add(theme);
    }, [theme]);

    const handleThemeChange = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedYear(parseInt(e.target.value, 10));
    };

    const holidays = useMemo(() => getHolidaysForYear(selectedYear, settings.patronSaintDate), [selectedYear, settings.patronSaintDate]);

    const calculateHoursForDay = useCallback((dateString: string, dayData?: DayData): Partial<DayData> => {
        if (!dayData) {
            return { workedMinutes: 0, overtimeDeltaMinutes: 0 };
        }

        const date = new Date(dateString + 'T00:00:00'); // Use local timezone
        const dayOfWeek = date.getDay(); // 0=Sunday, 6=Saturday
        const holidayKey = `${date.getMonth() + 1}-${date.getDate()}`;
        const isHoliday = !!holidays[holidayKey];
        const isWorkingDay = dayOfWeek !== 0 && dayOfWeek !== 6 && !isHoliday;

        let totalMinutes = 0;
        dayData.entries.forEach(entry => {
            if (entry.start && entry.end) {
                let start = new Date(`${dateString}T${entry.start}`);
                let end = new Date(`${dateString}T${entry.end}`);
                if (end <= start) end.setDate(end.getDate() + 1);
                totalMinutes += (end.getTime() - start.getTime()) / 60000;
            }
        });

        if (dayData.type === DayType.RIPOSO) {
            // All hours on a RIPOSO day are considered overtime.
            return { workedMinutes: 0, overtimeDeltaMinutes: totalMinutes };
        }
        
        const validTypesForCalc = [DayType.LAVORO, DayType.GUARDIA];
        if (!validTypesForCalc.includes(dayData.type)) {
            return { workedMinutes: 0, overtimeDeltaMinutes: 0 };
        }

        let standardMinutes = 0;
        if (isWorkingDay) {
            standardMinutes = dayOfWeek === 5 ? STANDARD_WORK_MINUTES_FRIDAY : STANDARD_WORK_MINUTES_WEEKDAY;
        }

        const workedMinutes = Math.min(totalMinutes, standardMinutes);
        const overtimeDeltaMinutes = totalMinutes - standardMinutes;

        return { workedMinutes, overtimeDeltaMinutes };
    }, [holidays]);


    const handleSaveDayData = (dateString: string, newDayData: DayData) => {
        const dataToUpdate: YearData = {};
        let finalDayData = { ...newDayData };
        const date = new Date(dateString + 'T00:00:00');
        const dayOfWeek = date.getDay();
    
        const noEntries = !finalDayData.entries.some(en => en.start || en.end);
    
        if (finalDayData.type === DayType.LAVORO && noEntries) {
            if (dayOfWeek >= 1 && dayOfWeek <= 4) { // Mon-Thu
                finalDayData.entries = [{ start: '08:00', end: '16:30' }, {}, {}];
            } else if (dayOfWeek === 5) { // Friday
                finalDayData.entries = [{ start: '08:00', end: '14:00' }, {}, {}];
            }
        } else if (finalDayData.type === DayType.GUARDIA && noEntries) {
            finalDayData.entries = [{ start: '08:00', end: '00:00' }, {}, {}];
        }

        // Clear time entries for non-working day types, but EXCLUDE RIPOSO
        const typesThatClearEntries = [
            DayType.LICENZA_ORDINARIA,
            DayType.PERMESSO_937,
            DayType.RECUPERO_FESTIVITA,
            DayType.RECUPERO_ORE,
            DayType.MALATTIA,
        ];

        if (typesThatClearEntries.includes(finalDayData.type)) {
            finalDayData.entries = [{}, {}, {}];
        }
    
        const calculatedHours = calculateHoursForDay(dateString, finalDayData);
        dataToUpdate[dateString] = { ...finalDayData, ...calculatedHours };

        setYearData(prev => ({ ...prev, ...dataToUpdate }));
        setEditingDay(null);
    };

    const summaryData = useMemo(() => {
        const availableLeave = parseFloat(settings.availableLeaveDays) || 0;
        const availableRecoveryHolidays = parseFloat(settings.recoveryHolidays) || 0;
        const previousOvertime = parseTimeToMinutes(settings.previousOvertimeHours);
        
        let totalWorkedMinutes = 0, currentOvertimeDeltaMinutes = 0, usedLeave = 0;
        let usedPermissions = 0, sickDays = 0, earnedRecoveryHolidays = 0, usedRecoveryHolidays = 0;
        let recuperoMinutes = 0, guardiaDays = 0;

        Object.entries(yearData).forEach(([dateString, data]) => {
            if (!dateString.startsWith(selectedYear.toString())) return;

            const date = new Date(dateString + 'T00:00:00'); // Use local timezone
            const dayOfWeek = date.getDay(); // 0=Sunday, 6=Saturday
            const holidayKey = `${date.getMonth() + 1}-${date.getDate()}`;
            const isHoliday = !!holidays[holidayKey];
            const isWorkingDay = dayOfWeek !== 0 && dayOfWeek !== 6 && !isHoliday;
            
            totalWorkedMinutes += data.workedMinutes || 0;
            currentOvertimeDeltaMinutes += data.overtimeDeltaMinutes || 0;
            
            // BUG FIX: Leave and permissions are counted regardless of working day status.
            if (data.type === DayType.LICENZA_ORDINARIA) usedLeave++;
            if (data.type === DayType.PERMESSO_937) usedPermissions++;

            if (data.type === DayType.MALATTIA) sickDays++;
            if (data.type === DayType.RECUPERO_FESTIVITA) usedRecoveryHolidays++;
            if (data.type === DayType.GUARDIA) guardiaDays++;

            const totalDayMinutes = (data.workedMinutes || 0) + (data.overtimeDeltaMinutes || 0);
            if(isHoliday && totalDayMinutes > 0) earnedRecoveryHolidays++;
            if (data.type === DayType.RECUPERO_ORE && isWorkingDay) {
                 recuperoMinutes += dayOfWeek === 5 ? STANDARD_WORK_MINUTES_FRIDAY : STANDARD_WORK_MINUTES_WEEKDAY;
            }
        });
        
        const totalOvertime = previousOvertime + currentOvertimeDeltaMinutes - recuperoMinutes;
        
        return {
            totalWorkedHours: formatMinutesToHHMM(totalWorkedMinutes),
            totalOvertimeHours: formatMinutesToHHMM(totalOvertime),
            remainingLeaveDays: availableLeave - usedLeave,
            remainingPermissionDays: AVAILABLE_PERMISSION_DAYS - usedPermissions,
            recoveryHolidaysBalance: availableRecoveryHolidays + earnedRecoveryHolidays - usedRecoveryHolidays,
            totalSickDays: sickDays,
            totalGuardiaDays: guardiaDays
        };
    }, [yearData, settings, selectedYear, holidays]);

    const handleGenerateReport = async () => {
        setIsGeneratingReport(true);
        setReportContent(''); // Start with empty content for streaming
        setReportModalOpen(true);

        let monthWorked = 0, monthOvertime = 0, monthLeave = 0, monthPermission = 0, monthSick = 0,
            monthRecuperoFest = 0, monthRecuperoOre = 0, monthGuardia = 0;

        Object.entries(yearData).forEach(([dateString, data]) => {
            const date = new Date(dateString + 'T00:00:00'); // Use local timezone
            if (date.getFullYear() === selectedYear && date.getMonth() === selectedMonth) {
                
                // BUG FIX: Leave and permissions are counted regardless of working day status.
                if(data.type === DayType.LICENZA_ORDINARIA) monthLeave++;
                if(data.type === DayType.PERMESSO_937) monthPermission++;

                monthWorked += data.workedMinutes || 0;
                monthOvertime += data.overtimeDeltaMinutes || 0;
                if(data.type === DayType.MALATTIA) monthSick++;
                if(data.type === DayType.RECUPERO_FESTIVITA) monthRecuperoFest++;
                if(data.type === DayType.RECUPERO_ORE) monthRecuperoOre++;
                if(data.type === DayType.GUARDIA) monthGuardia++;
            }
        });
        
        try {
            await generateMonthlyReportStream({
                monthName: MONTH_NAMES[selectedMonth],
                selectedYear,
                employeeName: settings.employeeName,
                monthWorked, monthOvertime, monthLeave, monthPermission, monthSick, monthRecuperoFest, monthRecuperoOre, monthGuardia
            }, (chunk) => {
                setReportContent(prev => prev + chunk);
            });
        } catch (error: any) {
            setReportContent(`Errore: ${error.message}`);
        } finally {
            setIsGeneratingReport(false);
        }
    };
    
    const handleResetMonth = () => {
        const newData: YearData = {};
        Object.entries(yearData).forEach(([dateString, data]) => {
            const date = new Date(dateString + 'T00:00:00');
            if (date.getFullYear() !== selectedYear || date.getMonth() !== selectedMonth) {
                newData[dateString] = data;
            }
        });
        setYearData(newData);
        setConfirmModalOpen(false);
    };

    const copyReportToClipboard = () => {
        navigator.clipboard.writeText(reportContent).then(() => {
            alert('Report copiato negli appunti!');
        });
    };

    const years = Array.from({ length: 10 }, (_, i) => new Date().getFullYear() - 5 + i);

    return (
        <>
            <SplashScreen show={!isAppReady} />
            <WelcomeScreen show={isAppReady && showWelcome} onStart={handleStartApp} />
            
            {!showWelcome && isAppReady && (
                <div className="max-w-7xl mx-auto px-0 sm:p-4 md:p-8 pb-24 sm:pb-0">
                    <Header currentView={currentView} onViewChange={setCurrentView} theme={theme} onThemeChange={handleThemeChange} />
                    <main>
                        {currentView === View.SETTINGS ? (
                            <SettingsView 
                                settings={settings} 
                                onSettingsChange={setSettings}
                                years={years}
                                selectedYear={selectedYear}
                                onYearChange={handleYearChange}
                            />
                        ) : (
                            <CalendarView 
                                selectedYear={selectedYear}
                                selectedMonth={selectedMonth}
                                onMonthChange={(e) => setSelectedMonth(parseInt(e.target.value))}
                                yearData={yearData}
                                holidays={holidays}
                                onDayClick={(dateString) => setEditingDay(dateString)}
                                summaryData={summaryData}
                                onGenerateReport={handleGenerateReport}
                                onResetMonth={() => setConfirmModalOpen(true)}
                                isGeneratingReport={isGeneratingReport}
                            />
                        )}
                    </main>
                    <BottomNav currentView={currentView} onViewChange={setCurrentView} />
                </div>
            )}

            <Modal isOpen={isReportModalOpen} onClose={() => setReportModalOpen(false)} title="Report Mensile Generato">
                <div className="w-full h-96 overflow-y-auto p-4 border border-border-color bg-background rounded-md mb-4 whitespace-pre-wrap">
                    {reportContent}
                </div>
                <div className="flex justify-end gap-4">
                    <button onClick={copyReportToClipboard} className="bg-accent text-white font-bold py-2 px-4 rounded-lg">Copia Testo</button>
                    <button onClick={() => setReportModalOpen(false)} className="bg-secondary text-white font-bold py-2 px-4 rounded-lg">Chiudi</button>
                </div>
            </Modal>

            <Modal isOpen={isConfirmModalOpen} onClose={() => setConfirmModalOpen(false)} title="Conferma Azione">
                <p className="mb-6 text-secondary">Sei sicuro di voler cancellare tutti i dati per il mese selezionato? L'azione è irreversibile.</p>
                <div className="flex justify-end gap-4">
                    <button onClick={handleResetMonth} className="bg-danger text-white font-bold py-2 px-4 rounded-lg">Conferma</button>
                    <button onClick={() => setConfirmModalOpen(false)} className="bg-secondary text-white font-bold py-2 px-4 rounded-lg">Annulla</button>
                </div>
            </Modal>

            <EditDayModal
                isOpen={!!editingDay}
                onClose={() => setEditingDay(null)}
                onSave={handleSaveDayData}
                dateString={editingDay}
                initialDayData={editingDay ? yearData[editingDay] : undefined}
            />
        </>
    );
};

export default App;