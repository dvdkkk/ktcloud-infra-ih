import React, { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';

export const FloatingCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      className={`fixed bottom-6 right-6 z-50 pointer-events-none transition-all duration-500 ease-out transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
    >
      <a 
        href="https://naver.me/xHmm79YD"
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto bg-red-600 hover:bg-red-700 text-white font-bold text-sm px-5 py-3.5 rounded-full shadow-[0_4px_15px_rgba(185,28,28,0.4)] flex items-center gap-2 transition-transform hover:scale-105 active:scale-95 cursor-pointer"
        aria-label="상담신청"
      >
        <span>상담신청</span>
        <ExternalLink size={16} />
      </a>
    </div>
  );
};
