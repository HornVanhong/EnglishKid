import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { storiesData } from '../../data/storiesData';
import { Story } from '../../types';
import { StoryReader } from './StoryReader';
import { useApp } from '../../context/AppContext';

export const StoriesHub: React.FC = () => {
  const { activeStoryId, setActiveStoryId, language, t } = useApp();
  const [selectedStory, setSelectedStory] = useState<Story | null>(() => {
    if (activeStoryId) {
      return storiesData.find((s) => s.id === activeStoryId) || null;
    }
    return null;
  });

  const handleOpenStory = (story: Story) => {
    setSelectedStory(story);
    setActiveStoryId(story.id);
  };

  const handleBackToLibrary = () => {
    setSelectedStory(null);
    setActiveStoryId(null);
  };

  if (selectedStory) {
    return <StoryReader story={selectedStory} onBack={handleBackToLibrary} />;
  }

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Banner */}
      <div className="bg-gradient-to-r from-teal-400 via-emerald-500 to-sky-500 rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-white/20 px-3 py-1 rounded-full text-xs font-bold mb-2">
            <BookOpen size={16} />
            <span>Bilingual Storybooks</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-white mb-1">
            {t.stories.title}
          </h1>
          <p className="text-teal-100 text-sm sm:text-base max-w-xl">
            {t.stories.subtitle}
          </p>
        </div>

        <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-3xl border-3 border-white/40 flex items-center justify-center text-5xl shadow-inner animate-float">
          📖
        </div>
      </div>

      {/* Stories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {storiesData.map((story) => (
          <div
            key={story.id}
            onClick={() => handleOpenStory(story)}
            className="card-kid-interactive p-6 bg-white border-3 border-amber-200 hover:border-amber-400 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-5xl p-3 bg-amber-50 rounded-3xl group-hover:scale-110 transition-transform">
                  {story.coverEmoji}
                </span>
                <span className="text-xs font-bold bg-teal-100 text-teal-900 px-3 py-1 rounded-full border border-teal-200">
                  {language === 'km' ? story.levelLabelKhmer : story.levelLabel}
                </span>
              </div>

              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600 transition-colors mb-1">
                {language === 'km' ? story.titleKhmer : story.title}
              </h3>
              <span className="text-xs font-bold text-slate-400 font-en-playful block mb-3">
                {story.title}
              </span>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                {language === 'km' ? story.descriptionKhmer : story.description}
              </p>
            </div>

            <div className="pt-4 border-t-2 border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">
                {story.pages.length} {language === 'km' ? 'ទំព័រ' : 'Pages'}
              </span>

              <button className="btn-bouncy-pink px-4 py-2 text-sm flex items-center gap-1.5">
                <BookOpen size={16} />
                <span>{t.stories.readStoryBtn}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
