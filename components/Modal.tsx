import React from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title: string;
}

const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);


const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children, title }) => {
  if (!isOpen) return null;

  return (
    <div 
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60"
        onClick={onClose}
    >
      <div 
        className="w-full max-w-2xl bg-surface rounded-xl shadow-2xl p-6 relative border border-border-color animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-oswald uppercase text-primary">{title}</h2>
            <button 
              onClick={onClose} 
              className="p-1 rounded-full text-secondary hover:text-primary hover:bg-background transition-colors"
              aria-label="Chiudi modale"
            >
              <CloseIcon />
            </button>
        </div>
        {children}
      </div>
    </div>
  );
};

export default Modal;