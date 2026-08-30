import React, { useState } from 'react';
import {
  Volume2,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import { Story } from '../../types';
import { soundManager } from '../../utils/audio';
import { useApp } from '../../context/AppContext';

interface StoryReaderProps {
  story: Story;
  onBack: () => void;
}

type ReadMode = 'both' | 'english' | 'khmer';

export const StoryReader: React.FC<StoryReaderProps> = ({ story, onBack }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [readMode, setReadMode] = useState<ReadMode>('both'); // default both as requested
  const [isQuizMode, setIsQuizMode] = useState(false);
  const [selectedQuizAnswers, setSelectedQuizAnswers] = useState<{ [qId: string]: string }>({});
  const [isQuizSubmitted, setIsQuizSubmitted] = useState(false);
  const { language, t, addXP, markStoryCompleted } = useApp();

  const totalPages = story.pages.length;
  const page = story.pages[currentPage];

  const handleSpeakPage = () => {
    soundManager.speak(page.english);
  };

  const handleSpeakWord = (word: string) => {
    soundManager.speak(word);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage((p) => p + 1);
      soundManager.playFlip();
    } else {
      // Finished all pages -> Go to Quiz / Finish
      markStoryCompleted(story.id);
      setIsQuizMode(true);
      soundManager.playVictory();
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage((p) => p - 1);
      soundManager.playFlip();
    }
  };

  const handleQuizAnswer = (qId: string, optId: string) => {
    if (isQuizSubmitted) return;
    setSelectedQuizAnswers((prev) => ({ ...prev, [qId]: optId }));
    soundManager.playPop();
  };

  const handleSubmitQuiz = () => {
    setIsQuizSubmitted(true);
    let correctCount = 0;
    story.quizQuestions?.forEach((q) => {
      const correctOpt = q.options.find((o) => o.isCorrect);
      if (selectedQuizAnswers[q.id] === correctOpt?.id) {
        correctCount++;
      }
    });

    if (correctCount > 0) {
      soundManager.playCorrect();
      addXP(correctCount * 20);
    } else {
      soundManager.playWrong();
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in pb-12">
      {/* Top Header & Language Mode Selector */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-4 rounded-3xl border-3 border-amber-200 shadow-sm">
        <button
          onClick={onBack}
          className="bg-slate-50 hover:bg-amber-50 text-slate-700 px-3.5 py-2 rounded-2xl border-2 border-slate-200 font-bold text-sm flex items-center gap-1.5 active:scale-95 transition-all"
        >
          <ArrowLeft size={18} />
          <span>{language === 'km' ? 'រឿងទាំងអស់' : 'All Stories'}</span>
        </button>

        {/* Read Mode Switcher */}
        <div className="flex items-center gap-1 bg-amber-50 p-1 rounded-2xl border border-amber-200">
          <span className="text-[11px] font-bold text-slate-500 px-2 hidden sm:inline">
            {t.stories.readMode}
          </span>
          <button
            onClick={() => setReadMode('both')}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all ${
              readMode === 'both'
                ? 'bg-amber-400 text-amber-950 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.stories.modeBoth}
          </button>
          <button
            onClick={() => setReadMode('english')}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all ${
              readMode === 'english'
                ? 'bg-sky-500 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.stories.modeEnglish}
          </button>
          <button
            onClick={() => setReadMode('khmer')}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all ${
              readMode === 'khmer'
                ? 'bg-emerald-500 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.stories.modeKhmer}
          </button>
        </div>
      </div>

      {!isQuizMode ? (
        /* Story Page Reader */
        <div className="bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-10 border-4 border-amber-300 shadow-lg min-h-[500px] flex flex-col justify-between">
          <div>
            {/* Story Title & Page Number */}
            <div className="flex items-center justify-between border-b-2 border-amber-100 pb-4 mb-6">
              <div>
                <span className="text-xs font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
                  {language === 'km' ? story.levelLabelKhmer : story.levelLabel}
                </span>
                <h2 className="text-2xl font-bold text-slate-900 mt-1">
                  {language === 'km' ? story.titleKhmer : story.title}
                </h2>
              </div>

              <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-xl">
                {t.stories.pageNumber
                  .replace('{current}', String(currentPage + 1))
                  .replace('{total}', String(totalPages))}
              </span>
            </div>

            {/* Page Illustration Centerpiece */}
            <div className="text-center my-6">
              <div className="w-36 h-36 sm:w-44 sm:h-44 mx-auto mb-6 bg-gradient-to-tr from-amber-100 via-pink-50 to-sky-100 rounded-3xl sm:rounded-4xl border-3 border-amber-200 flex items-center justify-center text-7xl sm:text-8xl shadow-sm animate-pop">
                {page.imageEmoji}
              </div>

              {/* Story Sentences */}
              <div className="space-y-4 max-w-2xl mx-auto">
                {(readMode === 'both' || readMode === 'english') && (
                  <p className="text-2xl sm:text-3xl font-bold text-slate-900 font-en-playful leading-relaxed">
                    {page.english}
                  </p>
                )}

                {(readMode === 'both' || readMode === 'khmer') && (
                  <p className="text-lg sm:text-xl font-semibold text-amber-900 leading-relaxed">
                    {page.khmer}
                  </p>
                )}
              </div>

              {/* Audio Listen Page Button */}
              <div className="flex justify-center mt-6">
                <button
                  onClick={handleSpeakPage}
                  className="btn-bouncy-blue px-6 py-2.5 text-sm sm:text-base flex items-center gap-2"
                >
                  <Volume2 size={20} />
                  <span>{t.stories.listenPage}</span>
                </button>
              </div>
            </div>

            {/* Vocabulary Highlight Chips */}
            {page.highlightWords && page.highlightWords.length > 0 && (
              <div className="bg-amber-50/80 p-4 rounded-2xl border-2 border-amber-200 mt-6">
                <span className="text-xs font-bold text-amber-900 uppercase tracking-wider block mb-2">
                  {t.stories.vocabularyInStory}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {page.highlightWords.map((hw, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSpeakWord(hw.en)}
                      className="bg-white hover:bg-amber-100 text-slate-800 px-3 py-1.5 rounded-xl border border-amber-300 font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow-2xs active:scale-95 transition-all"
                      title="ស្តាប់ពាក្យ"
                    >
                      <Volume2 size={14} className="text-sky-600" />
                      <span className="font-en-playful text-sky-950">{hw.en}</span>
                      <span className="text-amber-800">({hw.km})</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bottom Page Navigation Controls */}
          <div className="mt-8 pt-4 border-t-2 border-slate-100 flex items-center justify-between">
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 0}
              className="btn-bouncy-yellow px-4 py-2.5 text-sm flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={18} />
              <span>{t.stories.prevPage}</span>
            </button>

            {/* Page Dots Indicator */}
            <div className="flex items-center gap-1.5">
              {story.pages.map((_, i) => (
                <div
                  key={i}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    i === currentPage ? 'bg-amber-500 w-6' : 'bg-slate-200'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNextPage}
              className="btn-bouncy-yellow px-5 py-2.5 text-sm flex items-center gap-1.5"
            >
              <span>{currentPage < totalPages - 1 ? t.stories.nextPage : t.stories.finishStory}</span>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      ) : (
        /* Story End & Comprehension Quiz */
        <div className="bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-10 border-4 border-amber-300 shadow-lg space-y-6">
          {/* Moral Lesson Banner */}
          <div className="bg-gradient-to-r from-amber-100 via-orange-100 to-yellow-100 p-6 rounded-3xl border-3 border-amber-300 text-center">
            <div className="text-4xl mb-2">🌟 🎉 📖</div>
            <h3 className="text-xl font-bold text-amber-950 mb-1">
              {t.stories.moralLesson}
            </h3>
            <p className="text-base sm:text-lg font-bold text-amber-900 font-en-playful mb-1">
              "{story.moral}"
            </p>
            <p className="text-sm font-semibold text-slate-700">
              {story.moralKhmer}
            </p>
          </div>

          {/* Comprehension Quiz Questions */}
          {story.quizQuestions && story.quizQuestions.length > 0 && (
            <div className="space-y-4">
              <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="text-amber-500" size={20} />
                <span>{language === 'km' ? 'សំណួរស្វែងយល់ពីរឿងនិទាន' : 'Story Comprehension Quiz'}</span>
              </h4>

              {story.quizQuestions.map((q, qIndex) => {
                const selectedOptId = selectedQuizAnswers[q.id];

                return (
                  <div key={q.id} className="bg-slate-50 p-4 sm:p-5 rounded-2xl border-2 border-slate-200">
                    <p className="font-bold text-base text-slate-900 mb-1">
                      {qIndex + 1}. {q.questionEn} ({q.questionKhmer})
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
                      {q.options.map((opt) => {
                        const isSelected = selectedOptId === opt.id;
                        let btnStyle = 'bg-white border-slate-200 text-slate-800 hover:border-amber-400';

                        if (isQuizSubmitted) {
                          if (opt.isCorrect) {
                            btnStyle = 'bg-emerald-100 border-emerald-400 text-emerald-950 font-bold';
                          } else if (isSelected && !opt.isCorrect) {
                            btnStyle = 'bg-rose-100 border-rose-400 text-rose-950 font-bold';
                          }
                        } else if (isSelected) {
                          btnStyle = 'bg-amber-100 border-amber-400 text-amber-950 font-bold';
                        }

                        return (
                          <button
                            key={opt.id}
                            onClick={() => handleQuizAnswer(q.id, opt.id)}
                            disabled={isQuizSubmitted}
                            className={`p-3 rounded-xl border-2 text-left font-semibold text-sm transition-all flex items-center justify-between ${btnStyle}`}
                          >
                            <span>{opt.textEn} ({opt.textKhmer})</span>
                            {isQuizSubmitted && opt.isCorrect && (
                              <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              {!isQuizSubmitted ? (
                <button
                  onClick={handleSubmitQuiz}
                  className="w-full btn-bouncy-yellow py-3.5 text-lg font-bold"
                >
                  {language === 'km' ? 'បញ្ជូនចម្លើយ & ទទួលពិន្ទុ' : 'Submit Answers & Earn XP'}
                </button>
              ) : (
                <div className="flex justify-center gap-3">
                  <button
                    onClick={() => {
                      setCurrentPage(0);
                      setIsQuizMode(false);
                      setIsQuizSubmitted(false);
                      setSelectedQuizAnswers({});
                    }}
                    className="btn-bouncy-yellow px-6 py-3 text-base flex items-center gap-2"
                  >
                    <BookOpen size={18} />
                    <span>{language === 'km' ? 'អានរឿងនេះម្តងទៀត' : 'Read Story Again'}</span>
                  </button>
                  <button
                    onClick={onBack}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-800 px-6 py-3 rounded-2xl font-bold text-base"
                  >
                    {language === 'km' ? 'ត្រឡប់ទៅរឿងទាំងអស់' : 'Back to Stories'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
