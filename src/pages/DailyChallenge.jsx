import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import GlassCard from '../components/GlassCard';
import confetti from 'canvas-confetti';
import { IoChevronForwardCircle, IoCheckmarkCircleOutline } from 'react-icons/io5';
import { FaFire } from 'react-icons/fa';

// Challenges by day index: 0 = Sun, 1 = Mon, 2 = Tue, 3 = Wed, 4 = Thu, 5 = Fri, 6 = Sat
const DAILY_QUESTS = [
  {
    day: "Sunday Funday",
    title: "Movie Emoji Guess 🎬",
    task: "Solve the movie title from the emojis: 🚢❄️🏔️",
    hint: "Think about Jack and Rose on a huge ship...",
    answers: ["titanic", "the titanic"],
  },
  {
    day: "Mystery Monday",
    title: "Daily Cipher Enigma 🧩",
    task: "What goes up but never comes down?",
    hint: "It increments every year on your birthday...",
    answers: ["age", "your age", "our age"],
  },
  {
    day: "Tricky Tuesday",
    title: "Password Decrypt Hunt 🔑",
    task: "Enter the synonym of 'Affection' that starts with 'D'",
    hint: "6 letters: D _ _ _ _ _",
    answers: ["devotion"],
  },
  {
    day: "Whisper Wednesday",
    title: "Emoji Love Riddle 💬",
    task: "Decipher the phrase: 🏹❤️🌸",
    hint: "Cupid shot a bow at a flower... (2 words)",
    answers: ["cupid arrow", "cupids arrow", "love arrow"],
  },
  {
    day: "Treasure Thursday",
    title: "Heart Tracker Hunt 💖",
    task: "Solve: What building has the most stories?",
    hint: "Not books, but real tall buildings...",
    answers: ["library", "a library", "libraries"],
  },
  {
    day: "Romantic Friday",
    title: "Couple Movie Quiz 🍿",
    task: "What was the highest-grossing romantic film of all time?",
    hint: "Same movie as Sunday's challenge!",
    answers: ["titanic", "the titanic"],
  },
  {
    day: "Sweet Saturday",
    title: "Saturday Riddle Spark 🌟",
    task: "I am yours, but others use me more than you. What am I?",
    hint: "It's what people call you by...",
    answers: ["name", "your name", "my name"],
  }
];

export const DailyChallenge = () => {
  const { dailyChallengeCompleted, completeDailyChallenge, dailyStreak } = useGame();
  const navigate = useNavigate();

  const [inputVal, setInputVal] = useState('');
  const [isError, setIsError] = useState(false);

  const dayIndex = new Date().getDay();
  const activeQuest = DAILY_QUESTS[dayIndex];

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanInput = inputVal.trim().toLowerCase();

    const isCorrect = activeQuest.answers.some(ans => cleanInput === ans || cleanInput.includes(ans));

    if (isCorrect) {
      completeDailyChallenge();
      setIsError(false);
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    } else {
      setIsError(true);
      setTimeout(() => {
        setIsError(false);
      }, 500);
    }
  };

  return (
    <div className="flex flex-col gap-5 text-center mt-2 pb-6">
      {/* Header Banner */}
      <GlassCard delay={0.05} hover={false} className="p-5 bg-gradient-to-r from-amber-500/10 via-pink-500/10 to-purple-500/10 border-amber-500/20">
        <div className="flex flex-col items-center gap-1">
          <FaFire className="w-12 h-12 text-amber-500 animate-bounce" />
          <h2 className="font-outfit font-black text-2xl text-slate-800 dark:text-pink-100 mt-2">
            Daily Quest Arena
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Streak: <span className="text-amber-500 font-bold">{dailyStreak} Days</span>. Solve today's quest to keep the fire burning!
          </p>
        </div>
      </GlassCard>

      {/* Challenge Card */}
      {dailyChallengeCompleted ? (
        <GlassCard delay={0.15} hover={false} className="py-8 px-6 border-emerald-500/20 bg-emerald-500/5">
          <div className="flex flex-col items-center gap-4 py-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500 text-3xl">
              <IoCheckmarkCircleOutline className="w-10 h-10" />
            </div>
            <h4 className="font-outfit font-black text-lg text-emerald-600 dark:text-emerald-400">
              Quest Completed ✅
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-[240px] mx-auto">
              You've successfully solved today's daily quest and secured your streak. +50 XP reward claimed!
            </p>
            <button
              onClick={() => navigate('/dashboard')}
              className="mt-4 flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white font-outfit font-extrabold text-sm py-3.5 px-8 rounded-full shadow-lg active:scale-95 transition-all cursor-pointer"
            >
              <span>Back to Dashboard</span>
              <IoChevronForwardCircle className="w-5 h-5" />
            </button>
          </div>
        </GlassCard>
      ) : (
        <GlassCard delay={0.15} hover={false} className={`p-6 text-left transition-all duration-300 ${
          isError ? 'animate-shake border-rose-500/50 bg-rose-500/5' : 'border-white/10'
        }`}>
          <div className="flex justify-between items-center text-xs font-bold font-mono text-slate-400 dark:text-slate-400 mb-5">
            <span>{activeQuest.day}</span>
            <span className="text-amber-500 uppercase tracking-widest font-mono">50 XP Reward</span>
          </div>

          <h3 className="font-outfit font-extrabold text-base text-slate-800 dark:text-pink-100">
            {activeQuest.title}
          </h3>

          <div className="bg-slate-200/20 dark:bg-black/10 border border-slate-300/30 dark:border-white/5 rounded-2xl p-5 my-4 shadow-inner">
            <p className="font-outfit font-bold text-sm text-slate-700 dark:text-pink-200 leading-relaxed">
              "{activeQuest.task}"
            </p>
          </div>

          <div className="mb-6 p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-xs font-semibold">
            💡 Hint: {activeQuest.hint}
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4 items-center w-full max-w-xs mx-auto">
            <input
              type="text"
              placeholder="Your answer..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              className={`w-full py-3 px-5 rounded-2xl bg-white/20 dark:bg-black/20 border text-slate-800 dark:text-pink-100 placeholder-slate-400 dark:placeholder-slate-500 font-outfit text-center font-bold text-base focus:outline-none focus:ring-2 focus:ring-pink-500/50 transition-all ${
                isError ? 'border-rose-500/50 ring-2 ring-rose-500/20' : 'border-slate-300 dark:border-white/10'
              }`}
            />
            {isError && (
              <p className="text-rose-500 text-center text-xs font-bold font-outfit animate-pulse">
                Incorrect answer! Try again. 🧩
              </p>
            )}
            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-pink-500 to-rose-600 text-white font-outfit font-black rounded-2xl shadow-md hover:from-pink-600 hover:to-rose-700 active:scale-98 transition-all cursor-pointer"
            >
              Submit Answer
            </button>
          </form>
        </GlassCard>
      )}
    </div>
  );
};

export default DailyChallenge;
