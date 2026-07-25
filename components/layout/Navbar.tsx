'use client';

import { useState, useEffect } from 'react';
import { ExternalLink } from 'lucide-react';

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
    <header className="sticky top-0 z-50 w-full border-b border-[#E3D9CC] bg-[#F6F2EA]/85 backdrop-blur-md">
      <nav className="max-w-6xl mx-auto h-16 px-6 sm:px-8 flex items-center justify-between">
        {/* Serif Logo */}
        <div 
          className="flex items-center gap-3 cursor-pointer group" 
          onClick={() => scrollTo('home')}
        >
          <span className="font-serif italic text-2xl text-[#1E1A17] tracking-tight group-hover:text-[#9B7B4A] transition-colors">
            Page Pulse
          </span>
          <span className="text-[11px] font-sans tracking-widest text-[#6E665F] uppercase border-l border-[#E3D9CC] pl-3 hidden sm:inline-block">
            Intelligence
          </span>
        </div>

        {/* Links */}
        <div className="flex items-center gap-6 text-xs font-sans tracking-wider uppercase">
          <button 
            onClick={() => scrollTo('features')} 
            className={`transition-colors cursor-pointer ${activeSection === 'features' ? 'text-[#1E1A17] font-semibold underline underline-offset-8 decoration-[#9B7B4A]' : 'text-[#6E665F] hover:text-[#1E1A17]'}`}
          >
            Capabilities
          </button>
          <button 
            onClick={() => scrollTo('about')} 
            className={`transition-colors cursor-pointer ${activeSection === 'about' ? 'text-[#1E1A17] font-semibold underline underline-offset-8 decoration-[#9B7B4A]' : 'text-[#6E665F] hover:text-[#1E1A17]'}`}
          >
            Architecture
          </button>
          
          <a 
            href="https://github.com" 
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 text-[#6E665F] hover:text-[#1E1A17] transition-colors"
          >
            <span>Repository</span>
            <ExternalLink className="w-3 h-3 text-[#9B7B4A]" />
          </a>
        </div>
      </nav>
    </header>
  );
}
