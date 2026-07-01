import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { FaFire } from 'react-icons/fa';
import { HiOutlineSun, HiOutlineMoon } from 'react-icons/hi2';
import { IoMusicalNotes, IoMusicalNotesOutline } from 'react-icons/io5';

export const Navbar = () => {
  const { xp, currentLevel, dailyStreak, settings, updateSetting, getRank, unlockAchievement } = useGame();
  const location = useLocation();

  // Don't show header on the landing page for a cleaner gaming entry
  if (location.pathname === '/') return null;

  const rank = getRank();

  const handleThemeToggle = () => {
    const nextTheme = settings.theme === 'dark' ? 'light' : 'dark';
    updateSetting('theme', nextTheme);
    if (nextTheme === 'dark') {
      unlockAchievement('night_player');
    }
  };

  const handleMusicToggle = () => {
    updateSetting('musicEnabled', !settings.musicEnabled);
    unlockAchievement('music_lover');
  };

  return (
    <header className="sticky top-0 z-40 w-full px-4 py-3 glass-panel border-b border-white/10 select-none">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/dashboard" className="flex items-center gap-1.5 active:scale-95 transition-transform">
          <span className="text-xl heart-beat">❤️</span>
          <span className="font-outfit font-extrabold text-lg bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 bg-clip-text text-transparent">
            Love Quest
          </span>
        </Link>

        {/* User Stats Summary */}
        <div className="flex items-center gap-4">
          {/* Streak */}
          {dailyStreak > 0 && (
            <Link to="/daily" className="flex items-center gap-1 bg-amber-500/10 dark:bg-amber-500/20 text-amber-500 px-2.5 py-1 rounded-full border border-amber-500/20 text-xs font-semibold hover:bg-amber-500/25 transition-colors">
              <FaFire className="animate-pulse" />
              <span>{dailyStreak} Day{dailyStreak > 1 ? 's' : ''}</span>
            </Link>
          )}

          {/* Level Info */}
          <div className="flex flex-col items-end text-xs">
            <span className="font-outfit font-bold text-slate-800 dark:text-pink-200">
              Lvl {currentLevel}
            </span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold font-mono">
              {xp} XP ({rank.name})
            </span>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 border-l border-white/10 pl-3">
            {/* Music control */}
            <button
              onClick={handleMusicToggle}
              className="p-2 rounded-xl text-slate-600 dark:text-pink-200 hover:bg-white/10 active:scale-95 transition-all cursor-pointer"
              title="Toggle Music"
            >
              {settings.musicEnabled ? (
                <IoMusicalNotes className="w-5 h-5 text-pink-500 animate-spin" style={{ animationDuration: '3s' }} />
              ) : (
                <IoMusicalNotesOutline className="w-5 h-5" />
              )}
            </button>

            {/* Dark Mode Control */}
            <button
              onClick={handleThemeToggle}
              className="p-2 rounded-xl text-slate-600 dark:text-pink-200 hover:bg-white/10 active:scale-95 transition-all cursor-pointer"
              title="Toggle Theme"
            >
              {settings.theme === 'dark' ? (
                <HiOutlineSun className="w-5 h-5 text-amber-400" />
              ) : (
                <HiOutlineMoon className="w-5 h-5 text-purple-600" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
