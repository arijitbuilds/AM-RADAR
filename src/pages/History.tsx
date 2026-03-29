import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { History as HistoryIcon, Trash2, Search, X } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export function History() {
  const [history, setHistory] = useLocalStorage<string[]>('search_history', []);
  const navigate = useNavigate();

  const handleSearch = (q: string) => {
    navigate(`/?q=${encodeURIComponent(q)}`);
  };

  const removeItem = (item: string) => {
    setHistory(prev => prev.filter(h => h !== item));
  };

  const clearAll = () => {
    // In a real app, we'd use a custom modal. For now, we'll just clear it.
    setHistory([]);
  };

  return (
    <div className="space-y-12">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-black text-navy flex items-center gap-4">
            <HistoryIcon className="text-indian-green" size={40} />
            Search History
          </h1>
          <p className="text-slate-500">Your recent searches and discoveries.</p>
        </div>
        {history.length > 0 && (
          <button
            onClick={clearAll}
            className="flex items-center gap-2 px-6 py-3 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white rounded-xl border border-red-100 transition-all font-bold"
          >
            <Trash2 size={20} />
            Clear All
          </button>
        )}
      </header>

      {history.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
            <HistoryIcon size={40} />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-navy">No history yet</h3>
            <p className="text-slate-500">Your recent searches will appear here.</p>
          </div>
          <button
            onClick={() => navigate('/')}
            className="px-8 py-3 bg-saffron text-white font-bold rounded-xl hover:bg-saffron/90 transition-all"
          >
            Start Searching
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          <AnimatePresence>
            {history.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: i * 0.05 }}
                className="group bg-white border border-slate-200 rounded-2xl flex items-center justify-between hover:border-saffron/50 transition-all shadow-sm"
              >
                <button
                  onClick={() => handleSearch(item)}
                  className="flex-1 flex items-center gap-4 p-6 text-left"
                >
                  <Search size={20} className="text-slate-400 group-hover:text-saffron transition-colors" />
                  <span className="text-lg font-medium text-slate-700 group-hover:text-navy transition-colors">
                    {item}
                  </span>
                </button>
                <button
                  onClick={() => removeItem(item)}
                  className="p-6 text-slate-400 hover:text-red-600 transition-colors"
                >
                  <X size={20} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
