import React from 'react';

export function Footer() {
  return (
    <footer className="w-full border-t border-white/[0.08] py-8 px-6 text-center bg-black">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-medium">
        <div>
          Page Pulse &copy; {new Date().getFullYear()} — Technical SEO & Architecture Profiler
        </div>
        <div className="flex items-center gap-6">
          <span>Next.js 15</span>
          <span>TypeScript</span>
          <span>Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
}
