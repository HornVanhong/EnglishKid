import React, { useState, useEffect } from 'react';
import { RotateCcw, Award, ArrowLeft } from 'lucide-react';
import { memoryGamePacks } from '../../data/gamesData';
import { soundManager } from '../../utils/audio';
import { useApp } from '../../context/AppContext';

interface CardItem {
  uid: string;
  pairId: string;
  type: 'english' | 'khmer';
  text: string;
  emoji?: string;
  isFlipped: boolean;
  isMatched: boolean;
}

interface MemoryGameProps {
  onBack: () => void;
}

export const MemoryGame: React.FC<MemoryGameProps> = ({ onBack }) => {
  const [cards, setCards] = useState<CardItem[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const { language, t, addXP } = useApp();

  const totalPairs = 6;

  // Initialize deck
  const initializeGame = () => {
    const pack = memoryGamePacks[0].pairs; // 6 animal pairs
    const deck: CardItem[] = [];

    pack.forEach((pair) => {
      // English card
      deck.push({
        uid: `en_${pair.id}`,
        pairId: pair.id,
        type: 'english',
        text: pair.en,
        emoji: pair.emoji,
        isFlipped: false,
        isMatched: false,
      });
      // Khmer card
      deck.push({
        uid: `km_${pair.id}`,
        pairId: pair.id,
        type: 'khmer',
        text: pair.km,
        isFlipped: false,
        isMatched: false,
      });
    });

    // Shuffle
    const shuffled = deck.sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setFlippedIndices([]);
    setMoves(0);
    setMatchedPairs(0);
    setIsGameOver(false);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  const handleCardClick = (index: number) => {
    if (flippedIndices.length === 2 || cards[index].isFlipped || cards[index].isMatched) {
      return;
    }

    soundManager.playFlip();
    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    if (cards[index].type === 'english') {
      soundManager.speak(cards[index].text);
    }

    if (newFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [firstIdx, secondIdx] = newFlipped;
      const firstCard = newCards[firstIdx];
      const secondCard = newCards[secondIdx];

      if (firstCard.pairId === secondCard.pairId) {
        // Match!
        setTimeout(() => {
          soundManager.playCorrect();
          const matchedCards = [...newCards];
          matchedCards[firstIdx].isMatched = true;
          matchedCards[secondIdx].isMatched = true;
          setCards(matchedCards);
          setFlippedIndices([]);
          setMatchedPairs((p) => {
            const nextP = p + 1;
            if (nextP >= totalPairs) {
              // Game Won
              setIsGameOver(true);
              soundManager.playVictory();
              addXP(50);
            }
            return nextP;
          });
        }, 500);
      } else {
        // No match -> flip back
        setTimeout(() => {
          soundManager.playWrong();
          const resetCards = [...newCards];
          resetCards[firstIdx].isFlipped = false;
          resetCards[secondIdx].isFlipped = false;
          setCards(resetCards);
          setFlippedIndices([]);
        }, 1100);
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in pb-12">
      {/* Top Controls */}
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
            {t.games.moves} <strong className="text-amber-600 font-en-playful">{moves}</strong>
          </span>
          <span className="text-sm font-bold text-slate-700 bg-white px-3.5 py-1.5 rounded-xl border-2 border-slate-200 shadow-sm">
            {t.games.pairsMatched} <strong className="text-emerald-600 font-en-playful">{matchedPairs}/{totalPairs}</strong>
          </span>
          <button
            onClick={initializeGame}
            className="p-2 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-xl border border-amber-300 active:scale-95 transition-all"
            title="លេងឡើងវិញ"
          >
            <RotateCcw size={18} />
          </button>
        </div>
      </div>

      {/* Game Title Card */}
      <div className="bg-gradient-to-r from-amber-400 to-orange-500 rounded-3xl p-5 text-white shadow-md flex items-center justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold">
            {language === 'km' ? '🧠 Memory Match (ផ្ទៀងផ្ទាត់ការចងចាំ)' : '🧠 Memory Match'}
          </h2>
          <p className="text-xs sm:text-sm text-amber-100 mt-0.5">
            {t.games.memoryDesc}
          </p>
        </div>
        <span className="text-4xl">🐱🐶</span>
      </div>

      {/* Grid of 12 Cards (4x3 or 3x4) */}
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4">
        {cards.map((card, idx) => {
          const isRevealed = card.isFlipped || card.isMatched;

          return (
            <div
              key={card.uid}
              onClick={() => handleCardClick(idx)}
              className={`h-28 sm:h-36 rounded-3xl cursor-pointer transition-all duration-300 transform select-none flex flex-col items-center justify-center p-2 text-center relative border-3 ${
                card.isMatched
                  ? 'bg-emerald-100 border-emerald-400 scale-95 shadow-inner'
                  : isRevealed
                  ? 'bg-white border-amber-400 shadow-md rotate-y-180'
                  : 'bg-gradient-to-br from-amber-300 to-amber-400 hover:from-amber-400 hover:to-amber-500 border-amber-500 shadow-bouncy-yellow active:translate-y-1'
              }`}
            >
              {isRevealed ? (
                <div className="animate-pop">
                  {card.emoji && <div className="text-3xl sm:text-4xl mb-1">{card.emoji}</div>}
                  <div
                    className={`font-bold ${
                      card.type === 'english'
                        ? 'text-sky-950 text-base sm:text-lg font-en-playful'
                        : 'text-amber-950 text-sm sm:text-base'
                    }`}
                  >
                    {card.text}
                  </div>
                  <span className="text-[10px] text-slate-400 font-semibold uppercase">
                    {card.type === 'english' ? 'English' : 'Khmer'}
                  </span>
                </div>
              ) : (
                <div className="text-3xl sm:text-4xl font-bold text-amber-800 opacity-60">
                  ❓
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Victory Celebration Card */}
      {isGameOver && (
        <div className="bg-gradient-to-tr from-amber-100 via-yellow-200 to-orange-100 border-4 border-amber-400 rounded-3xl p-6 sm:p-8 text-center animate-pop shadow-lg">
          <div className="text-5xl mb-2 animate-bounce">🏆 🎉 🌟</div>
          <h3 className="text-2xl sm:text-3xl font-bold text-amber-950 mb-1">
            {t.games.gameOver}
          </h3>
          <p className="text-base text-slate-700 mb-4">
            {language === 'km'
              ? `អ្នកបានបញ្ចប់ដោយប្រើ ${moves} លើក!`
              : `You completed all pairs in ${moves} moves!`}
          </p>

          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border-2 border-amber-300 shadow-sm mb-6">
            <Award className="text-amber-500" size={24} />
            <span className="font-bold text-lg text-amber-900">+50 XP {t.common.points}</span>
          </div>

          <div className="flex justify-center gap-3">
            <button
              onClick={initializeGame}
              className="btn-bouncy-yellow px-6 py-3 text-base"
            >
              {t.games.playAgain}
            </button>
            <button
              onClick={onBack}
              className="bg-white hover:bg-slate-100 text-slate-800 border-2 border-slate-200 px-6 py-3 rounded-2xl font-bold text-base active:scale-95 transition-all"
            >
              {t.games.backToGames}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
