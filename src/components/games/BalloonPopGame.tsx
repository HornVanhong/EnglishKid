import React, { useState } from 'react';
import { ArrowLeft, RotateCcw, Award, Volume2 } from 'lucide-react';
import { balloonPacks } from '../../data/gamesData';
import { soundManager } from '../../utils/audio';
import { useApp } from '../../context/AppContext';

interface BalloonPopGameProps {
  onBack: () => void;
}

export const BalloonPopGame: React.FC<BalloonPopGameProps> = ({ onBack }) => {
  const [levelIndex, setLevelIndex] = useState(0);
  const [poppedBalloons, setPoppedBalloons] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [isWon, setIsWon] = useState(false);
  const { language, t, addXP } = useApp();

  const currentPack = balloonPacks[levelIndex] || balloonPacks[0];

  const handlePopBalloon = (balloon: { id: string; textEn: string; isTarget: boolean }) => {
    if (poppedBalloons.includes(balloon.id)) return;

    soundManager.playPop();

    if (balloon.isTarget) {
      soundManager.playCorrect();
      soundManager.speak(balloon.textEn);
      setPoppedBalloons((prev) => [...prev, balloon.id]);
      setScore((s) => s + 20);

      // Advance after small delay
      setTimeout(() => {
        if (levelIndex < balloonPacks.length - 1) {
          setLevelIndex((prev) => prev + 1);
          setPoppedBalloons([]);
        } else {
          setIsWon(true);
          soundManager.playVictory();
          addXP(40);
        }
      }, 700);
    } else {
      soundManager.playWrong();
    }
  };

  const handleRestart = () => {
    setLevelIndex(0);
    setPoppedBalloons([]);
    setScore(0);
    setIsWon(false);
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
            {t.games.score} <strong className="text-pink-600 font-en-playful">{score}</strong>
          </span>
          <button
            onClick={handleRestart}
            className="p-2 bg-pink-100 hover:bg-pink-200 text-pink-900 rounded-xl border border-pink-300 active:scale-95 transition-all"
            title="លេងឡើងវិញ"
          >
            <RotateCcw size={18} />
          </button>
        </div>
      </div>

      {/* Game Banner */}
      <div className="bg-gradient-to-r from-pink-400 via-rose-500 to-amber-400 rounded-3xl p-5 text-white shadow-md flex items-center justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold">
            {language === 'km' ? '🎈 Balloon Pop (បំបែកប៉េងប៉ោង)' : '🎈 Balloon Pop'}
          </h2>
          <p className="text-xs sm:text-sm text-pink-100 mt-0.5">
            {t.games.balloonDesc}
          </p>
        </div>
        <span className="text-4xl">🎈</span>
      </div>

      {/* Playground Area */}
      <div className="bg-gradient-to-b from-sky-100 via-sky-50 to-white rounded-3xl sm:rounded-4xl p-6 sm:p-10 border-4 border-sky-300 shadow-md min-h-[420px] flex flex-col justify-between relative overflow-hidden">
        {/* Target Prompt Banner */}
        <div className="text-center bg-white/90 backdrop-blur-md p-4 rounded-3xl border-2 border-sky-200 shadow-sm max-w-md mx-auto">
          <span className="text-xs font-bold text-sky-700 uppercase tracking-wider block mb-1">
            {t.games.popTarget}
          </span>
          <div className="flex items-center justify-center gap-2">
            <span className="text-3xl">{currentPack.targetEmoji}</span>
            <span className="text-2xl sm:text-3xl font-bold text-slate-900 font-en-playful">
              {currentPack.targetEn}
            </span>
            <span className="text-xl font-bold text-amber-600">
              ({currentPack.targetKhmer})
            </span>
            <button
              onClick={() => soundManager.speak(currentPack.targetEn)}
              className="p-2 bg-sky-100 text-sky-700 hover:bg-sky-200 rounded-xl"
              title="ស្តាប់"
            >
              <Volume2 size={16} />
            </button>
          </div>
        </div>

        {/* Floating Balloons Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-8">
          {currentPack.balloons.map((balloon) => {
            const isPopped = poppedBalloons.includes(balloon.id);

            return (
              <div
                key={balloon.id}
                onClick={() => handlePopBalloon(balloon)}
                className={`cursor-pointer transition-all duration-300 flex flex-col items-center justify-center select-none ${
                  isPopped
                    ? 'scale-0 opacity-0 pointer-events-none'
                    : 'animate-float hover:scale-110 active:scale-95'
                }`}
              >
                {/* Balloon Body */}
                <div
                  className={`w-24 h-32 sm:w-28 sm:h-36 rounded-[50%] ${balloon.color} shadow-lg border-3 border-white/60 flex flex-col items-center justify-center p-2 text-center text-white relative`}
                >
                  <span className="font-en-playful font-bold text-base sm:text-lg drop-shadow-sm leading-tight">
                    {balloon.textEn}
                  </span>
                  <span className="text-xs text-white/90 font-bold drop-shadow-sm mt-0.5">
                    {balloon.textKhmer}
                  </span>
                  {/* Balloon String */}
                  <div className="absolute -bottom-4 w-1 h-5 bg-slate-400 rounded-full" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Win Card */}
        {isWon && (
          <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 border-3 border-amber-400 shadow-xl text-center animate-pop max-w-md mx-auto">
            <div className="text-4xl mb-1">🎉 🎈 ⭐</div>
            <h3 className="text-xl font-bold text-amber-950">
              {t.games.gameOver}
            </h3>
            <p className="text-xs text-slate-600 mb-3">
              {language === 'km' ? 'អ្នកបានបំបែកប៉េងប៉ោងត្រូវទាំងអស់!' : 'You popped all target balloons!'}
            </p>
            <div className="inline-flex items-center gap-1.5 bg-amber-100 px-3 py-1 rounded-xl text-xs font-bold text-amber-900 mb-4">
              <Award size={16} className="text-amber-600" />
              <span>+40 XP {t.common.points}</span>
            </div>
            <div className="flex gap-2 justify-center">
              <button
                onClick={handleRestart}
                className="btn-bouncy-yellow px-4 py-2 text-sm"
              >
                {t.games.playAgain}
              </button>
              <button
                onClick={onBack}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 px-4 py-2 rounded-xl text-sm font-bold"
              >
                {t.games.backToGames}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
