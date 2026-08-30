import React, { useState, useEffect } from 'react';
import { ArrowLeft, RotateCcw, CheckCircle2, Volume2, ArrowRight } from 'lucide-react';
import { wordPuzzlePacks, WordPuzzleItem } from '../../data/gamesData';
import { soundManager } from '../../utils/audio';
import { useApp } from '../../context/AppContext';

interface WordPuzzleGameProps {
  onBack: () => void;
}

export const WordPuzzleGame: React.FC<WordPuzzleGameProps> = ({ onBack }) => {
  const [puzzleIndex, setPuzzleIndex] = useState(0);
  const [selectedLetters, setSelectedLetters] = useState<{ id: string; letter: string }[]>([]);
  const [availableLetters, setAvailableLetters] = useState<{ id: string; letter: string; used: boolean }[]>([]);
  const [isSuccess, setIsSuccess] = useState(false);
  const { language, t, addXP } = useApp();

  const currentItem: WordPuzzleItem = wordPuzzlePacks[puzzleIndex] || wordPuzzlePacks[0];

  const initializePuzzle = () => {
    const letters = currentItem.scrambled.map((char, index) => ({
      id: `${char}_${index}`,
      letter: char,
      used: false,
    }));
    setAvailableLetters(letters);
    setSelectedLetters([]);
    setIsSuccess(false);
  };

  useEffect(() => {
    initializePuzzle();
  }, [puzzleIndex]);

  const handlePickLetter = (item: { id: string; letter: string; used: boolean }) => {
    if (item.used || isSuccess) return;

    soundManager.playPop();
    const nextSelected = [...selectedLetters, { id: item.id, letter: item.letter }];
    setSelectedLetters(nextSelected);

    setAvailableLetters((prev) =>
      prev.map((l) => (l.id === item.id ? { ...l, used: true } : l))
    );

    // Check if word is complete
    const spelled = nextSelected.map((l) => l.letter).join('');
    if (spelled === currentItem.word) {
      // Success!
      setIsSuccess(true);
      soundManager.playCorrect();
      soundManager.speak(currentItem.word);
      addXP(30);
    } else if (spelled.length === currentItem.word.length) {
      // Wrong word formed
      soundManager.playWrong();
    }
  };

  const handleRemoveLetter = (index: number) => {
    if (isSuccess) return;
    soundManager.playPop();

    const removed = selectedLetters[index];
    const nextSelected = selectedLetters.filter((_, i) => i !== index);
    setSelectedLetters(nextSelected);

    setAvailableLetters((prev) =>
      prev.map((l) => (l.id === removed.id ? { ...l, used: false } : l))
    );
  };

  const handleClear = () => {
    initializePuzzle();
    soundManager.playPop();
  };

  const handleNextPuzzle = () => {
    if (puzzleIndex < wordPuzzlePacks.length - 1) {
      setPuzzleIndex((prev) => prev + 1);
      soundManager.playPop();
    } else {
      setPuzzleIndex(0);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="bg-white hover:bg-amber-50 text-slate-700 px-4 py-2 rounded-2xl border-2 border-slate-200 font-bold text-sm flex items-center gap-1.5 shadow-sm active:scale-95 transition-all"
        >
          <ArrowLeft size={18} />
          <span>{t.games.backToGames}</span>
        </button>

        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-slate-600 bg-white px-3 py-1.5 rounded-xl border border-slate-200">
            {puzzleIndex + 1} / {wordPuzzlePacks.length}
          </span>
          <button
            onClick={handleClear}
            className="p-2 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-xl border border-amber-300 active:scale-95 transition-all"
            title={t.games.clearWord}
          >
            <RotateCcw size={18} />
          </button>
        </div>
      </div>

      {/* Banner */}
      <div className="bg-gradient-to-r from-purple-500 to-indigo-600 rounded-3xl p-5 text-white shadow-md flex items-center justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold">
            {language === 'km' ? '🧩 Word Puzzle (សង់ពាក្យ)' : '🧩 Word Puzzle'}
          </h2>
          <p className="text-xs sm:text-sm text-purple-100 mt-0.5">
            {t.games.puzzleDesc}
          </p>
        </div>
        <span className="text-4xl">{currentItem.emoji}</span>
      </div>

      {/* Main Puzzle Playground */}
      <div className="bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-10 border-4 border-purple-300 shadow-md text-center">
        {/* Emoji Hint */}
        <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-4 bg-purple-50 rounded-3xl border-3 border-purple-200 flex items-center justify-center text-6xl shadow-sm">
          <span className="animate-bounce-slow">{currentItem.emoji}</span>
        </div>

        {/* Khmer Translation Hint */}
        <h3 className="text-2xl sm:text-3xl font-bold text-purple-900 mb-1">
          {currentItem.khmer}
        </h3>
        <p className="text-xs text-slate-500 mb-6">
          {language === 'km' ? currentItem.hintKhmer : currentItem.hint}
        </p>

        {/* Word Construction Slot Area */}
        <div className="mb-6">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3">
            {t.games.buildWord}
          </span>
          <div className="flex items-center justify-center gap-2 sm:gap-3 min-h-[64px]">
            {Array.from({ length: currentItem.word.length }).map((_, idx) => {
              const letterObj = selectedLetters[idx];
              return (
                <button
                  key={idx}
                  onClick={() => letterObj && handleRemoveLetter(idx)}
                  className={`w-13 h-14 sm:w-16 sm:h-18 rounded-2xl sm:rounded-3xl border-3 flex items-center justify-center font-en-playful font-bold text-2xl sm:text-3xl transition-all shadow-sm ${
                    letterObj
                      ? isSuccess
                        ? 'bg-emerald-100 border-emerald-400 text-emerald-950 scale-105 shadow-md'
                        : 'bg-purple-100 border-purple-400 text-purple-950 hover:bg-purple-200 cursor-pointer scale-105'
                      : 'bg-slate-50 border-dashed border-slate-300 text-transparent'
                  }`}
                  title={letterObj ? 'ចុចដើម្បីដកអក្សរចេញ' : ''}
                >
                  {letterObj?.letter || '_'}
                </button>
              );
            })}
          </div>
        </div>

        {/* Available Scrambled Letter Tiles */}
        <div className="mb-6">
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {availableLetters.map((item) => (
              <button
                key={item.id}
                onClick={() => handlePickLetter(item)}
                disabled={item.used || isSuccess}
                className={`w-13 h-14 sm:w-16 sm:h-18 rounded-2xl sm:rounded-3xl border-3 font-en-playful font-bold text-2xl sm:text-3xl transition-all shadow-bouncy-yellow ${
                  item.used
                    ? 'opacity-20 bg-slate-100 border-slate-200 cursor-not-allowed scale-90'
                    : 'bg-amber-400 hover:bg-amber-300 text-amber-950 border-amber-600 active:translate-y-1'
                }`}
              >
                {item.letter}
              </button>
            ))}
          </div>
        </div>

        {/* Success Card & Audio */}
        {isSuccess && (
          <div className="bg-emerald-50 border-3 border-emerald-300 rounded-3xl p-5 mb-6 animate-pop">
            <div className="flex items-center justify-center gap-2 text-emerald-900 font-bold text-lg mb-1">
              <CheckCircle2 size={24} className="text-emerald-600" />
              <span>🎉 {currentItem.word} = {currentItem.khmer}</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => soundManager.speak(currentItem.word)}
                className="text-xs bg-white text-emerald-800 font-bold px-3 py-1.5 rounded-xl border border-emerald-300 flex items-center gap-1 hover:bg-emerald-100"
              >
                <Volume2 size={14} />
                <span>{t.vocab.listenBtn}</span>
              </button>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-200/60 px-2.5 py-1 rounded-xl">
                +30 XP ⭐
              </span>
            </div>
          </div>
        )}

        {/* Action Button */}
        {isSuccess ? (
          <button
            onClick={handleNextPuzzle}
            className="w-full btn-bouncy-yellow py-3.5 text-lg font-bold flex items-center justify-center gap-2"
          >
            <span>{language === 'km' ? 'ពាក្យបន្ទាប់' : 'Next Word'}</span>
            <ArrowRight size={20} />
          </button>
        ) : (
          <button
            onClick={handleClear}
            className="text-xs text-slate-500 hover:text-slate-700 underline font-semibold"
          >
            {t.games.clearWord}
          </button>
        )}
      </div>
    </div>
  );
};
