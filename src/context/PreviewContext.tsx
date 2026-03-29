import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { PreviewModal } from '../components/PreviewModal';

interface PreviewContextType {
  openPreview: (url: string, title: string) => void;
  closePreview: () => void;
}

const PreviewContext = createContext<PreviewContextType | undefined>(undefined);

export function PreviewProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');

  const openPreview = (url: string, title: string) => {
    setUrl(url);
    setTitle(title);
    setIsOpen(true);
  };

  const closePreview = () => {
    setIsOpen(false);
  };

  // Global click interceptor and window.open override
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');

      if (anchor && anchor.href && !anchor.href.includes(window.location.host)) {
        // It's an external link
        // Check if it's not a special link (mailto, tel, etc.)
        if (anchor.href.startsWith('http')) {
          e.preventDefault();
          openPreview(anchor.href, anchor.innerText || anchor.title || 'External Resource');
        }
      }
    };

    // Override window.open
    const originalOpen = window.open;
    window.open = (url?: string | URL, target?: string, features?: string) => {
      if (typeof url === 'string' && url.startsWith('http') && !url.includes(window.location.host)) {
        openPreview(url, 'External Resource');
        return null;
      }
      return originalOpen.call(window, url, target, features);
    };

    document.addEventListener('click', handleGlobalClick, true); // Use capture phase to catch events early
    return () => {
      document.removeEventListener('click', handleGlobalClick, true);
      window.open = originalOpen;
    };
  }, []);

  return (
    <PreviewContext.Provider value={{ openPreview, closePreview }}>
      {children}
      <PreviewModal
        isOpen={isOpen}
        onClose={closePreview}
        url={url}
        title={title}
      />
    </PreviewContext.Provider>
  );
}

export function usePreview() {
  const context = useContext(PreviewContext);
  if (context === undefined) {
    throw new Error('usePreview must be used within a PreviewProvider');
  }
  return context;
}
