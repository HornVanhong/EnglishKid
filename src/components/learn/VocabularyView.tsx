import React, { useState, useMemo } from 'react';
import {
  Volume2,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  HelpCircle,
  Filter,
} from 'lucide-react';
import { vocabularyData } from '../../data/vocabularyData';
import { VocabularyItem } from '../../types';
import { soundManager } from '../../utils/audio';
import { useApp } from '../../context/AppContext';

interface VocabularyViewProps {
  onStartQuiz?: (category: string) => void;
}

export const VocabularyView: React.FC<VocabularyViewProps> = ({ onStartQuiz }) => {
  const {
    selectedCategory,
    setSelectedCategory,
    stats,
    markWordMastered,
    language,
    t,
  } = useApp();

  // Unique categories list
  const categories = useMemo(() => {
    const map = new Map<string, { id: string; nameEn: string; nameKhmer: string; emoji: string }>();
    map.set('all', { id: 'all', nameEn: 'All Topics', nameKhmer: 'គ្រប់ប្រធានបទ', emoji: '🌟' });

    vocabularyData.forEach((item) => {
      if (!map.has(item.category)) {
        map.set(item.category, {
          id: item.category,
          nameEn: item.category.charAt(0).toUpperCase() + item.category.slice(1),
          nameKhmer: item.categoryKhmer,
          emoji: item.emoji,
        });
      }
    });
    return Array.from(map.values());
  }, []);

  const activeCategory = selectedCategory || 'all';

  // Filtered vocabulary list
  const filteredWords = useMemo(() => {
    if (activeCategory === 'all') return vocabularyData;
    return vocabularyData.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const [currentIndex, setCurrentIndex] = useState(0);

  // Safeguard index
  const safeIndex = Math.min(currentIndex, Math.max(0, filteredWords.length - 1));
  const currentWord: VocabularyItem = filteredWords[safeIndex] || vocabularyData[0];

  const handleCategoryChange = (catId: string) => {
    setSelectedCategory(catId === 'all' ? null : catId);
    setCurrentIndex(0);
    soundManager.playPop();
  };

  const handleNext = () => {
    if (safeIndex < filteredWords.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      soundManager.playFlip();
      soundManager.speak(filteredWords[safeIndex + 1].word);
    }
  };

  const handlePrev = () => {
    if (safeIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      soundManager.playFlip();
      soundManager.speak(filteredWords[safeIndex - 1].word);
    }
  };

  const handleSpeak = (slow: boolean = false) => {
    soundManager.speak(currentWord.word, slow ? 0.75 : 1.0);
  };

  const handleSpeakSentence = () => {
    soundManager.speak(currentWord.example);
  };

  const isMastered = stats.completedWords.includes(currentWord.id);

  const percent = Math.round(((safeIndex + 1) / filteredWords.length) * 100);

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-400 via-orange-500 to-pink-500 rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-white/20 px-3 py-1 rounded-full text-xs font-bold mb-2">
            <span>🧠</span>
            <span>{language === 'km' ? 'វាក្យសព្ទអង់គ្លេស' : 'English Vocabulary Flashcards'}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-white mb-2">
            {t.vocab.title}
          </h1>
          <p className="text-amber-100 text-sm sm:text-base max-w-xl">
            {t.vocab.subtitle}
          </p>
        </div>

        {onStartQuiz && (
          <button
            onClick={() => onStartQuiz(activeCategory)}
            className="btn-bouncy-yellow px-5 py-3 text-base shrink-0 flex items-center gap-2"
          >
            <HelpCircle size={20} />
            <span>{t.vocab.takeQuizBtn}</span>
          </button>
        )}
      </div>

      {/* Categories Filter Tabs */}
      <div className="bg-white rounded-3xl p-3 sm:p-4 border-3 border-amber-200 shadow-sm">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
          <div className="flex items-center gap-1 px-2 text-xs font-bold text-slate-500 shrink-0">
            <Filter size={14} />
            <span>{language === 'km' ? 'ប្រធានបទ:' : 'Topic:'}</span>
          </div>
          {categories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-3.5 py-2 rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-1.5 shrink-0 transition-all ${
                  isSelected
                    ? 'bg-amber-400 text-amber-950 shadow-bouncy-yellow scale-105 border-2 border-amber-500'
                    : 'bg-slate-50 hover:bg-amber-50 text-slate-700 border-2 border-slate-200'
                }`}
              >
                <span>{cat.emoji}</span>
                <span>{language === 'km' ? cat.nameKhmer : cat.nameEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Flashcard Container */}
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-10 border-4 border-amber-300 shadow-lg relative overflow-hidden flex flex-col justify-between min-h-[480px]">
          {/* Top Progress & Category Badge */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="bg-amber-100 text-amber-900 font-bold text-xs px-3 py-1 rounded-full border border-amber-300">
                {language === 'km' ? currentWord.categoryKhmer : currentWord.category}
              </span>

              <span className="font-bold text-sm text-slate-600 font-en-playful">
                {t.vocab.wordNumber
                  .replace('{current}', String(safeIndex + 1))
                  .replace('{total}', String(filteredWords.length))}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden mb-6 border border-slate-200">
              <div
                className="bg-gradient-to-r from-amber-400 to-orange-500 h-full rounded-full transition-all duration-300 shadow-sm"
                style={{ width: `${percent}%` }}
              />
            </div>

            {/* Emoji & Word Centerpiece */}
            <div className="text-center my-4 sm:my-6">
              <div
                onClick={() => handleSpeak(false)}
                className="w-32 h-32 sm:w-40 sm:h-40 mx-auto mb-4 bg-gradient-to-tr from-amber-100 via-orange-50 to-sky-100 rounded-3xl sm:rounded-4xl border-3 border-amber-300 flex items-center justify-center text-7xl sm:text-8xl shadow-sm cursor-pointer hover:scale-105 active:scale-95 transition-transform"
                title={t.vocab.listenBtn}
              >
                <span className="animate-pop">{currentWord.emoji}</span>
              </div>

              {/* Target English Word */}
              <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 font-en-playful tracking-wide uppercase mb-1">
                {currentWord.word}
              </h2>

              {/* Khmer Meaning */}
              <p className="text-2xl sm:text-3xl font-bold text-amber-600 mb-2">
                {currentWord.khmer}
              </p>

              {/* Pronunciation Guides */}
              <div className="inline-flex items-center gap-2 bg-slate-50 px-4 py-1.5 rounded-2xl border border-slate-200 text-sm">
                <span className="text-slate-500 font-semibold">{t.vocab.pronunciation}</span>
                <span className="font-bold text-slate-800">{currentWord.pronunciationKhmer}</span>
                <span className="text-xs text-slate-400 font-mono">({currentWord.phonetic})</span>
              </div>
            </div>

            {/* Audio Controls */}
            <div className="flex items-center justify-center gap-3 my-4">
              <button
                onClick={() => handleSpeak(false)}
                className="btn-bouncy-blue px-6 py-3 text-base flex items-center gap-2"
              >
                <Volume2 size={20} />
                <span>{t.vocab.listenBtn}</span>
              </button>
              <button
                onClick={() => handleSpeak(true)}
                className="bg-sky-50 hover:bg-sky-100 text-sky-800 border-2 border-sky-300 px-4 py-3 rounded-2xl font-bold text-sm active:scale-95 transition-all flex items-center gap-1.5"
                title={t.vocab.listenSlowBtn}
              >
                <span>🐢</span>
                <span>{t.vocab.listenSlowBtn}</span>
              </button>
            </div>

            {/* Example Sentence Section */}
            <div className="bg-amber-50/70 p-4 sm:p-5 rounded-2xl border-2 border-amber-200 mt-5">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-amber-900 uppercase tracking-wider">
                  {t.vocab.exampleSentence}
                </span>
                <button
                  onClick={handleSpeakSentence}
                  className="text-amber-800 hover:text-amber-950 font-bold text-xs flex items-center gap-1 bg-white px-2 py-0.5 rounded-lg border border-amber-200"
                >
                  <Volume2 size={14} />
                  <span>{t.vocab.listenBtn}</span>
                </button>
              </div>
              <p className="text-lg sm:text-xl font-bold text-slate-800 font-en-playful">
                "{currentWord.example}"
              </p>
              <p className="text-sm font-medium text-amber-800 mt-0.5">
                {currentWord.exampleKhmer}
              </p>
            </div>
          </div>

          {/* Bottom Card Navigation Row */}
          <div className="mt-8 pt-4 border-t-2 border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                disabled={safeIndex === 0}
                className="btn-bouncy-yellow px-4 py-2.5 text-sm flex items-center gap-1 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={18} />
                <span>{t.vocab.prevBtn}</span>
              </button>
              <button
                onClick={handleNext}
                disabled={safeIndex === filteredWords.length - 1}
                className="btn-bouncy-yellow px-4 py-2.5 text-sm flex items-center gap-1 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <span>{t.vocab.nextBtn}</span>
                <ChevronRight size={18} />
              </button>
            </div>

            {/* Mark Mastered / Learned Button */}
            <button
              onClick={() => markWordMastered(currentWord.id)}
              className={`px-4 py-2.5 rounded-2xl font-bold text-sm flex items-center gap-1.5 transition-all ${
                isMastered
                  ? 'bg-emerald-100 text-emerald-800 border-2 border-emerald-300'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-white shadow-bouncy-green active:translate-y-1'
              }`}
            >
              <CheckCircle size={18} />
              <span>{isMastered ? (language === 'km' ? 'បានចងចាំ ✓' : 'Mastered ✓') : (language === 'km' ? 'ចងចាំ (+15 XP)' : 'Master Word (+15 XP)')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
