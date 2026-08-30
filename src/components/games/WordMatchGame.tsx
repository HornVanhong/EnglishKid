import React, { useState, useEffect } from 'react';
import { ArrowLeft, RotateCcw, Award, CheckCircle2 } from 'lucide-react';
import { wordMatchPacks, WordMatchPair } from '../../data/gamesData';
import { soundManager } from '../../utils/audio';
import { useApp } from '../../context/AppContext';

interface WordMatchGameProps {
  onBack: () => void;
}

export const WordMatchGame: React.FC<WordMatchGameProps> = ({ onBack }) => {
  const [pairs] = useState<WordMatchPair[]>(wordMatchPacks);
  const [shuffledKhmer, setShuffledKhmer] = useState<WordMatchPair[]>([]);
  const [selectedEnId, setSelectedEnId] = useState<string | null>(null);
  const [selectedKmId, setSelectedKmId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [isGameOver, setIsGameOver] = useState(false);
  const { language, t, addXP } = useApp();

  const initialize = () => {
    const shuffled = [...wordMatchPacks].sort(() => Math.random() - 0.5);
    setShuffledKhmer(shuffled);
    setSelectedEnId(null);
    setSelectedKmId(null);
    setMatchedIds([]);
    setIsGameOver(false);
  };

  useEffect(() => {
    initialize();
  }, []);

  const handleSelectEn = (pair: WordMatchPair) => {
    if (matchedIds.includes(pair.id)) return;
    setSelectedEnId(pair.id);
    soundManager.playPop();
    soundManager.speak(pair.english);

    if (selectedKmId) {
      checkMatch(pair.id, selectedKmId);
    }
  };

  const handleSelectKm = (pair: WordMatchPair) => {
    if (matchedIds.includes(pair.id)) return;
    setSelectedKmId(pair.id);
    soundManager.playPop();

    if (selectedEnId) {
      checkMatch(selectedEnId, pair.id);
    }
  };

  const checkMatch = (enId: string, kmId: string) => {
    if (enId === kmId) {
      // Correct Match!
      soundManager.playCorrect();
      const nextMatched = [...matchedIds, enId];
      setMatchedIds(nextMatched);
      setSelectedEnId(null);
      setSelectedKmId(null);

      if (nextMatched.length === pairs.length) {
        setIsGameOver(true);
        soundManager.playVictory();
        addXP(45);
      }
    } else {
      // Wrong Match
      soundManager.playWrong();
      setTimeout(() => {
        setSelectedEnId(null);
        setSelectedKmId(null);
      }, 500);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in pb-12">
      {/* Top Header Controls */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="bg-white hover:bg-amber-50 text-slate-700 px-4 py-2 rounded-2xl border-2 border-slate-200 font-bold text-sm flex items-center gap-1.5 shadow-sm active:scale-95 transition-all"
        >
          <ArrowLeft size={18} />
          <span>{t.games.backToGames}</span>
        </button>

        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-slate-700 bg-white px-3.5 py-1.5 rounded-xl border-2 border-slate-200 shadow-sm">
            {t.games.pairsMatched} <strong className="text-emerald-600 font-en-playful">{matchedIds.length}/{pairs.length}</strong>
          </span>
          <button
            onClick={initialize}
            className="p-2 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-xl border border-amber-300 active:scale-95 transition-all"
            title="លេងឡើងវិញ"
          >
            <RotateCcw size={18} />
          </button>
        </div>
      </div>

      {/* Banner */}
      <div className="bg-gradient-to-r from-sky-400 to-indigo-500 rounded-3xl p-5 text-white shadow-md flex items-center justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold">
            {language === 'km' ? '🎯 Word Match (ផ្គូផ្គងពាក្យ)' : '🎯 Word Match'}
          </h2>
          <p className="text-xs sm:text-sm text-sky-100 mt-0.5">
            {t.games.wordMatchDesc}
          </p>
        </div>
        <span className="text-4xl">🔗</span>
      </div>

      {/* Matching Columns Grid */}
      <div className="grid grid-cols-2 gap-4 sm:gap-6">
        {/* Left Column: English Cards */}
        <div className="space-y-3">
          <div className="text-center font-bold text-xs text-sky-800 bg-sky-100 py-1.5 rounded-xl uppercase tracking-wider">
            🇬🇧 English
          </div>
          {pairs.map((item) => {
            const isMatched = matchedIds.includes(item.id);
            const isSelected = selectedEnId === item.id;

            return (
              <button
                key={`en_${item.id}`}
                onClick={() => handleSelectEn(item)}
                disabled={isMatched}
                className={`w-full p-4 rounded-3xl border-3 font-bold text-base sm:text-lg transition-all flex items-center justify-between shadow-sm ${
                  isMatched
                    ? 'bg-emerald-100 border-emerald-400 text-emerald-950 opacity-60'
                    : isSelected
                    ? 'bg-sky-100 border-sky-500 text-sky-950 scale-105 shadow-md ring-4 ring-sky-200'
                    : 'bg-white hover:bg-sky-50 text-slate-800 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">{item.emoji}</span>
                  <span className="font-en-playful">{item.english}</span>
                </div>
                {isMatched && <CheckCircle2 size={20} className="text-emerald-600" />}
              </button>
            );
          })}
        </div>

        {/* Right Column: Khmer Cards */}
        <div className="space-y-3">
          <div className="text-center font-bold text-xs text-amber-800 bg-amber-100 py-1.5 rounded-xl uppercase tracking-wider">
            🇰🇭 ខ្មែរ
          </div>
          {shuffledKhmer.map((item) => {
            const isMatched = matchedIds.includes(item.id);
            const isSelected = selectedKmId === item.id;

            return (
              <button
                key={`km_${item.id}`}
                onClick={() => handleSelectKm(item)}
                disabled={isMatched}
                className={`w-full p-4 rounded-3xl border-3 font-bold text-base sm:text-lg transition-all flex items-center justify-between shadow-sm ${
                  isMatched
                    ? 'bg-emerald-100 border-emerald-400 text-emerald-950 opacity-60'
                    : isSelected
                    ? 'bg-amber-100 border-amber-500 text-amber-950 scale-105 shadow-md ring-4 ring-amber-200'
                    : 'bg-white hover:bg-amber-50 text-slate-800 border-slate-200'
                }`}
              >
                <span>{item.khmer}</span>
                {isMatched && <CheckCircle2 size={20} className="text-emerald-600" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Game Over Banner */}
      {isGameOver && (
        <div className="bg-gradient-to-tr from-amber-100 via-yellow-200 to-orange-100 border-4 border-amber-400 rounded-3xl p-6 text-center animate-pop shadow-lg">
          <div className="text-5xl mb-2 animate-bounce">🎉 🎯 🏆</div>
          <h3 className="text-2xl font-bold text-amber-950 mb-1">
            {t.games.gameOver}
          </h3>
          <p className="text-sm text-slate-700 mb-4">
            {language === 'km' ? 'អ្នកបានផ្គូផ្គងពាក្យទាំងអស់បានយ៉ាងល្អឥតខ្ចោះ!' : 'All words successfully matched!'}
          </p>

          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border-2 border-amber-300 shadow-sm mb-4">
            <Award className="text-amber-500" size={24} />
            <span className="font-bold text-amber-900">+45 XP {t.common.points}</span>
          </div>

          <div className="flex justify-center gap-3">
            <button
              onClick={initialize}
              className="btn-bouncy-yellow px-6 py-2.5 text-base"
            >
              {t.games.playAgain}
            </button>
            <button
              onClick={onBack}
              className="bg-white hover:bg-slate-100 text-slate-800 border-2 border-slate-200 px-6 py-2.5 rounded-2xl font-bold text-base active:scale-95 transition-all"
            >
              {t.games.backToGames}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
