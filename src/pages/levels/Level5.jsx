import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../../context/GameContext';
import GlassCard from '../../components/GlassCard';
import confetti from 'canvas-confetti';
import { IoChevronForwardCircle, IoRefresh } from 'react-icons/io5';
import { FaStar } from 'react-icons/fa';

const EMOJIS = ['💖', '🌹', '🍫', '🧸', '🍷', '💍', '👩‍❤️‍👨', '💌'];

export const Level5 = () => {
  const { gainXP, unlockLevel, unlockAchievement } = useGame();
  const navigate = useNavigate();

  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [timer, setTimer] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const timerRef = useRef(null);

  const initGame = () => {
    // Generate pairs and shuffle
    const pairedEmojis = [...EMOJIS, ...EMOJIS];
    const shuffled = pairedEmojis
      .map((emoji, index) => ({ id: index, emoji, isFlipped: false }))
      .sort(() => Math.random() - 0.5);

    setCards(shuffled);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setTimer(0);
    setIsSuccess(false);

    // Setup timer
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimer(prev => prev + 1);
    }, 1000);
  };

  useEffect(() => {
    initGame();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleCardClick = (cardId) => {
    if (isSuccess || flipped.length >= 2 || matched.includes(cardId) || flipped.includes(cardId)) {
      return;
    }

    const newFlipped = [...flipped, cardId];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(prev => prev + 1);
      
      const firstCard = cards.find(c => c.id === newFlipped[0]);
      const secondCard = cards.find(c => c.id === newFlipped[1]);

      if (firstCard.emoji === secondCard.emoji) {
        // Match!
        setMatched(prev => {
          const nextMatched = [...prev, firstCard.id, secondCard.id];
          if (nextMatched.length === cards.length) {
            setIsSuccess(true);
            clearInterval(timerRef.current);
            
            // Calculate stars and XP
            let finalXp = 20;
            if (moves < 12) finalXp += 20; // Perfect run bonus
            if (timer < 50) {
              finalXp += 10;
              unlockAchievement('speed_queen');
            }
            
            gainXP(finalXp);
            unlockLevel(6);
            
            confetti({
              particleCount: 120,
              spread: 80,
              origin: { y: 0.6 }
            });
          }
          return nextMatched;
        });
        setFlipped([]);
      } else {
        // No match - flip back after delay
        setTimeout(() => {
          setFlipped([]);
        }, 1000);
      }
    }
  };

  // Star rating logic based on moves
  const getStars = () => {
    if (moves <= 10) return 3;
    if (moves <= 16) return 2;
    return 1;
  };

  const stars = getStars();

  // Format timer
  const formatTime = (secs) => {
    const minutes = Math.floor(secs / 60);
    const remainingSeconds = secs % 60;
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  };

  return (
    <div className="flex flex-col gap-4 text-center mt-2">
      <GlassCard hover={false} className="p-5">
        {/* Game Stats */}
        <div className="flex justify-between items-center text-xs font-bold font-mono text-slate-400 dark:text-slate-400 mb-5">
          <span className="bg-slate-200/50 dark:bg-white/5 py-1.5 px-3 rounded-full border border-slate-300/30 dark:border-white/5">
            Moves: {moves}
          </span>
          <span className="flex items-center gap-0.5 text-amber-500 text-sm">
            {[1, 2, 3].map((s) => (
              <FaStar key={s} className={s <= stars ? 'opacity-100' : 'opacity-25'} />
            ))}
          </span>
          <div className="flex gap-2">
            <span className="bg-slate-200/50 dark:bg-white/5 py-1.5 px-3 rounded-full border border-slate-300/30 dark:border-white/5">
              Timer: {formatTime(timer)}
            </span>
            <button
              onClick={initGame}
              className="p-1.5 rounded-xl bg-slate-200/50 dark:bg-white/5 border border-slate-300/30 dark:border-white/10 text-slate-600 dark:text-pink-100 hover:bg-slate-200 dark:hover:bg-white/10 transition-all cursor-pointer"
            >
              <IoRefresh />
            </button>
          </div>
        </div>

        {/* Board Grid 4x4 */}
        <div className="grid grid-cols-4 gap-2.5 max-w-[280px] mx-auto select-none">
          {cards.map((card) => {
            const isFlipped = flipped.includes(card.id) || matched.includes(card.id);
            
            return (
              <div
                key={card.id}
                onClick={() => handleCardClick(card.id)}
                className="w-[62px] h-[62px] rounded-2xl perspective-1000 cursor-pointer"
              >
                <div className={`w-full h-full rounded-2xl relative transition-transform duration-500 transform-style-3d ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}>
                  {/* Card Front (Hidden State) */}
                  <div className="absolute inset-0 rounded-2xl border border-white/20 bg-gradient-to-tr from-pink-400 to-purple-600 flex items-center justify-center font-outfit font-black text-xl text-white shadow-md backface-hidden select-none">
                    ❤️
                  </div>

                  {/* Card Back (Flipped Reveal) */}
                  <div className="absolute inset-0 rounded-2xl border border-pink-500/20 bg-white dark:bg-slate-900 flex items-center justify-center text-2xl shadow-inner backface-hidden rotate-y-180 select-none">
                    {card.emoji}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Card flip Perspective styles */}
        <style dangerouslySetInnerHTML={{__html: `
          .perspective-1000 {
            perspective: 1000px;
          }
          .transform-style-3d {
            transform-style: preserve-3d;
          }
          .backface-hidden {
            backface-visibility: hidden;
            -webkit-backface-visibility: hidden;
          }
          .rotate-y-180 {
            transform: rotateY(180deg);
          }
        `}} />

        {/* Solved Overlay banner */}
        {isSuccess && (
          <div className="mt-6 flex flex-col items-center gap-4 py-2">
            <h4 className="font-outfit font-black text-lg text-emerald-600 dark:text-emerald-400 flex items-center gap-1 justify-center">
              <span>🎉 Match Completed!</span>
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Matched in {moves} moves and {formatTime(timer)} seconds. Rating: {stars} Star{stars > 1 ? 's' : ''}!
            </p>
            <button
              onClick={() => navigate('/levels/6')}
              className="mt-2 flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white font-outfit font-extrabold text-sm py-3.5 px-8 rounded-full shadow-lg active:scale-95 transition-all cursor-pointer"
            >
              <span>Continue to Chapter 6</span>
              <IoChevronForwardCircle className="w-5 h-5" />
            </button>
          </div>
        )}
      </GlassCard>
    </div>
  );
};

export default Level5;
