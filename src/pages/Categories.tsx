import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Youtube, 
  Cpu, 
  Briefcase, 
  GraduationCap, 
  Code, 
  Palette, 
  Music, 
  Camera,
  Globe,
  Zap,
  Rocket,
  Target
} from 'lucide-react';

const categories = [
  { name: 'YouTube Growth', icon: Youtube, color: 'text-red-400', count: 124 },
  { name: 'AI Tools', icon: Cpu, color: 'text-saffron', count: 89 },
  { name: 'Business Ideas', icon: Briefcase, color: 'text-navy', count: 56 },
  { name: 'Study Hacks', icon: GraduationCap, color: 'text-green-400', count: 42 },
  { name: 'Web Dev', icon: Code, color: 'text-cyan-400', count: 156 },
  { name: 'Design', icon: Palette, color: 'text-pink-400', count: 78 },
  { name: 'Music Production', icon: Music, color: 'text-yellow-400', count: 34 },
  { name: 'Photography', icon: Camera, color: 'text-orange-400', count: 45 },
  { name: 'Marketing', icon: Target, color: 'text-indigo-400', count: 92 },
  { name: 'Productivity', icon: Zap, color: 'text-yellow-500', count: 112 },
  { name: 'Startups', icon: Rocket, color: 'text-emerald-400', count: 67 },
  { name: 'Global Trends', icon: Globe, color: 'text-sky-400', count: 203 },
];

export function Categories() {
  const navigate = useNavigate();

  const handleSearch = (q: string) => {
    navigate(`/?q=${encodeURIComponent(q)}`);
  };

  return (
    <div className="space-y-12">
      <header className="space-y-4">
        <h1 className="text-4xl font-black text-navy">Categories</h1>
        <p className="text-slate-500 text-lg">Explore curated resources across various domains.</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {categories.map((cat, i) => (
          <motion.button
            key={cat.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSearch(cat.name)}
            className="bg-white border border-slate-200 p-8 rounded-3xl flex flex-col items-center text-center gap-6 hover:shadow-2xl hover:shadow-saffron/10 transition-all group"
          >
            <div className="p-4 bg-slate-50 rounded-2xl group-hover:bg-saffron/5 transition-colors">
              <cat.icon className={cat.color} size={40} />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-navy group-hover:text-saffron transition-colors">{cat.name}</h3>
              <p className="text-slate-500 text-sm font-medium">{cat.count} curated resources</p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
