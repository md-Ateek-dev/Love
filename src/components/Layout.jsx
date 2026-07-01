import React from 'react';
import Navbar from './Navbar';
import BottomNav from './BottomNav';
import FloatingHearts from './FloatingHearts';
import SoundManager from './SoundManager';

export const Layout = ({ children }) => {
  return (
    <div className="min-h-screen relative bg-gradient-to-br from-pink-100/70 via-purple-100/60 to-blue-100/70 dark:from-slate-950 dark:via-purple-950/40 dark:to-slate-950 text-slate-800 dark:text-pink-50 flex flex-col transition-colors duration-500 pb-24 select-none">
      {/* Background Canvas Particles */}
      <FloatingHearts />
      
      {/* Sound Manager */}
      <SoundManager />
      
      {/* Top Navbar */}
      <Navbar />
      
      {/* Main Pages Container */}
      <main className="flex-1 w-full max-w-lg mx-auto px-4 pt-4 pb-12 relative z-10 flex flex-col justify-start overflow-x-hidden">
        {children}
      </main>
      
      {/* Bottom Nav Tab */}
      <BottomNav />
    </div>
  );
};

export default Layout;
