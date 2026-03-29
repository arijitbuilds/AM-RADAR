import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  TrendingUp, 
  Grid, 
  History, 
  Bookmark, 
  Settings, 
  Menu, 
  X, 
  ChevronLeft, 
  ChevronRight 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const menuItems = [
  { icon: Home, label: 'Home', path: '/' },
  { icon: TrendingUp, label: 'Trending', path: '/trending' },
  { icon: Grid, label: 'Categories', path: '/categories' },
  { icon: History, label: 'History', path: '/history' },
  { icon: Bookmark, label: 'Saved', path: '/saved' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Sidebar Container */}
      <motion.aside
        initial={false}
        animate={{
          width: isOpen ? (isCollapsed ? '80px' : '260px') : '0px',
          x: isOpen ? 0 : -260,
        }}
        className={cn(
          "fixed top-0 left-0 h-full bg-slate-50 border-r border-slate-200 z-50 overflow-hidden flex flex-col transition-all duration-300 ease-in-out",
          !isOpen && "pointer-events-none"
        )}
      >
        {/* Header */}
        <div className="p-6 flex items-center justify-between border-b border-slate-200">
          <AnimatePresence mode="wait">
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                <img 
                  src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh5pDnXSUUP86eZDkR4TNE5NMnIMAQ9XUuHjjHZVb8359p9IbPIt46lc9jFeimToLTwfkXPln3sbJVHWqDGVoD5D-VcTNWecJkSxuDSMha31sQ-_0-1V98AqXiblEPcj007Rc7TFUmnfxBb1ut_d353kWoHyVfaumfEPn-V5G0SKLLWDlFZPVYs348gHimW/s440/am%20radar.png" 
                  alt="AM Radar Logo" 
                  className="h-8 w-auto"
                  referrerPolicy="no-referrer"
                />
                <span className="text-xl font-bold text-navy whitespace-nowrap">
                  AM Radar
                </span>
              </motion.div>
            )}
          </AnimatePresence>
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:flex p-2 hover:bg-saffron/10 rounded-lg text-slate-500 hover:text-saffron transition-colors"
          >
            {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden p-2 hover:bg-saffron/10 rounded-lg text-slate-500 hover:text-saffron transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => cn(
                "flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group relative",
                isActive 
                  ? "bg-saffron/10 text-saffron" 
                  : "text-slate-500 hover:bg-indian-green/10 hover:text-indian-green"
              )}
            >
              <item.icon size={22} className="shrink-0" />
              <AnimatePresence mode="wait">
                {!isCollapsed && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="font-medium whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
              
              {/* Tooltip for collapsed state */}
              {isCollapsed && (
                <div className="absolute left-full ml-4 px-2 py-1 bg-navy text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                  {item.label}
                </div>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-6 border-t border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-saffron via-white to-indian-green flex items-center justify-center text-[10px] font-bold text-navy border border-slate-200">
              AM
            </div>
            {!isCollapsed && (
              <div className="flex flex-col overflow-hidden">
                <span className="text-sm font-medium text-navy truncate">Arijit Mahata</span>
                <span className="text-xs text-slate-500 truncate">CEO & Founder</span>
              </div>
            )}
          </div>
        </div>
      </motion.aside>
    </>
  );
}
