import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Bookmark, Trash2 } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { ResultCard } from '../components/ResultCard';
import { CuratedResult } from '../data/curatedResults';

export function Saved() {
  const [saved, setSaved] = useLocalStorage<CuratedResult[]>('saved_searches', []);
  const navigate = useNavigate();

  const toggleSave = (result: CuratedResult) => {
    setSaved(prev => prev.filter(r => r.id !== result.id));
  };

  return (
    <div className="space-y-12">
      <header className="space-y-2">
        <h1 className="text-4xl font-black text-navy flex items-center gap-4">
          <Bookmark className="text-indian-green" size={40} />
          Saved Resources
        </h1>
        <p className="text-slate-500">Your bookmarked ideas and tools for quick access.</p>
      </header>

      {saved.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
            <Bookmark size={40} />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-navy">Nothing saved yet</h3>
            <p className="text-slate-500">Bookmark resources to see them here.</p>
          </div>
          <button
            onClick={() => navigate('/')}
            className="px-8 py-3 bg-saffron text-white font-bold rounded-xl hover:bg-saffron/90 transition-all"
          >
            Explore Resources
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {saved.map((result) => (
              <ResultCard 
                key={result.id} 
                result={result} 
                isSaved={true}
                onToggleSave={toggleSave}
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
