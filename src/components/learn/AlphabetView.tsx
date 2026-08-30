import React, { useState } from 'react';
import { Volume2, Sparkles, CheckCircle2, RefreshCw } from 'lucide-react';
import { alphabetData } from '../../data/alphabetData';
import { AlphabetLetter } from '../../types';
import { soundManager } from '../../utils/audio';
import { useApp } from '../../context/AppContext';

export const AlphabetView: React.FC = () => {
  const [selectedLetter, setSelectedLetter] = useState<AlphabetLetter>(alphabetData[0]);
  const [tracingClearCount, setTracingClearCount] = useState(0);
  const { language, t, addXP } = useApp();

  const handleSelectLetter = (item: AlphabetLetter) => {
    setSelectedLetter(item);
    soundManager.playPop();
    // Speak letter then word
    soundManager.speak(`${item.letter}. ${item.word}.`);
  };

  const handleSpeakPhonics = () => {
    soundManager.speak(`${selectedLetter.letter}. ${selectedLetter.phonics}`);
  };

  const handleSpeakWord = () => {
    soundManager.speak(selectedLetter.word);
  };

  const handleSpeakExample = () => {
    soundManager.speak(selectedLetter.example);
  };

  const handlePracticeDone = () => {
    addXP(20);
    soundManager.playCorrect();
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-white/20 px-3 py-1 rounded-full text-xs font-bold mb-2">
            <span>🔤</span>
            <span>A to Z Phonics</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-white mb-2">
            {t.alphabet.title}
          </h1>
          <p className="text-sky-100 text-sm sm:text-base max-w-xl">
            {t.alphabet.subtitle}
          </p>
        </div>

        <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-3xl border-3 border-white/40 flex items-center justify-center text-5xl shadow-inner animate-float">
          {selectedLetter.emoji}
        </div>
      </div>

      {/* A-Z Quick Selector Carousel / Grid */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border-3 border-amber-200 shadow-sm">
        <div className="flex items-center justify-between mb-3 px-1">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            {language === 'km' ? 'ជ្រើសរើសអក្សរ (A-Z)' : 'Select a Letter (A-Z)'}
          </span>
          <span className="text-xs text-amber-700 font-bold bg-amber-100 px-2.5 py-0.5 rounded-full">
            26 {t.home.wordsCount}
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-2 scrollbar-thin">
          {alphabetData.map((item) => {
            const isSelected = selectedLetter.letter === item.letter;
            return (
              <button
                key={item.letter}
                onClick={() => handleSelectLetter(item)}
                className={`w-11 h-12 sm:w-13 sm:h-14 rounded-2xl flex flex-col items-center justify-center font-en-playful font-bold text-lg sm:text-xl transition-all shrink-0 ${
                  isSelected
                    ? 'bg-amber-400 text-amber-950 scale-110 shadow-bouncy-yellow border-2 border-amber-500 z-10'
                    : 'bg-slate-50 hover:bg-amber-50 text-slate-700 border-2 border-slate-200'
                }`}
              >
                <span>{item.letter}</span>
                <span className="text-[10px] -mt-1 font-normal opacity-80">{item.lowercase}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Letter Spotlight Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Letter Card (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-8 border-3 border-amber-200 shadow-md flex flex-col justify-between">
          <div>
            {/* Top row: Letters & Emoji */}
            <div className="flex items-center justify-between border-b-2 border-amber-100 pb-5 mb-5">
              <div className="flex items-baseline gap-3">
                <span className="text-7xl sm:text-8xl font-bold font-en-playful text-sky-600 tracking-tight">
                  {selectedLetter.letter}
                </span>
                <span className="text-5xl sm:text-6xl font-bold font-en-playful text-sky-400">
                  {selectedLetter.lowercase}
                </span>
              </div>

              <div
                onClick={handleSpeakWord}
                className="w-24 h-24 sm:w-28 sm:h-28 bg-gradient-to-tr from-amber-100 to-sky-100 rounded-3xl border-3 border-amber-300 flex items-center justify-center text-6xl sm:text-7xl shadow-sm cursor-pointer hover:scale-105 active:scale-95 transition-transform"
                title={t.alphabet.tapToListen}
              >
                <span className="animate-pop">{selectedLetter.emoji}</span>
              </div>
            </div>

            {/* Word & Khmer Meanings */}
            <div className="space-y-4">
              {/* English Word */}
              <div className="flex items-center justify-between bg-sky-50 p-4 rounded-2xl border-2 border-sky-200">
                <div>
                  <span className="text-xs font-bold text-sky-700 uppercase tracking-wider block">
                    English Word
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-bold text-sky-950 font-en-playful">
                      {selectedLetter.word}
                    </span>
                    <span className="text-sm font-semibold text-slate-500">
                      {selectedLetter.phonics}
                    </span>
                  </div>
                </div>
                <button
                  onClick={handleSpeakWord}
                  className="btn-bouncy-blue p-3 text-white rounded-2xl flex items-center gap-1.5"
                  title="ស្តាប់ពាក្យ"
                >
                  <Volume2 size={22} />
                </button>
              </div>

              {/* Khmer Meaning & Pronunciation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-amber-50 p-3.5 rounded-2xl border-2 border-amber-200">
                  <span className="text-xs font-bold text-amber-800 block mb-0.5">
                    {t.vocab.meaningInKhmer}
                  </span>
                  <span className="text-lg sm:text-xl font-bold text-amber-950">
                    {selectedLetter.khmer}
                  </span>
                </div>

                <div className="bg-purple-50 p-3.5 rounded-2xl border-2 border-purple-200">
                  <span className="text-xs font-bold text-purple-800 block mb-0.5">
                    {t.vocab.pronunciation}
                  </span>
                  <span className="text-lg sm:text-xl font-bold text-purple-950">
                    {selectedLetter.pronunciationKhmer}
                  </span>
                </div>
              </div>

              {/* Example sentence */}
              <div className="bg-emerald-50 p-4 rounded-2xl border-2 border-emerald-200">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                    {t.vocab.exampleSentence}
                  </span>
                  <button
                    onClick={handleSpeakExample}
                    className="text-emerald-700 hover:text-emerald-900 text-xs font-bold flex items-center gap-1"
                  >
                    <Volume2 size={16} />
                    <span>{t.vocab.listenBtn}</span>
                  </button>
                </div>
                <p className="text-base sm:text-lg font-bold text-emerald-950 font-en-playful mb-0.5">
                  "{selectedLetter.example}"
                </p>
                <p className="text-sm font-medium text-emerald-800">
                  {selectedLetter.exampleKhmer}
                </p>
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-3 mt-6 pt-4 border-t-2 border-slate-100">
            <button
              onClick={handleSpeakPhonics}
              className="btn-bouncy-yellow flex-1 py-3 text-base flex items-center justify-center gap-2"
            >
              <Volume2 size={20} />
              <span>{t.alphabet.phonicsSound} {selectedLetter.phonics} ({selectedLetter.phonicsKhmer})</span>
            </button>
          </div>
        </div>

        {/* Practice Tracing / Letter Board (5 cols) */}
        <div className="lg:col-span-5 bg-amber-50/70 rounded-3xl sm:rounded-4xl p-6 border-3 border-amber-300 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg text-amber-950 flex items-center gap-2">
                <Sparkles className="text-amber-500" size={20} />
                <span>{language === 'km' ? 'ហាត់សរសេរអក្សរ' : 'Letter Tracing Practice'}</span>
              </h3>
              <button
                onClick={() => setTracingClearCount((prev) => prev + 1)}
                className="text-xs bg-white text-slate-700 px-2.5 py-1 rounded-xl border border-slate-200 hover:bg-amber-100 font-bold flex items-center gap-1"
                title="លុបសរសេរឡើងវិញ"
              >
                <RefreshCw size={13} />
                <span>{language === 'km' ? 'លុប' : 'Clear'}</span>
              </button>
            </div>

            {/* Tracing Canvas Area */}
            <div
              key={tracingClearCount + selectedLetter.letter}
              className="bg-white rounded-3xl h-64 border-3 border-dashed border-amber-300 relative flex items-center justify-center overflow-hidden shadow-inner select-none cursor-crosshair"
            >
              {/* Watermark Letter */}
              <div className="text-9xl font-bold font-en-playful text-slate-200 tracking-wider">
                {selectedLetter.letter}{selectedLetter.lowercase}
              </div>

              {/* Instruction banner */}
              <div className="absolute top-3 left-3 bg-amber-100/90 text-amber-900 text-xs font-bold px-2.5 py-1 rounded-xl border border-amber-300">
                ✍️ {language === 'km' ? `គូសតាមអក្សរ ${selectedLetter.letter}` : `Trace letter ${selectedLetter.letter}`}
              </div>

              <div className="absolute bottom-3 right-3 text-2xl animate-bounce-slow">
                {selectedLetter.emoji}
              </div>
            </div>

            <p className="text-xs text-amber-800 font-medium mt-3 text-center">
              {language === 'km'
                ? `អក្សរ ${selectedLetter.letter} គឺសម្រាប់ពាក្យ ${selectedLetter.word} (${selectedLetter.khmer})`
                : `${selectedLetter.letter} is for ${selectedLetter.word} (${selectedLetter.khmer})`}
            </p>
          </div>

          <button
            onClick={handlePracticeDone}
            className="w-full btn-bouncy-green py-3 text-base mt-4 flex items-center justify-center gap-2"
          >
            <CheckCircle2 size={20} />
            <span>{language === 'km' ? 'សរសេររួចរាល់! (+20 XP)' : 'Done Tracing! (+20 XP)'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
