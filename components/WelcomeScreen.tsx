
import React from 'react';

interface WelcomeScreenProps {
  show: boolean;
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ show, onStart }) => {
  return (
    <div
      className={`fixed inset-0 z-[9998] flex items-center justify-center bg-background p-4 text-center transition-opacity duration-500 ease-in-out ${
        show ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="bg-surface p-8 rounded-xl shadow-2xl max-w-2xl w-full flex flex-col items-center border border-border-color">
        <h2 className="font-oswald text-4xl mb-6 text-primary uppercase">Benvenuto in Orario Militare</h2>
        <p className="max-w-xl mb-4 text-secondary leading-relaxed">
          Questa applicazione è stata progettata per semplificare la gestione del tuo orario di lavoro. Dimentica fogli di calcolo complicati e calcoli manuali: ora puoi tenere tutto sotto controllo in un unico posto.
        </p>
        <p className="max-w-xl mb-8 text-secondary leading-relaxed">
          Registra con precisione le tue ore di servizio, calcola automaticamente lo straordinario e gestisci facilmente licenze, permessi, recuperi e giorni di malattia. Grazie all'intelligenza artificiale, puoi anche generare report mensili formali con un solo click.
        </p>
        <button
          onClick={onStart}
          className="bg-accent text-white font-bold py-3 px-8 rounded-lg uppercase tracking-wider shadow-lg hover:bg-opacity-90 transform hover:-translate-y-0.5 transition-all duration-200"
        >
          Inizia
        </button>
      </div>
    </div>
  );
};

export default WelcomeScreen;
