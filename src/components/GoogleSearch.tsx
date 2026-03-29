import React, { useEffect, useRef } from 'react';

interface GoogleSearchProps {
  query: string;
}

export function GoogleSearch({ query }: GoogleSearchProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load Google Programmable Search Engine script
    const script = document.createElement('script');
    script.src = 'https://cse.google.com/cse.js?cx=207ee35564d894a52';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.setAttribute('data-queryParameterName', 'q');
      containerRef.current.setAttribute('data-linkTarget', '_self');
    }
  }, []);

  // When query changes, we might need to trigger search if using the search results component
  // The <gcse:searchresults-only> component automatically picks up the 'q' parameter from the URL
  // or we can use the JS API to trigger it.
  
  return (
    <div className="w-full min-h-[600px] bg-white rounded-2xl overflow-hidden p-4 border border-slate-200">
      <div ref={containerRef} className="gcse-searchresults-only"></div>
    </div>
  );
}
