import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { SearchBar } from '../components/SearchBar';
import { ResultCard } from '../components/ResultCard';
import { GoogleSearch } from '../components/GoogleSearch';
import { curatedResults, CuratedResult } from '../data/curatedResults';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { TrendingUp, Sparkles } from 'lucide-react';

const trendingTopics = [
  "Viral Shorts", 
  "YouTube Growth 2026", 
  "AI Tools", 
  "Ceo Arijit Mahata", 
  "ajfi ceo"
];

export function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const query = searchParams.get('q') || '';
  
  const [history, setHistory] = useLocalStorage<string[]>('search_history', []);
  const [saved, setSaved] = useLocalStorage<CuratedResult[]>('saved_searches', []);
  
  const [filteredCurated, setFilteredCurated] = useState<CuratedResult[]>([]);

  useEffect(() => {
    if (query) {
      const filtered = curatedResults.filter(r => 
        r.title.toLowerCase().includes(query.toLowerCase()) ||
        r.description.toLowerCase().includes(query.toLowerCase()) ||
        r.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))
      );
      setFilteredCurated(filtered);

      // Add to history
      setHistory(prev => {
        const newHistory = [query, ...prev.filter(h => h !== query)].slice(0, 10);
        return newHistory;
      });
    } else {
      setFilteredCurated([]);
    }
  }, [query]);

  const handleSearch = (q: string) => {
    setSearchParams({ q });
  };

  const toggleSave = (result: CuratedResult) => {
    setSaved(prev => {
      const isAlreadySaved = prev.some(r => r.id === result.id);
      if (isAlreadySaved) {
        return prev.filter(r => r.id !== result.id);
      }
      return [...prev, result];
    });
  };

  const removeHistoryItem = (item: string) => {
    setHistory(prev => prev.filter(h => h !== item));
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="space-y-12 pb-20">
      {/* Hero Section */}
      {!query && (
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-20 space-y-8"
        >
          <div className="space-y-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center gap-6"
            >
              <img 
                src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh5pDnXSUUP86eZDkR4TNE5NMnIMAQ9XUuHjjHZVb8359p9IbPIt46lc9jFeimToLTwfkXPln3sbJVHWqDGVoD5D-VcTNWecJkSxuDSMha31sQ-_0-1V98AqXiblEPcj007Rc7TFUmnfxBb1ut_d353kWoHyVfaumfEPn-V5G0SKLLWDlFZPVYs348gHimW/s440/am%20radar.png" 
                alt="AM Radar Logo" 
                className="w-32 h-32 md:w-48 md:h-48 drop-shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <h1 className="text-6xl lg:text-8xl font-black tracking-tighter">
                <span className="text-saffron">AM</span> <span className="text-indian-green">Radar</span>
              </h1>
            </motion.div>
            <p className="text-xl text-slate-500 font-medium">Find What Others Miss. <span className="text-navy">Indian Search Engine</span></p>
          </div>

          <SearchBar 
            onSearch={handleSearch} 
            history={history}
            onClearHistory={clearHistory}
            onRemoveHistoryItem={removeHistoryItem}
          />

          <div className="flex flex-wrap justify-center gap-3 pt-4">
            {trendingTopics.map((topic, i) => (
              <motion.button
                key={topic}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                onClick={() => handleSearch(topic)}
                className="px-4 py-2 bg-white hover:bg-saffron/10 text-slate-600 hover:text-saffron rounded-full border border-slate-200 transition-all text-sm font-medium flex items-center gap-2"
              >
                <TrendingUp size={14} className="text-indian-green" />
                {topic}
              </motion.button>
            ))}
          </div>
        </motion.section>
      )}

      {/* Search Results View */}
      {query && (
        <div className="space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex-1">
              <SearchBar 
                onSearch={handleSearch} 
                initialValue={query}
                history={history}
                onClearHistory={clearHistory}
                onRemoveHistoryItem={removeHistoryItem}
              />
            </div>
            <div className="flex items-center gap-2 text-slate-500 text-sm">
              <Sparkles size={16} className="text-saffron" />
              Showing results for <span className="text-navy font-bold">"{query}"</span>
            </div>
          </div>

          {/* Custom Curated Results Layer */}
          {filteredCurated.length > 0 && (
            <section className="space-y-6">
              <h2 className="text-2xl font-bold text-navy flex items-center gap-3">
                <Sparkles className="text-saffron" />
                Curated Recommendations
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCurated.map(result => (
                  <ResultCard 
                    key={result.id} 
                    result={result} 
                    isSaved={saved.some(s => s.id === result.id)}
                    onToggleSave={toggleSave}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Google Search Integration */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-navy flex items-center gap-3">
              <TrendingUp className="text-indian-green" />
              Web Results
            </h2>
            <GoogleSearch query={query} />
          </section>
        </div>
      )}
    </div>
  );
}
