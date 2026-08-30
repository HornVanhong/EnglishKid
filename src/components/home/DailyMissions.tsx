import React from 'react';
import { Award, CheckCircle2, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const DailyMissions: React.FC = () => {
  const { dailyMissions, claimMission, language, t } = useApp();

  return (
    <div className="bg-white rounded-3xl p-5 border-3 border-amber-200 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2">
          <Sparkles className="text-amber-500" size={20} />
          <span>{t.home.dailyMissions}</span>
        </h3>
        <span className="text-xs bg-amber-100 text-amber-900 font-bold px-2.5 py-1 rounded-full border border-amber-300">
          {dailyMissions.filter((m) => m.claimed).length} / {dailyMissions.length} {t.achievements.claimed}
        </span>
      </div>

      <div className="space-y-3">
        {dailyMissions.map((mission) => {
          const isDone = mission.current >= mission.target;
          const percent = Math.min(100, Math.round((mission.current / mission.target) * 100));

          return (
            <div
              key={mission.id}
              className={`p-3.5 rounded-2xl border-2 transition-all flex items-center justify-between gap-3 ${
                mission.claimed
                  ? 'bg-slate-50 border-slate-200 opacity-70'
                  : isDone
                  ? 'bg-amber-50 border-amber-300 shadow-xs'
                  : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <span className="text-2xl p-2 bg-amber-100/60 rounded-xl shrink-0">
                  {mission.icon}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm text-slate-800 truncate">
                    {language === 'km' ? mission.titleKhmer : mission.titleEn}
                  </p>
                  {/* Progress Bar */}
                  <div className="flex items-center gap-2 mt-1">
                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden flex-1">
                      <div
                        className="bg-amber-400 h-full rounded-full transition-all duration-500"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-bold text-slate-500 shrink-0">
                      {mission.current}/{mission.target}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action / Claim Button */}
              <div>
                {mission.claimed ? (
                  <span className="text-xs text-emerald-600 font-bold flex items-center gap-1">
                    <CheckCircle2 size={16} />
                    {t.achievements.claimed}
                  </span>
                ) : isDone ? (
                  <button
                    onClick={() => claimMission(mission.id)}
                    className="btn-bouncy-yellow px-3 py-1.5 text-xs font-bold flex items-center gap-1 shadow-sm"
                  >
                    <Award size={14} />
                    <span>+{mission.xpReward} XP</span>
                  </button>
                ) : (
                  <span className="text-xs bg-slate-100 text-slate-500 font-bold px-2.5 py-1 rounded-xl">
                    +{mission.xpReward} XP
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
