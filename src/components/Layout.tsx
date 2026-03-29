import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-white text-slate-900 flex overflow-hidden">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      
      <main className="flex-1 flex flex-col min-w-0 relative h-screen overflow-y-auto">
        {/* Mobile Header */}
        <header className="lg:hidden p-4 flex items-center justify-between border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-30">
          <div className="flex items-center gap-2">
            <img 
              src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh5pDnXSUUP86eZDkR4TNE5NMnIMAQ9XUuHjjHZVb8359p9IbPIt46lc9jFeimToLTwfkXPln3sbJVHWqDGVoD5D-VcTNWecJkSxuDSMha31sQ-_0-1V98AqXiblEPcj007Rc7TFUmnfxBb1ut_d353kWoHyVfaumfEPn-V5G0SKLLWDlFZPVYs348gHimW/s440/am%20radar.png" 
              alt="AM Radar Logo" 
              className="h-6 w-auto"
              referrerPolicy="no-referrer"
            />
            <span className="text-xl font-bold text-navy">
              AM Radar
            </span>
          </div>
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 hover:bg-saffron/10 rounded-lg text-slate-500 hover:text-saffron transition-colors"
          >
            <Menu size={24} />
          </button>
        </header>

        <div className="flex-1 p-4 lg:p-8 max-w-7xl mx-auto w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
