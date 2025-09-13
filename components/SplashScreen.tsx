
import React from 'react';

interface SplashScreenProps {
  show: boolean;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ show }) => {
  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#3d403a] transition-opacity duration-1000 ease-in-out ${
        show ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
        <h1 className="text-5xl font-oswald font-bold uppercase text-white" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
            Orario Militare
        </h1>
        <div className="mt-8 animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
    </div>
  );
};

export default SplashScreen;
