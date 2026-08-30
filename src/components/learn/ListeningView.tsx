import React, { useState } from 'react';
import { Volume2, CheckCircle2, XCircle, ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { listeningData, ListeningExercise } from '../../data/listeningData';
import { soundManager } from '../../utils/audio';
import { useApp } from '../../context/AppContext';

export const ListeningView: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const { language, t, addXP } = useApp();

  const currentExercise: ListeningExercise = listeningData[currentIndex] || listeningData[0];

  const handlePlayAudio = (slow: boolean = false) => {
    soundManager.speak(currentExercise.audioText, slow ? 0.75 : 1.0);
  };

  const handleSelectOption = (optionId: string) => {
    if (isAnswered) return;
    setSelectedOptionId(optionId);
    soundManager.playPop();
  };

  const handleCheck = () => {
    if (!selectedOptionId || isAnswered) return;
    setIsAnswered(true);

    const chosen = currentExercise.options.find((o) => o.id === selectedOptionId);
    if (chosen?.isCorrect) {
      soundManager.playCorrect();
      addXP(currentExercise.xpReward);
    } else {
      soundManager.playWrong();
    }
  };

  const handleNext = () => {
    if (currentIndex < listeningData.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOptionId(null);
      setIsAnswered(false);
      soundManager.playPop();
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setIsAnswered(false);
  };

  const chosenOption = currentExercise.options.find((o) => o.id === selectedOptionId);
  const isCorrect = chosenOption?.isCorrect;

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-500 rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-white/20 px-3 py-1 rounded-full text-xs font-bold mb-2">
            <span>🎧</span>
            <span>Listening Challenge</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-white mb-1">
            {t.listening.title}
          </h1>
          <p className="text-cyan-100 text-sm sm:text-base">
            {t.listening.subtitle}
          </p>
        </div>

        <span className="text-xs bg-white/30 px-3 py-1.5 rounded-2xl font-bold">
          {currentIndex + 1} / {listeningData.length}
        </span>
      </div>

      {/* Main Listening Card */}
      <div className="bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-10 border-4 border-cyan-300 shadow-md">
        <div className="text-center mb-8">
          <span className="text-xs font-bold text-cyan-800 bg-cyan-100 px-3 py-1 rounded-full uppercase tracking-wider">
            {t.listening.listenPrompt}
          </span>

          <h3 className="text-2xl font-bold text-slate-900 mt-3 mb-6">
            {t.listening.whatDidYouHear}
          </h3>

          {/* Big Audio Player Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => handlePlayAudio(false)}
              className="btn-bouncy-blue px-6 py-3.5 text-base sm:text-lg flex items-center gap-2"
            >
              <Volume2 size={24} />
              <span>{t.listening.playAgain}</span>
            </button>
            <button
              onClick={() => handlePlayAudio(true)}
              className="bg-cyan-50 hover:bg-cyan-100 text-cyan-900 border-2 border-cyan-300 px-5 py-3.5 rounded-2xl font-bold text-sm sm:text-base active:scale-95 transition-all flex items-center gap-2"
            >
              <span>🐢</span>
              <span>{t.listening.playSlow}</span>
            </button>
          </div>
        </div>

        {/* Answer Options */}
        <div className="space-y-3 mb-6">
          {currentExercise.options.map((opt) => {
            const isSelected = selectedOptionId === opt.id;
            let btnClass = 'bg-slate-50 border-slate-200 text-slate-800 hover:border-cyan-300';

            if (isAnswered) {
              if (opt.isCorrect) {
                btnClass = 'bg-emerald-100 border-emerald-400 text-emerald-950 font-bold';
              } else if (isSelected && !opt.isCorrect) {
                btnClass = 'bg-rose-100 border-rose-400 text-rose-950 font-bold';
              }
            } else if (isSelected) {
              btnClass = 'bg-cyan-100 border-cyan-400 text-cyan-950 font-bold shadow-sm';
            }

            return (
              <button
                key={opt.id}
                onClick={() => handleSelectOption(opt.id)}
                disabled={isAnswered}
                className={`w-full p-4 rounded-2xl border-2 text-left transition-all flex items-center justify-between ${btnClass}`}
              >
                <div>
                  <p className="text-base sm:text-lg font-bold font-en-playful">
                    {opt.textEn}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {opt.textKhmer}
                  </p>
                </div>
                {isAnswered && opt.isCorrect && (
                  <CheckCircle2 size={22} className="text-emerald-600 shrink-0" />
                )}
                {isAnswered && isSelected && !opt.isCorrect && (
                  <XCircle size={22} className="text-rose-600 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Explanation & Feedback */}
        {isAnswered && (
          <div className={`p-4 sm:p-5 rounded-2xl mb-6 border-2 ${isCorrect ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-rose-50 border-rose-300 text-rose-950'}`}>
            <div className="flex items-center gap-2 font-bold text-base mb-1">
              <Sparkles size={18} />
              <span>
                {isCorrect
                  ? (language === 'km' ? '🎉 ល្អណាស់! ចម្លើយត្រឹមត្រូវ!' : '🎉 Awesome! Correct answer!')
                  : (language === 'km' ? '💡 មិនទាន់ត្រូវទេ!' : '💡 Not quite right!')}
              </span>
            </div>
            <p className="text-sm font-semibold text-slate-700">
              {currentExercise.explanationKhmer}
            </p>
            {isCorrect && (
              <span className="inline-block mt-2 text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-lg">
                +{currentExercise.xpReward} XP ⭐
              </span>
            )}
          </div>
        )}

        {/* Action Button */}
        {!isAnswered ? (
          <button
            onClick={handleCheck}
            disabled={!selectedOptionId}
            className="w-full btn-bouncy-yellow py-3.5 text-lg font-bold disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {t.listening.checkAnswer}
          </button>
        ) : currentIndex < listeningData.length - 1 ? (
          <button
            onClick={handleNext}
            className="w-full btn-bouncy-blue py-3.5 text-lg font-bold flex items-center justify-center gap-2"
          >
            <span>{t.quiz.nextQuestion}</span>
            <ArrowRight size={20} />
          </button>
        ) : (
          <button
            onClick={handleReset}
            className="w-full btn-bouncy-yellow py-3.5 text-lg font-bold flex items-center justify-center gap-2"
          >
            <RotateCcw size={20} />
            <span>{language === 'km' ? 'ហាត់ម្តងទៀត' : 'Practice Again'}</span>
          </button>
        )}
      </div>
    </div>
  );
};
