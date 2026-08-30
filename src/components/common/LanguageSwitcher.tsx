import React from 'react';
import { useApp } from '../../context/AppContext';

export const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useApp();

  return (
    <div className="flex items-center bg-amber-100/80 p-1 rounded-2xl border-2 border-amber-200 shadow-sm">
      <button
        onClick={() => setLanguage('km')}
        className={`px-3 py-1.5 rounded-xl font-bold text-sm transition-all flex items-center gap-1.5 ${
          language === 'km'
            ? 'bg-white text-amber-900 shadow-sm scale-105'
            : 'text-amber-800 hover:text-amber-950 opacity-80'
        }`}
        title="ប្តូរទៅភាសាខ្មែរ"
      >
        <span className="text-base">🇰🇭</span>
        <span>ខ្មែរ</span>
      </button>
      <button
        onClick={() => setLanguage('en')}
        className={`px-3 py-1.5 rounded-xl font-bold text-sm transition-all flex items-center gap-1.5 ${
          language === 'en'
            ? 'bg-white text-sky-900 shadow-sm scale-105'
            : 'text-amber-800 hover:text-amber-950 opacity-80'
        }`}
        title="Switch to English"
      >
        <span className="text-base">🇬🇧</span>
        <span>English</span>
      </button>
    </div>
  );
};
