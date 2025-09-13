import React from 'react';
import { View } from '../types';

interface HeaderProps {
  currentView: View;
  onViewChange: (view: View) => void;
  theme: 'light' | 'dark';
  onThemeChange: () => void;
}

const SunIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM5.106 17.834a.75.75 0 001.06 1.06l1.591-1.59a.75.75 0 00-1.06-1.061l-1.591 1.59zM3 12a.75.75 0 01.75-.75h2.25a.75.75 0 010 1.5H3.75A.75.75 0 013 12zM6.166 5.106a.75.75 0 00-1.06 1.06l1.59 1.591a.75.75 0 001.061-1.06l-1.59-1.591z" />
    </svg>
);

const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path fillRule="evenodd" d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69a.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-3.833 2.067-7.17 5.163-9.002a.75.75 0 01.819.162z" clipRule="evenodd" />
    </svg>
);


const Header: React.FC<HeaderProps> = ({ currentView, onViewChange, theme, onThemeChange }) => {
  const navButtonClasses = (view: View) =>
    `px-4 py-2 rounded-lg font-semibold transition-colors duration-200 border-2 border-transparent ${
      currentView === view
        ? 'text-accent border-accent bg-accent/10'
        : 'text-secondary hover:text-primary hover:bg-background'
    }`;

  return (
    <header className="bg-surface p-3 rounded-xl shadow-md mb-8 hidden sm:flex justify-between items-center sticky top-4 z-50 border border-border-color">
      <h1 className="text-2xl font-oswald font-bold uppercase hidden sm:block text-primary">Orario Militare</h1>
      <div className="flex items-center gap-2">
        <button onClick={() => onViewChange(View.SETTINGS)} className={navButtonClasses(View.SETTINGS)}>
          Impostazioni
        </button>
        <button onClick={() => onViewChange(View.CALENDAR)} className={navButtonClasses(View.CALENDAR)}>
          Calendario
        </button>
      </div>
      <button
        onClick={onThemeChange}
        title="Cambia tema"
        className="w-10 h-10 flex items-center justify-center rounded-full bg-background border border-border-color text-primary hover:bg-border-color/50 transition-colors"
      >
        {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
      </button>
    </header>
  );
};

export default Header;