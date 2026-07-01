import React, { createContext, useContext, useState, useEffect } from 'react';

const GameContext = createContext();

const ACHIEVEMENT_LIST = [
  { id: 'first_step', name: '❤️ First Step', desc: 'Completed Level 1', xpReward: 50 },
  { id: 'smart_girl', name: '🧠 Smart Girl', desc: 'Solved Level 2 Quiz', xpReward: 50 },
  { id: 'speed_queen', name: '⚡ Speed Queen', desc: 'Completed a timed level in under 60 seconds', xpReward: 50 },
  { id: 'daily_hero', name: '🔥 Daily Hero', desc: 'Completed today\'s challenge', xpReward: 50 },
  { id: 'love_explorer', name: '💖 Love Explorer', desc: 'Unlocked Level 5', xpReward: 50 },
  { id: 'love_champion', name: '👑 Love Champion', desc: 'Completed all 10 levels', xpReward: 100 },
  { id: 'perfect_quiz', name: '🎯 Perfect Quiz', desc: 'Got all quiz questions correct', xpReward: 50 },
  { id: 'puzzle_master', name: '🧩 Puzzle Master', desc: 'Completed the image puzzle', xpReward: 50 },
  { id: 'music_lover', name: '🎵 Music Lover', desc: 'Toggled or adjusted background music', xpReward: 10 },
  { id: 'night_player', name: '🌙 Night Player', desc: 'Activated Dark Mode', xpReward: 10 },
];

const DEFAULT_SETTINGS = {
  theme: 'dark',
  musicEnabled: true,
  currentTrack: 'lofi',
  volume: 0.5,
  sfxEnabled: true,
  notificationsEnabled: true,
  language: 'en',
};

const DEFAULT_STATS = {
  totalXp: 0,
  gamesPlayed: 0,
  levelsCompleted: 0,
  timePlayed: 0,
  bestScore: 0,
  clicksCount: 0,
  wrongAnswers: 0,
  hintsUsed: 0,
};

