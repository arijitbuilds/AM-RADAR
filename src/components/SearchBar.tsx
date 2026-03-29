import React, { useState, useEffect, useRef } from 'react';
import { Search, X, History as HistoryIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { useSound } from '../hooks/useSound';

interface SearchBarProps {
  onSearch: (query: string) => void;
  initialValue?: string;
  history?: string[];
  onClearHistory?: () => void;
  onRemoveHistoryItem?: (item: string) => void;
}

export function SearchBar({ 
  onSearch, 
  initialValue = '', 
  history = [], 
  onClearHistory,
  onRemoveHistoryItem 
}: SearchBarProps) {
  const [query, setQuery] = useState(initialValue);
  const [isFocused, setIsFocused] = useState(false);
  const { playClick } = useSound();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setQuery(initialValue);
  }, [initialValue]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      playClick();
      onSearch(query.trim());
      setIsFocused(false);
    }
  };

  const handleHistoryClick = (item: string) => {
    setQuery(item);
    onSearch(item);
    setIsFocused(false);
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto z-30">
      <form 
        onSubmit={handleSubmit}
        className={cn(
          "relative flex items-center bg-white rounded-2xl border transition-all duration-300 shadow-lg",
          isFocused ? "border-saffron ring-4 ring-saffron/10" : "border-slate-200"
        )}
      >
        <div className="pl-5 text-slate-400">
          <Search size={20} />
        </div>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          placeholder="Search for trending ideas, AI tools, or resources..."
          className="w-full py-4 px-4 bg-transparent text-slate-900 placeholder-slate-400 focus:outline-none text-lg"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="p-2 mr-2 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X size={20} />
          </button>
        )}
        <button
          type="submit"
          className="mr-2 px-6 py-2 bg-saffron hover:bg-saffron/90 text-white font-semibold rounded-xl transition-all duration-200 shadow-md hover:shadow-saffron/20 active:scale-95"
        >
          Search
        </button>
      </form>

      {/* History Dropdown */}
      <AnimatePresence>
        {isFocused && history.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="p-3 flex items-center justify-between border-b border-slate-100">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Recent Searches</span>
              {onClearHistory && (
                <button 
                  onClick={onClearHistory}
                  className="text-xs text-indian-green hover:text-indian-green/80 transition-colors"
                >
                  Clear All
                </button>
              )}
            </div>
            <div className="max-h-60 overflow-y-auto">
              {history.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between group hover:bg-slate-50 transition-colors"
                >
                  <button
                    onClick={() => handleHistoryClick(item)}
                    className="flex-1 flex items-center gap-3 px-4 py-3 text-left text-slate-600"
                  >
                    <HistoryIcon size={16} className="text-slate-400" />
                    <span className="truncate">{item}</span>
                  </button>
                  {onRemoveHistoryItem && (
                    <button
                      onClick={() => onRemoveHistoryItem(item)}
                      className="p-3 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Click outside to close */}
      {isFocused && (
        <div 
          className="fixed inset-0 z-[-1]" 
          onClick={() => setIsFocused(false)}
        />
      )}
    </div>
  );
}
