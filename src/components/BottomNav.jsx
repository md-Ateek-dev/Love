import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { IoGameController, IoGameControllerOutline, IoCalendar, IoCalendarOutline, IoTrophy, IoTrophyOutline, IoBarChart, IoBarChartOutline, IoSettings, IoSettingsOutline } from 'react-icons/io5';

export const BottomNav = () => {
  const location = useLocation();

  // Hide bottom navigation on landing page
  if (location.pathname === '/') return null;

  const navItems = [
    { path: '/dashboard', label: 'Quest', activeIcon: IoGameController, inactiveIcon: IoGameControllerOutline },
    { path: '/daily', label: 'Daily', activeIcon: IoCalendar, inactiveIcon: IoCalendarOutline },
    { path: '/achievements', label: 'Badges', activeIcon: IoTrophy, inactiveIcon: IoTrophyOutline },
    { path: '/stats', label: 'Stats', activeIcon: IoBarChart, inactiveIcon: IoBarChartOutline },
    { path: '/settings', label: 'Settings', activeIcon: IoSettings, inactiveIcon: IoSettingsOutline },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 px-4 py-2 bg-white/40 dark:bg-slate-950/40 backdrop-blur-xl border-t border-white/10 shadow-[0_-5px_20px_rgba(0,0,0,0.05)] dark:shadow-[0_-5px_20px_rgba(0,0,0,0.3)]">
      <div className="max-w-md mx-auto flex items-center justify-around">
        {navItems.map((item) => {
          const isActive = location.pathname.startsWith(item.path) || 
            (item.path === '/dashboard' && location.pathname.startsWith('/levels'));
          const Icon = isActive ? item.activeIcon : item.inactiveIcon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className="flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl transition-all duration-300 text-xs font-semibold relative select-none"
            >
              <div className={`p-1.5 rounded-xl transition-all duration-300 relative ${
                isActive 
                  ? 'text-pink-500 scale-110 bg-pink-500/10 dark:bg-pink-500/20' 
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-pink-100 hover:scale-105'
              }`}>
                <Icon className="w-5 h-5" />
                {isActive && (
                  <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-pink-500 rounded-full glow-pink" />
                )}
              </div>
              <span className={`mt-0.5 text-[10px] tracking-wide font-outfit ${isActive ? 'text-pink-600 dark:text-pink-300 font-bold' : 'text-slate-500 dark:text-slate-400'}`}>
                {item.label}
              </span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
