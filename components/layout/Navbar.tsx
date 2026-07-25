'use client';

import { useState, useEffect } from 'react';
import { Activity, ExternalLink } from 'lucide-react';

export function Navbar() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['features', 'about'];
      let current = 'home';

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(id);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className="border-b border-white/[0.08] bg-black/50 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => scrollTo('home')}
        >
          <Activity className="w-5 h-5 text-white" />
          <span className="font-semibold text-white tracking-tight">Page Pulse</span>
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <button 
            onClick={() => scrollTo('features')} 
            className={`transition-colors cursor-pointer ${activeSection === 'features' ? 'text-white' : 'text-zinc-400 hover:text-white'}`}
          >
            Features
          </button>
          <button 
            onClick={() => scrollTo('about')} 
            className={`transition-colors cursor-pointer ${activeSection === 'about' ? 'text-white' : 'text-zinc-400 hover:text-white'}`}
          >
            About
          </button>
          <a 
            href="https://github.com" 
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
          >
            <span>GitHub</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </nav>
  );
}
