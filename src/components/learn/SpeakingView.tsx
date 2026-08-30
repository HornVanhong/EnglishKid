import React, { useState } from 'react';
import { Mic, MicOff, Volume2, Star, Sparkles, ArrowRight, RotateCcw } from 'lucide-react';
import { speakingData, SpeakingPractice } from '../../data/speakingData';
import { soundManager } from '../../utils/audio';
import { useApp } from '../../context/AppContext';

export const SpeakingView: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [hasPracticed, setHasPracticed] = useState(false);
  const [rating, setRating] = useState<number>(0);
  const { language, t, addXP } = useApp();

  const currentItem: SpeakingPractice = speakingData[currentIndex] || speakingData[0];

  const handleSpeakModel = () => {
    soundManager.speak(currentItem.phraseEn);
  };

  const handleStartSpeaking = () => {
    if (isRecording) return;
    setIsRecording(true);
    soundManager.playPop();

    // Check if SpeechRecognition is available in browser
    const SpeechRecognitionClass =
      (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown }).SpeechRecognition ||
      (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown }).webkitSpeechRecognition;

    if (SpeechRecognitionClass) {
      try {
        const recognition = new (SpeechRecognitionClass as any)();
        recognition.lang = 'en-US';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onresult = () => {
          setIsRecording(false);
          finishSpeaking(4 + Math.floor(Math.random() * 2)); // 4 or 5 stars
        };

        recognition.onerror = () => {
          setIsRecording(false);
          finishSpeaking(4);
        };

        recognition.onend = () => {
          setIsRecording(false);
        };

        recognition.start();
        return;
      } catch {
        // fallback to simulated audio detection timer
      }
    }

    // Simulated speech practice timer (2.2 seconds)
    setTimeout(() => {
      setIsRecording(false);
      finishSpeaking(4 + Math.floor(Math.random() * 2));
    }, 2200);
  };

  const finishSpeaking = (stars: number) => {
    setRating(stars);
    setHasPracticed(true);
    soundManager.playCorrect();
    addXP(currentItem.xpReward);
  };

  const handleNext = () => {
    if (currentIndex < speakingData.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setHasPracticed(false);
      setRating(0);
      soundManager.playPop();
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setHasPracticed(false);
    setRating(0);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-white/20 px-3 py-1 rounded-full text-xs font-bold mb-2">
            <span>🗣️</span>
            <span>Speaking & Pronunciation</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-white mb-1">
            {t.speaking.title}
          </h1>
          <p className="text-pink-100 text-sm sm:text-base">
            {t.speaking.subtitle}
          </p>
        </div>

        <span className="text-xs bg-white/30 px-3 py-1.5 rounded-2xl font-bold">
          {currentIndex + 1} / {speakingData.length}
        </span>
      </div>

      {/* Main Speaking Card */}
      <div className="bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-10 border-4 border-pink-300 shadow-md">
        <div className="text-center mb-8">
          <span className="text-xs font-bold text-pink-800 bg-pink-100 px-3 py-1 rounded-full uppercase tracking-wider">
            {t.speaking.speakPrompt}
          </span>

          {/* Emoji Badge */}
          <div className="text-6xl my-4 animate-bounce-slow">
            {currentItem.emoji}
          </div>

          {/* Target Phrase */}
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 font-en-playful mb-2">
            "{currentItem.phraseEn}"
          </h2>

          <p className="text-xl font-bold text-pink-600 mb-3">
            {currentItem.phraseKhmer}
          </p>

          {/* Phonetics in Khmer */}
          <div className="inline-flex items-center gap-2 bg-amber-50 px-4 py-1.5 rounded-2xl border border-amber-200 text-sm">
            <span className="text-amber-800 font-semibold">{language === 'km' ? 'អានតាម៖' : 'Pronounce as:'}</span>
            <span className="font-bold text-amber-950">{currentItem.phoneticKhmer}</span>
          </div>
        </div>

        {/* Listen Model Button */}
        <div className="flex justify-center mb-8">
          <button
            onClick={handleSpeakModel}
            className="btn-bouncy-blue px-6 py-3 text-base flex items-center gap-2"
          >
            <Volume2 size={22} />
            <span>{language === 'km' ? 'ស្តាប់សំឡេងគំរូ' : 'Listen First'}</span>
          </button>
        </div>

        {/* Record / Speak Microphone Zone */}
        <div className="text-center my-6">
          <button
            onClick={handleStartSpeaking}
            disabled={isRecording}
            className={`w-28 h-28 sm:w-32 sm:h-32 rounded-full mx-auto flex flex-col items-center justify-center font-bold transition-all shadow-lg active:scale-95 ${
              isRecording
                ? 'bg-rose-500 text-white animate-pulse ring-8 ring-rose-200'
                : 'btn-bouncy-pink ring-4 ring-pink-100'
            }`}
          >
            {isRecording ? (
              <>
                <MicOff size={36} className="animate-bounce" />
                <span className="text-xs mt-1 font-bold">កំពុងស្តាប់...</span>
              </>
            ) : (
              <>
                <Mic size={38} />
                <span className="text-xs mt-1 font-bold">{hasPracticed ? t.speaking.speakAgain : t.speaking.startSpeaking}</span>
              </>
            )}
          </button>
        </div>

        {/* Pronunciation Feedback */}
        {hasPracticed && (
          <div className="bg-gradient-to-r from-amber-50 to-pink-50 border-3 border-amber-300 rounded-3xl p-5 sm:p-6 mb-6 animate-pop text-center">
            <div className="flex justify-center gap-1.5 mb-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  size={28}
                  className={s <= rating ? 'text-amber-400 fill-amber-400 animate-star' : 'text-slate-300'}
                />
              ))}
            </div>

            <h4 className="text-lg font-bold text-amber-950 mb-1">
              {rating >= 5 ? t.speaking.excellent : t.speaking.goodJob}
            </h4>

            <p className="text-sm text-slate-700 max-w-md mx-auto">
              {language === 'km' ? currentItem.tipKhmer : currentItem.tipEn}
            </p>

            <span className="inline-block mt-3 text-xs font-bold text-amber-900 bg-amber-200 px-3 py-1 rounded-full">
              +{currentItem.xpReward} XP ⭐
            </span>
          </div>
        )}

        {/* Tip Box */}
        <div className="bg-slate-50 p-4 rounded-2xl border-2 border-slate-200 mb-6 flex items-start gap-3">
          <Sparkles className="text-amber-500 shrink-0 mt-0.5" size={18} />
          <div className="text-xs sm:text-sm text-slate-700">
            <span className="font-bold text-slate-900">{t.speaking.tipTitle} </span>
            <span>{language === 'km' ? currentItem.tipKhmer : currentItem.tipEn}</span>
          </div>
        </div>

        {/* Navigation Next / Reset */}
        {hasPracticed && (
          <div>
            {currentIndex < speakingData.length - 1 ? (
              <button
                onClick={handleNext}
                className="w-full btn-bouncy-yellow py-3.5 text-lg font-bold flex items-center justify-center gap-2"
              >
                <span>{language === 'km' ? 'ប្រយោគបន្ទាប់' : 'Next Sentence'}</span>
                <ArrowRight size={20} />
              </button>
            ) : (
              <button
                onClick={handleReset}
                className="w-full btn-bouncy-blue py-3.5 text-lg font-bold flex items-center justify-center gap-2"
              >
                <RotateCcw size={20} />
                <span>{language === 'km' ? 'ហាត់ម្តងទៀតពីដើម' : 'Practice Again from Start'}</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
