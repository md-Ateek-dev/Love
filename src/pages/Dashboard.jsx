import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import GlassCard from '../components/GlassCard';
import CircularMeter from '../components/CircularMeter';
import { FaFire, FaLock, FaLockOpen, FaCheckCircle, FaStar } from 'react-icons/fa';
import { IoTrophyOutline } from 'react-icons/io5';

const LEVEL_INFO = [
  { id: 1, title: 'Password Entry', desc: 'Crack the code' },
  { id: 2, title: 'Love Quiz', desc: 'Trivia challenge' },
  { id: 3, title: 'Image Puzzle', desc: 'Slide the tiles' },
  { id: 4, title: 'Hidden Hearts', desc: 'Spot the sparks' },
  { id: 5, title: 'Memory Cards', desc: 'Find the match' },
  { id: 6, title: 'Emoji Guess', desc: 'Decode the symbols' },
  { id: 7, title: 'Secret Code', desc: 'Morse & Caesar' },
  { id: 8, title: 'Heart Maze', desc: 'Navigate to love' },
  { id: 9, title: 'Riddles', desc: 'Test your mind' },
  { id: 10, title: 'Final Surprise', desc: 'The ending awaits' },
];

export const Dashboard = () => {
  const { xp, currentLevel, unlockedLevels, achievements, dailyStreak, dailyChallengeCompleted, getRank } = useGame();
  const navigate = useNavigate();
  const rank = getRank();

  // Find next milestone for XP
  const getNextMilestone = () => {
    if (xp < 100) return { target: 100, label: 'Sweet Friend' };
    if (xp < 300) return { target: 300, label: 'Heart Hunter' };
    if (xp < 500) return { target: 500, label: 'Love Hero' };
    if (xp < 800) return { target: 800, label: 'Love Master' };
    if (xp < 1200) return { target: 1200, label: 'Legend' };
    return { target: xp, label: 'Max Level' };
  };

  const milestone = getNextMilestone();
  const xpInLevel = xp;
  const milestoneTarget = milestone.target;

  const handleLevelClick = (lvlId) => {
    if (unlockedLevels.includes(lvlId)) {
      navigate(`/levels/${lvlId}`);
    }
  };

  return (
    <div className="flex flex-col gap-6 select-none pb-6">
      {/* Top Banner Status */}
      <GlassCard delay={0.05} hover={false} className="relative overflow-hidden p-6 bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-blue-500/10 border-pink-500/20">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col gap-1 text-left">
            <span className="text-[10px] uppercase font-bold tracking-widest text-pink-500 dark:text-pink-400 font-mono">Current Title</span>
            <h2 className="font-outfit font-black text-2xl text-slate-800 dark:text-pink-100 flex items-center gap-1.5 leading-tight">
              <span>{rank.icon}</span>
              <span>{rank.name}</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              {xp < 1200 ? `${milestone.target - xp} XP to ${milestone.label}` : 'Max Rank Achieved!'}
            </p>
          </div>
          
          {/* Progress Circular Gauge */}
          <CircularMeter 
            value={xp} 
            max={milestoneTarget} 
            size={80} 
            strokeWidth={7} 
            colorClass="text-pink-500"
          >
            <div className="flex flex-col items-center">
              <span className="font-outfit font-extrabold text-sm text-slate-800 dark:text-pink-100 leading-none">Lvl</span>
              <span className="font-outfit font-black text-lg text-slate-800 dark:text-pink-100 leading-none">{currentLevel}</span>
            </div>
          </CircularMeter>
        </div>

        {/* Global Progress Bar */}
        <div className="mt-5 w-full bg-slate-200/50 dark:bg-white/10 h-2.5 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 rounded-full progress-bar-transition"
            style={{ width: `${Math.min(100, (xp / milestoneTarget) * 100)}%` }}
          />
        </div>
      </GlassCard>

      {/* Grid of Cards (Streak, Achievements, Daily) */}
      <div className="grid grid-cols-2 gap-4">
        {/* Streak card */}
        <GlassCard 
          delay={0.1}
          onClick={() => navigate('/daily')}
          className="p-4 flex flex-col items-center justify-between text-center min-h-[110px]"
        >
          <div className="flex flex-col items-center">
            <span className="text-[10px] uppercase font-bold tracking-widest text-amber-500 font-mono">Streak</span>
            <div className="flex items-center gap-1 mt-1 text-2xl font-outfit font-black text-slate-800 dark:text-pink-100">
              <FaFire className="text-amber-500 animate-pulse" />
              <span>{dailyStreak} Day{dailyStreak === 1 ? '' : 's'}</span>
            </div>
          </div>
          <span className="text-[9px] text-slate-400 font-medium">Click to maintain streak</span>
        </GlassCard>

        {/* Badge unlock card */}
        <GlassCard 
          delay={0.15}
          onClick={() => navigate('/achievements')}
          className="p-4 flex flex-col items-center justify-between text-center min-h-[110px]"
        >
          <div className="flex flex-col items-center">
            <span className="text-[10px] uppercase font-bold tracking-widest text-purple-500 font-mono">Badges</span>
            <div className="flex items-center gap-1.5 mt-1 text-2xl font-outfit font-black text-slate-800 dark:text-pink-100">
              <IoTrophyOutline className="text-purple-500" />
              <span>{achievements.length} / 10</span>
            </div>
          </div>
          <span className="text-[9px] text-slate-400 font-medium">View unlocked badges</span>
        </GlassCard>
      </div>

      {/* Daily Challenge Notification banner */}
      <GlassCard 
        delay={0.2}
        onClick={() => navigate('/daily')}
        className={`p-4 flex items-center justify-between gap-4 cursor-pointer relative overflow-hidden ${
          dailyChallengeCompleted 
            ? 'border-emerald-500/20 bg-emerald-500/5 dark:bg-emerald-500/10' 
            : 'border-pink-500/30 bg-gradient-to-r from-pink-500/5 to-purple-500/5'
        }`}
      >
        <div className="flex flex-col text-left">
          <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500 dark:text-slate-400 font-mono">Daily Quest</span>
          <span className="font-outfit font-bold text-sm text-slate-800 dark:text-pink-100">
            {dailyChallengeCompleted ? 'Today\'s Challenge Completed ✅' : 'Today\'s Challenge Available 🚀'}
          </span>
          <span className="text-[10px] text-slate-400 font-medium">
            {dailyChallengeCompleted ? '+50 XP claimed successfully!' : 'Play now to secure your 12h streak!'}
          </span>
        </div>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
          dailyChallengeCompleted ? 'bg-emerald-500/20 text-emerald-500' : 'bg-pink-500/20 text-pink-500 animate-bounce'
        }`}>
          {dailyChallengeCompleted ? <FaCheckCircle /> : <FaStar />}
        </div>
      </GlassCard>

      {/* Chapters Board */}
      <div className="flex flex-col gap-3">
        <h3 className="font-outfit font-extrabold text-lg text-left text-slate-800 dark:text-pink-100 pl-1">
          Adventure Chapters
        </h3>
        
        <div className="flex flex-col gap-3">
          {LEVEL_INFO.map((lvl) => {
            const isUnlocked = unlockedLevels.includes(lvl.id);
            const isCompleted = currentLevel > lvl.id;
            const isCurrent = currentLevel === lvl.id;
            
            return (
              <GlassCard
                key={lvl.id}
                delay={0.25 + lvl.id * 0.05}
                onClick={isUnlocked ? () => handleLevelClick(lvl.id) : undefined}
                hover={isUnlocked}
                className={`p-4 flex items-center justify-between border transition-all duration-300 ${
                  isCompleted 
                    ? 'border-emerald-500/20 bg-emerald-500/5 dark:bg-emerald-500/5 opacity-80' 
                    : isCurrent 
                    ? 'border-pink-500/40 bg-pink-500/5 dark:bg-pink-500/10 shadow-[0_0_15px_rgba(244,63,94,0.15)] ring-1 ring-pink-500/20' 
                    : isUnlocked 
                    ? 'border-white/20' 
                    : 'border-slate-300/30 dark:border-white/5 opacity-55'
                }`}
              >
                <div className="flex items-center gap-4 text-left">
                  {/* Circle number */}
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-outfit font-black text-sm border ${
                    isCompleted 
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-500' 
                      : isCurrent 
                      ? 'bg-gradient-to-tr from-pink-500 to-purple-600 text-white border-none glow-pink' 
                      : isUnlocked 
                      ? 'bg-slate-200/50 dark:bg-white/5 border-slate-300 dark:border-white/10 text-slate-600 dark:text-pink-200' 
                      : 'bg-slate-200/20 dark:bg-white/5 border-transparent text-slate-400 dark:text-slate-600'
                  }`}>
                    {lvl.id}
                  </div>

                  <div className="flex flex-col">
                    <span className={`font-outfit font-bold text-sm ${
                      isUnlocked ? 'text-slate-800 dark:text-pink-100' : 'text-slate-400 dark:text-slate-500 font-normal'
                    }`}>
                      {lvl.title}
                    </span>
                    <span className="text-[10px] text-slate-400 dark:text-slate-400 font-medium">
                      {lvl.desc}
                    </span>
                  </div>
                </div>

                {/* State Icon */}
                <div className="flex items-center gap-2">
                  {isCompleted ? (
                    <FaCheckCircle className="text-emerald-500 w-5 h-5" />
                  ) : isCurrent ? (
                    <span className="text-[10px] font-bold text-pink-500 uppercase tracking-widest font-mono animate-pulse">
                      Active
                    </span>
                  ) : isUnlocked ? (
                    <FaLockOpen className="text-slate-400 dark:text-pink-300/40 w-4 h-4" />
                  ) : (
                    <FaLock className="text-slate-400 dark:text-slate-600 w-4 h-4" />
                  )}
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
