import React from 'react';
import { Award, Sparkles, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { achievementsData } from '../../data/achievementsData';

export const BadgeUnlockModal: React.FC = () => {
  const { newUnlockedBadge, dismissBadgeNotification, language, t } = useApp();

  if (!newUnlockedBadge) return null;

  const achievement = achievementsData.find((a) => a.id === newUnlockedBadge);
  if (!achievement) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full border-4 border-amber-400 shadow-2xl text-center relative animate-pop overflow-hidden">
        {/* Close Button */}
        <button
          onClick={dismissBadgeNotification}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 bg-slate-100 p-2 rounded-full transition-colors"
        >
          <X size={20} />
        </button>

        {/* Confetti Sparkles Decoration */}
        <div className="text-amber-400 text-3xl mb-1 flex justify-center gap-2 animate-bounce">
          <Sparkles /> <span>🎉</span> <Sparkles />
        </div>

        <h3 className="text-2xl font-bold text-amber-900 mb-1">
          {language === 'km' ? 'អបអរសាទរ! ដោះសោមេដាយថ្មី!' : 'Congratulations! Badge Unlocked!'}
        </h3>
        <p className="text-sm text-slate-600 mb-6">
          {language === 'km'
            ? 'អ្នកបានសម្រេចសមិទ្ធផលដ៏អស្ចារ្យមួយ!'
            : 'You achieved an amazing English learning milestone!'}
        </p>

        {/* Badge Icon Large */}
        <div className="w-28 h-28 mx-auto mb-4 bg-gradient-to-tr from-amber-300 via-yellow-400 to-amber-500 rounded-3xl border-4 border-amber-200 shadow-lg flex items-center justify-center text-6xl transform rotate-3 hover:rotate-0 transition-transform">
          {achievement.icon}
        </div>

        <h4 className="text-xl font-bold text-slate-900 mb-1">
          {language === 'km' ? achievement.titleKhmer : achievement.titleEn}
        </h4>
        <p className="text-sm text-slate-600 mb-6 px-4">
          {language === 'km' ? achievement.descriptionKhmer : achievement.descriptionEn}
        </p>

        <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl py-2.5 px-4 mb-6 inline-flex items-center gap-2">
          <Award className="text-amber-600" size={20} />
          <span className="font-bold text-amber-900">+{achievement.xpReward} XP {t.common.points}</span>
        </div>

        <div>
          <button
            onClick={dismissBadgeNotification}
            className="w-full btn-bouncy-yellow py-3.5 text-lg"
          >
            {language === 'km' ? 'អរគុណ! បន្តការរៀន 🚀' : 'Awesome! Keep Learning 🚀'}
          </button>
        </div>
      </div>
    </div>
  );
};
