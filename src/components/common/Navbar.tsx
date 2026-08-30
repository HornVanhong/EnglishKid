import React from 'react';
import { Volume2, VolumeX, Flame, Star, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LanguageSwitcher } from './LanguageSwitcher';

interface NavbarProps {
  onOpenProfile: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenProfile }) => {
  const { stats, toggleSound, setActiveTab, t } = useApp();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-3 border-amber-200 shadow-sm px-4 sm:px-6 py-2.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <div
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-2.5 cursor-pointer group select-none"
        >
          <div className="w-10 h-10 sm:w-11 sm:h-11 bg-gradient-to-tr from-amber-400 via-pink-400 to-sky-400 rounded-2xl flex items-center justify-center text-2xl shadow-sm group-hover:scale-105 group-active:scale-95 transition-transform">
            🌈
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-en-playful text-xl sm:text-2xl font-bold tracking-tight text-slate-900 group-hover:text-amber-600 transition-colors">
                English Kid
              </span>
              <span className="text-xs bg-amber-100 text-amber-800 font-bold px-1.5 py-0.5 rounded-lg border border-amber-300">
                🇰🇭🇬🇧
              </span>
            </div>
            <p className="text-[11px] text-slate-500 hidden sm:block font-medium -mt-0.5">
              {t.appMotto}
            </p>
          </div>
        </div>

        {/* Center / Right controls */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Streak Counter */}
          <div
            className="flex items-center gap-1.5 bg-orange-50 border-2 border-orange-200 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-2xl shadow-sm cursor-pointer hover:bg-orange-100 transition-colors"
            title={`${stats.streak} ${t.home.streakDays}`}
            onClick={() => setActiveTab('progress')}
          >
            <Flame className="text-orange-500 animate-pulse fill-orange-500" size={20} />
            <span className="font-bold text-orange-900 text-sm sm:text-base">
              {stats.streak}
            </span>
            <span className="text-xs text-orange-700 font-semibold hidden md:inline">
              {t.home.daysUnit}
            </span>
          </div>

          {/* XP Counter */}
          <div
            className="flex items-center gap-1.5 bg-amber-50 border-2 border-amber-200 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-2xl shadow-sm cursor-pointer hover:bg-amber-100 transition-colors"
            title={`${stats.xp.toLocaleString()} XP Points`}
            onClick={() => setActiveTab('progress')}
          >
            <Star className="text-amber-500 fill-amber-400 animate-star" size={20} />
            <span className="font-bold text-amber-900 text-sm sm:text-base">
              {stats.xp.toLocaleString()}
            </span>
            <span className="text-xs text-amber-700 font-bold hidden md:inline">
              XP
            </span>
          </div>

          {/* Language Switcher */}
          <LanguageSwitcher />

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            className="p-2 sm:p-2.5 rounded-2xl border-2 border-slate-200 bg-slate-50 hover:bg-amber-50 hover:border-amber-300 text-slate-700 active:scale-95 transition-all"
            title={stats.soundEffects ? t.common.soundOn : t.common.soundOff}
          >
            {stats.soundEffects ? (
              <Volume2 size={20} className="text-sky-600" />
            ) : (
              <VolumeX size={20} className="text-slate-400" />
            )}
          </button>

          {/* Profile Avatar Button */}
          <button
            onClick={onOpenProfile}
            className="flex items-center gap-2 p-1 pl-1.5 sm:pr-3 bg-gradient-to-r from-purple-100 to-pink-100 hover:from-purple-200 hover:to-pink-200 border-2 border-purple-300 rounded-2xl shadow-sm active:scale-95 transition-all"
            title={t.nav.profile}
          >
            <span className="w-8 h-8 bg-white rounded-xl flex items-center justify-center text-xl shadow-xs">
              {stats.avatar}
            </span>
            <span className="text-sm font-bold text-purple-950 hidden lg:inline max-w-[90px] truncate">
              {stats.name}
            </span>
            <ShieldCheck size={14} className="text-emerald-600 hidden sm:inline" />
          </button>
        </div>
      </div>
    </header>
  );
};
