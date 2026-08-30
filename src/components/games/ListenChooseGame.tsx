import React, { useState, useEffect } from 'react';
import { ArrowLeft, RotateCcw, Volume2, Award, CheckCircle2, XCircle } from 'lucide-react';
import { vocabularyData } from '../../data/vocabularyData';
import { soundManager } from '../../utils/audio';
import { useApp } from '../../context/AppContext';

interface ListenChooseGameProps {
  onBack: () => void;
}

export const ListenChooseGame: React.FC<ListenChooseGameProps> = ({ onBack }) => {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const { language, t, addXP } = useApp();

  const totalQuestions = 5;

  // Prepare a random set of 5 questions from vocabularyData
  const [questions, setQuestions] = useState<{
    targetWord: string;
    targetKhmer: string;
    targetEmoji: string;
    options: { id: string; en: string; km: string; emoji: string; isCorrect: boolean }[];
  }[]>([]);

  const initGame = () => {
    const shuffledVocab = [...vocabularyData].sort(() => Math.random() - 0.5);
    const prepared = [];

    for (let i = 0; i < Math.min(totalQuestions, Math.floor(shuffledVocab.length / 4)); i++) {
      const correctItem = shuffledVocab[i * 4];
      const distractors = [shuffledVocab[i * 4 + 1], shuffledVocab[i * 4 + 2], shuffledVocab[i * 4 + 3]];

      const rawOptions = [
        { id: '1', en: correctItem.word, km: correctItem.khmer, emoji: correctItem.emoji, isCorrect: true },
        { id: '2', en: distractors[0].word, km: distractors[0].khmer, emoji: distractors[0].emoji, isCorrect: false },
        { id: '3', en: distractors[1].word, km: distractors[1].khmer, emoji: distractors[1].emoji, isCorrect: false },
        { id: '4', en: distractors[2].word, km: distractors[2].khmer, emoji: distractors[2].emoji, isCorrect: false },
      ].sort(() => Math.random() - 0.5);

      prepared.push({
        targetWord: correctItem.word,
        targetKhmer: correctItem.khmer,
        targetEmoji: correctItem.emoji,
        options: rawOptions,
      });
    }

    setQuestions(prepared);
    setQuestionIndex(0);
    setScore(0);
    setSelectedOptionId(null);
    setIsAnswered(false);
    setIsFinished(false);
  };

  useEffect(() => {
    initGame();
  }, []);

  const currentQ = questions[questionIndex];

  useEffect(() => {
    if (currentQ && !isAnswered) {
      soundManager.speak(currentQ.targetWord);
    }
  }, [questionIndex, currentQ]);

  const handlePlaySound = (slow: boolean = false) => {
    if (currentQ) {
      soundManager.speak(currentQ.targetWord, slow ? 0.75 : 1.0);
    }
  };

  const handleSelectOption = (opt: { id: string; isCorrect: boolean }) => {
    if (isAnswered) return;
    setSelectedOptionId(opt.id);
    setIsAnswered(true);

    if (opt.isCorrect) {
      soundManager.playCorrect();
      setScore((s) => s + 20);
      addXP(20);
    } else {
      soundManager.playWrong();
    }

    setTimeout(() => {
      if (questionIndex < questions.length - 1) {
        setQuestionIndex((prev) => prev + 1);
        setSelectedOptionId(null);
        setIsAnswered(false);
      } else {
        setIsFinished(true);
        soundManager.playVictory();
      }
    }, 1200);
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
          <span className="text-sm font-bold text-slate-700 bg-white px-3.5 py-1.5 rounded-xl border-2 border-slate-200 shadow-sm">
            {questionIndex + 1} / {questions.length || totalQuestions}
          </span>
          <span className="text-sm font-bold text-slate-700 bg-white px-3.5 py-1.5 rounded-xl border-2 border-slate-200 shadow-sm">
            {t.games.score} <strong className="text-emerald-600 font-en-playful">{score}</strong>
          </span>
          <button
            onClick={initGame}
            className="p-2 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-xl border border-amber-300"
            title="លេងឡើងវិញ"
          >
            <RotateCcw size={18} />
          </button>
        </div>
      </div>

      {/* Banner */}
      <div className="bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl p-5 text-white shadow-md flex items-center justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold">
            {language === 'km' ? '🔊 Listen & Choose (ស្តាប់ហើយរើស)' : '🔊 Listen & Choose'}
          </h2>
          <p className="text-xs sm:text-sm text-cyan-100 mt-0.5">
            {t.games.listenChooseDesc}
          </p>
        </div>
        <span className="text-4xl">🎧</span>
      </div>

      {/* Main Playing Area */}
      {currentQ && !isFinished && (
        <div className="bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-10 border-4 border-cyan-300 shadow-md text-center">
          <span className="text-xs font-bold text-cyan-800 bg-cyan-100 px-3 py-1 rounded-full uppercase tracking-wider block mb-4 mx-auto w-max">
            {t.listening.listenPrompt}
          </span>

          {/* Audio Speaker Box */}
          <div className="my-6">
            <button
              onClick={() => handlePlaySound(false)}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-full btn-bouncy-blue mx-auto flex items-center justify-center text-white shadow-lg active:scale-95"
            >
              <Volume2 size={44} className="animate-pulse" />
            </button>
            <div className="flex justify-center gap-2 mt-3">
              <button
                onClick={() => handlePlaySound(false)}
                className="text-xs font-bold text-sky-700 bg-sky-50 px-3 py-1.5 rounded-xl border border-sky-200 hover:bg-sky-100"
              >
                🔊 {t.listening.playAgain}
              </button>
              <button
                onClick={() => handlePlaySound(true)}
                className="text-xs font-bold text-sky-700 bg-sky-50 px-3 py-1.5 rounded-xl border border-sky-200 hover:bg-sky-100"
              >
                🐢 {t.listening.playSlow}
              </button>
            </div>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 my-6">
            {currentQ.options.map((opt) => {
              const isSelected = selectedOptionId === opt.id;
              let btnClass = 'bg-slate-50 border-slate-200 text-slate-800 hover:border-cyan-300 hover:bg-cyan-50/50';

              if (isAnswered) {
                if (opt.isCorrect) {
                  btnClass = 'bg-emerald-100 border-emerald-400 text-emerald-950 font-bold';
                } else if (isSelected && !opt.isCorrect) {
                  btnClass = 'bg-rose-100 border-rose-400 text-rose-950 font-bold';
                }
              }

              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelectOption(opt)}
                  disabled={isAnswered}
                  className={`p-4 rounded-2xl border-2 font-bold text-base transition-all flex items-center justify-between shadow-sm ${btnClass}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{opt.emoji}</span>
                    <div className="text-left">
                      <span className="block font-en-playful text-slate-900">{opt.en}</span>
                      <span className="text-xs text-slate-500 font-normal">{opt.km}</span>
                    </div>
                  </div>
                  {isAnswered && opt.isCorrect && (
                    <CheckCircle2 size={20} className="text-emerald-600 shrink-0" />
                  )}
                  {isAnswered && isSelected && !opt.isCorrect && (
                    <XCircle size={20} className="text-rose-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Finished Summary */}
      {isFinished && (
        <div className="bg-gradient-to-tr from-amber-100 via-yellow-200 to-orange-100 border-4 border-amber-400 rounded-3xl p-6 sm:p-8 text-center animate-pop shadow-lg">
          <div className="text-5xl mb-2 animate-bounce">🎉 🎧 🌟</div>
          <h3 className="text-2xl font-bold text-amber-950 mb-1">
            {t.games.gameOver}
          </h3>
          <p className="text-sm text-slate-700 mb-4">
            {language === 'km'
              ? `ពិន្ទុសរុបរបស់អ្នក៖ ${score} ពិន្ទុ!`
              : `Your total score: ${score} points!`}
          </p>

          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border-2 border-amber-300 shadow-sm mb-6">
            <Award className="text-amber-500" size={24} />
            <span className="font-bold text-amber-900">+{score} XP {t.common.points}</span>
          </div>

          <div className="flex justify-center gap-3">
            <button
              onClick={initGame}
              className="btn-bouncy-yellow px-6 py-3 text-base"
            >
              {t.games.playAgain}
            </button>
            <button
              onClick={onBack}
              className="bg-white hover:bg-slate-100 text-slate-800 border-2 border-slate-200 px-6 py-3 rounded-2xl font-bold text-base"
            >
              {t.games.backToGames}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
