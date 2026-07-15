import React from 'react';
import { useGame } from '../context/GameContext';
import GlassCard from '../components/GlassCard';
import { FaLock, FaCheckCircle } from 'react-icons/fa';

export const Achievements = () => {
  const { achievements, achievementList } = useGame();

  const unlockedCount = achievements.length;

  return (
    <div className="flex flex-col gap-5 text-left select-none pb-6">
      {/* Achievements Header Summary */}
      <GlassCard delay={0.05} hover={false} className="p-5 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-purple-500/20 flex justify-between items-center">
        <div className="flex flex-col">
          <span className="text-[10px] font-bold text-purple-500 dark:text-purple-300 uppercase tracking-widest font-mono">Milestones</span>
          <h2 className="font-outfit font-black text-2xl text-slate-800 dark:text-pink-100">Badge Trophy Room</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">Collect badges to earn massive XP boosts!</p>
        </div>
        <div className="flex flex-col items-center justify-center bg-purple-500/20 dark:bg-purple-500/30 text-purple-600 dark:text-purple-300 w-16 h-16 rounded-full border border-purple-500/20">
          <span className="font-outfit font-black text-xl">{unlockedCount}</span>
          <span className="text-[9px] uppercase font-mono tracking-wider -mt-1">/ 10</span>
        </div>
      </GlassCard>

      {/* Badges Grid list */}
      <div className="flex flex-col gap-3">
        {achievementList.map((ach, index) => {
          const isUnlocked = achievements.includes(ach.id);
          
          return (
            <GlassCard
              key={ach.id}
              delay={0.1 + index * 0.04}
              hover={isUnlocked}
              className={`p-4 flex items-center justify-between border transition-all duration-300 ${
                isUnlocked 
                  ? 'border-purple-500/30 bg-purple-500/5 shadow-[0_0_15px_rgba(138,79,255,0.08)]' 
                  : 'border-slate-300/20 dark:border-white/5 opacity-55'
              }`}
            >
              <div className="flex items-center gap-4 text-left">
                {/* Badge Icon circle */}
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl border ${
                  isUnlocked 
                    ? 'bg-gradient-to-tr from-purple-500 via-pink-500 to-rose-500 text-white border-none shadow-md animate-pulse-slow' 
                    : 'bg-slate-200/50 dark:bg-white/5 border-slate-300 dark:border-white/10 filter grayscale opacity-40'
                }`}>
                  {/* Extract emoji from badge name */}
                  <span className="select-none">{ach.name.split(' ')[0]}</span>
                </div>

                <div className="flex flex-col">
                  <h4 className={`font-outfit font-bold text-sm ${
                    isUnlocked ? 'text-slate-800 dark:text-pink-100' : 'text-slate-400 dark:text-slate-500'
                  }`}>
                    {ach.name.split(' ').slice(1).join(' ')}
                  </h4>
                  <p className="text-[10px] text-slate-400 dark:text-slate-400 font-medium">
                    {ach.desc}
                  </p>
                </div>
              </div>

              {/* Unlock Indicator and XP */}
              <div className="flex flex-col items-end gap-1 font-mono">
                {isUnlocked ? (
                  <div className="flex items-center gap-1 text-emerald-500 font-bold text-xs">
                    <FaCheckCircle className="w-3.5 h-3.5" />
                    <span>Claimed</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1 text-slate-400 dark:text-slate-600 text-xs">
                    <FaLock className="w-3 h-3" />
                    <span>Locked</span>
                  </div>
                )}
                <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full border ${
                  isUnlocked 
                    ? 'bg-purple-500/10 border-purple-500/20 text-purple-500' 
                    : 'bg-slate-200/50 dark:bg-white/5 border-transparent text-slate-400'
                }`}>
                  +{ach.xpReward} XP
                </span>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
};

export default Achievements;
