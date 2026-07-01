import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../../context/GameContext';
import GlassCard from '../../components/GlassCard';
import confetti from 'canvas-confetti';
import { IoChevronForwardCircle } from 'react-icons/io5';

const PUZZLES = [
  {
    emojis: "🍕❤️🎬",
    hint: "Two people, a slice, and a screen... (2 words)",
    acceptedAnswers: ["date night", "movie date", "pizza date"],
  },
  {
    emojis: "🌅👩‍❤️‍👨🌊",
    hint: "A scenic romantic stroll along the shoreline... (3 words)",
    acceptedAnswers: ["sunset beach walk", "beach date", "sunset stroll", "beach sunset walk"],
  },
  {
    emojis: "🌹🍫🧸",
    hint: "Traditional gifts exchanged on February 14th... (2 words)",
    acceptedAnswers: ["valentine's day", "valentines day", "valentine gifts", "valentines"],
  }
];

export const Level6 = () => {
  const { gainXP, wrongAnswer, unlockLevel } = useGame();
  const navigate = useNavigate();

  const [currentIdx, setCurrentIdx] = useState(0);
  const [guess, setGuess] = useState('');
  const [isError, setIsError] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [levelFinished, setLevelFinished] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanGuess = guess.trim().toLowerCase().replace(/[']/g, ''); // Remove punctuation like quotes
    const activePuzzle = PUZZLES[currentIdx];

    // Check answers (with simple replacement to normalize user input)
    const isCorrect = activePuzzle.acceptedAnswers.some(ans => {
      const normalizedAns = ans.toLowerCase().replace(/[']/g, '');
      return cleanGuess === normalizedAns || cleanGuess.includes(normalizedAns);
    });

    if (isCorrect) {
      setIsSuccess(true);
      setIsError(false);
      gainXP(20);

      setTimeout(() => {
        setIsSuccess(false);
        setGuess('');
        if (currentIdx < PUZZLES.length - 1) {
          setCurrentIdx(prev => prev + 1);
        } else {
          setLevelFinished(true);
          unlockLevel(7);
          
          confetti({
            particleCount: 80,
            spread: 60,
            origin: { y: 0.7 }
          });
        }
      }, 1500);
    } else {
      setIsError(true);
      wrongAnswer();
      
      setTimeout(() => {
        setIsError(false);
      }, 500);
    }
  };

  const activePuzzle = PUZZLES[currentIdx];

  return (
    <div className="flex flex-col gap-4 text-center mt-2">
      {levelFinished ? (
        <GlassCard hover={false} className="py-8 px-6 border-emerald-500/20 bg-emerald-500/5">
          <div className="flex flex-col items-center gap-4 py-4">
            <span className="text-5xl">🧠</span>
            <h4 className="font-outfit font-extrabold text-xl text-slate-800 dark:text-pink-100">
              Language Decoded!
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              You possess an excellent grasp of romantic expressions! +60 XP gained in total.
            </p>
            <button
              onClick={() => navigate('/levels/7')}
              className="mt-4 flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white font-outfit font-extrabold text-sm py-3.5 px-8 rounded-full shadow-lg active:scale-95 transition-all cursor-pointer"
            >
              <span>Continue to Chapter 7</span>
              <IoChevronForwardCircle className="w-5 h-5" />
            </button>
          </div>
        </GlassCard>
      ) : (
        <GlassCard hover={false} className={`p-6 transition-all duration-300 ${
          isError ? 'animate-shake border-rose-500/50 bg-rose-500/5' : 
          isSuccess ? 'border-emerald-500/40 bg-emerald-500/5 shadow-[0_0_15px_rgba(16,185,129,0.15)]' : 'border-white/10'
        }`}>
          {/* Question Index Progress Header */}
          <div className="flex justify-between items-center text-xs font-bold text-slate-400 dark:text-slate-400 mb-6 font-mono">
            <span>Puzzle {currentIdx + 1} of 3</span>
            <span>Status: Playing</span>
          </div>

          {/* Emojis Display */}
          <div className="text-6xl my-6 tracking-widest select-none animate-float">
            {activePuzzle.emojis}
          </div>

          <p className="text-xs text-slate-500 dark:text-pink-100/70 font-medium mb-6 leading-relaxed">
            {activePuzzle.hint}
          </p>

          {isSuccess ? (
            <div className="py-4 text-emerald-500 font-bold font-outfit text-sm animate-pulse">
              ✓ Correct! Moving on...
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 items-center w-full max-w-xs mx-auto">
              <div className="w-full relative">
                <input
                  type="text"
                  placeholder="Guess the phrase..."
                  value={guess}
                  onChange={(e) => setGuess(e.target.value)}
                  className={`w-full py-3 px-5 rounded-2xl bg-white/20 dark:bg-black/20 border text-slate-800 dark:text-pink-100 placeholder-slate-400 dark:placeholder-slate-500 font-outfit text-center font-bold text-base focus:outline-none focus:ring-2 focus:ring-pink-500/50 transition-all ${
                    isError ? 'border-rose-500/50 ring-2 ring-rose-500/20' : 'border-slate-300 dark:border-white/10'
                  }`}
                />
                {isError && (
                  <p className="text-rose-500 text-xs font-bold font-outfit mt-2 animate-pulse">
                    Try again! Double-check the hint. 💡
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-600 text-white font-outfit font-black rounded-2xl shadow-md hover:from-pink-600 hover:to-rose-700 active:scale-98 transition-all cursor-pointer"
              >
                Submit Guess
              </button>
            </form>
          )}
        </GlassCard>
      )}
    </div>
  );
};

export default Level6;
