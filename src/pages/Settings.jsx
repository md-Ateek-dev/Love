import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import GlassCard from '../components/GlassCard';
import { IoVolumeHigh, IoVolumeMute, IoInformationCircleOutline, IoShieldCheckmarkOutline, IoTrashOutline } from 'react-icons/io5';

export const Settings = () => {
  const { settings, updateSetting, resetProgress, unlockAchievement } = useGame();
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleMusicVolumeChange = (e) => {
    const vol = parseFloat(e.target.value);
    updateSetting('volume', vol);
    unlockAchievement('music_lover');
  };

  const handleTrackChange = (trackName) => {
    updateSetting('currentTrack', trackName);
    unlockAchievement('music_lover');
  };

  const handleThemeChange = (e) => {
    const isDark = e.target.checked;
    const nextTheme = isDark ? 'dark' : 'light';
    updateSetting('theme', nextTheme);
    if (nextTheme === 'dark') {
      unlockAchievement('night_player');
    }
  };

  const handleNotificationChange = (e) => {
    updateSetting('notificationsEnabled', e.target.checked);
  };

  const handleLanguageChange = (e) => {
    updateSetting('language', e.target.value);
  };

  const handleResetClick = () => {
    resetProgress();
    setShowResetConfirm(false);
  };

  return (
    <div className="flex flex-col gap-5 text-left select-none pb-6">
      {/* Title */}
      <h3 className="font-outfit font-extrabold text-lg text-slate-800 dark:text-pink-100 pl-1">
        Settings Console
      </h3>

      {/* Theme and Notifications Section */}
      <GlassCard delay={0.05} hover={false} className="p-5 flex flex-col gap-4">
        {/* Dark Mode toggle */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col text-left">
            <span className="font-outfit font-bold text-sm text-slate-800 dark:text-pink-100">Dark Mode</span>
            <span className="text-[10px] text-slate-400 dark:text-slate-500">Toggle dark visual aesthetics</span>
          </div>
          <label className="relative inline-flex items-center cursor-pointer select-none">
            <input 
              type="checkbox" 
              checked={settings.theme === 'dark'} 
              onChange={handleThemeChange} 
              className="sr-only peer cursor-pointer"
            />
            <div className="w-11 h-6 bg-slate-300 dark:bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pink-500 cursor-pointer"></div>
          </label>
        </div>

        {/* Notifications toggle */}
        <div className="flex items-center justify-between border-t border-slate-200/50 dark:border-white/5 pt-4">
          <div className="flex flex-col text-left">
            <span className="font-outfit font-bold text-sm text-slate-800 dark:text-pink-100">Toast Notifications</span>
            <span className="text-[10px] text-slate-400 dark:text-slate-500">Receive instant XP and Badge notifications</span>
          </div>
          <label className="relative inline-flex items-center cursor-pointer select-none">
            <input 
              type="checkbox" 
              checked={settings.notificationsEnabled} 
              onChange={handleNotificationChange} 
              className="sr-only peer cursor-pointer"
            />
            <div className="w-11 h-6 bg-slate-300 dark:bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pink-500 cursor-pointer"></div>
          </label>
        </div>

        {/* Language selector */}
        <div className="flex items-center justify-between border-t border-slate-200/50 dark:border-white/5 pt-4">
          <div className="flex flex-col text-left">
            <span className="font-outfit font-bold text-sm text-slate-800 dark:text-pink-100">Language</span>
            <span className="text-[10px] text-slate-400 dark:text-slate-500">Change interface translations</span>
          </div>
          <select 
            value={settings.language} 
            onChange={handleLanguageChange}
            className="py-1.5 px-3 rounded-xl border border-slate-300 dark:border-white/10 bg-white/30 dark:bg-black/20 text-slate-800 dark:text-pink-100 font-outfit text-xs font-semibold focus:outline-none"
          >
            <option value="en">English</option>
            <option value="es">Español</option>
            <option value="fr">Français</option>
          </select>
        </div>
      </GlassCard>

      {/* Audio Deck Section */}
      <GlassCard delay={0.1} hover={false} className="p-5 flex flex-col gap-4">
        {/* Toggle play state */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col text-left">
            <span className="font-outfit font-bold text-sm text-slate-800 dark:text-pink-100">Background Music</span>
            <span className="text-[10px] text-slate-400 dark:text-slate-500">Play background soundtracks</span>
          </div>
          <label className="relative inline-flex items-center cursor-pointer select-none">
            <input 
              type="checkbox" 
              checked={settings.musicEnabled} 
              onChange={(e) => updateSetting('musicEnabled', e.target.checked)} 
              className="sr-only peer cursor-pointer"
            />
            <div className="w-11 h-6 bg-slate-300 dark:bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pink-500 cursor-pointer"></div>
          </label>
        </div>

        {/* Volume slider */}
        {settings.musicEnabled && (
          <div className="flex flex-col gap-2 border-t border-slate-200/50 dark:border-white/5 pt-4">
            <div className="flex items-center justify-between text-xs font-bold font-outfit text-slate-800 dark:text-pink-100">
              <span className="flex items-center gap-1">
                {settings.volume === 0 ? <IoVolumeMute /> : <IoVolumeHigh />}
                <span>Volume</span>
              </span>
              <span>{Math.round(settings.volume * 100)}%</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.05"
              value={settings.volume} 
              onChange={handleMusicVolumeChange}
              className="w-full h-1.5 bg-slate-200 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-pink-500"
            />
          </div>
        )}

        {/* Track list select */}
        {settings.musicEnabled && (
          <div className="flex flex-col gap-2 border-t border-slate-200/50 dark:border-white/5 pt-4">
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase font-mono tracking-wider">Select Soundtrack:</span>
            <div className="grid grid-cols-2 gap-2">
              {['lofi', 'piano', 'rain', 'nature'].map((track) => {
                const isActive = settings.currentTrack === track;
                return (
                  <button
                    key={track}
                    onClick={() => handleTrackChange(track)}
                    className={`py-2 rounded-xl text-xs font-bold font-outfit capitalize border transition-all cursor-pointer ${
                      isActive 
                        ? 'bg-pink-500/10 border-pink-500/30 text-pink-500' 
                        : 'bg-white/20 dark:bg-white/5 border-slate-200 dark:border-white/5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10'
                    }`}
                  >
                    {track}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </GlassCard>

      {/* Info & Legal Section */}
      <GlassCard delay={0.15} hover={false} className="p-5 flex flex-col gap-4 text-xs font-medium text-slate-500 dark:text-pink-100/70">
        <div className="flex items-start gap-2.5">
          <IoInformationCircleOutline className="w-5 h-5 text-pink-500 shrink-0" />
          <div className="flex flex-col gap-0.5">
            <span className="font-bold text-slate-800 dark:text-pink-100">About Love Quest</span>
            <p className="leading-relaxed">
              Love Quest is a premium interactive journey designed to celebrate partners, test alignment, and record shared memories. Version 1.0.0.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2.5 border-t border-slate-200/50 dark:border-white/5 pt-4">
          <IoShieldCheckmarkOutline className="w-5 h-5 text-purple-500 shrink-0" />
          <div className="flex flex-col gap-0.5">
            <span className="font-bold text-slate-800 dark:text-pink-100">Privacy Safeguard</span>
            <p className="leading-relaxed">
              Your game metrics, stats, and achievements are saved locally inside your browser storage. No data is sent to external servers.
            </p>
          </div>
        </div>
      </GlassCard>

      {/* Reset Progress Section */}
      <GlassCard delay={0.2} hover={false} className="p-4 border-rose-500/10 bg-rose-500/5">
        {showResetConfirm ? (
          <div className="flex flex-col gap-3 items-center text-center py-2 animate-fade-in">
            <span className="text-3xl">⚠️</span>
            <h4 className="font-outfit font-black text-sm text-rose-500">Confirm Progress Reset?</h4>
            <p className="text-[10px] text-slate-400 dark:text-slate-500">
              This deletes your XP, rank, levels unlocked, and achievements forever. This action is irreversible.
            </p>
            <div className="flex gap-2 w-full mt-1">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="flex-1 py-2 bg-slate-200 dark:bg-white/5 border border-slate-300 dark:border-white/10 rounded-xl text-xs font-bold font-outfit text-slate-600 dark:text-pink-100 active:scale-95 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleResetClick}
                className="flex-1 py-2 bg-rose-600 text-white rounded-xl text-xs font-bold font-outfit hover:bg-rose-700 active:scale-95 cursor-pointer"
              >
                Yes, Reset All
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <div className="flex flex-col text-left">
              <span className="font-outfit font-bold text-sm text-rose-600">Danger Zone</span>
              <span className="text-[10px] text-slate-400 dark:text-slate-500">Erase all game progression</span>
            </div>
            <button
              onClick={() => setShowResetConfirm(true)}
              className="py-2 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-outfit font-bold text-xs flex items-center gap-1.5 active:scale-95 transition-all cursor-pointer shadow-md"
            >
              <IoTrashOutline className="w-3.5 h-3.5" />
              <span>Reset Game</span>
            </button>
          </div>
        )}
      </GlassCard>
    </div>
  );
};

export default Settings;
