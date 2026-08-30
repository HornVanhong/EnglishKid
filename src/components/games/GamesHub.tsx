import React, { useState } from 'react';
import { Gamepad2, Play, Award } from 'lucide-react';
import { MemoryGame } from './MemoryGame';
import { WordMatchGame } from './WordMatchGame';
import { WordPuzzleGame } from './WordPuzzleGame';
import { BalloonPopGame } from './BalloonPopGame';
import { ListenChooseGame } from './ListenChooseGame';
import { useApp } from '../../context/AppContext';

export const GamesHub: React.FC = () => {
  const [activeGame, setActiveGame] = useState<string | null>(null);
  const { t } = useApp();

  const gamesList = [
    {
      id: 'memory',
      title: t.games.memoryTitle,
      desc: t.games.memoryDesc,
      emoji: '🧠',
      color: 'from-amber-400 to-orange-500',
      badge: 'Pairs Memory',
      badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
      xp: '+50 XP',
    },
    {
      id: 'wordMatch',
      title: t.games.wordMatchTitle,
      desc: t.games.wordMatchDesc,
      emoji: '🎯',
      color: 'from-sky-400 to-indigo-500',
      badge: 'Matching',
      badgeColor: 'bg-sky-100 text-sky-900 border-sky-300',
      xp: '+45 XP',
    },
    {
      id: 'wordPuzzle',
      title: t.games.puzzleTitle,
      desc: t.games.puzzleDesc,
      emoji: '🧩',
      color: 'from-purple-500 to-pink-500',
      badge: 'Spelling Bee',
      badgeColor: 'bg-purple-100 text-purple-900 border-purple-300',
      xp: '+30 XP',
    },
    {
      id: 'balloonPop',
      title: t.games.balloonTitle,
      desc: t.games.balloonDesc,
      emoji: '🎈',
      color: 'from-rose-400 to-red-500',
      badge: 'Action Pop',
      badgeColor: 'bg-rose-100 text-rose-900 border-rose-300',
      xp: '+40 XP',
    },
    {
      id: 'listenChoose',
      title: t.games.listenChooseTitle,
      desc: t.games.listenChooseDesc,
      emoji: '🔊',
      color: 'from-cyan-400 to-blue-600',
      badge: 'Audio Quiz',
      badgeColor: 'bg-cyan-100 text-cyan-900 border-cyan-300',
      xp: '+40 XP',
    },
  ];

  if (activeGame === 'memory') return <MemoryGame onBack={() => setActiveGame(null)} />;
  if (activeGame === 'wordMatch') return <WordMatchGame onBack={() => setActiveGame(null)} />;
  if (activeGame === 'wordPuzzle') return <WordPuzzleGame onBack={() => setActiveGame(null)} />;
  if (activeGame === 'balloonPop') return <BalloonPopGame onBack={() => setActiveGame(null)} />;
  if (activeGame === 'listenChoose') return <ListenChooseGame onBack={() => setActiveGame(null)} />;

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-white/20 px-3 py-1 rounded-full text-xs font-bold mb-2">
            <Gamepad2 size={16} />
            <span>5 Kid Arcade Games</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-white mb-1">
            {t.games.title}
          </h1>
          <p className="text-orange-100 text-sm sm:text-base max-w-xl">
            {t.games.subtitle}
          </p>
        </div>

        <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-3xl border-3 border-white/40 flex items-center justify-center text-5xl shadow-inner animate-bounce-slow">
          🎮
        </div>
      </div>

      {/* Games Arcade Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {gamesList.map((game) => (
          <div
            key={game.id}
            onClick={() => setActiveGame(game.id)}
            className="card-kid-interactive p-6 bg-white border-3 border-amber-200 hover:border-amber-400 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-5xl p-3 bg-amber-50 rounded-3xl group-hover:scale-110 transition-transform">
                  {game.emoji}
                </span>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${game.badgeColor}`}>
                  {game.badge}
                </span>
              </div>

              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600 transition-colors mb-2">
                {game.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                {game.desc}
              </p>
            </div>

            <div className="pt-4 border-t-2 border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-xl flex items-center gap-1">
                <Award size={14} />
                <span>{game.xp}</span>
              </span>

              <button className="btn-bouncy-yellow px-4 py-2 text-sm flex items-center gap-1.5">
                <Play size={16} className="fill-amber-950" />
                <span>{t.games.playBtn}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
