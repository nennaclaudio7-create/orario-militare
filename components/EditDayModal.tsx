import React, { useState, useEffect } from 'react';
import { DayData, DayType, TimeEntry } from '../types';
import { DAY_TYPE_OPTIONS } from '../constants';
import Modal from './Modal';

interface EditDayModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (dateString: string, newDayData: DayData) => void;
  dateString: string | null;
  initialDayData?: DayData;
}

const EditDayModal: React.FC<EditDayModalProps> = ({ isOpen, onClose, onSave, dateString, initialDayData }) => {
  const [dayData, setDayData] = useState<DayData>({ type: DayType.PLACEHOLDER, entries: [{}, {}, {}] });

  useEffect(() => {
    if (initialDayData) {
      const entries = [...(initialDayData.entries || [])];
      while (entries.length < 3) entries.push({});
      setDayData({ ...initialDayData, entries: entries.slice(0,3) });
    } else {
      setDayData({ type: DayType.PLACEHOLDER, entries: [{}, {}, {}] });
    }
  }, [initialDayData, isOpen]);

  if (!isOpen || !dateString) return null;

  const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setDayData(prev => ({ ...prev, type: e.target.value as DayType }));
  };

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>, index: number, field: 'start' | 'end') => {
    const newEntries: TimeEntry[] = [...dayData.entries];
    newEntries[index] = { ...newEntries[index], [field]: e.target.value };
    
    const newType = dayData.type === DayType.PLACEHOLDER ? DayType.LAVORO : dayData.type;

    setDayData(prev => ({ ...prev, entries: newEntries, type: newType }));
  };
  
  const handleSave = () => {
    onSave(dateString, dayData);
  };

  const formattedDate = new Date(dateString + 'T00:00:00').toLocaleDateString('it-IT', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  const inputStyleClasses = "w-full bg-background border border-border-color text-primary rounded-lg p-3 text-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent";

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Modifica Giorno`}>
        <div className="flex flex-col gap-6">
            <p className="text-center font-bold text-lg text-secondary -mt-2">{formattedDate}</p>
            
            <div>
                <label className="block text-sm font-bold text-secondary uppercase mb-2">Orari di Servizio</label>
                <div className="space-y-3">
                    {dayData.entries.map((entry, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <input type="time" className={inputStyleClasses} value={entry?.start || ''} onChange={e => handleTimeChange(e, i, 'start')} />
                            <span className="font-bold text-secondary">-</span>
                            <input type="time" className={inputStyleClasses} value={entry?.end || ''} onChange={e => handleTimeChange(e, i, 'end')} />
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <label htmlFor="day-type-selector" className="block text-sm font-bold text-secondary uppercase mb-2">Tipo di Giornata</label>
                <select
                    id="day-type-selector"
                    className={`${inputStyleClasses} appearance-none uppercase`}
                    value={dayData.type}
                    onChange={handleTypeChange}
                >
                    {DAY_TYPE_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                </select>
            </div>

            <div className="flex justify-end gap-4 mt-4">
                <button onClick={onClose} className="bg-surface border border-border-color text-secondary font-bold py-3 px-8 rounded-lg uppercase tracking-wider hover:bg-background transition-colors">Annulla</button>
                <button onClick={handleSave} className="bg-accent text-white font-bold py-3 px-8 rounded-lg uppercase tracking-wider hover:bg-opacity-90 transition-opacity">Salva</button>
            </div>
        </div>
    </Modal>
  );
};

export default EditDayModal;