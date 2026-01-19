'use client';

import React, { useState } from 'react';
import { Menu, X, Zap, Cpu, Wrench } from 'lucide-react';

export default function Navbar() {
  // 1. Hooks and logic must be at the top
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { name: 'AI', href: '#ai', icon: <Cpu className="w-4 h-4 mr-1.5" /> },
    { name: 'Automation', href: '#automation', icon: <Zap className="w-4 h-4 mr-1.5" /> },
    { name: 'Tools', href: '#tools', icon: <Wrench className="w-4 h-4 mr-1.5" /> },
  ];

  // 2. The return statement starts here
  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <nav className="relative bg-zinc-900/90 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl shadow-black/50 px-6 py-3 transition-all duration-300">
        
        {/* Desktop Layout: Centered Links Only */}
        <div className="hidden md:flex items-center space-x-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="flex items-center px-4 py-2 rounded-full text-sm font-medium text-zinc-400 hover:text-white hover:bg-white/10 transition-all duration-200"
            >
              {link.icon}
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Layout: Hamburger Only */}
        <div className="flex md:hidden items-center justify-between w-full min-w-[200px]">
          <span className="text-zinc-400 text-sm font-medium">Menu</span>
          <button
            onClick={toggleMenu}
            type="button"
            className="p-1 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 focus:outline-none transition-colors ml-auto"
            aria-controls="mobile-menu"
            aria-expanded={isOpen} // Dynamic state
          >
            <span className="sr-only">Open main menu</span>
            {isOpen ? (
              <X className="block h-5 w-5" />
            ) : (
              <Menu className="block h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 p-2 bg-zinc-900 border border-white/10 rounded-2xl shadow-xl overflow-hidden flex flex-col space-y-1 md:hidden animate-in fade-in zoom-in-95 duration-200">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="flex items-center px-4 py-3 rounded-xl text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.icon}
                {link.name}
              </a>
            ))}
          </div>
        )}
      </nav>
    </div>
  );
}

