import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../../context/GameContext';
import GlassCard from '../../components/GlassCard';
import confetti from 'canvas-confetti';
import { IoChevronForwardCircle } from 'react-icons/io5';

// Define the 7 hidden hearts with locations, styles, and hints
const HIDDEN_HEARTS = [
  { id: 1, style: { top: '15%', left: '8%', transform: 'rotate(-15deg)' }, found: false },
  { id: 2, style: { top: '38%', right: '12%', transform: 'rotate(20deg)' }, found: false },
  { id: 3, style: { bottom: '25%', left: '42%', transform: 'rotate(5deg)' }, found: false },
  { id: 4, style: { top: '72%', right: '28%', transform: 'rotate(-45deg)' }, found: false },
  { id: 5, style: { top: '5%', right: '48%', transform: 'rotate(10deg)' }, found: false },
  { id: 6, style: { bottom: '12%', left: '15%', transform: 'rotate(35deg)' }, found: false },
  { id: 7, style: { bottom: '48%', left: '22%', transform: 'rotate(-25deg)' }, found: false },
];

export const Level4 = () => {
  const { gainXP, unlockLevel } = useGame();
  const navigate = useNavigate();
  const [hearts, setHearts] = useState(HIDDEN_HEARTS);
  const [foundCount, setFoundCount] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleHeartClick = (id) => {
    const updated = hearts.map(h => {
      if (h.id === id && !h.found) {
        setFoundCount(prev => {
          const nextCount = prev + 1;
          gainXP(5); // +5 XP per heart!
          
          if (nextCount === hearts.length) {
            setIsSuccess(true);
            gainXP(15); // +15 XP bonus for completing
            unlockLevel(5);
            
            // Celebration confetti
            confetti({
              particleCount: 100,
              spread: 60,
              origin: { y: 0.6 }
            });
          }
          return nextCount;
        });
        
        // Pop sparkle on clicked heart coordinates
        confetti({
          particleCount: 15,
          angle: 90,
          spread: 30,
          origin: {
            x: Math.random() * 0.4 + 0.3,
            y: Math.random() * 0.4 + 0.3
          }
        });

        return { ...h, found: true };
      }
      return h;
    });
    setHearts(updated);
  };

  return (
    <div className="flex flex-col gap-4 text-center mt-2">
      <GlassCard hover={false} className="p-5 select-none relative">
        <div className="flex justify-between items-center text-xs font-bold font-mono text-slate-400 dark:text-slate-400 mb-4">
          <span className="bg-slate-200/50 dark:bg-white/5 py-1.5 px-3 rounded-full border border-slate-300/30 dark:border-white/5">
            Hearts Found: {foundCount} / 7
          </span>
          <span className="text-pink-500 font-bold">
            {isSuccess ? 'Completed! ✨' : 'Search the collage...'}
          </span>
        </div>

        <p className="text-xs text-slate-500 dark:text-pink-100/70 mb-4 text-left leading-relaxed">
          Affection leaves sparks everywhere. Can you spot and click the 7 glowing hearts hidden across this romantic scrapboard?
        </p>

        {/* Search Board Canvas */}
        <div className="relative w-full h-[380px] bg-gradient-to-br from-pink-50/50 via-purple-50/50 to-blue-50/50 dark:from-slate-900/50 dark:via-purple-950/20 dark:to-slate-900/50 rounded-2xl border border-slate-300/30 dark:border-white/5 p-4 overflow-hidden shadow-inner">
          {/* Collage background decorations */}
          <div className="absolute top-[8%] right-[5%] w-32 p-2 bg-white dark:bg-slate-800 rounded-lg shadow-md transform rotate-6 border border-slate-200 dark:border-slate-700 pointer-events-none select-none">
            <div className="w-full h-16 bg-pink-100 dark:bg-pink-900/40 rounded flex items-center justify-center text-lg">🌸</div>
            <span className="text-[8px] font-outfit text-slate-400 mt-1 block">Spring Memory</span>
          </div>

          <div className="absolute bottom-[8%] left-[5%] w-28 p-2 bg-white dark:bg-slate-800 rounded-lg shadow-md transform -rotate-12 border border-slate-200 dark:border-slate-700 pointer-events-none select-none">
            <div className="w-full h-16 bg-blue-100 dark:bg-blue-900/40 rounded flex items-center justify-center text-lg">🏖️</div>
            <span className="text-[8px] font-outfit text-slate-400 mt-1 block">Summer Sands</span>
          </div>

          <div className="absolute top-[28%] left-[12%] max-w-[160px] p-3 rounded-2xl glass-panel text-left pointer-events-none select-none">
            <h5 className="text-[10px] font-bold text-pink-500 font-mono uppercase">Note</h5>
            <p className="text-[10px] leading-relaxed text-slate-500 dark:text-slate-400 mt-1">
              "We took a walk by the lake. The sunset was orange, but all I could look at was you."
            </p>
          </div>

          <div className="absolute bottom-[28%] right-[10%] p-3 rounded-2xl bg-white/40 dark:bg-slate-800/40 border border-slate-300/30 dark:border-white/5 pointer-events-none text-left select-none max-w-[130px]">
            <span className="text-[9px] font-bold text-purple-400">Coffee date count</span>
            <div className="text-lg font-outfit font-black text-slate-800 dark:text-pink-100">12 cups ☕</div>
          </div>

          {/* Hidden Hearts Particles */}
          {hearts.map((heart) => (
            <button
              key={heart.id}
              onClick={() => handleHeartClick(heart.id)}
              style={heart.style}
              className={`absolute w-8 h-8 flex items-center justify-center transition-all duration-300 rounded-full cursor-pointer focus:outline-none ${
                heart.found 
                  ? 'scale-125 opacity-100 rotate-0 text-emerald-500 font-bold bg-emerald-500/10' 
                  : 'opacity-20 hover:opacity-75 dark:opacity-10 dark:hover:opacity-60 text-pink-500 animate-pulse active:scale-95'
              }`}
              disabled={heart.found}
            >
              {heart.found ? '✓' : '❤️'}
            </button>
          ))}

          {/* Finished Overlay banner */}
          {isSuccess && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center text-white z-30 animate-fade-in rounded-2xl select-none">
              <span className="text-4xl animate-bounce">💖</span>
              <h4 className="font-outfit font-black text-xl text-pink-400 mt-2">
                All Sparks Found!
              </h4>
              <p className="text-xs text-slate-300 mt-1 max-w-[200px] mx-auto leading-relaxed">
                You possess a wonderful eye for detail. +50 XP gained!
              </p>
            </div>
          )}
        </div>

        {/* Level complete navigation */}
        {isSuccess && (
          <div className="mt-6 flex flex-col items-center">
            <button
              onClick={() => navigate('/levels/5')}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white font-outfit font-extrabold text-sm py-3.5 px-8 rounded-full shadow-lg active:scale-95 transition-all cursor-pointer"
            >
              <span>Continue to Chapter 5</span>
              <IoChevronForwardCircle className="w-5 h-5" />
            </button>
          </div>
        )}
      </GlassCard>
    </div>
  );
};

export default Level4;
