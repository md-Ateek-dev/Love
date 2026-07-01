import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { IoChevronBack } from 'react-icons/io5';

// Import level components
import Level1 from './levels/Level1';
import Level2 from './levels/Level2';
import Level3 from './levels/Level3';
import Level4 from './levels/Level4';
import Level5 from './levels/Level5';
import Level6 from './levels/Level6';
import Level7 from './levels/Level7';
import Level8 from './levels/Level8';
import Level9 from './levels/Level9';
import Level10 from './levels/Level10';

const LEVEL_COMPONENTS = {
  1: Level1,
  2: Level2,
  3: Level3,
  4: Level4,
  5: Level5,
  6: Level6,
  7: Level7,
  8: Level8,
  9: Level9,
  10: Level10,
};

const LEVEL_TITLES = {
  1: 'Chapter 1: The Gatekeeper',
  2: 'Chapter 2: Sweet Compatibility',
  3: 'Chapter 3: Scattered Memories',
  4: 'Chapter 4: Sparks of affection',
  5: 'Chapter 5: Shared Harmony',
  6: 'Chapter 6: Secret Language',
  7: 'Chapter 7: The Cryptic Message',
  8: 'Chapter 8: Thread of Fate',
  9: 'Chapter 9: The Enigma',
  10: 'Chapter 10: Everlasting Promise',
};

export const GameLevels = () => {
  const { levelId } = useParams();
  const navigate = useNavigate();
  const { unlockedLevels, showToast } = useGame();

  const currentLvlId = parseInt(levelId, 10);
  const LevelComponent = LEVEL_COMPONENTS[currentLvlId];

  useEffect(() => {
    // Safety check: is the level valid and unlocked?
    if (isNaN(currentLvlId) || currentLvlId < 1 || currentLvlId > 10) {
      navigate('/dashboard');
      return;
    }

    if (!unlockedLevels.includes(currentLvlId)) {
      showToast('🔒 Complete previous chapters to unlock this level!', 'info');
      navigate('/dashboard');
    }
  }, [currentLvlId, unlockedLevels, navigate]);

  if (!LevelComponent) return null;

  return (
    <div className="flex flex-col gap-4 text-left select-none pb-6">
      {/* Level Navigation Header */}
      <div className="flex items-center justify-between border-b border-slate-200/50 dark:border-white/10 pb-3">
        <Link 
          to="/dashboard"
          className="flex items-center gap-1 text-slate-500 hover:text-pink-500 font-outfit font-semibold text-sm active:scale-95 transition-all"
        >
          <IoChevronBack className="w-4 h-4" />
          <span>Dashboard</span>
        </Link>
        <span className="font-mono text-xs font-bold text-slate-400 dark:text-slate-400">
          Chapter {currentLvlId} / 10
        </span>
      </div>

      {/* Chapter Title Banner */}
      <div className="flex flex-col">
        <h2 className="font-outfit font-black text-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 bg-clip-text text-transparent leading-snug">
          {LEVEL_TITLES[currentLvlId]}
        </h2>
      </div>

      {/* Render active level component */}
      <div className="mt-2 flex-1">
        <LevelComponent />
      </div>
    </div>
  );
};

export default GameLevels;
