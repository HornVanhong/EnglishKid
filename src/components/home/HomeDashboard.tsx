import React from 'react';
import {
  Star,
  Flame,
  Trophy,
  BookOpen,
  ArrowRight,
  Sparkles,
  Play,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { MascotGuide } from '../common/MascotGuide';
import { DailyMissions } from './DailyMissions';
import { storiesData } from '../../data/storiesData';

export const HomeDashboard: React.FC = () => {
  const { stats, setActiveTab, setSelectedCategory, setActiveStoryId, language, t } = useApp();

  const handleContinueLearning = () => {
    setSelectedCategory('animals');
    setActiveTab('vocabulary');
  };

  const handleOpenAlphabet = () => {
    setActiveTab('alphabet');
  };

  const handleOpenGames = () => {
    setActiveTab('games');
  };

  const handleOpenStories = () => {
    setActiveTab('stories');
  };

  const handleOpenSpeaking = () => {
    setActiveTab('speaking');
  };

  const handleOpenListening = () => {
    setActiveTab('listening');
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-fade-in pb-12">
      {/* Top Banner Greeting */}
      <div className="bg-gradient-to-r from-sky-400 via-indigo-500 to-purple-500 rounded-3xl sm:rounded-4xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        {/* Floating background decorative emojis */}
        <div className="absolute top-2 right-6 text-6xl sm:text-7xl opacity-20 select-none animate-float">
          🚀
        </div>
        <div className="absolute bottom-1 right-28 text-5xl opacity-15 select-none animate-bounce-slow">
          ⭐
        </div>
        <div className="absolute top-4 left-1/2 text-4xl opacity-10 select-none">
          🎈
        </div>

        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3.5 py-1 rounded-full text-xs sm:text-sm font-bold mb-3 border border-white/30">
            <span>🎉</span>
            <span>{t.appSubtitle}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mb-2 leading-tight">
            {t.home.greeting.replace('{name}', stats.name)}
          </h1>
          <p className="text-base sm:text-lg text-sky-100 font-medium mb-6">
            {t.home.readyToLearn}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleContinueLearning}
              className="btn-bouncy-yellow px-6 py-3 text-base sm:text-lg inline-flex items-center gap-2.5 font-bold shadow-lg"
            >
              <Play size={20} className="fill-amber-950" />
              <span>{t.home.startLearning}</span>
              <ArrowRight size={18} />
            </button>
            <button
              onClick={handleOpenAlphabet}
              className="bg-white/90 hover:bg-white text-indigo-900 px-5 py-3 rounded-2xl font-bold text-sm sm:text-base border-2 border-white shadow-md active:scale-95 transition-all inline-flex items-center gap-2"
            >
              <span>🔤</span>
              <span>{t.nav.alphabet}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mascot Guide */}
      <MascotGuide speechText="Welcome to English Kid! Let's learn English together and have fun!" />

      {/* 4 Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Stat 1: XP */}
        <div
          onClick={() => setActiveTab('progress')}
          className="bg-amber-50 hover:bg-amber-100/80 border-3 border-amber-300 rounded-3xl p-4 sm:p-5 shadow-sm hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs sm:text-sm font-bold text-amber-800">
              ⭐ {t.home.xpPoints}
            </span>
            <span className="p-2 bg-amber-200/60 rounded-2xl text-amber-600 group-hover:scale-110 transition-transform">
              <Star size={20} className="fill-amber-400" />
            </span>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-amber-950 font-en-playful">
            {stats.xp.toLocaleString()}
          </div>
          <p className="text-xs text-amber-700 font-semibold mt-1">
            Level {stats.level} Explorer
          </p>
        </div>

        {/* Stat 2: Streak */}
        <div
          onClick={() => setActiveTab('progress')}
          className="bg-orange-50 hover:bg-orange-100/80 border-3 border-orange-300 rounded-3xl p-4 sm:p-5 shadow-sm hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs sm:text-sm font-bold text-orange-800">
              🔥 {t.home.streakDays}
            </span>
            <span className="p-2 bg-orange-200/60 rounded-2xl text-orange-600 group-hover:scale-110 transition-transform">
              <Flame size={20} className="fill-orange-400" />
            </span>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-orange-950 font-en-playful">
            {stats.streak} {t.home.daysUnit}
          </div>
          <p className="text-xs text-orange-700 font-semibold mt-1">
            {language === 'km' ? 'បន្តរក្សាជាប់គ្នា!' : 'Keep the flame going!'}
          </p>
        </div>

        {/* Stat 3: Achievements */}
        <div
          onClick={() => setActiveTab('achievements')}
          className="bg-purple-50 hover:bg-purple-100/80 border-3 border-purple-300 rounded-3xl p-4 sm:p-5 shadow-sm hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs sm:text-sm font-bold text-purple-800">
              🏆 {t.home.achievementsCount}
            </span>
            <span className="p-2 bg-purple-200/60 rounded-2xl text-purple-600 group-hover:scale-110 transition-transform">
              <Trophy size={20} />
            </span>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-purple-950 font-en-playful">
            {stats.unlockedAchievements.length}
          </div>
          <p className="text-xs text-purple-700 font-semibold mt-1">
            {language === 'km' ? 'មេដាយកិត្តិយស' : 'Badges collected'}
          </p>
        </div>

        {/* Stat 4: Lessons Completed */}
        <div
          onClick={() => setActiveTab('progress')}
          className="bg-emerald-50 hover:bg-emerald-100/80 border-3 border-emerald-300 rounded-3xl p-4 sm:p-5 shadow-sm hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs sm:text-sm font-bold text-emerald-800">
              📚 {t.home.lessonsCompleted}
            </span>
            <span className="p-2 bg-emerald-200/60 rounded-2xl text-emerald-600 group-hover:scale-110 transition-transform">
              <BookOpen size={20} />
            </span>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-emerald-950 font-en-playful">
            {stats.completedLessons.length + 24}
          </div>
          <p className="text-xs text-emerald-700 font-semibold mt-1">
            {language === 'km' ? 'ពាក្យចេះ 28+' : '28+ words learned'}
          </p>
        </div>
      </div>

      {/* Main Row: Continue Learning + Daily Missions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Continue Learning Spotlight Card (7 cols) */}
        <div className="lg:col-span-7 bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 rounded-3xl sm:rounded-4xl p-6 sm:p-7 text-white shadow-md relative overflow-hidden flex flex-col justify-between">
          <div className="absolute -right-6 -bottom-6 text-9xl opacity-15 select-none">
            🐶
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="bg-white/20 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-white/30">
                {t.home.continueLearning}
              </span>
              <span className="text-amber-100 text-xs font-bold bg-black/20 px-2.5 py-1 rounded-xl">
                🟢 Level A1
              </span>
            </div>

            <div className="flex items-center gap-3.5 my-2">
              <span className="text-5xl sm:text-6xl p-2 bg-white/20 rounded-3xl backdrop-blur-sm shadow-inner">
                🐶
              </span>
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                  {language === 'km' ? 'សត្វ (Animals)' : 'Animals (សត្វ)'}
                </h3>
                <p className="text-sm sm:text-base text-amber-100 font-medium">
                  {language === 'km' ? 'រៀនពាក្យថ្មីចំនួន 10' : 'Learn 10 new animal words'}
                </p>
              </div>
            </div>

            {/* Progress Bar 70% */}
            <div className="my-5 bg-black/20 p-3 rounded-2xl border border-white/20">
              <div className="flex justify-between text-xs sm:text-sm font-bold text-white mb-1.5">
                <span>{t.home.percentComplete}</span>
                <span className="font-en-playful">70%</span>
              </div>
              <div className="w-full bg-white/30 h-3.5 rounded-full overflow-hidden p-0.5">
                <div
                  className="bg-yellow-300 h-full rounded-full shadow-sm transition-all duration-700"
                  style={{ width: '70%' }}
                />
              </div>
              <div className="flex justify-between text-[11px] text-amber-100 mt-1 font-semibold">
                <span>7 / 10 {t.home.wordsCount}</span>
                <span>+30 XP 🎯</span>
              </div>
            </div>
          </div>

          <button
            onClick={handleContinueLearning}
            className="w-full bg-white hover:bg-amber-50 text-amber-900 py-3.5 rounded-2xl font-bold text-base sm:text-lg shadow-lg active:scale-98 transition-all flex items-center justify-center gap-2 group"
          >
            <span>{language === 'km' ? 'បន្តរៀន' : 'Continue Learning'}</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform text-amber-700" />
          </button>
        </div>

        {/* Daily Missions (5 cols) */}
        <div className="lg:col-span-5">
          <DailyMissions />
        </div>
      </div>

      {/* Quick Launch Cards Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Sparkles className="text-amber-500" size={24} />
            <span>{language === 'km' ? 'សកម្មភាពរៀនសប្បាយៗ' : 'Fun Learning Activities'}</span>
          </h2>
          <button
            onClick={() => setActiveTab('learn')}
            className="text-sm font-bold text-sky-600 hover:text-sky-700 hover:underline flex items-center gap-1"
          >
            <span>{t.home.allLevelsBtn}</span>
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Alphabet */}
          <div
            onClick={handleOpenAlphabet}
            className="card-kid-interactive p-5 bg-gradient-to-b from-sky-50 to-white border-3 border-sky-200 group"
          >
            <div className="w-14 h-14 bg-sky-100 rounded-2xl flex items-center justify-center text-3xl mb-3 group-hover:scale-110 transition-transform">
              🔤
            </div>
            <h3 className="font-bold text-lg text-slate-800 mb-1">
              {t.nav.alphabet}
            </h3>
            <p className="text-xs text-slate-500 line-clamp-2 mb-4">
              {t.home.alphabetCardDesc}
            </p>
            <span className="text-xs font-bold text-sky-600 inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              <span>{language === 'km' ? 'រៀន A ដល់ Z' : 'Explore A-Z'}</span>
              <ArrowRight size={14} />
            </span>
          </div>

          {/* Card 2: Games */}
          <div
            onClick={handleOpenGames}
            className="card-kid-interactive p-5 bg-gradient-to-b from-orange-50 to-white border-3 border-orange-200 group"
          >
            <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center text-3xl mb-3 group-hover:scale-110 transition-transform">
              🎮
            </div>
            <h3 className="font-bold text-lg text-slate-800 mb-1">
              {t.nav.games}
            </h3>
            <p className="text-xs text-slate-500 line-clamp-2 mb-4">
              {language === 'km' ? 'ហ្គេម ៥ ប្រភេទ៖ Memory, Word Match, Balloon Pop...' : '5 Mini-games to master vocabulary through play'}
            </p>
            <span className="text-xs font-bold text-orange-600 inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              <span>{language === 'km' ? 'លេងហ្គេមឥឡូវនេះ' : 'Play Arcade'}</span>
              <ArrowRight size={14} />
            </span>
          </div>

          {/* Card 3: Stories */}
          <div
            onClick={handleOpenStories}
            className="card-kid-interactive p-5 bg-gradient-to-b from-emerald-50 to-white border-3 border-emerald-200 group"
          >
            <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center text-3xl mb-3 group-hover:scale-110 transition-transform">
              📖
            </div>
            <h3 className="font-bold text-lg text-slate-800 mb-1">
              {t.nav.stories}
            </h3>
            <p className="text-xs text-slate-500 line-clamp-2 mb-4">
              {language === 'km' ? 'រឿងនិទានកុមារទ្វេភាសា ភាសាអង់គ្លេស និងខ្មែរ' : 'Illustrated bilingual storybooks with read-aloud voice'}
            </p>
            <span className="text-xs font-bold text-emerald-600 inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              <span>{language === 'km' ? 'អានរឿងនិទាន' : 'Read Stories'}</span>
              <ArrowRight size={14} />
            </span>
          </div>

          {/* Card 4: Speaking & Listening */}
          <div
            onClick={handleOpenSpeaking}
            className="card-kid-interactive p-5 bg-gradient-to-b from-purple-50 to-white border-3 border-purple-200 group"
          >
            <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center text-3xl mb-3 group-hover:scale-110 transition-transform">
              🎙️
            </div>
            <h3 className="font-bold text-lg text-slate-800 mb-1">
              {language === 'km' ? 'ស្តាប់ & និយាយ' : 'Speak & Listen'}
            </h3>
            <p className="text-xs text-slate-500 line-clamp-2 mb-4">
              {language === 'km' ? 'ហាត់និយាយតាមគំរូ និងស្តាប់ការបញ្ចេញសំឡេង' : 'Practice speech recognition and listening comprehension'}
            </p>
            <div className="flex gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpenSpeaking();
                }}
                className="text-xs font-bold text-purple-700 bg-purple-100 hover:bg-purple-200 px-2.5 py-1 rounded-xl flex items-center gap-1"
              >
                <span>🎙️</span>
                <span>{language === 'km' ? 'និយាយ' : 'Speak'}</span>
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpenListening();
                }}
                className="text-xs font-bold text-cyan-700 bg-cyan-100 hover:bg-cyan-200 px-2.5 py-1 rounded-xl flex items-center gap-1"
              >
                <span>🎧</span>
                <span>{language === 'km' ? 'ស្តាប់' : 'Listen'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Story Preview Card */}
      <div className="bg-white rounded-3xl p-6 border-3 border-amber-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-tr from-pink-100 to-amber-100 rounded-3xl border-3 border-pink-200 flex items-center justify-center text-5xl shrink-0 shadow-sm">
            🐰
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold bg-pink-100 text-pink-800 px-2.5 py-0.5 rounded-full mb-1 border border-pink-200">
              <span>🌟</span>
              <span>{t.home.featuredStories}</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              {language === 'km' ? storiesData[0].titleKhmer : storiesData[0].title}
            </h3>
            <p className="text-sm text-slate-600 max-w-md mt-0.5">
              {language === 'km' ? storiesData[0].descriptionKhmer : storiesData[0].description}
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            setActiveStoryId(storiesData[0].id);
            setActiveTab('stories');
          }}
          className="btn-bouncy-pink px-6 py-3 text-base shrink-0 inline-flex items-center gap-2"
        >
          <BookOpen size={18} />
          <span>{t.stories.readStoryBtn}</span>
        </button>
      </div>
    </div>
  );
};
