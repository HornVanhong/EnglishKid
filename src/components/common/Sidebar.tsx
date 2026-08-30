import React from 'react';
import {
  Home,
  GraduationCap,
  Sparkles,
  BookOpen,
  Gamepad2,
  Trophy,
  BarChart2,
  Mic,
  Headphones,
  FileCode2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { NavTab } from '../../types';

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, t } = useApp();

  const navItems: {
    id: NavTab;
    label: string;
    icon: React.ReactNode;
    emoji: string;
    color: string;
    bgHover: string;
    badge?: string;
  }[] = [
    {
      id: 'home',
      label: t.nav.home,
      icon: <Home size={22} />,
      emoji: '🏠',
      color: 'text-amber-600',
      bgHover: 'hover:bg-amber-50 hover:border-amber-300',
    },
    {
      id: 'learn',
      label: t.nav.learn,
      icon: <GraduationCap size={22} />,
      emoji: '📚',
      color: 'text-emerald-600',
      bgHover: 'hover:bg-emerald-50 hover:border-emerald-300',
    },
    {
      id: 'alphabet',
      label: t.nav.alphabet,
      icon: <Sparkles size={22} />,
      emoji: '🔤',
      color: 'text-sky-600',
      bgHover: 'hover:bg-sky-50 hover:border-sky-300',
    },
    {
      id: 'vocabulary',
      label: t.nav.vocabulary,
      icon: <BookOpen size={22} />,
      emoji: '🧠',
      color: 'text-indigo-600',
      bgHover: 'hover:bg-indigo-50 hover:border-indigo-300',
    },
    {
      id: 'grammar',
      label: t.nav.grammar,
      icon: <FileCode2 size={22} />,
      emoji: '✏️',
      color: 'text-purple-600',
      bgHover: 'hover:bg-purple-50 hover:border-purple-300',
    },
    {
      id: 'listening',
      label: t.nav.listening,
      icon: <Headphones size={22} />,
      emoji: '🎧',
      color: 'text-cyan-600',
      bgHover: 'hover:bg-cyan-50 hover:border-cyan-300',
    },
    {
      id: 'speaking',
      label: t.nav.speaking,
      icon: <Mic size={22} />,
      emoji: '🗣️',
      color: 'text-pink-600',
      bgHover: 'hover:bg-pink-50 hover:border-pink-300',
    },
    {
      id: 'games',
      label: t.nav.games,
      icon: <Gamepad2 size={22} />,
      emoji: '🎮',
      color: 'text-orange-600',
      bgHover: 'hover:bg-orange-50 hover:border-orange-300',
      badge: '5 Mini-Games',
    },
    {
      id: 'stories',
      label: t.nav.stories,
      icon: <BookOpen size={22} />,
      emoji: '📖',
      color: 'text-teal-600',
      bgHover: 'hover:bg-teal-50 hover:border-teal-300',
    },
    {
      id: 'achievements',
      label: t.nav.achievements,
      icon: <Trophy size={22} />,
      emoji: '🏆',
      color: 'text-yellow-600',
      bgHover: 'hover:bg-yellow-50 hover:border-yellow-300',
    },
    {
      id: 'progress',
      label: t.nav.progress,
      icon: <BarChart2 size={22} />,
      emoji: '📊',
      color: 'text-blue-600',
      bgHover: 'hover:bg-blue-50 hover:border-blue-300',
    },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 xl:w-72 bg-white/80 backdrop-blur-sm border-r-3 border-amber-200 p-4 shrink-0 min-h-[calc(100vh-65px)] sticky top-[65px] select-none">
      <div className="space-y-1.5 flex-1">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl border-2 font-bold text-base transition-all group ${
                isActive
                  ? 'bg-amber-400 text-amber-950 border-amber-500 shadow-bouncy-sm translate-x-1'
                  : `border-transparent text-slate-700 ${item.bgHover}`
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-xl group-hover:scale-125 group-active:scale-95 transition-transform">
                  {item.emoji}
                </span>
                <span className="truncate">{item.label}</span>
              </div>
              {item.badge && (
                <span className="text-[10px] bg-orange-100 text-orange-800 font-extrabold px-2 py-0.5 rounded-full border border-orange-300">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Mascot Card Banner */}
      <div className="mt-4 p-3.5 bg-gradient-to-br from-amber-100 to-yellow-50 rounded-2xl border-2 border-amber-200 text-center">
        <div className="text-3xl mb-1 animate-bounce-slow">🌟</div>
        <p className="text-xs font-bold text-amber-900 leading-tight mb-1">
          {t.appMotto}
        </p>
        <p className="text-[11px] text-amber-700">
          Khmer 🇰🇭 + English 🇬🇧
        </p>
      </div>
    </aside>
  );
};
