import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../../context/GameContext';
import GlassCard from '../../components/GlassCard';
import confetti from 'canvas-confetti';
import { IoChevronForwardCircle, IoArrowUp, IoArrowDown, IoArrowBack, IoArrowForward } from 'react-icons/io5';

// Maze structure: 1 = Wall, 0 = Path, S = Start (1,1), E = End (5,5)
const MAZE_GRID = [
  [1, 1, 1, 1, 1, 1, 1],
  [1, 0, 0, 0, 0, 0, 1], // S is at (1,1)
  [1, 1, 1, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 1, 1, 1],
  [1, 0, 0, 0, 0, 0, 1], // E is at (5,5)
  [1, 1, 1, 1, 1, 1, 1]
];

export const Level8 = () => {
  const { gainXP, unlockLevel } = useGame();
  const navigate = useNavigate();

  const [playerPos, setPlayerPos] = useState({ r: 1, c: 1 });
  const [isSuccess, setIsSuccess] = useState(false);

  const goalPos = { r: 5, c: 5 };

  const movePlayer = (dr, dc) => {
    if (isSuccess) return;

    setPlayerPos(prev => {
      const nextR = prev.r + dr;
      const nextC = prev.c + dc;

      // Boundary check
      if (nextR < 0 || nextR >= MAZE_GRID.length || nextC < 0 || nextC >= MAZE_GRID[0].length) {
        return prev;
      }

      // Collision check with wall
      if (MAZE_GRID[nextR][nextC] === 1) {
        return prev;
      }

      // Check success
      if (nextR === goalPos.r && nextC === goalPos.c) {
        setIsSuccess(true);
        gainXP(20);
        unlockLevel(9);

        confetti({
          particleCount: 100,
          spread: 60,
          origin: { y: 0.6 }
        });
      }

      return { r: nextR, c: nextC };
    });
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['ArrowUp', 'KeyW'].includes(e.code)) {
        e.preventDefault();
        movePlayer(-1, 0);
      } else if (['ArrowDown', 'KeyS'].includes(e.code)) {
        e.preventDefault();
        movePlayer(1, 0);
      } else if (['ArrowLeft', 'KeyA'].includes(e.code)) {
        e.preventDefault();
        movePlayer(0, -1);
      } else if (['ArrowRight', 'KeyD'].includes(e.code)) {
        e.preventDefault();
        movePlayer(0, 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isSuccess]);

  return (
    <div className="flex flex-col gap-4 text-center mt-2">
      <GlassCard hover={false} className="p-5 select-none">
        <p className="text-xs text-slate-500 dark:text-pink-100/70 mb-4 text-left leading-relaxed">
          Navigate through the maze path using your keyboard arrow keys or the on-screen controller pad. Reunite the heart with its partner!
        </p>

        {/* Maze Grid Display */}
        <div className="relative w-[230px] h-[230px] mx-auto grid grid-cols-7 gap-1 rounded-2xl overflow-hidden bg-slate-300/40 dark:bg-black/30 p-1.5 border border-white/10 select-none">
          {MAZE_GRID.map((row, rIdx) => 
            row.map((cell, cIdx) => {
              const isPlayer = playerPos.r === rIdx && playerPos.c === cIdx;
              const isGoal = goalPos.r === rIdx && goalPos.c === cIdx;
              const isWall = cell === 1;

              return (
                <div
                  key={`${rIdx}-${cIdx}`}
                  className={`w-full h-full rounded flex items-center justify-center text-sm transition-all duration-200 select-none ${
                    isWall 
                      ? 'bg-slate-700/60 dark:bg-indigo-950/60 border border-white/5' 
                      : 'bg-white/5'
                  }`}
                >
                  {isPlayer && (
                    <span className="text-base heart-beat select-none">❤️</span>
                  )}
                  {isGoal && !isPlayer && (
                    <span className="text-base animate-pulse select-none">💞</span>
                  )}
                </div>
              );
            })
          )}

          {/* Goal Completed Banner */}
          {isSuccess && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex flex-col items-center justify-center text-white z-20 animate-fade-in rounded-2xl select-none">
              <span className="text-3xl animate-bounce">💞</span>
              <h4 className="font-outfit font-black text-sm text-pink-400 mt-2">
                Hearts Reunited!
              </h4>
              <p className="text-[10px] text-slate-300 mt-0.5">
                Path completed successfully! +20 XP.
              </p>
            </div>
          )}
        </div>

        {/* Mobile Control Pad */}
        {!isSuccess && (
          <div className="flex flex-col items-center gap-1.5 mt-5">
            {/* Up Button */}
            <button
              onClick={() => movePlayer(-1, 0)}
              className="w-12 h-10 rounded-2xl bg-white/20 dark:bg-white/5 border border-slate-300 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-pink-100 hover:bg-slate-200 dark:hover:bg-white/10 active:scale-90 cursor-pointer"
            >
              <IoArrowUp className="w-5 h-5" />
            </button>
            {/* Left, Down, Right row */}
            <div className="flex gap-2">
              <button
                onClick={() => movePlayer(0, -1)}
                className="w-12 h-10 rounded-2xl bg-white/20 dark:bg-white/5 border border-slate-300 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-pink-100 hover:bg-slate-200 dark:hover:bg-white/10 active:scale-90 cursor-pointer"
              >
                <IoArrowBack className="w-5 h-5" />
              </button>
              <button
                onClick={() => movePlayer(1, 0)}
                className="w-12 h-10 rounded-2xl bg-white/20 dark:bg-white/5 border border-slate-300 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-pink-100 hover:bg-slate-200 dark:hover:bg-white/10 active:scale-90 cursor-pointer"
              >
                <IoArrowDown className="w-5 h-5" />
              </button>
              <button
                onClick={() => movePlayer(0, 1)}
                className="w-12 h-10 rounded-2xl bg-white/20 dark:bg-white/5 border border-slate-300 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-pink-100 hover:bg-slate-200 dark:hover:bg-white/10 active:scale-90 cursor-pointer"
              >
                <IoArrowForward className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* Success Action button */}
        {isSuccess && (
          <div className="mt-4 flex flex-col items-center">
            <button
              onClick={() => navigate('/levels/9')}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white font-outfit font-extrabold text-sm py-3 px-8 rounded-full shadow-lg active:scale-95 transition-all cursor-pointer"
            >
              <span>Continue to Chapter 9</span>
              <IoChevronForwardCircle className="w-5 h-5" />
            </button>
          </div>
        )}
      </GlassCard>
    </div>
  );
};

export default Level8;
