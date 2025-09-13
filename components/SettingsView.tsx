
import React from 'react';
import { AppSettings } from '../types';

interface SettingsViewProps {
  settings: AppSettings;
  onSettingsChange: (newSettings: AppSettings) => void;
  years: number[];
  selectedYear: number;
  onYearChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ settings, onSettingsChange, years, selectedYear, onYearChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    onSettingsChange({
      ...settings,
      [e.target.name]: e.target.value,
    });
  };

  const InputField = ({ id, label, placeholder, value, name, type = 'text' }: {id: string, label: string, placeholder: string, value: string, name: keyof AppSettings, type?: string}) => (
    <div>
        <label htmlFor={id} className="block text-sm font-bold text-secondary uppercase mb-2">
            {label}
        </label>
        <input
            type={type}
            id={id}
            name={name}
            value={value}
            onChange={handleChange}
            placeholder={placeholder}
            className="w-full bg-background border border-border-color text-primary rounded-md px-3 py-2 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
        />
    </div>
  );

  return (
    <div className="bg-surface p-6 rounded-xl shadow-lg border border-border-color">
      <h2 className="text-xl font-oswald font-bold text-primary mb-4 border-b-2 border-border-color pb-2 uppercase">
        Impostazioni Annuali
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
          <div>
              <label htmlFor="year-selector" className="block text-sm font-bold text-secondary uppercase mb-2">
                  Anno di Riferimento
              </label>
              <select 
                id="year-selector" 
                value={selectedYear}
                onChange={onYearChange}
                className="w-full bg-background border border-border-color text-primary rounded-md px-3 py-2 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent appearance-none"
              >
                  {years.map(year => <option key={year} value={year}>{year}</option>)}
              </select>
          </div>
          <InputField id="employee-name" label="Nome Dipendente" placeholder="Grado e Cognome" value={settings.employeeName} name="employeeName" />
          <InputField id="previous-overtime-hours" label="Straordinario Anno Prec." placeholder="Es. 50:30" value={settings.previousOvertimeHours} name="previousOvertimeHours" />
          <InputField id="available-leave-days" label="Licenza Ordinaria" placeholder="Es. 32" value={settings.availableLeaveDays} name="availableLeaveDays" type="number" />
          <InputField id="recovery-holidays" label="Recupero Festività" placeholder="Es. 4" value={settings.recoveryHolidays} name="recoveryHolidays" type="number" />
          <InputField id="patron-saint-date" label="Santo Patrono" placeholder="GG-MM" value={settings.patronSaintDate} name="patronSaintDate" />
      </div>
    </div>
  );
};

export default SettingsView;
