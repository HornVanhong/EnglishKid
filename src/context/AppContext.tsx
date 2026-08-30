import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, UserStats, NavTab, DailyMission } from '../types';
import { translations } from '../i18n/translations';
import { soundManager } from '../utils/audio';
import { triggerConfetti, triggerStarConfetti } from '../utils/confetti';
import { achievementsData } from '../data/achievementsData';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations.km;
  stats: UserStats;
  addXP: (amount: number, showToast?: boolean) => void;
  markWordMastered: (wordId: string) => void;
  markLessonCompleted: (lessonId: string) => void;
  markStoryCompleted: (storyId: string) => void;
  claimAchievement: (achievementId: string) => void;
  updateProfile: (updated: Partial<UserStats>) => void;
  toggleSound: () => void;
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  selectedCategory: string | null;
  setSelectedCategory: (cat: string | null) => void;
  selectedLevel: string | null;
  setSelectedLevel: (lvl: string | null) => void;
  activeStoryId: string | null;
  setActiveStoryId: (id: string | null) => void;
  dailyMissions: DailyMission[];
  claimMission: (id: string) => void;
  newUnlockedBadge: string | null;
  dismissBadgeNotification: () => void;
}

const STORAGE_KEY_LANG = 'english_kid_lang';
const STORAGE_KEY_STATS = 'english_kid_stats';

