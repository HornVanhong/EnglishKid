import React, { useState } from 'react';
import { X, ShieldCheck, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { soundManager } from '../../utils/audio';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const avatars = ['🐰', '🐘', '🐶', '🦁', '🐼', '🐵', '🐱', '🦄', '🚀', '👑', '🐯', '🐬'];

export const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose }) => {
  const { stats, updateProfile, t } = useApp();

  const [name, setName] = useState(stats.name);
  const [selectedAvatar, setSelectedAvatar] = useState(stats.avatar);
  const [speechSpeed, setSpeechSpeed] = useState(stats.speechSpeed);
  const [dailyGoalXP, setDailyGoalXP] = useState(stats.dailyGoalXP);
  const [savedToast, setSavedToast] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    updateProfile({
      name: name.trim() || 'Emma',
      avatar: selectedAvatar,
      speechSpeed,
      dailyGoalXP,
    });
    soundManager.playStar();
    setSavedToast(true);
    setTimeout(() => {
      setSavedToast(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-8 max-w-lg w-full border-4 border-purple-300 shadow-2xl relative animate-pop overflow-hidden max-h-[90vh] overflow-y-auto">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b-2 border-slate-100 pb-3 mb-6">
          <div className="flex items-center gap-2">
            <span className="text-2xl">👤</span>
            <h3 className="font-bold text-xl text-slate-900">
              {t.profile.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1.5 rounded-full hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-6">
          {/* Avatar Selector */}
          <div>
            <label className="block text-sm font-bold text-slate-800 mb-2">
              {t.profile.selectAvatar}
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5">
              {avatars.map((av) => (
                <button
                  key={av}
                  type="button"
                  onClick={() => {
                    setSelectedAvatar(av);
                    soundManager.playPop();
                  }}
                  className={`w-13 h-13 rounded-2xl flex items-center justify-center text-3xl transition-all ${
                    selectedAvatar === av
                      ? 'bg-amber-400 border-3 border-amber-600 scale-110 shadow-bouncy-yellow'
                      : 'bg-slate-100 hover:bg-amber-100 border-2 border-slate-200'
                  }`}
                >
                  {av}
                </button>
              ))}
            </div>
          </div>

          {/* Child Nickname Input */}
          <div>
            <label className="block text-sm font-bold text-slate-800 mb-2">
              {t.profile.nameLabel}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Emma, Dara, Bopha..."
              maxLength={20}
              className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-amber-400 focus:outline-none font-bold text-base bg-slate-50 focus:bg-white"
            />
          </div>

          {/* Daily XP Goal */}
          <div>
            <label className="block text-sm font-bold text-slate-800 mb-2">
              {t.profile.dailyTargetLabel}
            </label>
            <div className="flex gap-2">
              {[30, 50, 100].map((goal) => (
                <button
                  key={goal}
                  type="button"
                  onClick={() => setDailyGoalXP(goal)}
                  className={`flex-1 py-2.5 rounded-2xl font-bold text-sm border-2 transition-all ${
                    dailyGoalXP === goal
                      ? 'bg-amber-400 border-amber-500 text-amber-950 shadow-sm'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  {goal} XP ⭐
                </button>
              ))}
            </div>
          </div>

          {/* Audio Speech Speed Setting */}
          <div>
            <label className="block text-sm font-bold text-slate-800 mb-2">
              {t.profile.speechSpeed}
            </label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setSpeechSpeed(1.0)}
                className={`flex-1 py-2.5 rounded-2xl font-bold text-sm border-2 transition-all flex items-center justify-center gap-1.5 ${
                  speechSpeed >= 0.95
                    ? 'bg-sky-500 border-sky-600 text-white shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <span>🐇</span>
                <span>{t.profile.normalSpeed}</span>
              </button>
              <button
                type="button"
                onClick={() => setSpeechSpeed(0.8)}
                className={`flex-1 py-2.5 rounded-2xl font-bold text-sm border-2 transition-all flex items-center justify-center gap-1.5 ${
                  speechSpeed < 0.95
                    ? 'bg-sky-500 border-sky-600 text-white shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <span>🐢</span>
                <span>{t.profile.slowSpeed}</span>
              </button>
            </div>
          </div>

          {/* Child Safety & Privacy Banner */}
          <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-4">
            <h4 className="font-bold text-sm text-emerald-950 flex items-center gap-1.5 mb-1">
              <ShieldCheck className="text-emerald-600" size={18} />
              <span>{t.profile.parentSafetyTitle}</span>
            </h4>
            <p className="text-xs text-emerald-800 leading-relaxed">
              {t.profile.parentSafetyDesc}
            </p>
          </div>

          {/* Save Button */}
          <div>
            <button
              type="button"
              onClick={handleSave}
              className="w-full btn-bouncy-yellow py-3.5 text-base font-bold flex items-center justify-center gap-2"
            >
              {savedToast ? (
                <>
                  <Check size={20} />
                  <span>{t.profile.savedSuccess}</span>
                </>
              ) : (
                <span>{t.profile.saveChanges}</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
