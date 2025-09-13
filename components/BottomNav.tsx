import React from 'react';
import { View } from '../types';

interface BottomNavProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

const CalendarIcon = ({ isActive }: { isActive: boolean }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-6 h-6 mb-1 transition-colors ${isActive ? 'text-accent' : 'text-secondary'}`}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0h18M-7.5 12h22.5" />
    </svg>
);

const SettingsIcon = ({ isActive }: { isActive: boolean }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-6 h-6 mb-1 transition-colors ${isActive ? 'text-accent' : 'text-secondary'}`}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.343 3.94c.09-.542.56-1.007 1.11-1.227l.429-.143a2.25 2.25 0 012.22 0l.429.143c.55.22.998.685 1.11 1.227l.113.69a2.25 2.25 0 002.043 1.625l.72-.217a2.25 2.25 0 012.16.89l.432.746c.418.719.223 1.65-.43 2.16l-.652.502a2.25 2.25 0 000 3.804l.652.502c.653.51.848 1.441.43 2.16l-.432.746a2.25 2.25 0 01-2.16.89l-.72-.217a2.25 2.25 0 00-2.043 1.625l-.113.69c-.112.542-.56 1.007-1.11 1.227l-.429.143a2.25 2.25 0 01-2.22 0l-.429-.143c-.55-.22-.998-.685-1.11-1.227l-.113-.69a2.25 2.25 0 00-2.043-1.625l-.72.217a2.25 2.25 0 01-2.16-.89l-.432-.746c-.418-.719-.223-1.65.43-2.16l.652-.502a2.25 2.25 0 000 3.804l-.652-.502c-.653-.51-.848-1.441-.43-2.16l.432.746a2.25 2.25 0 012.16-.89l.72.217a2.25 2.25 0 002.043-1.625l.113-.69z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);


const BottomNav: React.FC<BottomNavProps> = ({ currentView, onViewChange }) => {
    const navButtonClasses = (view: View) =>
        `flex flex-col items-center justify-center pt-2 pb-1 text-xs w-full transition-colors ${
        currentView === view ? 'text-accent' : 'text-secondary'
        }`;

    return (
        <nav className="sm:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-border-color z-50 shadow-[0_-2px_5px_rgba(0,0,0,0.05)] dark:shadow-[0_-2px_5px_rgba(0,0,0,0.2)]">
            <div className="flex justify-around items-center max-w-7xl mx-auto">
                <button onClick={() => onViewChange(View.CALENDAR)} className={navButtonClasses(View.CALENDAR)}>
                    <CalendarIcon isActive={currentView === View.CALENDAR} />
                    <span>Calendario</span>
                </button>
                <button onClick={() => onViewChange(View.SETTINGS)} className={navButtonClasses(View.SETTINGS)}>
                    <SettingsIcon isActive={currentView === View.SETTINGS} />
                    <span>Impostazioni</span>
                </button>
            </div>
        </nav>
    );
};

export default BottomNav;