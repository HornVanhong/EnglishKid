import React from 'react';
import { Home, GraduationCap, Gamepad2, BookOpen, Trophy, BarChart2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { NavTab } from '../../types';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, t } = useApp();

  const mobileTabs: { id: NavTab; label: string; icon: React.ReactNode; emoji: string }[] = [
    { id: 'home', label: t.nav.home, icon: <Home size={20} />, emoji: '🏠' },
    { id: 'learn', label: t.nav.learn, icon: <GraduationCap size={20} />, emoji: '📚' },
    { id: 'games', label: t.nav.games, icon: <Gamepad2 size={20} />, emoji: '🎮' },
    { id: 'stories', label: t.nav.stories, icon: <BookOpen size={20} />, emoji: '📖' },
    { id: 'achievements', label: t.nav.achievements, icon: <Trophy size={20} />, emoji: '🏆' },
    { id: 'progress', label: t.nav.progress, icon: <BarChart2 size={20} />, emoji: '📊' },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t-3 border-amber-200 py-1 px-2 shadow-lg">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {mobileTabs.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center py-1 px-2 rounded-2xl transition-all ${
                isActive
                  ? 'bg-amber-400 text-amber-950 font-bold -translate-y-1 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span className="text-xl">{item.emoji}</span>
              <span className="text-[10px] font-bold leading-tight mt-0.5 truncate max-w-[56px]">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
