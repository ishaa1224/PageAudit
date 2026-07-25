import React from 'react';
import { Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <div className="pt-24 pb-12 px-6 max-w-4xl mx-auto text-center flex flex-col items-center">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-zinc-300 mb-8 animate-fade-in">
        <Sparkles className="w-3.5 h-3.5 text-purple-400" />
        <span>Next.js & TypeScript SEO Engine</span>
      </div>
      
      <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6 animate-fade-in [animation-delay:100ms]">
        Instant SEO & Architecture Analysis
      </h1>
      
      <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl font-normal leading-relaxed animate-fade-in [animation-delay:200ms]">
        Inspect meta tags, heading structures, asset performance, accessibility, and overall technical SEO in milliseconds.
      </p>
    </div>
  );
}
