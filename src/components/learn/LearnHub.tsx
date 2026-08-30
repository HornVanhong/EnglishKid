import React, { useState } from 'react';
import {
  Sparkles,
  BookOpen,
  Headphones,
  Mic,
  FileCode2,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { levelsData } from '../../data/levelsData';
import { AlphabetView } from './AlphabetView';
import { VocabularyView } from './VocabularyView';
import { GrammarView } from './GrammarView';
import { ListeningView } from './ListeningView';
import { SpeakingView } from './SpeakingView';
import { useApp } from '../../context/AppContext';

interface LearnHubProps {
  onStartQuiz: (category: string) => void;
}

export const LearnHub: React.FC<LearnHubProps> = ({ onStartQuiz }) => {
  const [subTab, setSubTab] = useState<'levels' | 'alphabet' | 'vocabulary' | 'grammar' | 'listening' | 'speaking'>('levels');
  const [selectedLevelId, setSelectedLevelId] = useState<string>('A1');
  const { setSelectedCategory, language, t } = useApp();

  const handleTopicClick = (topicId: string) => {
    if (topicId === 'alphabet') {
      setSubTab('alphabet');
    } else {
      setSelectedCategory(topicId);
      setSubTab('vocabulary');
    }
  };

  const currentLevel = levelsData.find((l) => l.id === selectedLevelId) || levelsData[0];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Subtabs Bar */}
      <div className="bg-white rounded-3xl p-2.5 sm:p-3 border-3 border-amber-200 shadow-sm flex items-center gap-1.5 overflow-x-auto scrollbar-thin">
        <button
          onClick={() => setSubTab('levels')}
          className={`px-4 py-2.5 rounded-2xl font-bold text-sm flex items-center gap-2 shrink-0 transition-all ${
            subTab === 'levels'
              ? 'bg-amber-400 text-amber-950 shadow-bouncy-yellow scale-105'
              : 'bg-slate-50 hover:bg-amber-50 text-slate-700'
          }`}
        >
          <span>🎯</span>
          <span>{t.levels.title}</span>
        </button>

        <button
          onClick={() => setSubTab('alphabet')}
          className={`px-4 py-2.5 rounded-2xl font-bold text-sm flex items-center gap-2 shrink-0 transition-all ${
            subTab === 'alphabet'
              ? 'bg-sky-500 text-white shadow-bouncy-blue scale-105'
              : 'bg-slate-50 hover:bg-sky-50 text-slate-700'
          }`}
        >
          <Sparkles size={16} />
          <span>{t.nav.alphabet}</span>
        </button>

        <button
          onClick={() => setSubTab('vocabulary')}
          className={`px-4 py-2.5 rounded-2xl font-bold text-sm flex items-center gap-2 shrink-0 transition-all ${
            subTab === 'vocabulary'
              ? 'bg-indigo-500 text-white shadow-bouncy-purple scale-105'
              : 'bg-slate-50 hover:bg-indigo-50 text-slate-700'
          }`}
        >
          <BookOpen size={16} />
          <span>{t.nav.vocabulary}</span>
        </button>

        <button
          onClick={() => setSubTab('grammar')}
          className={`px-4 py-2.5 rounded-2xl font-bold text-sm flex items-center gap-2 shrink-0 transition-all ${
            subTab === 'grammar'
              ? 'bg-purple-500 text-white shadow-bouncy-purple scale-105'
              : 'bg-slate-50 hover:bg-purple-50 text-slate-700'
          }`}
        >
          <FileCode2 size={16} />
          <span>{t.nav.grammar}</span>
        </button>

        <button
          onClick={() => setSubTab('listening')}
          className={`px-4 py-2.5 rounded-2xl font-bold text-sm flex items-center gap-2 shrink-0 transition-all ${
            subTab === 'listening'
              ? 'bg-cyan-500 text-white shadow-bouncy-blue scale-105'
              : 'bg-slate-50 hover:bg-cyan-50 text-slate-700'
          }`}
        >
          <Headphones size={16} />
          <span>{t.nav.listening}</span>
        </button>

        <button
          onClick={() => setSubTab('speaking')}
          className={`px-4 py-2.5 rounded-2xl font-bold text-sm flex items-center gap-2 shrink-0 transition-all ${
            subTab === 'speaking'
              ? 'bg-pink-500 text-white shadow-bouncy-pink scale-105'
              : 'bg-slate-50 hover:bg-pink-50 text-slate-700'
          }`}
        >
          <Mic size={16} />
          <span>{t.nav.speaking}</span>
        </button>
      </div>

      {/* Render Subtab View */}
      {subTab === 'alphabet' && <AlphabetView />}
      {subTab === 'vocabulary' && <VocabularyView onStartQuiz={onStartQuiz} />}
      {subTab === 'grammar' && <GrammarView />}
      {subTab === 'listening' && <ListeningView />}
      {subTab === 'speaking' && <SpeakingView />}

      {/* Default Level Navigator View */}
      {subTab === 'levels' && (
        <div className="space-y-6">
          {/* Level Selector Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
            {levelsData.map((lvl) => {
              const isSelected = selectedLevelId === lvl.id;
              return (
                <button
                  key={lvl.id}
                  onClick={() => setSelectedLevelId(lvl.id)}
                  className={`px-5 py-3 rounded-2xl font-bold text-sm sm:text-base flex items-center gap-2 shrink-0 transition-all ${
                    isSelected
                      ? 'bg-amber-400 text-amber-950 shadow-bouncy-yellow scale-105 border-2 border-amber-500'
                      : 'bg-white hover:bg-amber-50 text-slate-700 border-2 border-amber-200'
                  }`}
                >
                  <span className="text-base">{lvl.badge}</span>
                  <span>{language === 'km' ? lvl.nameKhmer : lvl.nameEn}</span>
                </button>
              );
            })}
          </div>

          {/* Selected Level Overview Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-3 border-amber-200 shadow-sm">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6 pb-4 border-b-2 border-amber-100">
              <div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full uppercase tracking-wider">
                  {currentLevel.badge}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
                  {language === 'km' ? currentLevel.nameKhmer : currentLevel.nameEn}
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  {language === 'km' ? currentLevel.descKhmer : currentLevel.descEn}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-bold text-amber-800 bg-amber-100 px-3 py-1.5 rounded-xl">
                  {currentLevel.topics.length} {language === 'km' ? 'ប្រធានបទ' : 'Topics'}
                </span>
              </div>
            </div>

            {/* Topics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {currentLevel.topics.map((topic) => (
                <div
                  key={topic.id}
                  onClick={() => handleTopicClick(topic.id)}
                  className="card-kid-interactive p-5 bg-gradient-to-b from-amber-50/50 to-white border-2 border-amber-200 hover:border-amber-400 group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-4xl p-2.5 bg-amber-100/70 rounded-2xl group-hover:scale-110 transition-transform">
                      {topic.emoji}
                    </span>
                    <span className="text-xs font-bold text-slate-500 bg-white px-2.5 py-1 rounded-full border border-slate-200">
                      {topic.wordCount} {t.home.wordsCount}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                    {language === 'km' ? topic.nameKhmer : topic.nameEn}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {topic.nameEn}
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-700 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      <span>{language === 'km' ? 'ចូលរៀន' : 'Start Topic'}</span>
                      <ArrowRight size={14} />
                    </span>
                    <CheckCircle2 size={16} className="text-emerald-500" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
