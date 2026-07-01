import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../../context/GameContext';
import GlassCard from '../../components/GlassCard';
import confetti from 'canvas-confetti';
import { IoChevronForwardCircle, IoEyeSharp, IoRefresh } from 'react-icons/io5';
import puzzleImg from '../../assets/puzzle_image.png';

export const Level3 = () => {
  const { gainXP, triggerHint, unlockLevel, unlockAchievement } = useGame();
  const navigate = useNavigate();

  // 3x3 grid tiles: 0 to 8
  const correctOrder = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  const [tiles, setTiles] = useState([]);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [timer, setTimer] = useState(0);
  const [showNumbers, setShowNumbers] = useState(false);
  const [hintUsedCount, setHintUsedCount] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const timerRef = useRef(null);

  // Initialize and shuffle
  const initPuzzle = () => {
    // Generate a solvable shuffled array
    let shuffled = [...correctOrder];
    
    // Simple shuffle (guaranteeing it's not solved immediately)
    let isSame = true;
    while (isSame) {
      shuffled.sort(() => Math.random() - 0.5);
      isSame = shuffled.every((val, index) => val === correctOrder[index]);
    }
    
    setTiles(shuffled);
    setSelectedIdx(null);
    setTimer(0);
    setIsSuccess(false);
    setHintUsedCount(0);
    setShowNumbers(false);

    // Reset timer
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimer(prev => prev + 1);
    }, 1000);
  };

  useEffect(() => {
    initPuzzle();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleTileClick = (index) => {
    if (isSuccess) return;

    if (selectedIdx === null) {
      setSelectedIdx(index);
    } else {
      if (selectedIdx === index) {
        // Deselect
        setSelectedIdx(null);
      } else {
        // Swap selected tile with clicked tile
        const newTiles = [...tiles];
        const temp = newTiles[selectedIdx];
        newTiles[selectedIdx] = newTiles[index];
        newTiles[index] = temp;
        setTiles(newTiles);
        setSelectedIdx(null);

        // Check completion
        const solved = newTiles.every((val, idx) => val === correctOrder[idx]);
        if (solved) {
          setIsSuccess(true);
          clearInterval(timerRef.current);
          
          let rewardXp = 20;
          if (timer < 60) {
            rewardXp += 10;
            unlockAchievement('speed_queen');
          }
          
          if (hintUsedCount > 0) {
            rewardXp = Math.max(5, rewardXp - 5);
          }
          
          gainXP(rewardXp);
          unlockLevel(4);
          unlockAchievement('puzzle_master');
          
          confetti({
            particleCount: 120,
            spread: 80,
            origin: { y: 0.6 }
          });
        }
      }
    }
  };

  const handleToggleNumbers = () => {
    if (!showNumbers && !isSuccess) {
      triggerHint();
      setHintUsedCount(prev => prev + 1);
    }
    setShowNumbers(prev => !prev);
  };

  // Convert tiles indices to col/row coordinates for CSS background position slicing
  const getBackgroundStyle = (originalValue) => {
    const col = originalValue % 3;
    const row = Math.floor(originalValue / 3);
    
    // In a 3x3 grid, backgrounds coordinates range from 0% to 100%
    // 0 -> 0% 0%, 1 -> 50% 0%, 2 -> 100% 0%
    // 3 -> 0% 50%, 4 -> 50% 50%, 5 -> 100% 50%
    // 6 -> 0% 100%, 7 -> 50% 100%, 8 -> 100% 100%
    const posX = col * 50;
    const posY = row * 50;

    return {
      backgroundImage: `url(${puzzleImg})`,
      backgroundSize: '300% 300%',
      backgroundPosition: `${posX}% ${posY}%`,
    };
  };

  // Format timer
  const formatTime = (secs) => {
    const minutes = Math.floor(secs / 60);
    const remainingSeconds = secs % 60;
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  };

  return (
    <div className="flex flex-col gap-4 text-center mt-2">
      <GlassCard hover={false} className="p-5">
        {/* Timer, Hint and Restart */}
        <div className="flex justify-between items-center text-xs font-bold font-mono text-slate-400 dark:text-slate-400 mb-5">
          <span className="bg-slate-200/50 dark:bg-white/5 py-1.5 px-3 rounded-full border border-slate-300/30 dark:border-white/5">
            Timer: {formatTime(timer)}
          </span>
          <div className="flex gap-2">
            <button
              onClick={handleToggleNumbers}
              className={`p-2 rounded-xl flex items-center justify-center border transition-all cursor-pointer ${
                showNumbers
                  ? 'bg-amber-500/20 border-amber-500/30 text-amber-500'
                  : 'bg-slate-200/50 dark:bg-white/5 border-slate-300/30 dark:border-white/10 text-slate-600 dark:text-pink-100 hover:bg-slate-200 dark:hover:bg-white/10'
              }`}
              title="Toggle Hints"
            >
              <IoEyeSharp className="w-4 h-4" />
            </button>
            <button
              onClick={initPuzzle}
              className="p-2 rounded-xl flex items-center justify-center bg-slate-200/50 dark:bg-white/5 border border-slate-300/30 dark:border-white/10 text-slate-600 dark:text-pink-100 hover:bg-slate-200 dark:hover:bg-white/10 transition-all cursor-pointer"
              title="Reset Puzzle"
            >
              <IoRefresh className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Puzzle Board */}
        <div className="relative w-[300px] h-[300px] mx-auto grid grid-cols-3 gap-1 rounded-2xl overflow-hidden bg-slate-300/40 dark:bg-black/40 p-1 border border-white/10 select-none">
          {tiles.map((originalVal, index) => {
            const isSelected = selectedIdx === index;
            const style = getBackgroundStyle(originalVal);

            return (
              <div
                key={index}
                onClick={() => handleTileClick(index)}
                style={style}
                className={`w-full h-full rounded-lg cursor-pointer transition-all duration-300 relative select-none flex items-center justify-center font-outfit font-black text-2xl text-white ${
                  isSelected 
                    ? 'ring-4 ring-pink-500 scale-95 z-20' 
                    : 'hover:opacity-90 active:scale-98'
                }`}
              >
                {/* Visual Number Overlays when Hint is toggled */}
                {showNumbers && !isSuccess && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-lg border border-white/20 select-none">
                    <span className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                      {originalVal + 1}
                    </span>
                  </div>
                )}
              </div>
            );
          })}

          {/* Success Overlay */}
          {isSuccess && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center text-white z-30 animate-fade-in rounded-2xl select-none">
              <span className="text-4xl animate-bounce">💖</span>
              <h4 className="font-outfit font-black text-xl text-pink-400 mt-2">
                Stardust Heart Restored!
              </h4>
              <p className="text-xs text-slate-300 mt-1 max-w-[200px] mx-auto leading-relaxed">
                Time taken: {formatTime(timer)}
              </p>
            </div>
          )}
        </div>

        {/* Success Nav Button */}
        {isSuccess && (
          <div className="mt-6 flex flex-col items-center">
            <button
              onClick={() => navigate('/levels/4')}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white font-outfit font-extrabold text-sm py-3.5 px-8 rounded-full shadow-lg active:scale-95 transition-all cursor-pointer"
            >
              <span>Continue to Chapter 4</span>
              <IoChevronForwardCircle className="w-5 h-5" />
            </button>
          </div>
        )}
      </GlassCard>
    </div>
  );
};

export default Level3;
