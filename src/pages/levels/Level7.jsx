import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../../context/GameContext';
import GlassCard from '../../components/GlassCard';
import confetti from 'canvas-confetti';
import { IoChevronForwardCircle, IoLockOpenOutline } from 'react-icons/io5';

const MORSE_LEGEND = {
  '.-': 'A', '-...': 'B', '-.-.': 'C', '-..': 'D', '.': 'E', '..-.': 'F',
  '--.': 'G', '....': 'H', '..': 'I', '.---': 'J', '-.-': 'K', '.-..': 'L',
  '--': 'M', '-.': 'N', '---': 'O', '.--.': 'P', '--.-': 'Q', '.-.': 'R',
  '...': 'S', '-': 'T', '..-': 'U', '...-': 'V', '.--': 'W', '-..-': 'X',
  '-.--': 'Y', '--..': 'Z'
};

export const Level7 = () => {
  const { gainXP, wrongAnswer, unlockLevel } = useGame();
  const navigate = useNavigate();

  const [step, setStep] = useState(1); // 1 = Morse Code, 2 = Caesar Cipher, 3 = Finished
  const [morseInput, setMorseInput] = useState('');
  const [isMorseError, setIsMorseError] = useState(false);

  const [shiftValue, setShiftValue] = useState(0);
  const cipherText = "YBIR";

  const handleMorseSubmit = (e) => {
    e.preventDefault();
    if (morseInput.trim().toUpperCase() === 'HEART') {
      gainXP(15);
      setStep(2);
      setIsMorseError(false);
      
      // Mini pop confetti
      confetti({
        particleCount: 30,
        spread: 45,
        origin: { y: 0.7 }
      });
    } else {
      setIsMorseError(true);
      wrongAnswer();
      setTimeout(() => {
        setIsMorseError(false);
      }, 500);
    }
  };

  // Perform Caesar shift calculation
  const decryptCaesar = (str, shift) => {
    return str.split('').map(char => {
      const code = char.charCodeAt(0);
      // Only shift uppercase characters
      if (code >= 65 && code <= 90) {
        // Shift backwards
        let decodedCode = code - shift;
        if (decodedCode < 65) {
          decodedCode = 90 - (65 - decodedCode - 1);
        }
        return String.fromCharCode(decodedCode);
      }
      return char;
    }).join('');
  };

  const decodedPreview = decryptCaesar(cipherText, shiftValue);

  const handleCaesarSubmit = () => {
    if (decodedPreview === 'LOVE' && shiftValue === 13) {
      gainXP(20);
      setStep(3);
      unlockLevel(8);
      
      confetti({
        particleCount: 100,
        spread: 60,
        origin: { y: 0.6 }
      });
    } else {
      wrongAnswer();
      // Visual flash
      const el = document.getElementById('cipher-box');
      if (el) {
        el.classList.add('animate-shake', 'border-rose-500/50');
        setTimeout(() => {
          el.classList.remove('animate-shake', 'border-rose-500/50');
        }, 500);
      }
    }
  };

  return (
    <div className="flex flex-col gap-4 text-center mt-2">
      {step === 1 && (
        <GlassCard hover={false} className={`p-6 transition-all duration-300 ${
          isMorseError ? 'animate-shake border-rose-500/50 bg-rose-500/5' : 'border-white/10'
        }`}>
          <div className="flex justify-between items-center text-xs font-bold font-mono text-slate-400 dark:text-slate-400 mb-5">
            <span>Decryption Quest</span>
            <span>Task 1 of 2: Morse Code</span>
          </div>

          <h3 className="font-outfit font-extrabold text-base text-slate-800 dark:text-pink-100 mb-4 text-left">
            Signal Transmitted:
          </h3>
          
          <div className="bg-black/20 dark:bg-black/40 border border-slate-300 dark:border-white/10 rounded-2xl py-4 font-mono font-black text-2xl tracking-widest text-pink-500 mb-6 select-all">
            ....  .  .-  .-.  -
          </div>

          {/* Legend Grid */}
          <div className="bg-slate-200/50 dark:bg-white/5 rounded-2xl p-4 border border-slate-300/30 dark:border-white/5 mb-6 text-left">
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-400 uppercase font-mono tracking-wider">
              Morse Code Dictionary:
            </span>
            <div className="grid grid-cols-5 gap-2 mt-2 font-mono text-[10px] text-slate-500 dark:text-slate-400">
              <div>H: ....</div>
              <div>E: .</div>
              <div>A: .-</div>
              <div>R: .-.</div>
              <div>T: -</div>
            </div>
          </div>

          <form onSubmit={handleMorseSubmit} className="flex flex-col gap-4 items-center w-full max-w-xs mx-auto">
            <input
              type="text"
              placeholder="Decoded word..."
              value={morseInput}
              onChange={(e) => setMorseInput(e.target.value)}
              className="w-full py-3 px-5 rounded-2xl bg-white/20 dark:bg-black/20 border border-slate-300 dark:border-white/10 text-slate-800 dark:text-pink-100 placeholder-slate-400 dark:placeholder-slate-500 font-outfit text-center font-bold tracking-widest text-lg focus:outline-none focus:ring-2 focus:ring-pink-500/50 transition-all"
            />
            {isMorseError && (
              <p className="text-rose-500 text-xs font-bold font-outfit animate-pulse">
                Incorrect decoding. Translate symbol by symbol. 🧭
              </p>
            )}
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-600 text-white font-outfit font-black rounded-2xl shadow-md hover:from-pink-600 hover:to-rose-700 active:scale-98 transition-all cursor-pointer"
            >
              Verify Signal
            </button>
          </form>
        </GlassCard>
      )}

      {step === 2 && (
        <GlassCard hover={false} className="p-6 border-white/10">
          <div className="flex justify-between items-center text-xs font-bold font-mono text-slate-400 dark:text-slate-400 mb-5">
            <span>Decryption Quest</span>
            <span>Task 2 of 2: Caesar Shift</span>
          </div>

          <p className="text-xs text-slate-500 dark:text-pink-100/70 font-medium mb-6 text-left leading-relaxed">
            Drag the cipher slider below. The symbols shift along the alphabet sequence. Decrypt the secret letters.
          </p>

          {/* Cipher Display */}
          <div 
            id="cipher-box"
            className="flex flex-col items-center gap-1.5 bg-black/20 dark:bg-black/40 border border-slate-300 dark:border-white/10 rounded-2xl py-5 mb-6 transition-all duration-300"
          >
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-400 uppercase tracking-widest font-mono">
              Encrypted: {cipherText}
            </span>
            <span className="font-mono font-black text-3xl tracking-widest text-pink-500">
              {decodedPreview}
            </span>
            <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase font-mono mt-1">
              Current Shift: {shiftValue}
            </span>
          </div>

          {/* Slider input */}
          <div className="flex flex-col gap-2 mb-6">
            <input
              type="range"
              min="0"
              max="25"
              value={shiftValue}
              onChange={(e) => setShiftValue(parseInt(e.target.value, 10))}
              className="w-full h-2 bg-slate-200 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-pink-500"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono font-bold">
              <span>0</span>
              <span>13 (ROT13)</span>
              <span>25</span>
            </div>
          </div>

          <button
            onClick={handleCaesarSubmit}
            className="w-full py-3.5 bg-gradient-to-r from-pink-500 to-rose-600 text-white font-outfit font-black rounded-2xl shadow-md hover:from-pink-600 hover:to-rose-700 active:scale-98 transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <IoLockOpenOutline className="w-4 h-4" />
            <span>Confirm Decryption</span>
          </button>
        </GlassCard>
      )}

      {step === 3 && (
        <GlassCard hover={false} className="py-8 px-6 border-emerald-500/20 bg-emerald-500/5">
          <div className="flex flex-col items-center gap-4 py-4">
            <span className="text-5xl">🗝️</span>
            <h4 className="font-outfit font-extrabold text-xl text-slate-800 dark:text-pink-100">
              Decrypt Cipher Solved!
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-[240px] mx-auto">
              You successfully cracked both secret messages. You earned +35 XP!
            </p>
            <button
              onClick={() => navigate('/levels/8')}
              className="mt-4 flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white font-outfit font-extrabold text-sm py-3.5 px-8 rounded-full shadow-lg active:scale-95 transition-all cursor-pointer"
            >
              <span>Continue to Chapter 8</span>
              <IoChevronForwardCircle className="w-5 h-5" />
            </button>
          </div>
        </GlassCard>
      )}
    </div>
  );
};

export default Level7;
