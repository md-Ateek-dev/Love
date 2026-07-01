import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../../context/GameContext';
import GlassCard from '../../components/GlassCard';
import confetti from 'canvas-confetti';
import { IoChevronForwardCircle } from 'react-icons/io5';

const QUESTIONS = [
  {
    question: "Which Greek deity is known as the god of desire, affection, and erotic love?",
    options: ["Hermes", "Eros", "Apollo", "Zeus"],
    answer: 1, // Eros
  },
  {
    question: "What is traditionally considered the blossom of love and romance?",
    options: ["Lily", "Daisy", "Red Rose", "Tulip"],
    answer: 2, // Red Rose
  },
  {
    question: "In Shakespeare's classic tragedy, who is Romeo's star-crossed lover?",
    options: ["Rosaline", "Juliet", "Ophelia", "Helena"],
    answer: 1, // Juliet
  },
  {
    question: "What anniversary is traditionally symbolized by the gift of paper?",
    options: ["1st Year", "5th Year", "10th Year", "25th Year"],
    answer: 0, // 1st Year
  },
  {
    question: "Which of the following is famously known as the 'Love Hormone'?",
    options: ["Adrenaline", "Oxytocin", "Melatonin", "Cortisol"],
    answer: 1, // Oxytocin
  }
];

export const Level2 = () => {
  const { gainXP, wrongAnswer, unlockLevel, unlockAchievement } = useGame();
  const navigate = useNavigate();

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const handleOptionClick = (optionIdx) => {
    if (isAnswered) return;
    setSelectedOption(optionIdx);
    setIsAnswered(true);

    const isCorrect = optionIdx === QUESTIONS[currentIdx].answer;

    if (isCorrect) {
      setScore(prev => prev + 1);
      gainXP(20);
    } else {
      setWrongCount(prev => prev + 1);
      wrongAnswer();
    }

    setTimeout(() => {
      if (currentIdx < QUESTIONS.length - 1) {
        setCurrentIdx(prev => prev + 1);
        setSelectedOption(null);
        setIsAnswered(false);
      } else {
        setQuizFinished(true);
        // Unlock Level 3
        unlockLevel(3);
        unlockAchievement('smart_girl');
        
        // If they got all correct, unlock perfect quiz achievement
        if (wrongCount === 0 && isCorrect) {
          unlockAchievement('perfect_quiz');
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
          });
        } else {
          confetti({
            particleCount: 50,
            spread: 50,
            origin: { y: 0.7 }
          });
        }
      }
    }, 1500);
  };

  const activeQuestion = QUESTIONS[currentIdx];

  return (
    <div className="flex flex-col gap-4 text-center mt-2">
      {quizFinished ? (
        <GlassCard hover={false} className="py-8 px-6 border-emerald-500/20 bg-emerald-500/5">
          <div className="flex flex-col items-center gap-4 py-4">
            <span className="text-5xl">🏆</span>
            <h4 className="font-outfit font-extrabold text-xl text-slate-800 dark:text-pink-100">
              Quiz Completed!
            </h4>
            <p className="text-sm text-slate-600 dark:text-pink-100/70 font-medium">
              You answered <span className="text-pink-500 font-bold">{score} / 5</span> questions correctly.
            </p>
            {wrongCount === 0 ? (
              <p className="text-xs text-amber-500 font-bold font-outfit mt-1 animate-pulse">
                🌟 Perfect Quiz Score! Double Badge Unlocked!
              </p>
            ) : (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Excellent try! You earned XP and unlocked the next level.
              </p>
            )}
            
            <button
              onClick={() => navigate('/levels/3')}
              className="mt-4 flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white font-outfit font-extrabold text-sm py-3.5 px-8 rounded-full shadow-lg active:scale-95 transition-all cursor-pointer"
            >
              <span>Proceed to Chapter 3</span>
              <IoChevronForwardCircle className="w-5 h-5" />
            </button>
          </div>
        </GlassCard>
      ) : (
        <GlassCard hover={false} className="p-6">
          {/* Question Index Progress Header */}
          <div className="flex justify-between items-center text-xs font-bold text-slate-400 dark:text-slate-400 mb-6 font-mono">
            <span>Question {currentIdx + 1} of 5</span>
            <span>Score: {score * 20} XP</span>
          </div>

          {/* Question Text */}
          <h3 className="font-outfit font-extrabold text-lg text-slate-800 dark:text-pink-100 mb-6 leading-relaxed text-left">
            {activeQuestion.question}
          </h3>

          {/* Options Grid */}
          <div className="flex flex-col gap-3">
            {activeQuestion.options.map((option, idx) => {
              let btnClass = 'border-slate-300 dark:border-white/10 hover:bg-pink-500/5 hover:border-pink-500/30';
              
              if (isAnswered) {
                if (idx === activeQuestion.answer) {
                  // Correct option - glowing emerald green
                  btnClass = 'bg-emerald-500/20 border-emerald-500 text-emerald-600 dark:text-emerald-400 font-bold';
                } else if (idx === selectedOption) {
                  // User chose wrong option - glowing rose red
                  btnClass = 'bg-rose-500/20 border-rose-500 text-rose-600 dark:text-rose-400 font-bold';
                } else {
                  // Other options deactivated
                  btnClass = 'opacity-50 border-slate-300 dark:border-white/5';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleOptionClick(idx)}
                  disabled={isAnswered}
                  className={`w-full py-3.5 px-5 rounded-2xl border text-left text-sm font-medium transition-all duration-300 active:scale-99 flex items-center justify-between cursor-pointer ${btnClass}`}
                >
                  <span>{option}</span>
                  {isAnswered && idx === activeQuestion.answer && (
                    <span className="text-emerald-500 font-bold text-xs">✓ Correct</span>
                  )}
                  {isAnswered && idx === selectedOption && idx !== activeQuestion.answer && (
                    <span className="text-rose-500 font-bold text-xs">✗ Incorrect</span>
                  )}
                </button>
              );
            })}
          </div>
        </GlassCard>
      )}
    </div>
  );
};

export default Level2;