export const GameProvider = ({ children }) => {
  // Load initial states from LocalStorage or default
  const [xp, setXp] = useState(() => {
    const saved = localStorage.getItem('love_quest_xp');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [currentLevel, setCurrentLevel] = useState(() => {
    const saved = localStorage.getItem('love_quest_level');
    return saved ? parseInt(saved, 10) : 1;
  });

  const [unlockedLevels, setUnlockedLevels] = useState(() => {
    const saved = localStorage.getItem('love_quest_unlocked_levels');
    return saved ? JSON.parse(saved) : [1];
  });

  const [achievements, setAchievements] = useState(() => {
    const saved = localStorage.getItem('love_quest_achievements');
    return saved ? JSON.parse(saved) : [];
  });

  const [dailyStreak, setDailyStreak] = useState(() => {
    const saved = localStorage.getItem('love_quest_streak');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [lastActiveDate, setLastActiveDate] = useState(() => {
    return localStorage.getItem('love_quest_last_active') || '';
  });

  const [dailyChallengeCompleted, setDailyChallengeCompleted] = useState(() => {
    const saved = localStorage.getItem('love_quest_daily_completed');
    const lastChallengeDate = localStorage.getItem('love_quest_daily_date') || '';
    const today = new Date().toISOString().split('T')[0];
    return saved === 'true' && lastChallengeDate === today;
  });

  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('love_quest_settings');
    return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
  });

  const [stats, setStats] = useState(() => {
    const saved = localStorage.getItem('love_quest_stats');
    return saved ? { ...DEFAULT_STATS, ...JSON.parse(saved) } : DEFAULT_STATS;
  });

  const [startDate] = useState(() => {
    let saved = localStorage.getItem('love_quest_start_date');
    if (!saved) {
      saved = new Date().toISOString();
      localStorage.setItem('love_quest_start_date', saved);
    }
    return saved;
  });

  const [toast, setToast] = useState(null);

  // Sync state to local storage when changed
  useEffect(() => {
    localStorage.setItem('love_quest_xp', xp.toString());
  }, [xp]);

  useEffect(() => {
    localStorage.setItem('love_quest_level', currentLevel.toString());
  }, [currentLevel]);

  useEffect(() => {
    localStorage.setItem('love_quest_unlocked_levels', JSON.stringify(unlockedLevels));
  }, [unlockedLevels]);

  useEffect(() => {
    localStorage.setItem('love_quest_achievements', JSON.stringify(achievements));
  }, [achievements]);

  useEffect(() => {
    localStorage.setItem('love_quest_streak', dailyStreak.toString());
  }, [dailyStreak]);

  useEffect(() => {
    localStorage.setItem('love_quest_last_active', lastActiveDate);
  }, [lastActiveDate]);

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    localStorage.setItem('love_quest_daily_completed', dailyChallengeCompleted ? 'true' : 'false');
    localStorage.setItem('love_quest_daily_date', today);
  }, [dailyChallengeCompleted]);

  useEffect(() => {
    localStorage.setItem('love_quest_settings', JSON.stringify(settings));
    // Apply dark mode class to html element
    if (settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('love_quest_stats', JSON.stringify(stats));
  }, [stats]);

  // Track page view and calculate/verify active streaks
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    if (lastActiveDate !== today) {
      if (lastActiveDate) {
        const lastDate = new Date(lastActiveDate);
        const currentDate = new Date(today);
        const diffTime = Math.abs(currentDate - lastDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
          // Streak continues
          setDailyStreak(prev => prev + 1);
        } else if (diffDays > 1) {
          // Streak broken, reset to 1
          setDailyStreak(1);
        }
      } else {
        // First ever login
        setDailyStreak(1);
      }
      setLastActiveDate(today);
    }
  }, [lastActiveDate]);

  // Toast helper
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Rank calculation based on XP
  const getRank = () => {
    if (xp >= 1200) return { name: 'Legend', icon: '👑', color: 'from-amber-400 to-yellow-600' };
    if (xp >= 800) return { name: 'Love Master', icon: '🔮', color: 'from-purple-500 to-indigo-700' };
    if (xp >= 500) return { name: 'Love Hero', icon: '❤️', color: 'from-pink-500 to-rose-600' };
    if (xp >= 300) return { name: 'Heart Hunter', icon: '🏹', color: 'from-cyan-400 to-blue-600' };
    if (xp >= 100) return { name: 'Sweet Friend', icon: '🌸', color: 'from-emerald-400 to-teal-600' };
    return { name: 'New Explorer', icon: '🌱', color: 'from-slate-400 to-slate-600' };
  };

  // State action functions
  const gainXP = (amount) => {
    setXp(prev => {
      const nextXp = Math.max(0, prev + amount);
      showToast(`${amount > 0 ? '+' : ''}${amount} XP!`, amount > 0 ? 'xp-up' : 'xp-down');
      // Update statistics total XP earned if positive
      if (amount > 0) {
        setStats(s => ({ ...s, totalXp: s.totalXp + amount }));
      }
      return nextXp;
    });
  };

  const triggerHint = () => {
    gainXP(-5);
    setStats(s => ({ ...s, hintsUsed: s.hintsUsed + 1 }));
  };

  const wrongAnswer = () => {
    gainXP(-2);
    setStats(s => ({ ...s, wrongAnswers: s.wrongAnswers + 1 }));
  };

  const unlockLevel = (levelNum) => {
    if (!unlockedLevels.includes(levelNum)) {
      setUnlockedLevels(prev => [...prev, levelNum]);
      showToast(`Level ${levelNum} Unlocked! 🚀`, 'info');
      // If we unlock level 5, give achievement
      if (levelNum === 5) {
        unlockAchievement('love_explorer');
      }
    }
    if (levelNum > currentLevel) {
      setCurrentLevel(levelNum);
      setStats(s => ({ ...s, levelsCompleted: Math.max(s.levelsCompleted, levelNum - 1) }));
    }
  };

  const unlockAchievement = (id) => {
    if (!achievements.includes(id)) {
      const ach = ACHIEVEMENT_LIST.find(a => a.id === id);
      if (ach) {
        setAchievements(prev => [...prev, id]);
        gainXP(ach.xpReward);
        showToast(`Badge Unlocked: ${ach.name}! 🎉`, 'achievement');
        
        // Check check if we have unlocked all achievements for love_champion
        const allMainAchievements = ACHIEVEMENT_LIST.filter(a => a.id !== 'love_champion').map(a => a.id);
        const unlockedOthers = allMainAchievements.every(aId => aId === id || achievements.includes(aId));
        if (unlockedOthers && id !== 'love_champion') {
          setTimeout(() => {
            unlockAchievement('love_champion');
          }, 1500);
        }
      }
    }
  };

  const completeDailyChallenge = () => {
    if (!dailyChallengeCompleted) {
      setDailyChallengeCompleted(true);
      gainXP(50);
      unlockAchievement('daily_hero');
      showToast('Daily Challenge Completed! +50 XP 🌟', 'success');
    }
  };

  const updateSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const incrementStat = (key, amount = 1) => {
    setStats(prev => ({ ...prev, [key]: prev[key] + amount }));
  };

  const resetProgress = () => {
    setXp(0);
    setCurrentLevel(1);
    setUnlockedLevels([1]);
    setAchievements([]);
    setDailyStreak(1);
    setDailyChallengeCompleted(false);
    setSettings(DEFAULT_SETTINGS);
    setStats(DEFAULT_STATS);
    localStorage.clear();
    showToast('Adventure Reset! 💫', 'info');
  };

  return (
    <GameContext.Provider value={{
      xp,
      currentLevel,
      unlockedLevels,
      achievements,
      dailyStreak,
      dailyChallengeCompleted,
      settings,
      stats,
      startDate,
      toast,
      showToast,
      getRank,
      gainXP,
      triggerHint,
      wrongAnswer,
      unlockLevel,
      unlockAchievement,
      completeDailyChallenge,
      updateSetting,
      incrementStat,
      resetProgress,
      achievementList: ACHIEVEMENT_LIST
    }}>
      {children}
      {toast && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 pointer-events-none flex flex-col items-center">
          <div className={`px-5 py-3 rounded-full text-white font-outfit font-semibold text-sm shadow-lg flex items-center gap-2 border glass-panel transition-all duration-300 transform translate-y-0 scale-100 ${
            toast.type === 'achievement' ? 'bg-pink-600 border-pink-400 animate-bounce' :
            toast.type === 'xp-up' ? 'bg-emerald-600 border-emerald-400' :
            toast.type === 'xp-down' ? 'bg-rose-700 border-rose-500' :
            toast.type === 'info' ? 'bg-purple-600 border-purple-400' : 'bg-slate-800 border-slate-700'
          }`}>
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);
