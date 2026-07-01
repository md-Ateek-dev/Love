import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../../context/GameContext';
import GlassCard from '../../components/GlassCard';
import confetti from 'canvas-confetti';
import { IoChevronForwardCircle } from 'react-icons/io5';

export const Level1 = () => {
  const { gainXP, unlockLevel, unlockAchievement } = useGame();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [isError, setIsError] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanInput = password.trim().toLowerCase();

    // Accepted password answers
    if (cleanInput === 'love' || cleanInput === 'forever' || cleanInput === 'heart') {
      setIsSuccess(true);
      setIsError(false);
      gainXP(20);
      unlockLevel(2);
      unlockAchievement('first_step');
      
      // Fire confetti
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 }
      });
    } else {
      setIsError(true);
      setPassword('');
      gainXP(-2);
      
      // Shake animation duration
      setTimeout(() => {
        setIsError(false);
      }, 500);
    }
  };

  return (
    <div className="flex flex-col gap-4 text-center mt-2">
      <GlassCard hover={false} className={`py-8 px-6 transition-all duration-300 ${
        isError ? 'animate-shake border-rose-500/50 bg-rose-500/5' : 
        isSuccess ? 'border-emerald-500/40 bg-emerald-500/5 shadow-[0_0_20px_rgba(16,185,129,0.15)]' : 'border-white/10'
      }`}>
        <p className="text-slate-600 dark:text-pink-100/70 text-sm font-medium mb-6 leading-relaxed">
          Every journey begins with a key. What is the one word that holds the universe together?
        </p>

        {isSuccess ? (
          <div className="flex flex-col items-center gap-4 py-4 animate-float">
            <span className="text-5xl">🔓</span>
            <h4 className="font-outfit font-extrabold text-lg text-emerald-600 dark:text-emerald-400">
              Access Granted!
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              The first door has opened. You earned +20 XP and unlocked the "First Step" badge!
            </p>
            <button
              onClick={() => navigate('/levels/2')}
              className="mt-2 flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-outfit font-extrabold text-sm py-3 px-8 rounded-full shadow-lg active:scale-95 transition-all cursor-pointer"
            >
              <span>Continue to Chapter 2</span>
              <IoChevronForwardCircle className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 items-center w-full max-w-xs mx-auto">
            <div className="w-full relative">
              <input
                type="password"
                placeholder="Enter the magic word..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full py-3 px-5 rounded-2xl bg-white/20 dark:bg-black/20 border text-slate-800 dark:text-pink-100 placeholder-slate-400 dark:placeholder-slate-500 font-outfit text-center font-bold tracking-widest text-lg focus:outline-none focus:ring-2 focus:ring-pink-500/50 transition-all ${
                  isError ? 'border-rose-500/50 ring-2 ring-rose-500/20' : 'border-slate-300 dark:border-white/10'
                }`}
              />
              {isError && (
                <p className="text-rose-500 text-xs font-bold font-outfit mt-2 animate-pulse">
                  Wrong password! Hint: It has 4 letters. ❤️
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-600 text-white font-outfit font-black rounded-2xl shadow-md hover:from-pink-600 hover:to-rose-700 active:scale-98 transition-all cursor-pointer"
            >
              Unlock Gate
            </button>
          </form>
        )}
      </GlassCard>
    </div>
  );
};

export default Level1;
