import React, { useEffect, useState } from 'react';
import { X, ExternalLink, Maximize2, Loader2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  url: string;
  title: string;
}

export function PreviewModal({ isOpen, onClose, url, title }: PreviewModalProps) {
  const [isLoading, setIsLoading] = useState(true);

  // Handle escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  // Reset loading state when URL changes
  useEffect(() => {
    if (isOpen) setIsLoading(true);
  }, [isOpen, url]);

  // Convert YouTube URL to embed URL
  const getEmbedUrl = (url: string) => {
    if (url.includes('youtube.com/watch?v=')) {
      const videoId = url.split('v=')[1]?.split('&')[0];
      return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    }
    if (url.includes('youtu.be/')) {
      const videoId = url.split('youtu.be/')[1]?.split('?')[0];
      return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    }
    return url;
  };

  const embedUrl = getEmbedUrl(url);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/90 backdrop-blur-md p-2 md:p-8"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="bg-white w-full h-full max-w-7xl rounded-[2rem] overflow-hidden shadow-2xl flex flex-col relative border border-white/20"
          >
            {/* Header */}
            <div className="p-4 md:p-6 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
              <div className="flex items-center gap-4 overflow-hidden">
                <div className="w-10 h-10 rounded-2xl bg-saffron/10 flex items-center justify-center shrink-0">
                  <Maximize2 size={20} className="text-saffron" />
                </div>
                <div className="overflow-hidden">
                  <h3 className="font-black text-navy truncate text-lg">{title}</h3>
                  <p className="text-[10px] text-slate-400 truncate uppercase tracking-widest">{url}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden md:flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all text-slate-600 font-bold text-sm"
                >
                  <ExternalLink size={16} />
                  Open Original
                </a>
                <button
                  onClick={onClose}
                  className="p-3 hover:bg-red-50 rounded-2xl transition-all text-slate-400 hover:text-red-600"
                >
                  <X size={28} />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 bg-slate-50 relative group">
              {isLoading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-white z-10 space-y-4">
                  <Loader2 size={48} className="text-saffron animate-spin" />
                  <p className="text-slate-400 font-medium animate-pulse">Loading secure preview...</p>
                </div>
              )}
              
              <iframe
                src={embedUrl}
                className="w-full h-full border-none"
                title={title}
                onLoad={() => setIsLoading(false)}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
              
              {/* Fallback Overlay - visible on hover or if loading takes too long */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="bg-navy/90 backdrop-blur-xl p-4 rounded-2xl shadow-2xl border border-white/10 flex items-center gap-4 pointer-events-auto">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-saffron">
                    <AlertCircle size={20} />
                  </div>
                  <div className="pr-4">
                    <p className="text-white text-xs font-bold">Content not loading?</p>
                    <p className="text-white/60 text-[10px]">Some sites block in-app previews for security.</p>
                  </div>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-saffron text-white text-xs font-bold rounded-lg hover:bg-saffron/90 transition-all whitespace-nowrap"
                  >
                    Open in Tab
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
