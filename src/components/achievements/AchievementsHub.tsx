import React from 'react';
import { Trophy, Award, CheckCircle2, Lock } from 'lucide-react';
import { achievementsData } from '../../data/achievementsData';
import { useApp } from '../../context/AppContext';

export const AchievementsHub: React.FC = () => {
  const { stats, language, t } = useApp();

  const unlockedCount = stats.unlockedAchievements.length;
  const totalCount = achievementsData.length;

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-white/20 px-3 py-1 rounded-full text-xs font-bold mb-2">
            <Trophy size={16} />
            <span>Kid Badges & Medals</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-white mb-1">
            {t.achievements.title}
          </h1>
          <p className="text-yellow-100 text-sm sm:text-base max-w-xl">
            {t.achievements.subtitle}
          </p>
        </div>

        <div className="bg-white/20 backdrop-blur-md px-5 py-3 rounded-3xl border-2 border-white/30 text-center shrink-0">
          <span className="text-3xl font-bold font-en-playful block">
            {unlockedCount} / {totalCount}
          </span>
          <span className="text-xs text-yellow-100 font-bold">
            {t.achievements.unlocked}
          </span>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {achievementsData.map((badge) => {
          const isUnlocked = stats.unlockedAchievements.includes(badge.id);

          return (
            <div
              key={badge.id}
              className={`p-6 rounded-3xl border-3 transition-all flex flex-col justify-between ${
                isUnlocked
                  ? 'bg-white border-amber-300 shadow-md hover:shadow-lg'
                  : 'bg-slate-50 border-slate-200 opacity-75'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center text-4xl shadow-sm ${
                      isUnlocked
                        ? 'bg-gradient-to-tr from-amber-200 to-yellow-400 border-2 border-amber-300 animate-pop'
                        : 'bg-slate-200 text-slate-400 grayscale'
                    }`}
                  >
                    {badge.icon}
                  </div>

                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 ${
                      isUnlocked
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {isUnlocked ? (
                      <>
                        <CheckCircle2 size={13} />
                        <span>{t.achievements.unlocked}</span>
                      </>
                    ) : (
                      <>
                        <Lock size={13} />
                        <span>{t.achievements.locked}</span>
                      </>
                    )}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-1">
                  {language === 'km' ? badge.titleKhmer : badge.titleEn}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  {language === 'km' ? badge.descriptionKhmer : badge.descriptionEn}
                </p>
              </div>

              <div className="pt-4 border-t-2 border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-xl border border-amber-200 flex items-center gap-1">
                  <Award size={14} />
                  <span>+{badge.xpReward} XP</span>
                </span>

                {isUnlocked && (
                  <span className="text-xs font-bold text-emerald-600">
                    ✓ {language === 'km' ? 'បានសម្រេច' : 'Achieved'}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
