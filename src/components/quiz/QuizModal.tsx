import React, { useState, useEffect } from 'react';
import {
  X,
  Volume2,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import { vocabularyData } from '../../data/vocabularyData';
import { QuizQuestion } from '../../types';
import { soundManager } from '../../utils/audio';
import { triggerConfetti } from '../../utils/confetti';
import { useApp } from '../../context/AppContext';

interface QuizModalProps {
  isOpen: boolean;
  category?: string | null;
  onClose: () => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({ isOpen, category, onClose }) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const { language, t, addXP } = useApp();

  const generateQuiz = () => {
    const pool = category && category !== 'all'
      ? vocabularyData.filter((v) => v.category === category)
      : vocabularyData;

    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const count = Math.min(5, shuffled.length);
    const generated: QuizQuestion[] = [];

    for (let i = 0; i < count; i++) {
      const correct = shuffled[i];
      const otherWords = vocabularyData.filter((v) => v.id !== correct.id).sort(() => Math.random() - 0.5);
      const isEnToKm = i % 2 === 0; // alternate between English->Khmer and Khmer->English

      if (isEnToKm) {
        // English -> Khmer
        const options = [
          { id: '1', textEn: correct.word, textKhmer: correct.khmer, isCorrect: true },
          { id: '2', textEn: otherWords[0].word, textKhmer: otherWords[0].khmer, isCorrect: false },
          { id: '3', textEn: otherWords[1].word, textKhmer: otherWords[1].khmer, isCorrect: false },
          { id: '4', textEn: otherWords[2].word, textKhmer: otherWords[2].khmer, isCorrect: false },
        ].sort(() => Math.random() - 0.5);

        generated.push({
          id: `q_${i}`,
          type: 'en_to_km',
          questionEn: `What does "${correct.word}" mean?`,
          questionKhmer: `តើពាក្យ "${correct.word}" មានន័យថាអ្វី?`,
          emoji: correct.emoji,
          audioText: correct.word,
          options,
          explanationKhmer: `${correct.word} មានន័យថា "${correct.khmer}"។`,
          xpReward: 20,
        });
      } else {
        // Khmer -> English
        const options = [
          { id: '1', textEn: correct.word, textKhmer: correct.khmer, isCorrect: true },
          { id: '2', textEn: otherWords[0].word, textKhmer: otherWords[0].khmer, isCorrect: false },
          { id: '3', textEn: otherWords[1].word, textKhmer: otherWords[1].khmer, isCorrect: false },
          { id: '4', textEn: otherWords[2].word, textKhmer: otherWords[2].khmer, isCorrect: false },
        ].sort(() => Math.random() - 0.5);

        generated.push({
          id: `q_${i}`,
          type: 'km_to_en',
          questionEn: `What is the English word for "${correct.khmer}"?`,
          questionKhmer: `តើ "${correct.khmer}" ជាភាសាអង់គ្លេសថាអ្វី?`,
          emoji: correct.emoji,
          audioText: correct.word,
          options,
          explanationKhmer: `"${correct.khmer}" ជាភាសាអង់គ្លេសគឺ "${correct.word}"។`,
          xpReward: 20,
        });
      }
    }

    setQuestions(generated);
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  useEffect(() => {
    if (isOpen) {
      generateQuiz();
    }
  }, [isOpen, category]);

  if (!isOpen) return null;

  const currentQ = questions[currentIndex];

  const handleSelectOption = (optId: string) => {
    if (isAnswered) return;
    setSelectedOptionId(optId);
    soundManager.playPop();
  };

  const handleCheck = () => {
    if (!selectedOptionId || isAnswered || !currentQ) return;
    setIsAnswered(true);

    const chosen = currentQ.options.find((o) => o.id === selectedOptionId);
    if (chosen?.isCorrect) {
      soundManager.playCorrect();
      setScore((s) => s + 1);
      addXP(currentQ.xpReward);
      if (currentQ.audioText) {
        soundManager.speak(currentQ.audioText);
      }
    } else {
      soundManager.playWrong();
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOptionId(null);
      setIsAnswered(false);
      soundManager.playPop();
    } else {
      setIsFinished(true);
      soundManager.playVictory();
      triggerConfetti();
    }
  };

  const chosenOption = currentQ?.options.find((o) => o.id === selectedOptionId);
  const isCorrect = chosenOption?.isCorrect;
  const correctOption = currentQ?.options.find((o) => o.isCorrect);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-8 max-w-xl w-full border-4 border-amber-400 shadow-2xl relative animate-pop overflow-hidden">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b-2 border-slate-100 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">📝</span>
            <span className="font-bold text-base text-slate-800">
              {language === 'km' ? 'តេស្តសាកល្បងភាសាអង់គ្លេស' : 'English Bilingual Quiz'}
            </span>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1.5 rounded-full hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        {!isFinished && currentQ ? (
          <div>
            {/* Question Counter & Progress */}
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-2">
              <span>
                {t.quiz.question
                  .replace('{current}', String(currentIndex + 1))
                  .replace('{total}', String(questions.length))}
              </span>
              <span className="text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                +{currentQ.xpReward} XP ⭐
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-5">
              <div
                className="bg-amber-400 h-full rounded-full transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
              />
            </div>

            {/* Question Body */}
            <div className="text-center my-4">
              {currentQ.emoji && (
                <div className="text-6xl mb-3 animate-bounce-slow">
                  {currentQ.emoji}
                </div>
              )}

              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-1">
                {language === 'km' ? currentQ.questionKhmer : currentQ.questionEn}
              </h3>

              {currentQ.audioText && (
                <button
                  onClick={() => soundManager.speak(currentQ.audioText!)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 bg-sky-50 px-3 py-1 rounded-xl border border-sky-200 mt-2 hover:bg-sky-100"
                >
                  <Volume2 size={15} />
                  <span>{t.vocab.listenBtn}</span>
                </button>
              )}
            </div>

            {/* Multiple Choice Options */}
            <div className="space-y-2.5 my-6">
              {currentQ.options.map((opt) => {
                const isSelected = selectedOptionId === opt.id;
                let btnStyle = 'bg-slate-50 border-slate-200 text-slate-800 hover:border-amber-300 hover:bg-amber-50/50';

                if (isAnswered) {
                  if (opt.isCorrect) {
                    btnStyle = 'bg-emerald-100 border-emerald-400 text-emerald-950 font-bold';
                  } else if (isSelected && !opt.isCorrect) {
                    btnStyle = 'bg-rose-100 border-rose-400 text-rose-950 font-bold';
                  }
                } else if (isSelected) {
                  btnStyle = 'bg-amber-100 border-amber-400 text-amber-950 font-bold shadow-xs';
                }

                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelectOption(opt.id)}
                    disabled={isAnswered}
                    className={`w-full p-3.5 rounded-2xl border-2 text-left transition-all flex items-center justify-between ${btnStyle}`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full border-2 border-slate-300 flex items-center justify-center text-xs">
                        {isSelected ? '●' : '○'}
                      </span>
                      <span className="font-bold text-base">
                        {currentQ.type === 'en_to_km' ? opt.textKhmer : opt.textEn}
                      </span>
                      {currentQ.type === 'km_to_en' && (
                        <span className="text-xs text-slate-500">({opt.textKhmer})</span>
                      )}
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

            {/* Instant Answer Feedback Box */}
            {isAnswered && (
              <div
                className={`p-4 rounded-2xl mb-5 border-2 animate-pop ${
                  isCorrect
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-rose-50 border-rose-300 text-rose-950'
                }`}
              >
                <p className="font-bold text-base mb-0.5">
                  {isCorrect ? t.quiz.correct : t.quiz.incorrect}
                </p>
                <p className="text-sm">
                  {isCorrect
                    ? t.quiz.correctDesc
                    : currentQ.explanationKhmer ||
                      t.quiz.incorrectDesc
                        .replace('{correctAnswer}', correctOption?.textEn || '')
                        .replace('{meaning}', correctOption?.textKhmer || '')}
                </p>
              </div>
            )}

            {/* Bottom Actions */}
            {!isAnswered ? (
              <button
                onClick={handleCheck}
                disabled={!selectedOptionId}
                className="w-full btn-bouncy-yellow py-3.5 text-base font-bold disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {language === 'km' ? 'ពិនិត្យចម្លើយ' : 'Check Answer'}
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="w-full btn-bouncy-blue py-3.5 text-base font-bold flex items-center justify-center gap-2"
              >
                <span>{currentIndex < questions.length - 1 ? t.quiz.nextQuestion : t.quiz.finishQuiz}</span>
                <ArrowRight size={18} />
              </button>
            )}
          </div>
        ) : (
          /* Finished Screen */
          <div className="text-center py-4 space-y-4">
            <div className="text-6xl mb-2 animate-bounce">🏆 🎉 ⭐</div>

            <h3 className="text-2xl font-bold text-slate-900">
              {t.quiz.quizCompleted}
            </h3>

            <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-4 max-w-xs mx-auto">
              <span className="text-xs text-slate-500 font-bold uppercase tracking-wider block">
                {t.quiz.yourScore.replace('{score}', String(score)).replace('{total}', String(questions.length))}
              </span>
              <div className="text-4xl font-bold text-amber-600 font-en-playful my-1">
                {Math.round((score / Math.max(1, questions.length)) * 100)}%
              </div>
              <p className="text-xs font-semibold text-slate-600">
                {score === questions.length ? t.quiz.perfectScore : t.quiz.greatJob}
              </p>
            </div>

            <div className="flex justify-center gap-3 pt-3">
              <button
                onClick={generateQuiz}
                className="btn-bouncy-yellow px-6 py-3 text-base flex items-center gap-2"
              >
                <RotateCcw size={18} />
                <span>{language === 'km' ? 'ធ្វើតេស្តម្តងទៀត' : 'Try Again'}</span>
              </button>
              <button
                onClick={onClose}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 px-6 py-3 rounded-2xl font-bold text-base"
              >
                {t.common.close}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
