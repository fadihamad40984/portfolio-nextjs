'use client';

import { useEffect, useState } from 'react';

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleBackToTopButton = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    
    window.addEventListener('scroll', toggleBackToTopButton);
    
    return () => {
      window.removeEventListener('scroll', toggleBackToTopButton);
    };
  }, []);
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  
  return (
    <button
      id="back-to-top"
      onClick={scrollToTop}
      className={`fixed bottom-6 right-6 p-4 rounded-full bg-gradient-to-r from-cyan-500 via-pink-500 to-orange-500 text-white shadow-2xl z-50 transition-all duration-300 hover:from-cyan-600 hover:via-pink-600 hover:to-orange-600 hover:scale-110 hover:shadow-cyan-500/50 ${
        isVisible ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}
      aria-label="Back to top"
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
    </button>
  );
}