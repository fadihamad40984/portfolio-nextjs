'use client';

import { useState } from 'react';

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <>
      <button
        onClick={toggleMenu}
        className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        aria-label="Menu"
      >
        {isOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={closeMenu}
          />
          <nav className="fixed top-16 left-0 right-0 bg-white/95 backdrop-blur-md shadow-xl z-50 md:hidden border-b border-gray-200">
            <div className="flex flex-col p-4 space-y-2">
              <a
                href="#home"
                onClick={closeMenu}
                className="px-4 py-3 rounded-xl hover:bg-gradient-to-r hover:from-cyan-500/10 hover:to-pink-500/10 transition-colors font-bold text-gray-700 hover:text-cyan-600"
              >
                Home
              </a>
              <a
                href="#about"
                onClick={closeMenu}
                className="px-4 py-3 rounded-xl hover:bg-gradient-to-r hover:from-pink-500/10 hover:to-orange-500/10 transition-colors font-bold text-gray-700 hover:text-pink-600"
              >
                About
              </a>
              <a
                href="#projects"
                onClick={closeMenu}
                className="px-4 py-3 rounded-xl hover:bg-gradient-to-r hover:from-orange-500/10 hover:to-cyan-500/10 transition-colors font-bold text-gray-700 hover:text-orange-600"
              >
                Projects
              </a>
              <a
                href="#certificates"
                onClick={closeMenu}
                className="px-4 py-3 rounded-xl hover:bg-gradient-to-r hover:from-cyan-500/10 hover:to-pink-500/10 transition-colors font-bold text-gray-700 hover:text-cyan-600"
              >
                Certificates
              </a>
            </div>
          </nav>
        </>
      )}
    </>
  );
}

