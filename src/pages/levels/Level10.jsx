import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../../context/GameContext';
import GlassCard from '../../components/GlassCard';
import confetti from 'canvas-confetti';
import { IoChevronForwardCircle, IoHeart, IoPlay, IoPause, IoSparkles } from 'react-icons/io5';

export const Level10 = () => {
  const { gainXP, unlockAchievement, getRank } = useGame();
  const navigate = useNavigate();
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const fireworksCanvasRef = useRef(null);

  // Trigger continuous confetti and unlock final badge
  useEffect(() => {
    unlockAchievement('love_champion');
    gainXP(100);

    // Initial big burst
    confetti({
      particleCount: 150,
      spread: 90,
      origin: { y: 0.5 }
    });

    // Slow recurring burst
    const end = Date.now() + 5 * 1000;
    const interval = setInterval(() => {
      if (Date.now() > end) return clearInterval(interval);
      confetti({
        particleCount: 30,
        angle: 60,
        spread: 55,
        origin: { x: 0 }
      });
      confetti({
        particleCount: 30,
        angle: 120,
        spread: 55,
        origin: { x: 1 }
      });
    }, 1000);

    // Canvas Fireworks Particle Loop
    const canvas = fireworksCanvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      let animId;
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = 300;

      let particles = [];
      class Particle {
        constructor(x, y, color) {
          this.x = x;
          this.y = y;
          this.color = color;
          this.vx = Math.random() * 6 - 3;
          this.vy = Math.random() * 6 - 3;
          this.alpha = 1;
          this.decay = Math.random() * 0.02 + 0.015;
        }
        update() {
          this.x += this.vx;
          this.y += this.vy;
          this.vy += 0.05; // gravity
          this.alpha -= this.decay;
        }
        draw() {
          ctx.save();
          ctx.globalAlpha = this.alpha;
          ctx.fillStyle = this.color;
          ctx.beginPath();
          ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      const colors = ['#ff6b8b', '#ff2e93', '#8a4fff', '#3b82f6', '#f43f5e', '#fbbf24'];
      const explode = () => {
        const x = Math.random() * canvas.width;
        const y = Math.random() * (canvas.height - 100) + 50;
        const color = colors[Math.floor(Math.random() * colors.length)];
        for (let i = 0; i < 40; i++) {
          particles.push(new Particle(x, y, color));
        }
      };

      let frame = 0;
      const loop = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        frame++;
        if (frame % 45 === 0) explode();

        particles.forEach((p, idx) => {
          p.update();
          p.draw();
          if (p.alpha <= 0) particles.splice(idx, 1);
        });

        animId = requestAnimationFrame(loop);
      };
      loop();

      return () => {
        clearInterval(interval);
        cancelAnimationFrame(animId);
      };
    }
  }, []);

  const handleFinalClick = () => {
    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.4 }
    });
    // Redirect to stats after a small delay
    setTimeout(() => {
      navigate('/stats');
    }, 2000);
  };

  return (
    <div className="flex flex-col gap-6 text-center mt-2 pb-6">
      {/* Animated Fireworks Header Canvas */}
      <div className="relative w-full h-[250px] bg-slate-950 rounded-3xl border border-pink-500/20 overflow-hidden shadow-2xl">
        <canvas ref={fireworksCanvasRef} className="absolute inset-0 w-full h-full z-10" />
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 text-white p-4">
          <IoHeart className="text-pink-500 w-16 h-16 heart-beat drop-shadow-[0_0_20px_rgba(244,63,94,0.8)]" />
          <h3 className="font-outfit font-black text-2xl tracking-tight bg-gradient-to-r from-pink-400 via-rose-400 to-amber-300 bg-clip-text text-transparent mt-2">
            CONGRATULATIONS!
          </h3>
          <p className="text-xs text-slate-300 font-semibold uppercase tracking-wider font-mono">
            You Cleared the Love Quest
          </p>
        </div>
      </div>

      {/* Romantic letter */}
      <GlassCard hover={false} className="p-6 text-left border-pink-500/20 shadow-[0_0_20px_rgba(244,63,94,0.05)] bg-gradient-to-tr from-pink-500/5 to-purple-500/5">
        <span className="text-[10px] font-bold text-pink-500 uppercase tracking-widest font-mono">A Letter for You</span>
        <h4 className="font-outfit font-extrabold text-lg text-slate-800 dark:text-pink-100 mt-1 mb-3">
          To my favorite person,
        </h4>
        <div className="text-xs text-slate-600 dark:text-pink-100/80 leading-relaxed flex flex-col gap-3 font-medium">
          <p>
            You have successfully completed every challenge, cracked every cipher, and navigated every maze. But more than that, you showed patience, intelligence, and a beautiful heart.
          </p>
          <p>
            Every step of this quest represents a chapter in our journey together. Just like the puzzles we solved, things are always better when we fit perfectly together.
          </p>
          <p>
            Thank you for being my adventure partner, my best friend, and my greatest source of joy. I love you, yesterday, today, and forever. ❤️
          </p>
        </div>
      </GlassCard>

      {/* Memory Polaroid Gallery Grid */}
      <div className="flex flex-col gap-3">
        <h4 className="font-outfit font-extrabold text-sm text-left text-slate-800 dark:text-pink-100 pl-1 flex items-center gap-1">
          <IoSparkles className="text-amber-500" />
          <span>Our Memory Journal</span>
        </h4>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-md rotate-[-3deg] transform hover:rotate-0 transition-transform duration-300">
            <div className="w-full h-28 bg-gradient-to-tr from-orange-400 to-pink-500 rounded-xl flex items-center justify-center text-3xl">🌅</div>
            <div className="text-left mt-2">
              <span className="text-[10px] font-outfit font-bold text-slate-800 dark:text-pink-100">Sunset Walks</span>
              <p className="text-[8px] text-slate-400">By the coast. June 2025</p>
            </div>
          </div>

          <div className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-md rotate-[4deg] transform hover:rotate-0 transition-transform duration-300">
            <div className="w-full h-28 bg-gradient-to-tr from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center text-3xl">☕</div>
            <div className="text-left mt-2">
              <span className="text-[10px] font-outfit font-bold text-slate-800 dark:text-pink-100">Mornings</span>
              <p className="text-[8px] text-slate-400">Coffee and laughter.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Mock video player */}
      <div className="flex flex-col gap-3">
        <h4 className="font-outfit font-extrabold text-sm text-left text-slate-800 dark:text-pink-100 pl-1">
          A Short Video For You
        </h4>
        
        <div className="relative w-full h-[200px] bg-slate-950 rounded-2xl overflow-hidden border border-white/10 group select-none">
          {isPlayingVideo ? (
            /* Mocking a looping romantic dynamic visualization */
            <div className="w-full h-full bg-gradient-to-br from-purple-900 via-pink-900 to-black flex items-center justify-center relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full bg-pink-500/10 border border-pink-500/30 animate-ping" />
                <div className="w-16 h-16 rounded-full bg-pink-500/20 border border-pink-500/40 absolute animate-pulse" />
                <IoHeart className="w-12 h-12 text-pink-500 relative z-10" />
              </div>
              <span className="absolute bottom-4 left-4 text-[10px] text-white/70 font-mono flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
                <span>Playing: Our Story.mp4</span>
              </span>
              <button 
                onClick={() => setIsPlayingVideo(false)}
                className="absolute top-4 right-4 p-2 bg-black/40 rounded-full text-white cursor-pointer hover:bg-black/60"
              >
                <IoPause className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="w-full h-full bg-slate-900 flex flex-col items-center justify-center text-white relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/10 to-purple-500/10 pointer-events-none" />
              <button 
                onClick={() => setIsPlayingVideo(true)}
                className="w-14 h-14 rounded-full bg-pink-500 hover:bg-pink-600 text-white flex items-center justify-center shadow-lg active:scale-95 transition-all cursor-pointer relative z-10"
              >
                <IoPlay className="w-6 h-6 translate-x-0.5 text-white" />
              </button>
              <span className="text-[10px] text-slate-400 mt-2 font-mono">Click to play memory reel</span>
            </div>
          )}
        </div>
      </div>

      {/* Special Button Trophy CTA */}
      <div className="mt-4 flex flex-col items-center gap-2">
        <button
          onClick={handleFinalClick}
          className="w-full py-4.5 bg-gradient-to-r from-amber-400 via-pink-500 to-purple-600 hover:from-amber-500 hover:to-purple-700 text-white font-outfit font-black rounded-3xl shadow-[0_10px_35px_rgba(244,63,94,0.35)] active:scale-95 transition-all duration-300 cursor-pointer animate-pulse-glow border border-white/20"
        >
          You completed my Love Quest ❤️
        </button>
        <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono">
          Click to finalize and view statistics
        </span>
      </div>
    </div>
  );
};

export default Level10;
