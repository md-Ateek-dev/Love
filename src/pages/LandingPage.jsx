import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { IoPlay, IoMusicalNotes, IoMusicalNotesOutline } from 'react-icons/io5';
import { HiOutlineSun, HiOutlineMoon } from 'react-icons/hi2';
import logoImg from '../assets/landing_logo.png';
import GlassCard from '../components/GlassCard';

export const LandingPage = () => {
  const { xp, currentLevel, settings, updateSetting, unlockAchievement } = useGame();
  const navigate = useNavigate();

  const handleStart = () => {
    navigate('/dashboard');
  };

  const handleMusicToggle = () => {
    updateSetting('musicEnabled', !settings.musicEnabled);
    unlockAchievement('music_lover');
  };

  const handleThemeToggle = () => {
    const nextTheme = settings.theme === 'dark' ? 'light' : 'dark';
    updateSetting('theme', nextTheme);
    if (nextTheme === 'dark') {
      unlockAchievement('night_player');
    }
  };

  return (
    <div className="min-h-[85vh] flex flex-col justify-between items-center text-center py-6 px-4 select-none">
      {/* Spacer/Header Container */}
      <div />

      {/* Hero Section */}
      <div className="flex flex-col items-center gap-6 my-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotate: -15 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: 'spring', damping: 15, stiffness: 100, delay: 0.2 }}
          className="relative w-48 h-48 md:w-56 md:h-56 filter drop-shadow-[0_0_30px_rgba(244,63,94,0.3)]"
        >
          {/* Neon Glow Circle Background */}
          <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-pink-500/20 via-purple-500/20 to-blue-500/20 blur-xl animate-pulse-slow" />
          <img
            src={logoImg}
            alt="Love Quest Neon Heart"
            className="w-full h-full object-contain animate-float relative z-10"
          />
        </motion.div>

        {/* Title and Tagline */}
        <div className="flex flex-col gap-2">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="font-outfit font-black text-5xl tracking-tight leading-none bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 bg-clip-text text-transparent"
          >
            Love Quest ❤️
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-slate-500 dark:text-pink-100/70 text-sm max-w-xs font-medium tracking-wide mx-auto"
          >
            The interactive romantic adventure game for the ultimate couple's journey.
          </motion.p>
        </div>

        {/* Start Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', damping: 12, stiffness: 120, delay: 0.7 }}
          className="mt-4"
        >
          <button
            onClick={handleStart}
            className="group relative flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-outfit font-extrabold text-lg py-4 px-10 rounded-full shadow-[0_10px_30px_rgba(244,63,94,0.35)] active:scale-95 transition-all duration-300 animate-pulse-glow border border-white/20 cursor-pointer"
          >
            <IoPlay className="w-5 h-5 text-white transition-transform group-hover:translate-x-1" />
            <span>{xp > 0 ? 'Continue Quest' : 'Start Adventure'}</span>
          </button>
        </motion.div>
      </div>

      {/* Footer controls card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="w-full max-w-sm mt-auto"
      >
        <GlassCard hover={false} className="p-4 flex items-center justify-between">
          <div className="flex flex-col text-left">
            <span className="text-xs font-bold text-slate-800 dark:text-pink-100 font-outfit">Quick Settings</span>
            <span className="text-[10px] text-slate-400 dark:text-slate-400 font-medium">Ready for your adventure?</span>
          </div>

          <div className="flex gap-2">
            {/* Music Button */}
            <button
              onClick={handleMusicToggle}
              className={`p-2.5 rounded-2xl flex items-center justify-center border transition-all cursor-pointer ${
                settings.musicEnabled 
                  ? 'bg-pink-500/10 dark:bg-pink-500/20 border-pink-500/30 text-pink-500' 
                  : 'bg-slate-200/50 dark:bg-white/5 border-slate-300 dark:border-white/10 text-slate-500'
              }`}
            >
              {settings.musicEnabled ? (
                <IoMusicalNotes className="w-5 h-5 animate-spin" style={{ animationDuration: '3s' }} />
              ) : (
                <IoMusicalNotesOutline className="w-5 h-5" />
              )}
            </button>

            {/* Dark Mode Button */}
            <button
              onClick={handleThemeToggle}
              className="p-2.5 rounded-2xl flex items-center justify-center bg-slate-200/50 dark:bg-white/5 border border-slate-300 dark:border-white/10 text-slate-600 dark:text-pink-100 transition-all cursor-pointer"
            >
              {settings.theme === 'dark' ? (
                <HiOutlineSun className="w-5 h-5 text-amber-400" />
              ) : (
                <HiOutlineMoon className="w-5 h-5 text-purple-600" />
              )}
            </button>
          </div>
        </GlassCard>

        {/* Current status display (if they have XP) */}
        {xp > 0 && (
          <div className="mt-3 text-[10px] font-bold text-slate-400 dark:text-slate-400 uppercase tracking-widest font-mono">
            Current Progress: Level {currentLevel} • {xp} XP
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default LandingPage;
