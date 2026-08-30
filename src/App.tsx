import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/common/Navbar';
import { Sidebar } from './components/common/Sidebar';
import { BottomNav } from './components/common/BottomNav';
import { BadgeUnlockModal } from './components/common/BadgeUnlockModal';
import { HomeDashboard } from './components/home/HomeDashboard';
import { LearnHub } from './components/learn/LearnHub';
import { AlphabetView } from './components/learn/AlphabetView';
import { VocabularyView } from './components/learn/VocabularyView';
import { GrammarView } from './components/learn/GrammarView';
import { ListeningView } from './components/learn/ListeningView';
import { SpeakingView } from './components/learn/SpeakingView';
import { GamesHub } from './components/games/GamesHub';
import { StoriesHub } from './components/stories/StoriesHub';
import { AchievementsHub } from './components/achievements/AchievementsHub';
import { ProgressDashboard } from './components/progress/ProgressDashboard';
import { QuizModal } from './components/quiz/QuizModal';
import { ProfileModal } from './components/profile/ProfileModal';

const AppContent: React.FC = () => {
  const { activeTab } = useApp();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [quizCategory, setQuizCategory] = useState<string | null>(null);
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  const handleStartQuiz = (category?: string) => {
    setQuizCategory(category || null);
    setIsQuizOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FFFDF7] flex flex-col selection:bg-amber-200">
      {/* Top Navbar */}
      <Navbar onOpenProfile={() => setIsProfileOpen(true)} />

      {/* Main Layout Container */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex">
        {/* Desktop Sidebar */}
        <Sidebar />

        {/* Dynamic Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0 max-w-5xl">
          {activeTab === 'home' && <HomeDashboard />}
          {activeTab === 'learn' && <LearnHub onStartQuiz={handleStartQuiz} />}
          {activeTab === 'alphabet' && <AlphabetView />}
          {activeTab === 'vocabulary' && <VocabularyView onStartQuiz={handleStartQuiz} />}
          {activeTab === 'grammar' && <GrammarView />}
          {activeTab === 'listening' && <ListeningView />}
          {activeTab === 'speaking' && <SpeakingView />}
          {activeTab === 'games' && <GamesHub />}
          {activeTab === 'stories' && <StoriesHub />}
          {activeTab === 'achievements' && <AchievementsHub />}
          {activeTab === 'progress' && <ProgressDashboard />}
          {activeTab === 'profile' && (
            <div className="text-center py-12">
              <button
                onClick={() => setIsProfileOpen(true)}
                className="btn-bouncy-yellow px-6 py-3 text-lg"
              >
                Open My Profile Settings
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <BottomNav />

      {/* Modals */}
      <QuizModal
        isOpen={isQuizOpen}
        category={quizCategory}
        onClose={() => setIsQuizOpen(false)}
      />

      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
      />

      <BadgeUnlockModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
