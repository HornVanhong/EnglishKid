export type Language = 'km' | 'en';

export type LearningLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1_C2';

export interface VocabularyItem {
  id: string;
  word: string;
  khmer: string;
  phonetic: string;
  pronunciationKhmer: string;
  category: string;
  categoryKhmer: string;
  level: LearningLevel;
  emoji: string;
  image?: string;
  example: string;
  exampleKhmer: string;
  audioKeyword?: string;
}

export interface AlphabetLetter {
  letter: string;
  lowercase: string;
  word: string;
  khmer: string;
  phonics: string;
  phonicsKhmer: string;
  pronunciationKhmer: string;
  emoji: string;
  example: string;
  exampleKhmer: string;
}

export interface StoryPage {
  pageNumber: number;
  imageEmoji: string;
  english: string;
  khmer: string;
  highlightWords?: { en: string; km: string }[];
}

export interface Story {
  id: string;
  title: string;
  titleKhmer: string;
  coverEmoji: string;
  level: LearningLevel;
  levelLabel: string;
  levelLabelKhmer: string;
  description: string;
  descriptionKhmer: string;
  pages: StoryPage[];
  moral: string;
  moralKhmer: string;
  quizQuestions?: QuizQuestion[];
}

export interface GrammarLesson {
  id: string;
  title: string;
  titleKhmer: string;
  level: LearningLevel;
  category: string;
  categoryKhmer: string;
  emoji: string;
  explanationEn: string;
  explanationKhmer: string;
  formulaEn?: string;
  formulaKhmer?: string;
  keyRuleEn: string;
  keyRuleKhmer: string;
  examples: {
    en: string;
    khmer: string;
    note?: string;
  }[];
  quiz: QuizQuestion[];
}

export type QuizQuestionType = 
  | 'en_to_km'       // What does "Apple" mean?
  | 'km_to_en'       // តើ "ឆ្មា" ជាភាសាអង់គ្លេសថាអ្វី?
  | 'listening'      // Listen and choose English sentence/word
  | 'listen_to_km'   // Listen to English audio and choose Khmer meaning
  | 'fill_blank'     // She ___ football.
  | 'word_scramble'; // D O G

export interface QuizQuestion {
  id: string;
  type: QuizQuestionType;
  questionEn: string;
  questionKhmer: string;
  audioText?: string;
  emoji?: string;
  options: {
    id: string;
    textEn: string;
    textKhmer: string;
    isCorrect: boolean;
  }[];
  explanationEn?: string;
  explanationKhmer?: string;
  xpReward: number;
}

export interface Achievement {
  id: string;
  titleEn: string;
  titleKhmer: string;
  descriptionEn: string;
  descriptionKhmer: string;
  icon: string;
  badgeColor: string;
  requiredCount: number;
  xpReward: number;
  category: 'lesson' | 'vocab' | 'streak' | 'game' | 'story' | 'speaking' | 'listening';
}

export interface UserStats {
  name: string;
  avatar: string;
  xp: number;
  streak: number;
  lastActiveDate: string;
  level: number;
  completedLessons: string[]; // lesson or topic IDs
  completedWords: string[];   // word IDs
  completedStories: string[]; // story IDs
  unlockedAchievements: string[];
  soundEffects: boolean;
  musicEnabled: boolean;
  speechSpeed: number; // 0.8 = slow, 1.0 = normal
  dailyGoalXP: number;
  todayXP: number;
}

export interface DailyMission {
  id: string;
  titleEn: string;
  titleKhmer: string;
  icon: string;
  target: number;
  current: number;
  xpReward: number;
  isCompleted: boolean;
  claimed: boolean;
}

export type NavTab = 
  | 'home'
  | 'learn'
  | 'alphabet'
  | 'vocabulary'
  | 'grammar'
  | 'listening'
  | 'speaking'
  | 'games'
  | 'stories'
  | 'achievements'
  | 'progress'
  | 'profile';
