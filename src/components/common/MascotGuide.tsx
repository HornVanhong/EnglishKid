import React from 'react';
import { Volume2, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { soundManager } from '../../utils/audio';

interface MascotGuideProps {
  message?: string;
  speechText?: string;
}

export const MascotGuide: React.FC<MascotGuideProps> = ({ message, speechText }) => {
  const { t, stats } = useApp();

  const defaultMessage = t.home.mascotTip;
  const currentMsg = message || defaultMessage;

  const handleSpeakMascot = () => {
    soundManager.playPop();
    if (speechText) {
      soundManager.speak(speechText);
    }
  };

  return (
    <div className="bg-gradient-to-r from-amber-100 via-orange-100 to-yellow-100 p-4 sm:p-5 rounded-3xl border-3 border-amber-300 shadow-sm flex flex-col sm:flex-row items-center gap-4 relative overflow-hidden">
      {/* Decorative stars */}
      <div className="absolute top-2 right-3 text-amber-400 opacity-60 text-xl animate-pulse">✨</div>
      <div className="absolute bottom-2 left-2 text-yellow-500 opacity-40 text-lg">⭐</div>

      {/* Mascot Avatar with animation */}
      <div
        onClick={handleSpeakMascot}
        className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-2xl sm:rounded-3xl border-3 border-amber-400 flex items-center justify-center text-4xl sm:text-5xl shadow-md cursor-pointer hover:scale-110 active:rotate-12 transition-transform shrink-0"
        title="ចុចដើម្បីស្តាប់ គីរី និយាយ!"
      >
        <span className="animate-bounce-slow">🐘</span>
      </div>

      {/* Speech Bubble */}
      <div className="flex-1 text-center sm:text-left">
        <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
          <span className="font-bold text-amber-900 text-sm bg-amber-200/80 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1">
            <Sparkles size={13} className="text-amber-600" />
            គីរី (Kiri Mascot)
          </span>
          <span className="text-xs text-amber-700 font-semibold">
            {t.home.greeting.replace('{name}', stats.name)}
          </span>
        </div>
        <p className="text-slate-800 font-medium text-sm sm:text-base leading-relaxed">
          {currentMsg}
        </p>
      </div>

      {/* Speak Button */}
      {speechText && (
        <button
          onClick={handleSpeakMascot}
          className="bg-white hover:bg-amber-50 text-amber-800 p-2.5 rounded-2xl border-2 border-amber-300 shadow-sm active:scale-95 transition-all flex items-center gap-1.5 font-bold text-xs shrink-0"
        >
          <Volume2 size={16} className="text-amber-600" />
          <span>ស្តាប់សំឡេង</span>
        </button>
      )}
    </div>
  );
};
