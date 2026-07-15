import React from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './Navbar';
import BottomNav from './BottomNav';
import FloatingHearts from './FloatingHearts';
import SoundManager from './SoundManager';

export const Layout = ({ children }) => {
  const location = useLocation();

  return (
    <div className="min-h-screen relative bg-gradient-to-br from-pink-100/70 via-purple-100/60 to-blue-100/70 dark:from-slate-950 dark:via-purple-950/40 dark:to-slate-950 text-slate-800 dark:text-pink-50 flex flex-col transition-colors duration-500 pb-24 select-none">
      {/* Background Canvas Particles */}
      <FloatingHearts />
      
      {/* Sound Manager */}
      <SoundManager />
      
      {/* Top Navbar */}
      <Navbar />
      
      {/* Main Pages Container */}
      <div className="flex-1 w-full max-w-lg mx-auto px-4 pt-4 pb-12 relative z-10 flex flex-col justify-start overflow-x-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="flex-1 flex flex-col w-full"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </div>
      
      {/* Bottom Nav Tab */}
      <BottomNav />
    </div>
  );
};

export default Layout;
