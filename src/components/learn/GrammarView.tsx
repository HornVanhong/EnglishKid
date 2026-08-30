import React, { useState } from 'react';
import { Volume2, Sparkles, CheckCircle2, XCircle, Award } from 'lucide-react';
import { grammarData } from '../../data/grammarData';
import { GrammarLesson } from '../../types';
import { soundManager } from '../../utils/audio';
import { useApp } from '../../context/AppContext';

export const GrammarView: React.FC = () => {
  const [selectedLesson, setSelectedLesson] = useState<GrammarLesson>(grammarData[0]);
  const [selectedAnswer, setSelectedAnswer] = useState<{ [quizId: string]: string }>({});
  const [quizSubmitted, setQuizSubmitted] = useState<{ [quizId: string]: boolean }>({});
  const { language, t, addXP } = useApp();

  const handleSelectLesson = (lesson: GrammarLesson) => {
    setSelectedLesson(lesson);
    soundManager.playPop();
  };

  const handleSpeak = (text: string) => {
    soundManager.speak(text);
  };

  const handleAnswerSelect = (quizId: string, optionId: string) => {
    if (quizSubmitted[quizId]) return;
    setSelectedAnswer((prev) => ({ ...prev, [quizId]: optionId }));
    soundManager.playPop();
  };

  const handleCheckQuiz = (quizId: string, isCorrect: boolean, xp: number) => {
    setQuizSubmitted((prev) => ({ ...prev, [quizId]: true }));
    if (isCorrect) {
      soundManager.playCorrect();
      addXP(xp);
    } else {
      soundManager.playWrong();
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Banner */}
      <div className="bg-gradient-to-r from-purple-500 via-indigo-500 to-sky-500 rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-white/20 px-3 py-1 rounded-full text-xs font-bold mb-2">
            <span>✏️</span>
            <span>{language === 'km' ? 'វេយ្យាករណ៍ងាយៗ' : 'Easy English Grammar in Khmer'}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-white mb-2">
            {t.grammar.title}
          </h1>
          <p className="text-purple-100 text-sm sm:text-base max-w-xl">
            {t.grammar.subtitle}
          </p>
        </div>

        <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-3xl border-3 border-white/40 flex items-center justify-center text-5xl shadow-inner animate-float">
          {selectedLesson.emoji}
        </div>
      </div>

      {/* Lesson Selector Tabs */}
      <div className="bg-white rounded-3xl p-3 sm:p-4 border-3 border-amber-200 shadow-sm">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
          {grammarData.map((lesson) => {
            const isSelected = selectedLesson.id === lesson.id;
            return (
              <button
                key={lesson.id}
                onClick={() => handleSelectLesson(lesson)}
                className={`px-4 py-2.5 rounded-2xl font-bold text-sm flex items-center gap-2 shrink-0 transition-all ${
                  isSelected
                    ? 'bg-purple-500 text-white shadow-bouncy-purple scale-105'
                    : 'bg-slate-50 hover:bg-purple-50 text-slate-700 border-2 border-slate-200'
                }`}
              >
                <span>{lesson.emoji}</span>
                <span>{language === 'km' ? lesson.titleKhmer : lesson.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grammar Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Lesson Content (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-8 border-3 border-purple-200 shadow-sm space-y-6">
          <div className="border-b-2 border-slate-100 pb-4">
            <span className="text-xs font-bold bg-purple-100 text-purple-900 px-3 py-1 rounded-full">
              {selectedLesson.categoryKhmer}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
              {language === 'km' ? selectedLesson.titleKhmer : selectedLesson.title}
            </h2>
            <p className="text-base text-slate-700 mt-2 leading-relaxed">
              {selectedLesson.explanationKhmer}
            </p>
          </div>

          {/* Formula Card */}
          {selectedLesson.formulaKhmer && (
            <div className="bg-purple-50 p-4 sm:p-5 rounded-2xl border-2 border-purple-200">
              <span className="text-xs font-bold text-purple-900 uppercase tracking-wider block mb-1">
                {t.grammar.formula}
              </span>
              <div className="font-en-playful font-bold text-lg sm:text-xl text-purple-950">
                {selectedLesson.formulaEn}
              </div>
              <p className="text-sm font-semibold text-purple-800 mt-1">
                {selectedLesson.formulaKhmer}
              </p>
            </div>
          )}

          {/* Key Rule Box */}
          <div className="bg-amber-50 p-4 sm:p-5 rounded-2xl border-2 border-amber-300">
            <h4 className="font-bold text-base text-amber-950 flex items-center gap-2 mb-1">
              <Sparkles size={18} className="text-amber-600" />
              <span>{t.grammar.keyRule}</span>
            </h4>
            <p className="text-sm sm:text-base font-medium text-amber-900 leading-relaxed">
              {selectedLesson.keyRuleKhmer}
            </p>
          </div>

          {/* Examples Grid */}
          <div>
            <h4 className="font-bold text-lg text-slate-900 mb-3">
              {t.grammar.examplesTitle}
            </h4>
            <div className="space-y-3">
              {selectedLesson.examples.map((ex, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 hover:bg-sky-50/50 p-3.5 rounded-2xl border-2 border-slate-200 flex items-center justify-between gap-3 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-bold text-slate-900 font-en-playful">
                        {ex.en}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 mt-0.5">
                      {ex.khmer}
                    </p>
                    {ex.note && (
                      <span className="text-xs text-sky-700 font-semibold bg-sky-100 px-2 py-0.5 rounded-md mt-1 inline-block">
                        💡 {ex.note}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => handleSpeak(ex.en)}
                    className="p-2 rounded-xl bg-white hover:bg-sky-100 text-sky-600 border border-slate-200 shrink-0"
                    title="ស្តាប់"
                  >
                    <Volume2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Practice Quiz Column (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-3xl p-5 sm:p-6 border-3 border-amber-200 shadow-sm">
            <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2 mb-3">
              <Award className="text-amber-500" size={22} />
              <span>{t.grammar.startGrammarQuiz}</span>
            </h3>

            {selectedLesson.quiz.map((q, qIndex) => {
              const selectedOptId = selectedAnswer[q.id];
              const isSubmitted = quizSubmitted[q.id];
              const correctOption = q.options.find((o) => o.isCorrect);
              const isUserCorrect = isSubmitted && selectedOptId === correctOption?.id;

              return (
                <div key={q.id} className="bg-amber-50/50 p-4 rounded-2xl border-2 border-amber-200 mb-4 last:mb-0">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold bg-amber-200 text-amber-900 px-2 py-0.5 rounded-lg">
                      Question {qIndex + 1}
                    </span>
                    <span className="text-xs font-bold text-amber-700">+{q.xpReward} XP</span>
                  </div>

                  <p className="text-lg font-bold text-slate-900 font-en-playful mb-1">
                    {q.questionEn}
                  </p>
                  <p className="text-xs text-slate-600 mb-3">
                    {q.questionKhmer}
                  </p>

                  {/* Options */}
                  <div className="space-y-2">
                    {q.options.map((opt) => {
                      const isChosen = selectedOptId === opt.id;
                      let btnStyle = 'bg-white border-slate-200 text-slate-800 hover:border-amber-400';

                      if (isSubmitted) {
                        if (opt.isCorrect) {
                          btnStyle = 'bg-emerald-100 border-emerald-400 text-emerald-950 font-bold';
                        } else if (isChosen && !opt.isCorrect) {
                          btnStyle = 'bg-rose-100 border-rose-400 text-rose-950 font-bold';
                        }
                      } else if (isChosen) {
                        btnStyle = 'bg-amber-100 border-amber-400 text-amber-950 font-bold';
                      }

                      return (
                        <button
                          key={opt.id}
                          onClick={() => handleAnswerSelect(q.id, opt.id)}
                          disabled={isSubmitted}
                          className={`w-full text-left p-3 rounded-xl border-2 font-medium text-sm transition-all flex items-center justify-between ${btnStyle}`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-en-playful font-bold">{opt.textEn}</span>
                            <span className="text-xs text-slate-500">({opt.textKhmer})</span>
                          </div>
                          {isSubmitted && opt.isCorrect && (
                            <CheckCircle2 className="text-emerald-600" size={18} />
                          )}
                          {isSubmitted && isChosen && !opt.isCorrect && (
                            <XCircle className="text-rose-600" size={18} />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Feedback Explanation */}
                  {isSubmitted && (
                    <div className={`mt-3 p-3 rounded-xl text-xs font-medium ${isUserCorrect ? 'bg-emerald-50 text-emerald-900 border border-emerald-200' : 'bg-rose-50 text-rose-900 border border-rose-200'}`}>
                      <p className="font-bold mb-0.5">
                        {isUserCorrect ? '🎉 ចម្លើយត្រឹមត្រូវ! ល្អណាស់!' : '💡 មិនទាន់ត្រឹមត្រូវទេ!'}
                      </p>
                      {q.explanationKhmer && <p>{q.explanationKhmer}</p>}
                    </div>
                  )}

                  {!isSubmitted && (
                    <button
                      onClick={() => {
                        const chosen = q.options.find((o) => o.id === selectedOptId);
                        if (chosen) {
                          handleCheckQuiz(q.id, chosen.isCorrect, q.xpReward);
                        }
                      }}
                      disabled={!selectedOptId}
                      className="w-full btn-bouncy-yellow py-2.5 text-sm mt-3 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      {language === 'km' ? 'ពិនិត្យចម្លើយ' : 'Check Answer'}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
