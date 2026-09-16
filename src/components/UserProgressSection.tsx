import React, { useState, useEffect } from 'react';
import { Award, Flame, CheckCircle, Trophy, RotateCcw, Zap } from 'lucide-react';
import { getUserProgress, resetUserProgress, ALL_BADGES, UserBadge } from '../utils/userProgress';

export const UserProgressSection: React.FC = () => {
  const [progress, setProgress] = useState(getUserProgress());

  const refreshStats = () => {
    setProgress(getUserProgress());
  };

  useEffect(() => {
    refreshStats();
    const interval = setInterval(refreshStats, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset your sorting streak and badges?')) {
      resetUserProgress();
      refreshStats();
    }
  };

  return (
    <section className="py-14 bg-gradient-to-b from-[#081c0e] via-[#0c2a14] to-[#06150a] border-t border-emerald-900/50 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-emerald-900/60">
          <div>
            <div className="inline-flex items-center gap-2 bg-emerald-950 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2 border border-emerald-700/60">
              <Award className="w-4 h-4 text-emerald-400" /> Your Achievements
            </div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Eco Progress & Badges
            </h2>
            <p className="mt-1 text-slate-300 text-sm">
              Track your local sorting practice, streaks, and unlocked civic badges.
            </p>
          </div>
          <button
            onClick={handleReset}
            className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Local Progress
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {/* Card 1: Games Completed */}
          <div className="bg-[#0b2413]/90 border border-emerald-800/60 rounded-2xl p-5 text-center shadow-lg">
            <div className="w-10 h-10 bg-emerald-950 text-emerald-300 rounded-xl flex items-center justify-center mx-auto mb-2 border border-emerald-700/60">
              <CheckCircle className="w-5 h-5 text-emerald-400" />
            </div>
            <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Games Completed</p>
            <p className="text-3xl font-extrabold text-white mt-1">{progress.gamesCompleted}</p>
          </div>

          {/* Card 2: Items Explored */}
          <div className="bg-[#0b2413]/90 border border-emerald-800/60 rounded-2xl p-5 text-center shadow-lg">
            <div className="w-10 h-10 bg-amber-950 text-amber-300 rounded-xl flex items-center justify-center mx-auto mb-2 border border-amber-700/60">
              <Flame className="w-5 h-5 text-amber-400" />
            </div>
            <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Items Explored</p>
            <p className="text-3xl font-extrabold text-amber-400 mt-1">{progress.itemsExplored}</p>
          </div>

          {/* Card 3: Best Streak */}
          <div className="bg-[#0b2413]/90 border border-emerald-800/60 rounded-2xl p-5 text-center shadow-lg">
            <div className="w-10 h-10 bg-yellow-950 text-yellow-300 rounded-xl flex items-center justify-center mx-auto mb-2 border border-yellow-700/60">
              <Trophy className="w-5 h-5 text-yellow-400" />
            </div>
            <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Best Streak</p>
            <p className="text-3xl font-extrabold text-yellow-400 mt-1">{progress.bestStreak}</p>
          </div>

          {/* Card 4: Quiz High Score */}
          <div className="bg-[#0b2413]/90 border border-emerald-800/60 rounded-2xl p-5 text-center shadow-lg">
            <div className="w-10 h-10 bg-blue-950 text-blue-300 rounded-xl flex items-center justify-center mx-auto mb-2 border border-blue-700/60">
              <Zap className="w-5 h-5 text-blue-400" />
            </div>
            <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Quiz High Score</p>
            <p className="text-3xl font-extrabold text-blue-400 mt-1">{progress.quizBestScore}%</p>
          </div>
        </div>

        {/* Badges Section */}
        <div>
          <h3 className="text-lg font-bold text-white mb-4">Earnable Badges ({progress.unlockedBadges.length}/{ALL_BADGES.length})</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {ALL_BADGES.map((badge: UserBadge) => {
              const isUnlocked = progress.unlockedBadges.includes(badge.id);

              return (
                <div
                  key={badge.id}
                  className={`rounded-2xl p-5 border transition-all flex flex-col justify-between ${
                    isUnlocked
                      ? 'bg-[#0b2413] border-emerald-500 text-white shadow-lg'
                      : 'bg-[#07190c]/80 border-emerald-900/60 text-slate-400 opacity-60'
                  }`}
                >
                  <div>
                    <div className="text-3xl mb-2">{badge.icon}</div>
                    <h4 className="font-bold text-base mb-1 text-white">{badge.name}</h4>
                    <p className="text-xs text-slate-300">{badge.description}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-emerald-900/60 text-right">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                      isUnlocked ? 'bg-emerald-900 text-emerald-300 border border-emerald-700/60' : 'bg-emerald-950/60 text-slate-400'
                    }`}>
                      {isUnlocked ? 'Unlocked' : 'Locked'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
