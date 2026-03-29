import React from 'react';
import { ExternalLink, Bookmark, BookmarkCheck, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { CuratedResult } from '../data/curatedResults';
import { usePreview } from '../context/PreviewContext';

interface ResultCardProps {
  key?: React.Key;
  result: CuratedResult;
  isSaved?: boolean;
  onToggleSave?: (result: CuratedResult) => void;
}

export function ResultCard({ result, isSaved, onToggleSave }: ResultCardProps) {
  const { openPreview } = usePreview();

  const isVideo = result.url.includes('youtube.com') || result.url.includes('youtu.be');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:shadow-saffron/5 transition-all duration-300 group"
    >
      <div className="flex justify-between items-start mb-4">
        <span className="px-3 py-1 bg-saffron/10 text-saffron text-xs font-semibold rounded-full border border-saffron/20">
          {result.category}
        </span>
        <button
          onClick={() => onToggleSave?.(result)}
          className={cn(
            "p-2 rounded-lg transition-colors",
            isSaved ? "text-indian-green bg-indian-green/10" : "text-slate-400 hover:text-slate-900 hover:bg-slate-100"
          )}
        >
          {isSaved ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
        </button>
      </div>
      
      <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indian-green transition-colors">
        {result.title}
      </h3>
      
      <p className="text-slate-600 text-sm leading-relaxed mb-6">
        {result.description}
      </p>
      
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {result.tags.map(tag => (
            <span key={tag} className="text-[10px] text-slate-400 uppercase tracking-wider">
              #{tag}
            </span>
          ))}
        </div>
        <button
          onClick={() => openPreview(result.url, result.title)}
          className="flex items-center gap-2 text-sm font-semibold text-saffron hover:text-saffron/80 transition-colors"
        >
          {isVideo ? 'Watch Video' : 'View Resource'} {isVideo ? <Play size={14} /> : <ExternalLink size={14} />}
        </button>
      </div>
    </motion.div>
  );
}
