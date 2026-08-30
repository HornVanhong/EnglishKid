import React from 'react';
import {
  BarChart2,
  Volume2,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { vocabularyData } from '../../data/vocabularyData';
import { soundManager } from '../../utils/audio';
import { useApp } from '../../context/AppContext';

export const ProgressDashboard: React.FC = () => {
  const { stats, language, t } = useApp();

  const skills = [
    {
      id: 'vocab',
      name: t.progress.vocabularySkill,
      percent: 80,
      color: 'bg-amber-400',
      textColor: 'text-amber-700',
      emoji: '🧠',
    },
    {
      id: 'listening',
      name: t.progress.listeningSkill,
      percent: 70,
      color: 'bg-cyan-400',
      textColor: 'text-cyan-700',
      emoji: '🎧',
    },
    {
      id: 'reading',
      name: t.progress.readingSkill,
      percent: 60,
      color: 'bg-teal-400',
      textColor: 'text-teal-700',
      emoji: '📖',
    },
    {
      id: 'grammar',
      name: t.progress.grammarSkill,
      percent: 50,
      color: 'bg-purple-400',
      textColor: 'text-purple-700',
      emoji: '✏️',
    },
    {
      id: 'speaking',
      name: t.progress.speakingSkill,
      percent: 40,
      color: 'bg-pink-400',
      textColor: 'text-pink-700',
      emoji: '🗣️',
    },
  ];

  const overallPercent = Math.round(
    skills.reduce((acc, s) => acc + s.percent, 0) / skills.length
  );

  const masteredWordsList = vocabularyData.filter((w) =>
    stats.completedWords.includes(w.id)
  );

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-white/20 px-3 py-1 rounded-full text-xs font-bold mb-2">
            <BarChart2 size={16} />
            <span>Progress & Growth</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-white mb-1">
            {t.progress.title}
          </h1>
          <p className="text-blue-100 text-sm sm:text-base max-w-xl">
            {t.progress.subtitle}
          </p>
        </div>

        <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-3xl border-3 border-white/40 flex items-center justify-center text-5xl shadow-inner animate-float">
          📊
        </div>
      </div>

      {/* Main Grid: Overall Mastery + Skill Progress Bars */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Overall Mastery Gauge (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-8 border-3 border-amber-200 shadow-sm flex flex-col items-center justify-center text-center">
          <span className="text-xs font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-full uppercase tracking-wider mb-4">
            {t.progress.overallProgress}
          </span>

          {/* Big Gauge Circle */}
          <div className="w-36 h-36 rounded-full bg-gradient-to-tr from-amber-400 via-orange-400 to-yellow-400 p-2.5 shadow-lg flex items-center justify-center my-2">
            <div className="w-full h-full bg-white rounded-full flex flex-col items-center justify-center">
              <span className="text-4xl font-bold text-amber-950 font-en-playful">
                {overallPercent}%
              </span>
              <span className="text-[11px] font-bold text-slate-400">Mastery</span>
            </div>
          </div>

          <p className="text-sm font-semibold text-slate-700 mt-4 leading-relaxed px-2">
            {t.progress.keepGoingMsg}
          </p>
        </div>

        {/* Skill Progress Breakdown (8 cols) */}
        <div className="lg:col-span-8 bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-8 border-3 border-amber-200 shadow-sm space-y-5">
          <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
            <Sparkles className="text-amber-500" size={20} />
            <span>{language === 'km' ? 'កម្រិតជំនាញនីមួយៗ' : 'Individual Skill Progress'}</span>
          </h3>

          <div className="space-y-4">
            {skills.map((skill) => (
              <div key={skill.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm font-bold">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{skill.emoji}</span>
                    <span className="text-slate-800">{skill.name}</span>
                  </div>
                  <span className={`font-en-playful ${skill.textColor}`}>
                    {skill.percent}%
                  </span>
                </div>

                {/* Bar */}
                <div className="w-full bg-slate-100 h-3.5 rounded-full overflow-hidden p-0.5 border border-slate-200">
                  <div
                    className={`${skill.color} h-full rounded-full transition-all duration-700 shadow-xs`}
                    style={{ width: `${skill.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Words Learned Catalog */}
      <div className="bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-8 border-3 border-amber-200 shadow-sm">
        <div className="flex items-center justify-between mb-6 pb-3 border-b-2 border-slate-100">
          <div>
            <h3 className="font-bold text-xl text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="text-emerald-500" size={24} />
              <span>{t.progress.wordsMasteredCount}</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {language === 'km'
                ? `អ្នកបានចងចាំ ${masteredWordsList.length} ពាក្យយ៉ាងស្ទាត់`
                : `You have mastered ${masteredWordsList.length} words`}
            </p>
          </div>

          <span className="text-sm font-bold text-emerald-800 bg-emerald-100 px-3.5 py-1.5 rounded-2xl">
            {masteredWordsList.length} {t.home.wordsCount}
          </span>
        </div>

        {/* Word Chips Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {masteredWordsList.map((item) => (
            <div
              key={item.id}
              onClick={() => soundManager.speak(item.word)}
              className="p-3 bg-amber-50/60 hover:bg-amber-100 rounded-2xl border-2 border-amber-200 text-center cursor-pointer transition-all hover:scale-105 active:scale-95 group shadow-2xs"
            >
              <div className="text-3xl mb-1 group-hover:scale-110 transition-transform">
                {item.emoji}
              </div>
              <p className="font-en-playful font-bold text-slate-900 text-sm truncate">
                {item.word}
              </p>
              <p className="text-xs text-amber-700 font-semibold truncate">
                {item.khmer}
              </p>
              <button
                className="text-slate-400 group-hover:text-sky-600 mt-1 inline-block"
                title="ស្តាប់សំឡេង"
              >
                <Volume2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
