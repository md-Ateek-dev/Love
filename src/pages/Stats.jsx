import React from 'react';
import { useGame } from '../context/GameContext';
import GlassCard from '../components/GlassCard';
import { FaClock, FaCheckCircle, FaStar, FaBolt } from 'react-icons/fa';
import { IoTrophyOutline } from 'react-icons/io5';

export const Stats = () => {
  const { xp, currentLevel, unlockedLevels, achievements, stats, startDate, getRank } = useGame();
  
  const rank = getRank();

  // Calculate elapsed days
  const getDaysActive = () => {
    try {
      const start = new Date(startDate);
      const now = new Date();
      const diffTime = Math.abs(now - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays;
    } catch (e) {
      return 1;
    }
  };

  const daysActive = getDaysActive();

  // Grid statistic items
  const statItems = [
    { label: 'Total XP', value: `${xp} XP`, icon: FaBolt, color: 'text-amber-500 bg-amber-500/10' },
    { label: 'Chapters Cleared', value: `${currentLevel - 1} / 10`, icon: FaCheckCircle, color: 'text-emerald-500 bg-emerald-500/10' },
    { label: 'Badges Earned', value: `${achievements.length} Badges`, icon: IoTrophyOutline, color: 'text-purple-500 bg-purple-500/10' },
    { label: 'Adventure Days', value: `${daysActive} Day${daysActive > 1 ? 's' : ''}`, icon: FaClock, color: 'text-blue-500 bg-blue-500/10' },
  ];

  return (
    <div className="flex flex-col gap-6 text-left select-none pb-6">
      {/* Header Rank Badge card */}
      <GlassCard delay={0.05} hover={false} className="p-5 bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-blue-500/10 border-pink-500/20 text-center">
        <span className="text-5xl animate-bounce inline-block">{rank.icon}</span>
        <h2 className="font-outfit font-black text-2xl text-slate-800 dark:text-pink-100 mt-2">
          Rank: {rank.name}
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-[240px] mx-auto leading-relaxed">
          Your current title is based on the total XP accumulated during the quest.
        </p>
      </GlassCard>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        {statItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <GlassCard key={idx} delay={0.1 + idx * 0.04} hover={false} className="p-4 flex flex-col justify-between min-h-[110px]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 dark:text-slate-500 font-mono">
                  {item.label}
                </span>
                <div className={`p-1.5 rounded-xl ${item.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <span className="font-outfit font-black text-xl text-slate-800 dark:text-pink-100 mt-2">
                {item.value}
              </span>
            </GlassCard>
          );
        })}
      </div>

      {/* SVG progress chart */}
      <GlassCard delay={0.26} hover={false} className="p-5">
        <span className="text-[10px] font-bold text-pink-500 uppercase tracking-widest font-mono">Analytics</span>
        <h3 className="font-outfit font-extrabold text-base text-slate-800 dark:text-pink-100 mt-1 mb-4">
          Chapter Progression
        </h3>
        
        {/* Simple responsive SVG chart */}
        <div className="w-full h-44 flex items-end justify-between px-2 bg-slate-200/20 dark:bg-black/10 rounded-2xl border border-slate-300/30 dark:border-white/5 p-4 relative overflow-hidden select-none">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((chapter) => {
            const isUnlocked = unlockedLevels.includes(chapter);
            const isCompleted = currentLevel > chapter;
            const isCurrent = currentLevel === chapter;
            
            // Bar heights
            const barHeight = isCompleted ? 'h-full' : isCurrent ? 'h-1/2' : 'h-1/8';
            const barColor = isCompleted 
              ? 'bg-gradient-to-t from-emerald-600 to-emerald-400' 
              : isCurrent 
              ? 'bg-gradient-to-t from-pink-600 to-purple-500 animate-pulse' 
              : 'bg-slate-300 dark:bg-white/5';

            return (
              <div key={chapter} className="flex flex-col items-center flex-1 h-[120px] justify-end gap-1.5">
                <div className="w-full px-1 h-full flex items-end">
                  <div className={`w-full rounded-t-lg transition-all duration-1000 ${barHeight} ${barColor}`} />
                </div>
                <span className="font-mono font-bold text-[9px] text-slate-400 dark:text-slate-500">
                  C{chapter}
                </span>
              </div>
            );
          })}
        </div>
      </GlassCard>
    </div>
  );
};

export default Stats;
