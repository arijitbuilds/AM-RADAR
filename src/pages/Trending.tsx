import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { TrendingUp, Youtube, Cpu, Briefcase, GraduationCap } from 'lucide-react';

const categories = [
  { id: 'yt', name: 'YouTube Growth', icon: Youtube, color: 'text-red-400', bg: 'bg-red-400/10', border: 'border-red-400/20' },
  { id: 'ai', name: 'AI Tools', icon: Cpu, color: 'text-saffron', bg: 'bg-saffron/10', border: 'border-saffron/20' },
  { id: 'biz', name: 'Business Ideas', icon: Briefcase, color: 'text-navy', bg: 'bg-navy/10', border: 'border-navy/20' },
  { id: 'study', name: 'Study Hacks', icon: GraduationCap, color: 'text-green-400', bg: 'bg-green-400/10', border: 'border-green-400/20' },
];

const trendingItems = [
  { title: "YouTube Shorts Algorithm 2026", category: "YouTube Growth", views: "1.2M" },
  { title: "Best AI Video Generators", category: "AI Tools", views: "850K" },
  { title: "Micro-SaaS Ideas for 2026", category: "Business Ideas", views: "500K" },
  { title: "Active Recall Study Method", category: "Study Hacks", views: "2.1M" },
  { title: "Faceless YouTube Channel Ideas", category: "YouTube Growth", views: "1.5M" },
  { title: "ChatGPT Prompt Engineering", category: "AI Tools", views: "3.2M" },
];

export function Trending() {
  const navigate = useNavigate();

  const handleSearch = (q: string) => {
    navigate(`/?q=${encodeURIComponent(q)}`);
  };

  return (
    <div className="space-y-12">
      <header className="space-y-4">
        <h1 className="text-4xl font-black text-navy flex items-center gap-4">
          <TrendingUp className="text-indian-green" size={40} />
          Trending Now
        </h1>
        <p className="text-slate-500 text-lg">Discover what's capturing attention across the web today.</p>
      </header>

      {/* Categories Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map((cat) => (
          <motion.button
            key={cat.id}
            whileHover={{ scale: 1.02, y: -5 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleSearch(cat.name)}
            className={`p-6 rounded-2xl border ${cat.bg} ${cat.border} flex flex-col items-center gap-4 transition-all hover:shadow-lg`}
          >
            <cat.icon className={cat.color} size={32} />
            <span className="font-bold text-navy">{cat.name}</span>
          </motion.button>
        ))}
      </div>

      {/* Trending Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trendingItems.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => handleSearch(item.title)}
            className="bg-white border border-slate-200 p-6 rounded-2xl hover:border-saffron/50 cursor-pointer group transition-all shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-saffron uppercase tracking-widest">{item.category}</span>
              <span className="text-xs text-slate-400">{item.views} searches</span>
            </div>
            <h3 className="text-xl font-bold text-navy group-hover:text-indian-green transition-colors">
              {item.title}
            </h3>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