const defaultStats: UserStats = {
  name: 'Emma',
  avatar: '🐰',
  xp: 1250,
  streak: 7,
  lastActiveDate: new Date().toISOString().split('T')[0],
  level: 3,
  completedLessons: ['v_dog', 'v_cat', 'v_apple', 'alphabet_a'],
  completedWords: ['v_dog', 'v_cat', 'v_apple', 'v_banana', 'v_red', 'v_one', 'v_two'],
  completedStories: ['story_rabbit'],
  unlockedAchievements: ['ach_first_lesson', 'ach_streak_7'],
  soundEffects: true,
  musicEnabled: true,
  speechSpeed: 0.9,
  dailyGoalXP: 50,
  todayXP: 35,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Language State
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_LANG);
    return (saved === 'en' || saved === 'km') ? saved : 'km';
  });

  // User Stats State
  const [stats, setStats] = useState<UserStats>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_STATS);
      if (saved) {
        return { ...defaultStats, ...JSON.parse(saved) };
      }
    } catch {
      // fallback
    }
    return defaultStats;
  });

  // Navigation and active views
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);
  const [activeStoryId, setActiveStoryId] = useState<string | null>(null);
  const [newUnlockedBadge, setNewUnlockedBadge] = useState<string | null>(null);

  // Daily Missions
  const [dailyMissions, setDailyMissions] = useState<DailyMission[]>([
    {
      id: 'm1',
      titleEn: 'Learn 5 new English words',
      titleKhmer: 'រៀនពាក្យអង់គ្លេសថ្មី ៥ ពាក្យ',
      icon: '🧠',
      target: 5,
      current: 3,
      xpReward: 30,
      isCompleted: false,
      claimed: false,
    },
    {
      id: 'm2',
      titleEn: 'Play 1 Game in Arcade',
      titleKhmer: 'លេងហ្គេមរៀនពាក្យ ១ ដង',
      icon: '🎮',
      target: 1,
      current: 1,
      xpReward: 25,
      isCompleted: true,
      claimed: false,
    },
    {
      id: 'm3',
      titleEn: 'Read a bilingual story',
      titleKhmer: 'អានរឿងនិទានកុមារ ១ រឿង',
      icon: '📖',
      target: 1,
      current: 1,
      xpReward: 40,
      isCompleted: true,
      claimed: true,
    },
  ]);

  // Sync Language
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem(STORAGE_KEY_LANG, lang);
    soundManager.playPop();
  };

  // Sync Stats to LocalStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_STATS, JSON.stringify(stats));
    soundManager.setSoundEnabled(stats.soundEffects);
    soundManager.setSpeechSpeed(stats.speechSpeed);
  }, [stats]);

  // Translation object accessor
  const t = translations[language];

  // XP & Level calculations
  const addXP = (amount: number, showConfetti: boolean = true) => {
    setStats((prev) => {
      const newXP = prev.xp + amount;
      const newTodayXP = prev.todayXP + amount;
      const calculatedLevel = Math.floor(newXP / 400) + 1;

      // Check level up
      if (calculatedLevel > prev.level) {
        soundManager.playVictory();
        triggerConfetti();
      } else if (showConfetti) {
        soundManager.playStar();
        triggerStarConfetti();
      }

      return {
        ...prev,
        xp: newXP,
        todayXP: newTodayXP,
        level: calculatedLevel,
      };
    });

    // Check achievement triggers
    checkAchievements();
  };

  const markWordMastered = (wordId: string) => {
    setStats((prev) => {
      if (prev.completedWords.includes(wordId)) return prev;
      return {
        ...prev,
        completedWords: [...prev.completedWords, wordId],
      };
    });
    addXP(15);
  };

  const markLessonCompleted = (lessonId: string) => {
    setStats((prev) => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      return {
        ...prev,
        completedLessons: [...prev.completedLessons, lessonId],
      };
    });
    addXP(30);
  };

  const markStoryCompleted = (storyId: string) => {
    setStats((prev) => {
      if (prev.completedStories.includes(storyId)) return prev;
      return {
        ...prev,
        completedStories: [...prev.completedStories, storyId],
      };
    });
    addXP(50);
  };

  const checkAchievements = () => {
    achievementsData.forEach((ach) => {
      if (stats.unlockedAchievements.includes(ach.id)) return;

      let qualified = false;
      if (ach.id === 'ach_first_lesson' && stats.completedLessons.length >= 1) qualified = true;
      if (ach.id === 'ach_streak_7' && stats.streak >= 7) qualified = true;
      if (ach.id === 'ach_foodie' && stats.completedWords.length >= 8) qualified = true;
      if (ach.id === 'ach_animal_expert' && stats.completedWords.length >= 8) qualified = true;
      if (ach.id === 'ach_story_reader' && stats.completedStories.length >= 1) qualified = true;
      if (ach.id === 'ach_english_master' && stats.xp >= 1000) qualified = true;

      if (qualified) {
        setStats((prev) => ({
          ...prev,
          unlockedAchievements: [...prev.unlockedAchievements, ach.id],
        }));
        setNewUnlockedBadge(ach.id);
        soundManager.playVictory();
        triggerConfetti();
      }
    });
  };

  const claimAchievement = (achievementId: string) => {
    const ach = achievementsData.find((a) => a.id === achievementId);
    if (ach) {
      addXP(ach.xpReward);
      soundManager.playStar();
    }
  };

  const claimMission = (id: string) => {
    setDailyMissions((prev) =>
      prev.map((m) => {
        if (m.id === id && m.isCompleted && !m.claimed) {
          addXP(m.xpReward);
          return { ...m, claimed: true };
        }
        return m;
      })
    );
  };

  const updateProfile = (updated: Partial<UserStats>) => {
    setStats((prev) => ({ ...prev, ...updated }));
  };

  const toggleSound = () => {
    setStats((prev) => {
      const nextSound = !prev.soundEffects;
      soundManager.setSoundEnabled(nextSound);
      return { ...prev, soundEffects: nextSound };
    });
  };

  const dismissBadgeNotification = () => {
    setNewUnlockedBadge(null);
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        t,
        stats,
        addXP,
        markWordMastered,
        markLessonCompleted,
        markStoryCompleted,
        claimAchievement,
        updateProfile,
        toggleSound,
        activeTab,
        setActiveTab,
        selectedCategory,
        setSelectedCategory,
        selectedLevel,
        setSelectedLevel,
        activeStoryId,
        setActiveStoryId,
        dailyMissions,
        claimMission,
        newUnlockedBadge,
        dismissBadgeNotification,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
