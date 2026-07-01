import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../../context/GameContext';
import GlassCard from '../../components/GlassCard';
import confetti from 'canvas-confetti';
import { IoChevronForwardCircle, IoEyeSharp } from 'react-icons/io5';

const RIDDLES = [
  {
    question: "I have a spine, but no bones. I have leaves, but no branches. I tell stories, but cannot speak. What am I?",
    clue: "It has pages and you read it during cozy evenings...",
    answers: ["book", "a book", "books"],
  },
  {
    question: "I can be hot, I can be cold, I can run, I can be still, I can be hard, I can be soft. What am I?",
    clue: "It falls from the sky, flows in rivers, and you drink it...",
    answers: ["water", "h2o", "ice"],
  },
  {
    question: "I am light as a feather, yet the strongest person cannot hold me for more than a few minutes. What am I?",
    clue: "Inhale, exhale... You do it every single second...",
    answers: ["breath", "a breath", "breathing", "air"],
  }
];

export const Level9 = () => {
  const { gainXP, triggerHint, wrongAnswer, unlockLevel } = useGame();
  const navigate = useNavigate();

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answerInput, setAnswerInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [isError, setIsError] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [hintUsedCount, setHintUsedCount] = useState(0);
  const [levelFinished, setLevelFinished] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanAnswer = answerInput.trim().toLowerCase();
    const activeRiddle = RIDDLES[currentIdx];

    const isCorrect = activeRiddle.answers.some(ans => cleanAnswer === ans || cleanAnswer.includes(ans));

    if (isCorrect) {
      setIsSuccess(true);
      setIsError(false);
      
      let baseReward = 20;
      if (hintUsedCount > 0) {
        baseReward = Math.max(5, baseReward - 5);
      }
      gainXP(baseReward);

      setTimeout(() => {
        setIsSuccess(false);
        setAnswerInput('');
        setShowHint(false);
        setHintUsedCount(0);
        
        if (currentIdx < RIDDLES.length - 1) {
          setCurrentIdx(prev => prev + 1);
        } else {
          setLevelFinished(true);
          unlockLevel(10);
          
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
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

  const handleRevealHint = () => {
    if (!showHint) {
      triggerHint();
      setHintUsedCount(prev => prev + 1);
      setShowHint(true);
    }
  };

  const activeRiddle = RIDDLES[currentIdx];

  return (
    <div className="flex flex-col gap-4 text-center mt-2">
      {levelFinished ? (
        <GlassCard hover={false} className="py-8 px-6 border-emerald-500/20 bg-emerald-500/5">
          <div className="flex flex-col items-center gap-4 py-4">
            <span className="text-5xl">🧠</span>
            <h4 className="font-outfit font-extrabold text-xl text-slate-800 dark:text-pink-100">
              Riddles Mastered!
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Your sharp mind has cleared the path. The final chapter lies ahead.
            </p>
            <button
              onClick={() => navigate('/levels/10')}
              className="mt-4 flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white font-outfit font-extrabold text-sm py-3.5 px-8 rounded-full shadow-lg active:scale-95 transition-all cursor-pointer"
            >
              <span>Unlock Final Chapter</span>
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
            <span>Riddle {currentIdx + 1} of 3</span>
            <button
              onClick={handleRevealHint}
              disabled={showHint || isSuccess}
              className={`flex items-center gap-1 py-1 px-3.5 rounded-full border transition-all cursor-pointer ${
                showHint 
                  ? 'bg-amber-500/20 border-amber-500/30 text-amber-500' 
                  : 'bg-slate-200/50 dark:bg-white/5 border-slate-300/30 dark:border-white/10 text-slate-600 dark:text-pink-200 hover:bg-slate-200 dark:hover:bg-white/10'
              }`}
            >
              <IoEyeSharp className="w-3.5 h-3.5" />
              <span>{showHint ? 'Hint Active' : 'Reveal Hint (-5 XP)'}</span>
            </button>
          </div>

          {/* Riddle Card */}
          <div className="bg-slate-200/20 dark:bg-black/10 border border-slate-300/30 dark:border-white/5 rounded-2xl p-5 mb-6 text-left shadow-inner">
            <p className="font-outfit font-bold text-base text-slate-800 dark:text-pink-100 leading-relaxed">
              "{activeRiddle.question}"
            </p>
          </div>

          {/* Hint Message Box */}
          {showHint && (
            <div className="mb-6 p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-xs font-semibold text-left">
              💡 {activeRiddle.clue}
            </div>
          )}

          {isSuccess ? (
            <div className="py-4 text-emerald-500 font-bold font-outfit text-sm animate-pulse">
              ✓ Solved! Next riddle...
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 items-center w-full max-w-xs mx-auto">
              <input
                type="text"
                placeholder="What is it?"
                value={answerInput}
                onChange={(e) => setAnswerInput(e.target.value)}
                className={`w-full py-3 px-5 rounded-2xl bg-white/20 dark:bg-black/20 border text-slate-800 dark:text-pink-100 placeholder-slate-400 dark:placeholder-slate-500 font-outfit text-center font-bold text-base focus:outline-none focus:ring-2 focus:ring-pink-500/50 transition-all ${
                  isError ? 'border-rose-500/50 ring-2 ring-rose-500/20' : 'border-slate-300 dark:border-white/10'
                }`}
              />
              {isError && (
                <p className="text-rose-500 text-xs font-bold font-outfit animate-pulse">
                  Wrong answer! Think carefully or use a Hint. 🤔
                </p>
              )}
              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-600 text-white font-outfit font-black rounded-2xl shadow-md hover:from-pink-600 hover:to-rose-700 active:scale-98 transition-all cursor-pointer"
              >
                Submit Answer
              </button>
            </form>
          )}
        </GlassCard>
      )}
    </div>
  );
};

export default Level9;
